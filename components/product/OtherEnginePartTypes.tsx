import { getEquipmentName } from "@/lib/product/content";
import type { Product } from "@/lib/product/types";
import { getPartTypesByEngineModel } from "@/sanity/lib/getPartTypesByEngineModel";
import RelatedLinks from "./RelatedLinks";

type PartType = NonNullable<Product["partType"]>;

export default async function OtherEnginePartTypes({ product }: { product: Product }) {
    const { engineModel } = product;

    if (!engineModel) return null;

    const partTypes: (PartType | null)[] = await getPartTypesByEngineModel(
        engineModel.slug.current
    );

    const modelHref = `/categories/engine-parts/${engineModel.brand.slug.current}/${engineModel.slug.current}`;

    return (
        <RelatedLinks
            title={`Other ${getEquipmentName(product)} parts`}
            links={partTypes
                .filter((part): part is PartType => Boolean(part) && part?._id !== product.partType?._id)
                .map((part) => ({
                    label: part.title,
                    href: `${modelHref}/${part.slug.current}`,
                }))}
        />
    );
}
