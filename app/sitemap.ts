import type { MetadataRoute } from "next";

import { getBlogsForSitemap } from "@/sanity/lib/sitemap/getBlogsForSitemap";
import { getCategoriesForSitemap } from "@/sanity/lib/sitemap/getCategoriesForSitemap";
import { getEngineBrandsForSitemap } from "@/sanity/lib/sitemap/getEngineBrandsForSitemap";
import { getEngineModelsForSitemap } from "@/sanity/lib/sitemap/getEngineModelsForSitemap";
import { getEngineProductsForSitemap } from "@/sanity/lib/sitemap/getEngineProductsForSitemap";
import { getMachineryTypesForSitemap } from "@/sanity/lib/sitemap/getMachineryTypesForSitemap";
import { getMachineryBrandsForSitemap } from "@/sanity/lib/sitemap/getMachineryBrandsForSitemap";
import { getMachineryProductsForSitemap } from "@/sanity/lib/sitemap/getMachineryProductsForSitemap";
import { regions } from "@/lib/regions";
import { countries } from "@/lib/countries";

const BASE_URL = "https://shipsparesworldwide.com";

// Rebuild hourly so new Sanity content is listed without a deploy.
export const revalidate = 3600;

// Pages whose content lives in code: update the date when the content changes.
const CONTENT_UPDATED = {
    about: "2026-08-07",
    supply: "2026-07-31",
    contact: "2026-11-20",
    locations: "2026-09-30",
};

const VALID_PATH = /^[\w\-./~%]+$/;

/** Drops URLs with missing or malformed slugs and keeps the newest of any duplicates. */
function cleanEntries(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
    const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();

    for (const entry of entries) {
        const segments = entry.url.slice(BASE_URL.length).split("/").slice(1);

        const isValid = segments.every(
            (segment) =>
                VALID_PATH.test(segment) &&
                segment !== "null" &&
                segment !== "undefined"
        );

        if (!isValid) continue;

        const existing = byUrl.get(entry.url);

        if (!existing || (entry.lastModified ?? "") > (existing.lastModified ?? "")) {
            byUrl.set(entry.url, entry);
        }
    }

    return [...byUrl.values()];
}

function latestUpdate(...groups: { _updatedAt: string }[][]): string | undefined {
    return groups.flat().map((doc) => doc._updatedAt).sort().at(-1);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

    const [
        blogs,
        categories,
        engineBrands,
        engineModels,
        engineProducts,
        machineryTypes,
        machineryBrands,
        machineryProducts,
    ] = await Promise.all([
        getBlogsForSitemap(),
        getCategoriesForSitemap(),
        getEngineBrandsForSitemap(),
        getEngineModelsForSitemap(),
        getEngineProductsForSitemap(),
        getMachineryTypesForSitemap(),
        getMachineryBrandsForSitemap(),
        getMachineryProductsForSitemap(),
    ]);

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: latestUpdate(blogs, categories),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: CONTENT_UPDATED.about,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/categories`,
            lastModified: latestUpdate(categories),
            changeFrequency: "weekly",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/categories/supply`,
            lastModified: CONTENT_UPDATED.supply,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/blogs`,
            lastModified: latestUpdate(blogs),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: CONTENT_UPDATED.contact,
            changeFrequency: "yearly",
            priority: 0.7,
        },
    ];

    const categoryPages: MetadataRoute.Sitemap = categories.map((category: any) => ({
        url: `${BASE_URL}/categories/${category.slug}`,
        lastModified: category._updatedAt,
        changeFrequency: "weekly",
        priority: 0.9,
    }));

    const blogPages: MetadataRoute.Sitemap = blogs.map((blog: any) => ({
        url: `${BASE_URL}/blogs/${blog.slug}`,
        lastModified: blog._updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const engineBrandPages: MetadataRoute.Sitemap = engineBrands.map((brand: any) => ({
        url: `${BASE_URL}/categories/engine-parts/${brand.slug}`,
        lastModified: brand._updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const engineModelPages: MetadataRoute.Sitemap = engineModels.map((model: any) => ({
        url: `${BASE_URL}/categories/engine-parts/${model.brand}/${model.slug}`,
        lastModified: model._updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const engineProductPages: MetadataRoute.Sitemap = engineProducts.map((product: any) => ({
        url: `${BASE_URL}/categories/engine-parts/${product.brand}/${product.model}/${product.slug}`,
        lastModified: product._updatedAt,
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    const machineryTypePages: MetadataRoute.Sitemap = machineryTypes.map((type: any) => ({
        url: `${BASE_URL}/categories/machinery/${type.slug}`,
        lastModified: type._updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const machineryBrandPages: MetadataRoute.Sitemap = machineryBrands.map((brand: any) => ({
        url: `${BASE_URL}/categories/machinery/${brand.type}/${brand.slug}`,
        lastModified: brand._updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const machineryProductPages: MetadataRoute.Sitemap = machineryProducts.map((product: any) => ({
        url: `${BASE_URL}/categories/machinery/${product.type}/${product.brand}/${product.slug}`,
        lastModified: product._updatedAt,
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    const regionUrls = Object.values(regions).map((region) => ({
        url: `${BASE_URL}/regions/${region.slug}`,
        lastModified: CONTENT_UPDATED.locations,
        changeFrequency: "monthly" as const,
        priority: 0.85,
    }));

    const countryUrls = Object.values(countries).map((country) => ({
        url: `${BASE_URL}/countries/${country.slug}`,
        lastModified: CONTENT_UPDATED.locations,
        changeFrequency: "monthly" as const,
        priority: 0.85,
    }));

    return cleanEntries([
        ...staticPages,
        ...categoryPages,
        ...blogPages,
        ...engineBrandPages,
        ...engineModelPages,
        ...engineProductPages,
        ...machineryTypePages,
        ...machineryBrandPages,
        ...machineryProductPages,
        ...regionUrls,
        ...countryUrls,
    ]);
}