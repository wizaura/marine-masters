import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";

import { getUpdates } from "@/sanity/lib/getUpdates";
import Hero from "@/components/updates/Hero";

export const metadata: Metadata = {
    title: "Latest Product Updates",

    description:
        "Explore the latest marine engine spare parts, ship machinery, and newly added products available from Marine Masters.",

    alternates: {
        canonical: "/updates",
    },

    openGraph: {
        title: "Latest Product Updates | Marine Masters",

        description:
            "Stay updated with the newest marine spare parts and ship machinery products.",

        url: "https://shipsparesworldwide.com/updates",

        type: "website",
    },

    twitter: {
        card: "summary_large_image",

        title: "Latest Product Updates | Marine Masters",

        description:
            "Discover the latest products added to our catalogue.",
    },
};

type Props = {
    searchParams: Promise<{
        search?: string;
    }>;
};

export default async function UpdatesPage({
    searchParams,
}: Props) {

    const { search = "" } = await searchParams;

    const products = await getUpdates(search);

    return (
        <>
            <JsonLd
                id="updates-schema"
                data={{
                    "@context": "https://schema.org",

                    "@type": "CollectionPage",

                    name: "Latest Product Updates",

                    url: "https://shipsparesworldwide.com/updates",

                    description:
                        "Recently added marine engine spare parts and ship machinery products.",
                }}
            />

            <Hero
                products={products}
                search={search}
            />
        </>
    );
}