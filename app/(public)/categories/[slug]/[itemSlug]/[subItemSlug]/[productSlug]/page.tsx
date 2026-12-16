import { notFound } from "next/navigation";
import ProductPage from "@/components/product/Main";
import { getEngineProduct } from "@/sanity/lib/getEngineProducts";
import { getMachineryProduct } from "@/sanity/lib/getMachineryProducts";
import CTA from "@/components/ui/CTA";
import type { Metadata } from "next";
import { urlFor } from "@/sanity/lib/image";
import JsonLd from "@/components/seo/JsonLd";
import { getManufacturerName, metaDescription, toPlainText } from "@/lib/seo";
import { getDirectAnswer, getFaqs, getSpecifications } from "@/lib/product/content";
import type { Product } from "@/lib/product/types";

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const {
        slug,
        itemSlug,
        subItemSlug,
        productSlug,
    } = await params;

    const product =
        slug === "engine-parts"
            ? await getEngineProduct(
                itemSlug,
                subItemSlug,
                productSlug
            )
            : await getMachineryProduct(
                itemSlug,
                subItemSlug,
                productSlug
            );

    if (!product) {
        return {
            title: "Product Not Found",
        };
    }

    const image = product.image
        ? urlFor(product.image).width(1600).url()
        : "/og-image.jpg";

    const description = metaDescription(
        product.shortDescription ?? product.description,
        `Worldwide supplier of ${product.title}.`
    );

    return {
        title: product.title,

        description,

        alternates: {
            canonical:
                slug === "engine-parts"
                    ? `/categories/engine-parts/${itemSlug}/${subItemSlug}/${productSlug}`
                    : `/categories/machinery/${itemSlug}/${subItemSlug}/${productSlug}`,
        },

        openGraph: {
            type: "website",

            title: product.title,

            description,

            url:
                slug === "engine-parts"
                    ? `https://shipsparesworldwide.com/categories/engine-parts/${itemSlug}/${subItemSlug}/${productSlug}`
                    : `https://shipsparesworldwide.com/categories/machinery/${itemSlug}/${subItemSlug}/${productSlug}`,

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

            title: product.title,

            description,

            images: [image],
        },

        robots: {
            index: true,
            follow: true,
        },
    };
}

type Props = {
    params: Promise<{
        slug: string;
        itemSlug: string;
        subItemSlug: string;
        productSlug: string;
    }>;
};

export default async function ProductDetailPage({
    params,
}: Props) {
    const {
        slug,
        itemSlug,
        subItemSlug,
        productSlug,
    } = await params;

    let product: Product | null = null;

    if (slug === "engine-parts") {
        product = await getEngineProduct(
            itemSlug,
            subItemSlug,
            productSlug
        );
    }

    if (slug === "machinery") {
        product = await getMachineryProduct(
            itemSlug,
            subItemSlug,
            productSlug
        );
    }

    if (!product) {
        notFound();
    }

    const currentUrl =
        slug === "engine-parts"
            ? `https://shipsparesworldwide.com/categories/engine-parts/${itemSlug}/${subItemSlug}/${productSlug}`
            : `https://shipsparesworldwide.com/categories/machinery/${itemSlug}/${subItemSlug}/${productSlug}`;

    const title = product.title;

    const description =
        toPlainText(product.shortDescription ?? product.description) ||
        `Worldwide supplier of ${product.title}.`;

    const image = product.image
        ? urlFor(product.image).width(1600).url()
        : "https://shipsparesworldwide.com/og-image.jpg";

    const category =
        product.partType?.title ??
        product.machineryType?.title ??
        "";

    const manufacturer = getManufacturerName(
        product.engineModel?.brand?.name ??
        product.machineryBrand?.name
    );

    const answer = getDirectAnswer(product);
    const faqs = getFaqs(product);

    return (
        <>
            <JsonLd
                id="product-schema"
                data={{
                    "@context": "https://schema.org",

                    "@type": "Product",

                    "@id": `${currentUrl}#product`,

                    name: title,

                    description,

                    image: [image],

                    url: currentUrl,

                    // Slugs like "piston" repeat across engines, so include the parents.
                    sku: [itemSlug, subItemSlug, productSlug].join("-"),

                    ...(product.partNumbers?.length && {
                        mpn: product.partNumbers[0],
                    }),

                    ...(product.weightKg && {
                        weight: {
                            "@type": "QuantitativeValue",
                            value: product.weightKg,
                            unitCode: "KGM",
                        },
                    }),

                    ...(product.material && { material: product.material }),

                    category,

                    ...(manufacturer && {
                        brand: {
                            "@type": "Brand",
                            name: manufacturer,
                        },

                        manufacturer: {
                            "@type": "Organization",
                            name: manufacturer,
                        },
                    }),

                    offers: {
                        "@type": "Offer",

                        url: currentUrl,

                        seller: {
                            "@id": "https://shipsparesworldwide.com/#organization",
                        },

                        ...(product.stockStatus === "in-stock" && {
                            availability: "https://schema.org/InStock",
                        }),

                        ...(product.condition === "reconditioned" && {
                            itemCondition: "https://schema.org/RefurbishedCondition",
                        }),
                    },

                    additionalProperty: getSpecifications(product).map((row) => ({
                        "@type": "PropertyValue",
                        name: row.label,
                        value: row.value,
                    })),
                }}
            />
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

                    mainEntity: {
                        "@id": `${currentUrl}#product`,
                    },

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
                }}
            />
            <JsonLd
                id="faq-schema"
                data={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "@id": `${currentUrl}#faq`,

                    mainEntity: faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: faq.answer,
                        },
                    })),
                }}
            />
            <JsonLd
                id="breadcrumb-schema"
                data={{
                    "@context": "https://schema.org",

                    "@type": "BreadcrumbList",

                    itemListElement:
                        slug === "engine-parts"
                            ? [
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
                                    name: product.engineModel!.brand.name,
                                    item: `https://shipsparesworldwide.com/categories/engine-parts/${product.engineModel!.brand.slug.current}`,
                                },
                                {
                                    "@type": "ListItem",
                                    position: 5,
                                    name: product.engineModel!.name,
                                    item: `https://shipsparesworldwide.com/categories/engine-parts/${product.engineModel!.brand.slug.current}/${product.engineModel!.slug.current}`,
                                },
                                {
                                    "@type": "ListItem",
                                    position: 6,
                                    name: product.title,
                                    item: currentUrl,
                                },
                            ]
                            : [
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
                                    name: product.machineryType!.title,
                                    item: `https://shipsparesworldwide.com/categories/machinery/${product.machineryType!.slug.current}`,
                                },
                                {
                                    "@type": "ListItem",
                                    position: 5,
                                    name: product.machineryBrand!.name,
                                    item: `https://shipsparesworldwide.com/categories/machinery/${product.machineryType!.slug.current}/${product.machineryBrand!.slug.current}`,
                                },
                                {
                                    "@type": "ListItem",
                                    position: 6,
                                    name: product.title,
                                    item: currentUrl,
                                },
                            ],
                }}
            />
            <>
                <ProductPage
                    product={product}
                    answer={answer}
                    faqs={faqs}
                />

                <CTA />
            </>
        </>
    );
}