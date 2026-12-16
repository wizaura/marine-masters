import { getManufacturerName } from "@/lib/seo";
import { getGuide } from "./guides";
import type { Product, StockStatus } from "./types";

export type SpecRow = { label: string; value: string };
export type Faq = { question: string; answer: string };

const STOCK_LABELS: Record<StockStatus, string> = {
    "in-stock": "In stock",
    "on-request": "Available on request",
    "made-to-order": "Made to order",
};

/** Adds the brand unless the model name already starts with it. */
function withBrand(brand: string, model: string): string {
    return model.toLowerCase().startsWith(brand.toLowerCase())
        ? model
        : `${brand} ${model}`;
}

/** "Yanmar EY22", "IHI RH1222"; empty when the brand is only a placeholder. */
export function getEquipmentName(product: Product): string {
    if (product.engineModel) {
        return withBrand(product.engineModel.brand.name, product.engineModel.name);
    }

    const brand = getManufacturerName(product.machineryBrand?.name);
    const model = product.machineryModel?.name ?? "";

    if (!brand) return model;

    return model ? withBrand(brand, model) : brand;
}

export function getConditionLabel(condition?: string): string | undefined {
    if (!condition) return undefined;

    return condition === "genuine & reconditioned"
        ? "Genuine or reconditioned"
        : condition.charAt(0).toUpperCase() + condition.slice(1);
}

/** 40–60 word opening answer. Sanity's directAnswer wins when it is filled in. */
export function getDirectAnswer(product: Product): string {
    if (product.directAnswer?.trim()) return product.directAnswer.trim();

    const guide = getGuide(
        product.partType?.slug.current,
        product.machineryType?.slug.current
    );

    const equipment = getEquipmentName(product);
    const condition = getConditionLabel(product.condition)?.toLowerCase();

    const titleNamesModel = product.title.toLowerCase().includes(equipment.toLowerCase());

    const subject = product.engineModel
        ? `The ${product.title} is a marine engine spare part${titleNamesModel ? "" : ` for the ${equipment}`}.`
        : `Marine Masters supplies the ${product.title} for ships and offshore vessels.`;

    const toSend = guide.orderedBySize
        ? guide.identify
        : "your part number or nameplate photo";

    return [
        subject,
        guide.purpose,
        `${product.engineModel ? "Marine Masters supplies it" : "It is offered"} ${condition ? `in ${condition} condition` : "to order"}, subject to availability, with worldwide delivery.`,
        `For a quote, send ${toSend}, quantity and delivery port.`,
    ]
        .filter(Boolean)
        .join(" ");
}

/** Only rows with real values: an empty field is left out, never shown as "-". */
export function getSpecifications(product: Product): SpecRow[] {
    const brand = product.machineryBrand?.name;

    const rows: [string, string | undefined][] = [
        [
            (product.partNumbers?.length ?? 0) > 1 ? "Part numbers" : "Part number",
            product.partNumbers?.join(", "),
        ],
        ["Engine brand", product.engineModel?.brand.name],
        ["Engine model", product.engineModel?.name],
        ["Part category", product.partType?.title],
        ["Machinery type", product.machineryType?.title],
        ["Machinery brand", brand?.toUpperCase() === "DEFAULT" ? undefined : brand],
        ["Machinery model", product.machineryModel?.name],
        ["Condition", getConditionLabel(product.condition)],
        ["Dimensions", product.dimensions],
        ["Weight", product.weightKg ? `${product.weightKg} kg` : undefined],
        ["Material", product.material],
        ["Availability", product.stockStatus && STOCK_LABELS[product.stockStatus]],
        ["Lead time", product.leadTime],
    ];

    return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []));
}

export function getFaqs(product: Product): Faq[] {
    const { title, partNumbers, compatibility } = product;

    const guide = getGuide(
        product.partType?.slug.current,
        product.machineryType?.slug.current
    );

    const equipment = getEquipmentName(product);
    const condition = getConditionLabel(product.condition);
    const isEngine = Boolean(product.engineModel);

    const generated: (Faq | false | undefined)[] = [
        {
            question: `What is the part number for the ${title}?`,
            answer: partNumbers?.length
                ? `The ${title} is listed under part number ${partNumbers.join(", ")}. Check it against the number on your old part or in your manual before ordering.`
                : guide.orderedBySize
                    ? `This item is ordered by size and grade instead of a part number. Send ${guide.identify}.`
                    : `The part number depends on the ${isEngine ? "engine" : "equipment"} build, so it has to be matched to your serial number. Send the number from your manual or old part. If you don't have it, send the serial number and ${guide.identify}.`,
        },
        // Skip machinery titles that already name the model: the answer would just repeat them.
        (isEngine || Boolean(compatibility?.length) ||
            !title.toLowerCase().includes(equipment.toLowerCase())) && {
            question: isEngine
                ? `Which engines does the ${title} fit?`
                : `Which equipment is the ${title} for?`,
            answer: `It is listed for the ${equipment}${compatibility?.length ? `, and also for ${compatibility.map((item) => item.equipment).join(", ")}` : ""}. Parts can differ between versions of the same model, so confirm the serial number before ordering.`,
        },
        {
            question: `What details do I need to identify the right ${product.partType?.title.toLowerCase() ?? "part"}?`,
            answer: `Send ${guide.orderedBySize ? "" : "the maker, model and serial number, the part number if you have it, and "}${guide.identify}. Clear photos of the old part and its markings help.`,
        },
        !guide.orderedBySize && {
            question: isEngine
                ? `How do I read the ${equipment} nameplate?`
                : "How do I read the equipment nameplate?",
            answer: `Look for the maker, the model or type, and the serial number. ${isEngine ? "Engine nameplates usually also give rated output, speed and year of build." : "Many nameplates also give the rated capacity, pressure or speed and the year of build."} Copy every character, including letters and dashes, or send a clear photo.`,
        },
        Boolean(condition) && {
            question: `Is the ${title} available genuine or reconditioned?`,
            answer: `It is listed as ${condition?.toLowerCase()}, subject to availability. State the condition you want in your request, along with any certificates you need.`,
        },
        Boolean(product.leadTime || product.stockStatus) && {
            question: `How long does the ${title} take to supply?`,
            answer: [
                product.stockStatus && `Availability: ${STOCK_LABELS[product.stockStatus].toLowerCase()}.`,
                product.leadTime && `Lead time: ${product.leadTime}.`,
                "Delivery time to your port is confirmed in the quotation.",
            ]
                .filter(Boolean)
                .join(" "),
        },
    ];

    const custom = product.faqs ?? [];
    const asked = new Set(custom.map((faq) => faq.question.trim().toLowerCase()));

    return [
        ...custom.map(({ question, answer }) => ({ question, answer })),
        ...generated.filter(
            (faq): faq is Faq => Boolean(faq) && !asked.has((faq as Faq).question.toLowerCase())
        ),
    ];
}
