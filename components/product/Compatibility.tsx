import { getEquipmentName } from "@/lib/product/content";
import type { Product } from "@/lib/product/types";
import DataTable from "./DataTable";
import Section from "./Section";

export default function ProductCompatibility({ product }: { product: Product }) {
    const equipment = getEquipmentName(product);

    if (!product.compatibility?.length || !equipment) return null;

    return (
        <Section title="Compatible equipment">
            <DataTable
                caption={`Equipment compatible with the ${product.title}`}
                columns={["Equipment", "Note"]}
                rows={[
                    [equipment, "Listed model"],
                    ...product.compatibility.map((item) => [
                        item.equipment,
                        item.note ?? "Confirm the serial number before ordering",
                    ]),
                ]}
            />
        </Section>
    );
}
