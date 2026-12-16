import type { Location } from "@/lib/locations/types";

export const usa: Location = {
    slug: "usa",
    name: "United States",
    inText: "the USA",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in USA | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in the USA: Houston, Los Angeles, New York, New Orleans and more, with US customs rules for ship parts. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in USA",
        description:
            "Ship engine and machinery spare parts for foreign ships calling at US ports and for US-flag fleets on the Atlantic, Gulf and Pacific coasts.",
    },
    overview: [
        "US customs law looks at the ship's flag and trade, not just the parts. A foreign ship in international trade and a US-flag ship can face very different rules for the same cylinder liner.",
        "Distance is the other factor. A ship may call at Houston, then New York, then leave for Europe. Parts that miss the first port need a long domestic trip to catch the second, so share the full schedule.",
    ],
    delivery: [
        { situation: "Foreign-flag ship in international trade", advice: "Give your agent the parts list early, so they can check whether duty-free vessel supply rules apply." },
        { situation: "US-flag ship", advice: "Ask your customs broker about vessel repair duty before parts are bought or fitted abroad." },
        { situation: "Ship on a multi-port schedule", advice: "Share the rotation and pick the port with the longest stay, not always the first one." },
        { situation: "Mississippi River call", advice: "River berths are spread over a long distance. Give the exact terminal, not just New Orleans." },
    ],
    customs: {
        points: [
            "US law (19 U.S.C. 1309) lets certain ships take supplies from bonded warehouses or foreign-trade zones free of duty. It covers supplies and equipment for foreign ships engaged in foreign trade.",
            "US-documented ships are covered by a separate law (19 U.S.C. 1466). It puts a duty on equipment, repair parts and repairs bought abroad, with some exceptions.",
            "US tariff rates have changed often. Ask your broker for the rate on the day of entry instead of using an old invoice.",
        ],
        sources: [
            { label: "19 U.S.C. 1309: supplies for vessels", href: "https://www.law.cornell.edu/uscode/text/19/1309" },
            { label: "19 U.S.C. 1466: foreign repairs of vessels", href: "https://www.law.cornell.edu/uscode/text/19/1466" },
        ],
    },
    ports: [
        { name: "Los Angeles and Long Beach", description: "Neighbouring ports that form the largest container gateway in the country." },
        { name: "Houston", description: "The Gulf Coast's energy and chemical port, with heavy tanker traffic." },
        { name: "New York and New Jersey", description: "The largest container port complex on the East Coast." },
        { name: "Savannah", description: "A fast-growing container port in Georgia, up the Savannah River." },
        { name: "Charleston", description: "A deep-water container and vehicle port in South Carolina." },
        { name: "New Orleans and the lower Mississippi", description: "River terminals that load grain, coal and oil products for export." },
        { name: "Seattle", description: "A Pacific Northwest port and a base for Alaska fishing fleets and ferries." },
    ],
    parts: [
        { label: "MAN B&W two-stroke parts", href: "/categories/engine-parts/man-bw-2-stroke", reason: "Tankers, bulk carriers and container ships calling at US ports mainly use two-stroke engines." },
        { label: "Deck crane parts", href: "/categories/machinery/cranes", reason: "Bulk carriers on the Mississippi often rely on their own deck cranes." },
        { label: "Ballast water treatment parts", href: "/categories/machinery/ballast-water-treatment-systems", reason: "Ballast water rules are strictly checked in US waters, so system faults can delay a ship." },
        { label: "Marine hydraulic parts", href: "/categories/machinery/hydraulics", reason: "Hatch covers, winches and cranes all depend on sound hydraulic parts." },
    ],
    faqs: [
        { question: "Are ship spare parts duty-free in the USA?", answer: "Sometimes. Foreign ships in foreign trade may be able to take supplies and equipment free of duty from bonded storage under 19 U.S.C. 1309. The rules are specific, so a customs broker should confirm each case." },
        { question: "What is US vessel repair duty?", answer: "It is a duty under 19 U.S.C. 1466 on equipment, repair parts and repairs bought abroad for US-documented ships. It is declared when the ship first returns to a US port. Some exceptions apply, including certain work by the ship's own crew." },
        { question: "Which US port should I choose for delivery?", answer: "Choose the port with the longest stay and the best links to an international airport. Share your full port schedule so there is a fallback if the ship is delayed." },
        { question: "Can you deliver to river terminals in Louisiana?", answer: "Yes, through your agent. Give the terminal name and river mile if you have it, because berths are spread along a long stretch of the Mississippi." },
    ],
    related: [
        { label: "North America", href: "/regions/north-america" },
        { label: "United Kingdom", href: "/countries/uk" },
        { label: "Japan", href: "/countries/japan" },
    ],
};
