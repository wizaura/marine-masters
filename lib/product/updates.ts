import { randomUUID } from "node:crypto";

/**
 * Validates product updates sent to the admin API. Only the fields below can
 * be changed: slugs and references decide URLs, so they stay in Studio.
 */
export type ProductChange = {
    set: Record<string, unknown>;
    unset: string[];
};

type Validator = (value: unknown) => unknown;

class FieldError extends Error {}

const text = (max: number): Validator => (value) => {
    if (typeof value !== "string" || !value.trim()) {
        throw new FieldError("must be non-empty text");
    }

    if (value.trim().length > max) {
        throw new FieldError(`must be at most ${max} characters`);
    }

    return value.trim();
};

const oneOf = (options: string[]): Validator => (value) => {
    if (typeof value !== "string" || !options.includes(value)) {
        throw new FieldError(`must be one of: ${options.join(", ")}`);
    }

    return value;
};

const list = (item: Validator, max = 50): Validator => (value) => {
    if (!Array.isArray(value) || !value.length || value.length > max) {
        throw new FieldError(`must be a list of 1 to ${max} items (use null to clear)`);
    }

    return value.map(item);
};

const uniqueList = (item: Validator): Validator => (value) => [
    ...new Set(list(item)(value) as unknown[]),
];

const object = (
    required: Record<string, Validator>,
    optional: Record<string, Validator> = {}
): Validator => (value) => {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        throw new FieldError("items must be objects");
    }

    const input = value as Record<string, unknown>;
    const output: Record<string, unknown> = { _key: key() };

    for (const key of Object.keys(input)) {
        if (!Object.hasOwn(required, key) && !Object.hasOwn(optional, key)) {
            throw new FieldError(`has unknown key "${key}"`);
        }
    }

    for (const [key, validate] of Object.entries(required)) {
        output[key] = validate(input[key]);
    }

    for (const [key, validate] of Object.entries(optional)) {
        if (input[key] !== undefined) output[key] = validate(input[key]);
    }

    return output;
};

const key = () => randomUUID().slice(0, 12);

/** Splits "a **b** c" into Sanity spans, with b marked strong. */
function toSpans(content: string) {
    return content
        .split(/(\*\*[^*]+\*\*)/)
        .filter(Boolean)
        .map((part) => {
            const isStrong = /^\*\*[^*]+\*\*$/.test(part);

            return {
                _type: "span",
                _key: key(),
                marks: isStrong ? ["strong"] : [],
                text: isStrong ? part.slice(2, -2) : part,
            };
        });
}

/**
 * Simple markdown in, Sanity blocks out. Blank lines separate paragraphs;
 * "### " starts a heading, "- " a bullet, and **text** is bold.
 */
const richText: Validator = (value) =>
    (text(10000)(value) as string)
        .split(/\n\s*\n|\n(?=- |### )/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
            const isHeading = line.startsWith("### ");
            const isBullet = line.startsWith("- ");

            return {
                _type: "block",
                _key: key(),
                style: isHeading ? "h3" : "normal",
                ...(isBullet && { listItem: "bullet", level: 1 }),
                markDefs: [],
                children: toSpans(line.replace(/^(### |- )/, "")),
            };
        });

const weight: Validator = (value) => {
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
        throw new FieldError("must be a number above 0");
    }

    return value;
};

const fields: Record<string, Validator> = {
    title: text(200),
    shortDescription: text(500),
    description: richText,
    condition: oneOf(["genuine", "reconditioned", "genuine & reconditioned"]),
    directAnswer: text(500),
    partNumbers: uniqueList(text(80)),
    dimensions: text(200),
    weightKg: weight,
    material: text(200),
    stockStatus: oneOf(["in-stock", "on-request", "made-to-order"]),
    leadTime: text(100),
    compatibility: list(object({ equipment: text(200) }, { note: text(300) })),
    maintenance: list(
        object({ task: text(300), interval: text(200) }, { source: text(300) })
    ),
    faqs: list(object({ question: text(300), answer: text(2000) }), 20),
};

const REQUIRED_FIELDS = ["title"];

export const EDITABLE_FIELDS = Object.keys(fields);

export function parseChange(
    input: unknown
): { change: ProductChange } | { errors: string[] } {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
        return { errors: ['"set" must be an object'] };
    }

    const change: ProductChange = { set: {}, unset: [] };
    const errors: string[] = [];

    for (const [key, value] of Object.entries(input)) {
        if (!Object.hasOwn(fields, key)) {
            errors.push(`${key}: not an editable field`);
        } else if (value === null) {
            if (REQUIRED_FIELDS.includes(key)) errors.push(`${key}: cannot be cleared`);
            else change.unset.push(key);
        } else {
            try {
                change.set[key] = fields[key](value);
            } catch (error) {
                if (!(error instanceof FieldError)) throw error;
                errors.push(`${key}: ${error.message}`);
            }
        }
    }

    if (!errors.length && !Object.keys(change.set).length && !change.unset.length) {
        errors.push('"set" has no changes');
    }

    return errors.length ? { errors } : { change };
}
