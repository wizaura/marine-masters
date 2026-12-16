import type { Faq } from "@/lib/product/content";
import type { Product } from "@/lib/product/types";
import ProductCompatibility from "./Compatibility";
import ConditionGuide from "./ConditionGuide";
import ProductFAQ from "./FAQ";
import ProductMaintenance from "./Maintenance";
import OtherEnginePartTypes from "./OtherEnginePartTypes";
import OtherMachineryModels from "./OtherMachineryModels";
import ProductOverview from "./Overview";
import ProductRFQ from "./RFQ";
import ProductSpecifications from "./Specifications";

export default function ProductDetails({
    product,
    faqs,
}: {
    product: Product;
    faqs: Faq[];
}) {
    return (
        <div className="bg-white px-5 py-16 sm:px-8 lg:py-20">
            <div className="mx-auto grid max-w-8xl gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                <div className="min-w-0 space-y-16">
                    <ProductSpecifications product={product} />
                    <ProductCompatibility product={product} />
                    <ProductOverview product={product} />
                    <ProductMaintenance product={product} />
                    <ConditionGuide />
                    <ProductFAQ faqs={faqs} />
                    <OtherEnginePartTypes product={product} />
                    <OtherMachineryModels product={product} />
                </div>

                <div id="rfq" className="scroll-mt-28">
                    <div className="lg:sticky lg:top-28">
                        <ProductRFQ product={product} />
                    </div>
                </div>
            </div>
        </div>
    );
}
