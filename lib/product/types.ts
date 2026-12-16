import type { SanityImageSource } from "@sanity/image-url";

type Slug = { current: string };

export type StockStatus = "in-stock" | "on-request" | "made-to-order";

export type Product = {
    _id: string;
    title: string;
    slug: Slug;
    shortDescription?: string;
    description?: unknown;
    condition?: string;
    image?: SanityImageSource;

    directAnswer?: string;
    partNumbers?: string[];
    dimensions?: string;
    weightKg?: number;
    material?: string;
    stockStatus?: StockStatus;
    leadTime?: string;
    compatibility?: { _key?: string; equipment: string; note?: string }[];
    maintenance?: { _key?: string; task: string; interval: string; source?: string }[];
    faqs?: { _key?: string; question: string; answer: string }[];

    engineModel?: {
        _id: string;
        name: string;
        slug: Slug;
        brand: { _id: string; name: string; slug: Slug };
    };
    partType?: { _id: string; title: string; slug: Slug };
    machineryType?: { _id: string; title: string; slug: Slug };
    machineryBrand?: { _id: string; name: string; slug: Slug };
    machineryModel?: { _id: string; name: string; slug: Slug };
};
