import { getSpecifications } from "@/lib/product/content";
import type { Product } from "@/lib/product/types";
import DataTable from "./DataTable";
import Section from "./Section";

export default function ProductSpecifications({ product }: { product: Product }) {
    return (
        <Section title={`${product.title} specifications`}>
            <DataTable
                caption={`Specifications of the ${product.title}`}
                rows={getSpecifications(product).map((row) => [row.label, row.value])}
            />
        </Section>
    );
}
