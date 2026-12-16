import DataTable from "@/components/product/DataTable";
import ProductFAQ from "@/components/product/FAQ";
import Section from "@/components/product/Section";
import { getEngineContent } from "@/lib/engine/content";

export default function EngineModelDetails({ model }: { model: any }) {
    const content = getEngineContent(model);

    if (!content) return null;

    return (
        <div className="mx-auto max-w-5xl space-y-20 px-8 pb-12">
            <Section title={`${content.engine} engine details`}>
                <DataTable
                    caption={`${content.engine} engine details`}
                    rows={content.details}
                />
            </Section>

            <ProductFAQ faqs={content.faqs} />
        </div>
    );
}
