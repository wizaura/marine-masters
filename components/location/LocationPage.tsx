import Link from "next/link";

import CountryHero from "@/components/country/CountryHero";
import CountryFAQ from "@/components/country/CountryFAQ";
import CountryRFQ from "@/components/country/CountryRFQ";
import DataTable from "@/components/product/DataTable";
import Section from "@/components/product/Section";
import JsonLd from "@/components/seo/JsonLd";
import type { Location } from "@/lib/locations/types";

const SITE = "https://shipsparesworldwide.com";

const linkStyle = "font-medium text-orange-700 underline underline-offset-4";

export default function LocationPage({ location }: { location: Location }) {
    const { name, inText, customs, transitTimes, pastDeliveries } = location;
    const folder = location.kind === "Country" ? "countries" : "regions";
    const url = `${SITE}/${folder}/${location.slug}`;

    return (
        <>
            <JsonLd
                id="webpage-schema"
                data={{
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    "@id": `${url}#webpage`,
                    name: location.metaTitle,
                    description: location.metaDescription,
                    url,
                    inLanguage: "en",
                    isPartOf: { "@id": `${SITE}/#website` },
                    about: { "@id": `${url}#service` },
                }}
            />

            <JsonLd
                id="breadcrumb-schema"
                data={{
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
                        { "@type": "ListItem", position: 2, name, item: url },
                    ],
                }}
            />

            <JsonLd
                id="service-schema"
                data={{
                    "@context": "https://schema.org",
                    "@type": "Service",
                    "@id": `${url}#service`,
                    serviceType: `Marine spare parts supply in ${inText}`,
                    provider: { "@id": `${SITE}/#organization` },
                    areaServed: {
                        "@type": location.kind === "Country" ? "Country" : "Place",
                        name,
                    },
                    url,
                }}
            />

            <JsonLd
                id="faq-schema"
                data={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: location.faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: { "@type": "Answer", text: faq.answer },
                    })),
                }}
            />

            <CountryHero
                country={name}
                title={location.hero.title}
                description={location.hero.description}
            />

            <div className="mx-auto max-w-5xl space-y-20 px-6 pt-20">
                <Section title={`Getting ship spares to ${inText}`}>
                    <div className="mt-6 max-w-3xl space-y-5 text-lg leading-8 text-neutral-700">
                        {location.overview.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </Section>

                <Section title="Where to take delivery">
                    <DataTable
                        caption={`Delivery advice for ${inText}`}
                        columns={["Your situation", "What works best"]}
                        rows={location.delivery.map((row) => [row.situation, row.advice])}
                    />
                </Section>

                {transitTimes && transitTimes.length > 0 && (
                    <Section title={`Shipping times to ${inText}`}>
                        <DataTable
                            caption={`Shipping times to ${inText}`}
                            columns={["Route", "Usual time"]}
                            rows={transitTimes.map((row) => [row.route, row.time])}
                        />
                    </Section>
                )}

                <Section title={`Customs notes for ${inText}`}>
                    <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-6 text-lg leading-8 text-neutral-700">
                        {customs.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>

                    <p className="mt-6 max-w-3xl text-sm leading-6 text-neutral-600">
                        Checked December 2026. Rules change, so confirm with your agent or broker.
                        {customs.sources.length > 0 && " Sources: "}
                        {customs.sources.map((source, index) => (
                            <span key={source.href}>
                                {index > 0 && "; "}
                                <a href={source.href} className={linkStyle}>
                                    {source.label}
                                </a>
                            </span>
                        ))}
                    </p>
                </Section>

                <Section title={`Ports in ${inText}`}>
                    <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                        {location.ports.map((port) => (
                            <div key={port.name} className="border-t border-neutral-200 pt-4">
                                <dt className="font-semibold">{port.name}</dt>
                                <dd className="mt-1 leading-7 text-neutral-700">
                                    {port.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Section>

                {pastDeliveries && pastDeliveries.length > 0 && (
                    <Section title={`Recent deliveries to ${inText}`}>
                        <DataTable
                            caption={`Recent deliveries to ${inText}`}
                            columns={["Port", "Parts", "Date"]}
                            rows={pastDeliveries.map((row) => [row.port, row.parts, row.date])}
                        />
                    </Section>
                )}

                <Section title={`Parts often needed in ${inText}`}>
                    <ul className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                        {location.parts.map((part) => (
                            <li key={part.href} className="py-5">
                                <Link href={part.href} className={linkStyle}>
                                    {part.label}
                                </Link>
                                <p className="mt-1 leading-7 text-neutral-700">{part.reason}</p>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 text-neutral-700">
                        See all{" "}
                        <Link href="/categories/engine-parts" className={linkStyle}>
                            engine parts
                        </Link>{" "}
                        and{" "}
                        <Link href="/categories/machinery" className={linkStyle}>
                            ship machinery
                        </Link>
                        , or delivery to{" "}
                        {location.related.map((link, index) => (
                            <span key={link.href}>
                                {index > 0 && ", "}
                                <Link href={link.href} className={linkStyle}>
                                    {link.label}
                                </Link>
                            </span>
                        ))}
                        .
                    </p>
                </Section>
            </div>

            <CountryFAQ country={inText} faqs={location.faqs} />

            <CountryRFQ country={name} />
        </>
    );
}
