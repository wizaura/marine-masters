import type { Faq } from "@/lib/product/content";

type Family = {
    cycle: string;
    /** How to read the model name. */
    naming: string;
    /** What else buyers should send, because the model name is not enough. */
    alsoSend: string;
};

const FOUR_STROKE = "Four-stroke, trunk piston";
const TWO_STROKE = "Two-stroke, crosshead";

const FAMILIES: Record<string, Family> = {
    "man-bw-2-stroke": {
        cycle: TWO_STROKE,
        naming: "The number is the cylinder bore in centimetres. MC means a camshaft-controlled engine, and MC-C is the more compact version.",
        alsoSend: "the full type with its K, L or S prefix and mark number, such as 6S50MC-C Mk 7, because the prefix changes the stroke and many parts",
    },
    "man-bw-4-stroke": {
        cycle: FOUR_STROKE,
        naming: "The two numbers are the approximate cylinder bore and stroke in centimetres. L means in-line, V means a V-engine, and H marks the generator set version.",
        alsoSend: "the number of cylinders and the full type letters, such as 6L23/30H",
    },
    wartsila: {
        cycle: FOUR_STROKE,
        naming: "The number shows the approximate cylinder bore in centimetres. Older engines carry the Vasa name, and R means in-line.",
        alsoSend: "the cylinder arrangement and version, such as 6L20 or Vasa 6R22",
    },
    daihatsu: {
        cycle: FOUR_STROKE,
        naming: "The letters name the engine series, and the number points to the approximate cylinder bore in centimetres. A number in front is the number of cylinders.",
        alsoSend: "the number of cylinders and any letter after the model, such as 6DK-20e",
    },
    mitsubishi: {
        cycle: TWO_STROKE,
        naming: "UEC is Mitsubishi's two-stroke engine family, and the number is the cylinder bore in centimetres.",
        alsoSend: "the letters after the bore, such as LA, LS or LSII, because each version has different parts",
    },
    sulzer: {
        cycle: FOUR_STROKE,
        naming: "The number shows the cylinder bore in centimetres. S20 and ZA40S are the usual full names for these engines.",
        alsoSend: "the full type from the nameplate, such as 6ZAL40S, including whether it is in-line or a V-engine",
    },
    bergen: {
        cycle: FOUR_STROKE,
        naming: "In the newer names, the numbers are the cylinder bore and stroke in centimetres. In the older names, R means in-line, V means a V-engine, and G means gas.",
        alsoSend: "the number of cylinders and the fuel type, because gas and liquid fuel versions use different parts",
    },
    yanmar: {
        cycle: FOUR_STROKE,
        naming: "The letters name the series. The number gives the approximate cylinder bore, in centimetres or millimetres. A number in front is the number of cylinders.",
        alsoSend: "the number of cylinders and the suffix, such as 6EY18ALW or 6N330-EN",
    },
};

/** Nominal bore and stroke in mm, only where they are confirmed. */
const SIZES: Record<string, [bore: number, stroke?: number]> = {
    "man-bw-4-stroke/16-24": [160, 240],
    "man-bw-4-stroke/20-27": [200, 270],
    "man-bw-4-stroke/21-31": [210, 310],
    "man-bw-4-stroke/23-30": [225, 300],
    "man-bw-4-stroke/23-30h": [225, 300],
    "man-bw-4-stroke/8l23-30h": [225, 300],
    "man-bw-4-stroke/27-38": [270, 380],
    "man-bw-4-stroke/28-32": [280, 320],
    "man-bw-4-stroke/32-40": [320, 400],
    "man-bw-4-stroke/12v32-40": [320, 400],
    "man-bw-4-stroke/48-60": [480, 600],
    "man-bw-4-stroke/58-64": [580, 640],
    "wartsila/20": [200, 280],
    "wartsila/26": [260, 320],
    "wartsila/32": [320, 400],
    "wartsila/34": [340, 400],
    "wartsila/46": [460, 580],
    "bergen/b32-40": [320, 400],
    "bergen/b35-40": [350, 400],
    "bergen/c25-33": [250, 330],
    "yanmar/ey22": [220, 320],
    "yanmar/ey26": [260, 385],
    "yanmar/n330": [330, 440],
};

type Model = {
    name: string;
    slug: { current: string };
    brand: { name: string; slug: { current: string } };
};

function getSize(brand: string, slug: string) {
    // Two-stroke names give the bore in centimetres: 50mc, uec60.
    if (brand === "man-bw-2-stroke" || brand === "mitsubishi") {
        const bore = slug.match(/\d+/)?.[0];
        return bore ? ([Number(bore) * 10] as [number]) : undefined;
    }

    return SIZES[`${brand}/${slug}`];
}

export function getEngineContent(model: Model) {
    const brand = model.brand.slug.current;
    const slug = model.slug.current;
    const family = FAMILIES[brand];

    if (!family) return null;

    const isMak = brand === "daihatsu" && slug === "mak";
    const maker = model.brand.name.replace(/ [24]-Stroke$/, "").replace("Wartsila", "Wärtsilä");
    const modelName = isMak ? "" : ` ${model.name}`;
    const engine = `${maker}${isMak ? " MaK" : ""}${modelName}`;
    const naming = isMak
        ? "The full type is on the engine nameplate, usually with the number of cylinders in front."
        : brand === "daihatsu" && slug.startsWith("m")
          ? "M is the series letter. On the nameplate, a number in front is the number of cylinders."
          : family.naming;
    const alsoSend = isMak
        ? "the number of cylinders and the full type from the nameplate"
        : family.alsoSend;
    const [bore, stroke] = getSize(brand, slug) ?? [];

    const details: string[][] = [
        ["Engine", engine],
        ["Working cycle", family.cycle],
        ...(bore ? [["Nominal cylinder bore", `${bore} mm`]] : []),
        ...(stroke ? [["Nominal stroke", `${stroke} mm`]] : []),
        ["Reading the model name", naming],
    ];

    const faqs: Faq[] = [
        {
            question: `What do I need to order ${engine} spare parts?`,
            answer: `Send the engine serial number, part number and quantity. Also send ${alsoSend}. A photo of the nameplate covers most of this.`,
        },
        ...(bore
            ? [
                  {
                      question: `What is the cylinder bore of the ${engine}?`,
                      answer: `The nominal cylinder bore is ${bore} mm${stroke ? `, with a stroke of ${stroke} mm` : ""}. Check the engine manual before ordering, because worn or repaired cylinders may need oversize or undersize parts.`,
                  },
              ]
            : []),
        {
            question: `Can parts from another ${maker} model fit the ${engine}?`,
            answer:
                "Sometimes, but never assume it from the size alone. Parts can change between versions of the same engine. Match the part number and engine serial number first.",
        },
    ];

    return { engine, details, faqs };
}
