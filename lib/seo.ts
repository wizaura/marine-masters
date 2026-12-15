const MAX_DESCRIPTION_LENGTH = 155;

type PortableTextBlock = { children?: { text?: string }[] };

/** Flattens a string or Sanity portable text into single-line plain text. */
export function toPlainText(value: unknown): string {
    const text = Array.isArray(value)
        ? (value as PortableTextBlock[])
            .map((block) => block.children?.map((child) => child.text ?? "").join("") ?? "")
            .join(" ")
        : typeof value === "string"
            ? value
            : "";

    return text.replace(/\s+/g, " ").trim();
}

/** Shortens CMS text to meta description length, cutting at a word boundary. */
export function metaDescription(value: unknown, fallback = ""): string {
    const text = toPlainText(value) || fallback;

    if (text.length <= MAX_DESCRIPTION_LENGTH) return text;

    const cut = text.slice(0, MAX_DESCRIPTION_LENGTH);

    return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.\-–&]+$/, "")}…`;
}

/** The root layout's title template appends the brand, so drop it from CMS titles. */
export function stripBrandSuffix(title: string): string {
    return title.replace(/(\s*\|\s*Marine Masters\s*)+$/i, "");
}

/** "IHI" + "Cranes" → "IHI Cranes"; "IHI Cranes" + "Cranes" → "IHI Cranes". */
export function joinBrandAndType(brand: string, type?: string): string {
    if (!type || brand.toLowerCase().includes(type.toLowerCase())) return brand;

    return `${brand} ${type}`;
}

/**
 * Sanity brand names can carry a product line ("MAN B&W 4-Stroke",
 * "ALFA LAVAL Pumps"). Returns the manufacturer alone, or undefined when the
 * product has no real brand (the "DEFAULT" placeholder).
 */
export function getManufacturerName(brand?: string): string | undefined {
    const name = brand
        ?.replace(
            /\s+(?:[24]-Stroke|Pumps|Cranes|Hydraulics|Control Panel|Oil Purifier|FWG|BWTS)$/i,
            ""
        )
        .trim();

    return name && name.toUpperCase() !== "DEFAULT" ? name : undefined;
}
