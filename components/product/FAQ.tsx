import type { Faq } from "@/lib/product/content";
import Section from "./Section";

export default function ProductFAQ({ faqs }: { faqs: Faq[] }) {
    return (
        <Section title="Questions buyers ask">
            <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                {faqs.map((faq) => (
                    <div key={faq.question} className="py-6">
                        <h3 className="text-lg font-semibold">{faq.question}</h3>
                        <p className="mt-2 leading-7 text-neutral-700">{faq.answer}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}
