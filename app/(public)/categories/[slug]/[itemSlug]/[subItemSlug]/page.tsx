import { notFound } from "next/navigation";

import EngineModelPage from "@/components/categories/engine-parts/model/Main";
import MachineryBrandPage from "@/components/categories/machinery/brand/Main";

import { getEngineModelBySlug } from "@/sanity/lib/getEngineModelBySlug";
import { getMachineryBrandBySlug } from "@/sanity/lib/getMachineryBrandBySlug";
import CTA from "@/components/ui/CTA";
import { urlFor } from "@/sanity/lib/image";
import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { joinBrandAndType, metaDescription } from "@/lib/seo";
import { getEngineContent } from "@/lib/engine/content";

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug, itemSlug, subItemSlug } = await params;

    if (slug === "engine-parts") {
        const model = await getEngineModelBySlug(subItemSlug);

        if (!model) {
            return {
                title: "Not Found",
            };
        }

        const image = model.brand?.logo
            ? urlFor(model.brand.logo).width(1600).url()
            : "/og-image.jpg";

        const title = `${joinBrandAndType(model.brand?.name ?? "", model.name).trim()} Engine Spare Parts`;

        const description = metaDescription(
            `Genuine, OEM and reconditioned ${title}: pistons, liners, bearings, valves and more. Worldwide delivery. Request a quote.`
        );

        return {
            title,

            description,

            alternates: {
                canonical: `/categories/engine-parts/${itemSlug}/${subItemSlug}`,
            },

            openGraph: {
                type: "website",

                title,

                description,

                url: `https://shipsparesworldwide.com/categories/engine-parts/${itemSlug}/${subItemSlug}`,

                images: [
                    {
                        url: image,
                        width: 1200,
                        height: 630,
                    },
                ],
            },

            twitter: {
                card: "summary_large_image",

                title,

                description,

                images: [image],
            },

            robots: {
                index: true,
                follow: true,
            },
        };
    }

    const brand = await getMachineryBrandBySlug(subItemSlug);

    if (!brand) {
        return {
            title: "Not Found",
        };
    }

    const image = brand.logo
        ? urlFor(brand.logo).width(1600).url()
        : "/og-image.jpg";

    const title = joinBrandAndType(brand.name, brand.machineryType?.title);

    const description = metaDescription(
        `Genuine and reconditioned ${title} and spare parts for ships. Find your model and request a quote for worldwide delivery.`
    );

    return {
        title,

        description,

        alternates: {
            canonical: `/categories/machinery/${itemSlug}/${subItemSlug}`,
        },

        openGraph: {
            type: "website",

            title,

            description,

            url: `https://shipsparesworldwide.com/categories/machinery/${itemSlug}/${subItemSlug}`,

            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",

            title,

            description,

            images: [image],
        },
    };
}

type Props = {
    params: Promise<{
        slug: string;
        itemSlug: string;
        subItemSlug: string;
    }>;
    searchParams: Promise<{
        search?: string;
    }>;
};

