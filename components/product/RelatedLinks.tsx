import Link from "next/link";
import Section from "./Section";

type Props = {
    title: string;
    links: { label: string; href: string }[];
};

export default function RelatedLinks({ title, links }: Props) {
    if (!links.length) return null;

    return (
        <Section title={title}>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
                {links.map((link) => (
                    <li key={link.href} className="border-b border-neutral-200">
                        <Link
                            href={link.href}
                            className="block py-3 font-medium transition hover:text-orange-700"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
