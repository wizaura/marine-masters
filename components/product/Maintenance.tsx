import type { Product } from "@/lib/product/types";
import DataTable from "./DataTable";
import Section from "./Section";

export default function ProductMaintenance({ product }: { product: Product }) {
    if (!product.maintenance?.length) return null;

    return (
        <Section title="Service intervals">
            <DataTable
                caption={`Service intervals for the ${product.title}`}
                columns={["Task", "Interval", "Source"]}
                rows={product.maintenance.map((item) => [
                    item.task,
                    item.interval,
                    item.source ?? "Check the maker's manual",
                ])}
            />
        </Section>
    );
}
