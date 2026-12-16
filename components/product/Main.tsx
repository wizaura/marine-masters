import type { Product } from "@/lib/product/types";
import type { Faq } from "@/lib/product/content";
import ProductHero from "./Hero";
import ProductDetails from "./Details";

export default function ProductPage({
    product,
    answer,
    faqs,
}: {
    product: Product;
    answer: string;
    faqs: Faq[];
}) {
    return (
        <>
            <ProductHero product={product} answer={answer} />

            <ProductDetails product={product} faqs={faqs} />
        </>
    );
}
