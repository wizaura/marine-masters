import type { Metadata } from "next";
import { notFound } from "next/navigation";

import LocationPage from "@/components/location/LocationPage";
import { getRegion, regions } from "@/lib/regions";
import { getLocationMetadata } from "@/lib/locations/metadata";

type Props = {
    params: Promise<{ region: string }>;
};

export function generateStaticParams() {
    return Object.keys(regions).map((region) => ({ region }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const location = getRegion((await params).region);

    return location ? getLocationMetadata(location) : {};
}

export default async function RegionPage({ params }: Props) {
    const location = getRegion((await params).region);

    if (!location) notFound();

    return <LocationPage location={location} />;
}
