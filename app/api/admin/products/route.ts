import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { EDITABLE_FIELDS, parseChange, type ProductChange } from "@/lib/product/updates";

/**
 * Admin API for product content. Every request needs
 * `Authorization: Bearer <ADMIN_API_KEY>`.
 *
 * GET   ?missing=partNumbers&search=EY22&limit=100&after=<id>   list products
 * PATCH { "dryRun": false, "updates": [{ "id": "...", "set": { ... } }] }
 *
 * PATCH only previews the changes unless dryRun is exactly false. A null value
 * clears a field. description takes simple markdown: ### headings, - bullets and
 * **bold**. Updates are applied together or not at all.
 */
export const dynamic = "force-dynamic";

const MAX_UPDATES = 100;
const MIN_KEY_LENGTH = 32;

const PROJECTION = `{
    _id,
    _rev,
    "path": select(
        defined(engineModel) => "/categories/engine-parts/" + engineModel->brand->slug.current + "/" + engineModel->slug.current + "/" + slug.current,
        defined(machineryBrand) => "/categories/machinery/" + machineryType->slug.current + "/" + machineryBrand->slug.current + "/" + slug.current
    ),
    ${EDITABLE_FIELDS.join(",\n    ")}
}`;

type ProductRow = { _id: string; _rev: string; path: string | null } & Record<string, unknown>;

function json(body: unknown, status = 200) {
    return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function rejectUnauthorized(request: Request): Response | null {
    const key = process.env.ADMIN_API_KEY;

    if (!key || key.length < MIN_KEY_LENGTH) {
        return json({ error: "The admin API is not configured" }, 503);
    }

    const given = request.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
    const hash = (value: string) => createHash("sha256").update(value).digest();

    return timingSafeEqual(hash(given), hash(key))
        ? null
        : json({ error: "Unauthorized" }, 401);
}

// Loaded on demand: the module throws when the write token is not set.
async function getWriteClient() {
    const { writeClient } = await import("@/sanity/lib/writeClient");

    return writeClient;
}

export async function GET(request: Request) {
    const rejected = rejectUnauthorized(request);
    if (rejected) return rejected;

    const { searchParams } = new URL(request.url);
    const missing = searchParams.get("missing");
    const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 100, 1), 500);

    // Field names can't be query parameters in GROQ, so allow known ones only.
    if (missing && !EDITABLE_FIELDS.includes(missing)) {
        return json({ error: `missing must be one of: ${EDITABLE_FIELDS.join(", ")}` }, 400);
    }

    const client = await getWriteClient();

    const products = await client.fetch<ProductRow[]>(
        `*[
            _type == "product" &&
            !(_id in path("drafts.**")) &&
            _id > $after &&
            ($search == "" || title match $search + "*")
            ${missing ? `&& !defined(${missing})` : ""}
        ] | order(_id asc) [0...$limit] ${PROJECTION}`,
        {
            after: searchParams.get("after") ?? "",
            search: searchParams.get("search") ?? "",
            limit,
        }
    );

    return json({
        products,
        next: products.length === limit ? products[products.length - 1]._id : null,
    });
}

export async function PATCH(request: Request) {
    const rejected = rejectUnauthorized(request);
    if (rejected) return rejected;

    const body = await request.json().catch(() => null);
    const updates: unknown = body?.updates;

    if (!Array.isArray(updates) || !updates.length || updates.length > MAX_UPDATES) {
        return json({ error: `updates must be a list of 1 to ${MAX_UPDATES} items` }, 400);
    }

    const changes = new Map<string, ProductChange>();
    const errors: { id: unknown; errors: string[] }[] = [];

    for (const update of updates) {
        const id = update?.id;

        if (typeof id !== "string" || !id || id.startsWith("drafts.")) {
            errors.push({ id, errors: ["id must be a published product id"] });
            continue;
        }

        if (changes.has(id)) {
            errors.push({ id, errors: ["listed more than once"] });
            continue;
        }

        const result = parseChange(update.set);

        if ("errors" in result) errors.push({ id, errors: result.errors });
        else changes.set(id, result.change);
    }

    if (errors.length) return json({ error: "Nothing was changed", details: errors }, 400);

    const client = await getWriteClient();
    const ids = [...changes.keys()];

    const { products, drafts } = await client.fetch<{ products: ProductRow[]; drafts: string[] }>(
        `{
            "products": *[_type == "product" && _id in $ids] ${PROJECTION},
            "drafts": *[_type == "product" && _id in $draftIds]._id
        }`,
        { ids, draftIds: ids.map((id) => `drafts.${id}`) },
        // The default perspective hides drafts.
        { perspective: "raw" }
    );

    const found = new Map(products.map((product) => [product._id, product]));
    const missingIds = ids.filter((id) => !found.has(id));

    if (missingIds.length) {
        return json({ error: "Nothing was changed: products not found", ids: missingIds }, 404);
    }

    // Publishing an open draft later would silently undo the update.
    if (drafts.length) {
        return json(
            { error: "Nothing was changed: publish or discard these drafts first", ids: drafts },
            409
        );
    }

    const preview = ids.map((id) => {
        const product = found.get(id)!;
        const { set, unset } = changes.get(id)!;
        const keys = [...Object.keys(set), ...unset];

        return {
            id,
            path: product.path,
            before: Object.fromEntries(keys.map((key) => [key, product[key] ?? null])),
            after: Object.fromEntries(keys.map((key) => [key, set[key] ?? null])),
        };
    });

    if (body.dryRun !== false) return json({ dryRun: true, changes: preview });

    const transaction = client.transaction();

    for (const [id, { set, unset }] of changes) {
        transaction.patch(id, (patch) =>
            // Fails the whole batch if someone edited the product meanwhile.
            patch.ifRevisionId(found.get(id)!._rev).set(set).unset(unset)
        );
    }

    try {
        await transaction.commit();
    } catch (error) {
        console.error("Product update failed:", error);

        const isConflict = (error as { statusCode?: number }).statusCode === 409;

        return json(
            { error: isConflict ? "Nothing was changed: a product was edited meanwhile, try again" : "Sanity rejected the update" },
            isConflict ? 409 : 502
        );
    }

    for (const { path } of preview) {
        if (path) revalidatePath(path);
    }

    return json({ dryRun: false, changes: preview });
}
