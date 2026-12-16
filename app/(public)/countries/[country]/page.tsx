import type { Metadata } from "next";
import { notFound } from "next/navigation";

import LocationPage from "@/components/location/LocationPage";
import { countries } from "@/lib/countries";
import { getLocationMetadata } from "@/lib/locations/metadata";

type Props = {
    params: Promise<{ country: string }>;
};

function getCountry(slug: string) {
    return Object.hasOwn(countries, slug)
        ? countries[slug as keyof typeof countries]
        : null;
}

export function generateStaticParams() {
    return Object.keys(countries).map((country) => ({ country }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const location = getCountry((await params).country);

    return location ? getLocationMetadata(location) : {};
}

export default async function CountryPage({ params }: Props) {
    const location = getCountry((await params).country);

    if (!location) notFound();

    return <LocationPage location={location} />;
}
