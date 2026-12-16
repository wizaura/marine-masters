export type Link = { label: string; href: string };

export type Location = {
    slug: string;
    name: string;
    /** How the name reads inside a sentence, e.g. "the UAE". */
    inText: string;
    kind: "Country" | "Region";
    metaTitle: string;
    metaDescription: string;
    hero: { title: string; description: string };
    overview: string[];
    /** Where to send parts, by situation. */
    delivery: { situation: string; advice: string }[];
    customs: { points: string[]; sources: Link[] };
    ports: { name: string; description: string }[];
    parts: (Link & { reason: string })[];
    faqs: { question: string; answer: string }[];
    related: Link[];
    /** Real figures only. The section stays hidden until these are filled in. */
    transitTimes?: { route: string; time: string }[];
    /** Real, completed orders only. Hidden until filled in. */
    pastDeliveries?: { date: string; port: string; parts: string }[];
};
