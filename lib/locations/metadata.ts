import type { Metadata } from "next";

import type { Location } from "./types";

export function getLocationMetadata(location: Location): Metadata {
    const folder = location.kind === "Country" ? "countries" : "regions";
    const path = `/${folder}/${location.slug}`;
    const title = location.metaTitle;
    const description = location.metaDescription;

    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: `https://shipsparesworldwide.com${path}`,
            images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/og-image.jpg"],
        },
    };
}
