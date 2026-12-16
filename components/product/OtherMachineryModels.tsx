import { joinBrandAndType } from "@/lib/seo";
import type { Product } from "@/lib/product/types";
import { getMachineryModelsByBrand } from "@/sanity/lib/getMachineryModelsByBrand";
import RelatedLinks from "./RelatedLinks";

type Model = NonNullable<Product["machineryModel"]>;

export default async function OtherMachineryModels({ product }: { product: Product }) {
    const { machineryBrand, machineryType } = product;

    if (!machineryBrand || !machineryType) return null;

    const models: Model[] = await getMachineryModelsByBrand(machineryBrand._id);

    const brandHref = `/categories/machinery/${machineryType.slug.current}/${machineryBrand.slug.current}`;

    const title =
        machineryBrand.name.toUpperCase() === "DEFAULT"
            ? machineryType.title
            : joinBrandAndType(machineryBrand.name, machineryType.title);

    return (
        <RelatedLinks
            title={`More ${title}`}
            links={models
                .filter((model) => model._id !== product.machineryModel?._id && model.slug)
                .map((model) => ({
                    label: model.name,
                    href: `${brandHref}/${model.slug.current}`,
                }))}
        />
    );
}
