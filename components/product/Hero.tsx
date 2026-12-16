import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { getSpecifications } from "@/lib/product/content";
import type { Product } from "@/lib/product/types";

const KEY_FACTS = ["Part number", "Part numbers", "Condition", "Availability", "Lead time"];

function getBreadcrumbs(product: Product) {
    if (product.engineModel) {
        const { brand, name, slug } = product.engineModel;
        const brandHref = `/categories/engine-parts/${brand.slug.current}`;

        return [
            { label: "Engine Parts", href: "/categories/engine-parts" },
            { label: brand.name, href: brandHref },
            { label: name, href: `${brandHref}/${slug.current}` },
        ];
    }

    const typeHref = `/categories/machinery/${product.machineryType?.slug.current}`;

    return [
        { label: "Machinery", href: "/categories/machinery" },
        { label: product.machineryType?.title ?? "", href: typeHref },
        {
            label: product.machineryBrand?.name ?? "",
            href: `${typeHref}/${product.machineryBrand?.slug.current}`,
        },
    ].filter((item) => item.label && item.label.toUpperCase() !== "DEFAULT");
}

export default function ProductHero({
    product,
    answer,
}: {
    product: Product;
    answer: string;
}) {
    const keyFacts = getSpecifications(product).filter((row) =>
        KEY_FACTS.includes(row.label)
    );

    return (
        <section className="p-3">
            <div className="relative flex min-h-[60vh] items-end overflow-hidden rounded-[48px] bg-slate-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.28),transparent_60%)]" />

                <div
                    className={`relative grid w-full items-end gap-10 px-6 pb-12 pt-32 sm:px-8 lg:px-16 lg:pb-16 ${
                        product.image ? "lg:grid-cols-[1.4fr_1fr]" : ""
                    }`}
                >
                    <div>
                        <nav aria-label="Breadcrumb">
                            <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-white/70">
                                {getBreadcrumbs(product).map((item, index) => (
                                    <li key={item.href} className="flex gap-2">
                                        {index > 0 && <span aria-hidden="true">/</span>}
                                        <Link
                                            href={item.href}
                                            className="underline-offset-4 hover:text-white hover:underline"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </nav>

                        <h1 className="mt-5 max-w-5xl text-4xl font-bold leading-tight text-white md:text-6xl">
                            {product.title}
                        </h1>

                        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90">
                            {answer}
                        </p>

                        {keyFacts.length > 0 && (
                            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                                {keyFacts.map((fact) => (
                                    <div key={fact.label}>
                                        <dt className="text-sm text-white/60">{fact.label}</dt>
                                        <dd className="mt-1 font-semibold text-white">{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}

                        <a
                            href="#rfq"
                            className="mt-8 inline-flex rounded-full bg-orange-400 px-8 py-4 font-semibold text-slate-950 transition hover:bg-orange-300"
                        >
                            Request a quote
                        </a>
                    </div>

                    {product.image && (
                        <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-white">
                            <Image
                                src={urlFor(product.image).width(1200).url()}
                                alt={product.title}
                                fill
                                priority
                                sizes="(min-width: 1024px) 40vw, 100vw"
                                className="object-contain"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