export default async function CategorySubItemPage({
    params,
    searchParams,
}: Props) {
    const {
        slug,
        itemSlug,
        subItemSlug,
    } = await params;

    const { search = "" } = await searchParams;

    /**
     * Engine Parts → Model
     */
    if (slug === "engine-parts") {
        const model =
            await getEngineModelBySlug(
                subItemSlug
            );

        if (!model) {
            notFound();
        }

        const engineContent = getEngineContent(model);

        const title = model.name;

        const description =
            model.description ??
            `Browse genuine, OEM and replacement spare parts for ${model.name} supplied worldwide by Marine Masters.`;

        const image = model.brand?.logo
            ? urlFor(model.brand.logo).width(1200).url()
            : "https://shipsparesworldwide.com/og-image.jpg";

        const currentUrl = `https://shipsparesworldwide.com/categories/engine-parts/${itemSlug}/${subItemSlug}`;

        return (
            <>
                <JsonLd
                    id="webpage-schema"
                    data={{
                        "@context": "https://schema.org",
                        "@type": "WebPage",

                        "@id": `${currentUrl}#webpage`,

                        name: title,
                        url: currentUrl,
                        description,
                        inLanguage: "en",

                        isPartOf: {
                            "@id": "https://shipsparesworldwide.com/#website",
                        },

                        about: {
                            "@id": "https://shipsparesworldwide.com/#organization",
                        },

                        publisher: {
                            "@id": "https://shipsparesworldwide.com/#organization",
                        },

                        primaryImageOfPage: {
                            "@type": "ImageObject",
                            url: image,
                        },

                        mainEntity: {
                            "@id": `${currentUrl}#definedterm`,
                        },

                        breadcrumb: {
                            "@id": `${currentUrl}#breadcrumb`,
                        },
                    }}
                />

                <JsonLd
                    id="breadcrumb-schema"
                    data={{
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",

                        "@id": `${currentUrl}#breadcrumb`,

                        itemListElement: [
                            {
                                "@type": "ListItem",
                                position: 1,
                                name: "Home",
                                item: "https://shipsparesworldwide.com",
                            },
                            {
                                "@type": "ListItem",
                                position: 2,
                                name: "Categories",
                                item: "https://shipsparesworldwide.com/categories",
                            },
                            {
                                "@type": "ListItem",
                                position: 3,
                                name: "Engine Parts",
                                item: "https://shipsparesworldwide.com/categories/engine-parts",
                            },
                            {
                                "@type": "ListItem",
                                position: 4,
                                name: model.brand.name,
                                item: `https://shipsparesworldwide.com/categories/engine-parts/${model.brand.slug.current}`,
                            },
                            {
                                "@type": "ListItem",
                                position: 5,
                                name: model.name,
                                item: currentUrl,
                            },
                        ],
                    }}
                />

                <JsonLd
                    id="definedterm-schema"
                    data={{
                        "@context": "https://schema.org",
                        "@type": "DefinedTerm",

                        "@id": `${currentUrl}#definedterm`,

                        name: model.name,

                        termCode: model.slug.current,

                        description,

                        url: currentUrl,

                        inDefinedTermSet: {
                            "@id": "https://shipsparesworldwide.com/categories",
                        },
                    }}
                />

                {engineContent && (
                    <JsonLd
                        id="faq-schema"
                        data={{
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: engineContent.faqs.map((faq) => ({
                                "@type": "Question",
                                name: faq.question,
                                acceptedAnswer: { "@type": "Answer", text: faq.answer },
                            })),
                        }}
                    />
                )}

                <EngineModelPage
                    model={model}
                    itemSlug={itemSlug}
                    subItemSlug={subItemSlug}
                    search={search}
                />

                <CTA />
            </>
        );
    }

    /**
     * Machinery → Brand
     */
    if (slug === "machinery") {
        const brand =
            await getMachineryBrandBySlug(
                subItemSlug
            );

        if (!brand) {
            notFound();
        }

        const title = brand.name;

        const description =
            `Browse ${brand.name} ${brand.machineryType.title} and related ship machinery supplied worldwide by Marine Masters.`;

        const image = brand.logo
            ? urlFor(brand.logo).width(1200).url()
            : "https://shipsparesworldwide.com/og-image.jpg";

        const currentUrl = `https://shipsparesworldwide.com/categories/machinery/${itemSlug}/${subItemSlug}`;

        return (
            <>
                <JsonLd
                    id="webpage-schema"
                    data={{
                        "@context": "https://schema.org",
                        "@type": "WebPage",

                        "@id": `${currentUrl}#webpage`,

                        name: title,

                        url: currentUrl,

                        description,

                        inLanguage: "en",

                        isPartOf: {
                            "@id": "https://shipsparesworldwide.com/#website",
                        },

                        about: {
                            "@id": "https://shipsparesworldwide.com/#organization",
                        },

                        publisher: {
                            "@id": "https://shipsparesworldwide.com/#organization",
                        },

                        primaryImageOfPage: {
                            "@type": "ImageObject",
                            url: image,
                        },

                        mainEntity: {
                            "@id": `${currentUrl}#definedterm`,
                        },

                        breadcrumb: {
                            "@id": `${currentUrl}#breadcrumb`,
                        },
                    }}
                />

                <JsonLd
                    id="breadcrumb-schema"
                    data={{
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",

                        "@id": `${currentUrl}#breadcrumb`,

                        itemListElement: [
                            {
                                "@type": "ListItem",
                                position: 1,
                                name: "Home",
                                item: "https://shipsparesworldwide.com",
                            },
                            {
                                "@type": "ListItem",
                                position: 2,
                                name: "Categories",
                                item: "https://shipsparesworldwide.com/categories",
                            },
                            {
                                "@type": "ListItem",
                                position: 3,
                                name: "Machinery",
                                item: "https://shipsparesworldwide.com/categories/machinery",
                            },
                            {
                                "@type": "ListItem",
                                position: 4,
                                name: brand.machineryType.title,
                                item: `https://shipsparesworldwide.com/categories/machinery/${brand.machineryType.slug.current}`,
                            },
                            {
                                "@type": "ListItem",
                                position: 5,
                                name: brand.name,
                                item: currentUrl,
                            },
                        ],
                    }}
                />

                <JsonLd
                    id="definedterm-schema"
                    data={{
                        "@context": "https://schema.org",
                        "@type": "DefinedTerm",

                        "@id": `${currentUrl}#definedterm`,

                        name: brand.name,

                        termCode: brand.slug.current,

                        description,

                        url: currentUrl,

                        inDefinedTermSet: {
                            "@id": "https://shipsparesworldwide.com/categories",
                        },
                    }}
                />

                <MachineryBrandPage
                    brand={brand}
                    itemSlug={itemSlug}
                    search={search}
                />

                <CTA />
            </>
        );
    }

    notFound();
}