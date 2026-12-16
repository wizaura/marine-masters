import { PortableText } from "@portabletext/react";
import type { PortableTextBlock, PortableTextComponents } from "@portabletext/react";
import type { Product } from "@/lib/product/types";
import Section from "./Section";

const components: PortableTextComponents = {
    block: {
        h3: ({ children }) => (
            <h3 className="pt-4 text-xl font-semibold text-neutral-950">{children}</h3>
        ),
    },
    list: {
        bullet: ({ children }) => (
            <ul className="list-disc space-y-2 pl-6">{children}</ul>
        ),
    },
};

export default function ProductOverview({ product }: { product: Product }) {
    if (!Array.isArray(product.description) || !product.description.length) return null;

    return (
        <Section title={`About the ${product.title}`}>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-8 text-neutral-700">
                <PortableText
                    value={product.description as PortableTextBlock[]}
                    components={components}
                />
            </div>
        </Section>
    );
}
