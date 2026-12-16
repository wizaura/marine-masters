import type { Location } from "@/lib/locations/types";

export const northAmerica: Location = {
    slug: "north-america",
    name: "North America",
    inText: "North America",
    kind: "Region",
    metaTitle: "Marine Spare Parts Supplier in North America | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in the USA, Canada and Mexico: Gulf, East Coast, West Coast, Great Lakes and St Lawrence ports. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in North America",
        description:
            "Ship engine and machinery spare parts for ships trading on the coasts of the USA, Canada and Mexico, and on the Great Lakes.",
    },
    overview: [
        "North America has three long coasts and an inland sea route. Ships often visit more than one country on a voyage, and a part cleared in Canada is not automatically cleared in the USA.",
        "Season matters as well. The St Lawrence Seaway closes in winter, so Great Lakes ships do their main repairs then and need parts on site before the route opens again.",
    ],
    delivery: [
        { situation: "Great Lakes ship", advice: "Deliver during the winter lay-up, when engines can be opened without losing trading days." },
        { situation: "Ship calling at Vancouver and Seattle", advice: "The ports are close, but they are in different countries. Choose one for customs." },
        { situation: "Gulf of Mexico tanker", advice: "Houston has good air links. Allow for terminal security rules and safety training for drivers." },
        { situation: "Pacific coast of Mexico", advice: "Use a local agent in Manzanillo, as documents are normally handled in Spanish." },
    ],
    customs: {
        points: [
            "The USA, Canada and Mexico each run their own customs. Their shared trade agreement does not give duty-free entry to parts from India, Europe or Asia.",
            "In the USA, separate laws cover supplies for foreign ships (19 U.S.C. 1309) and repair duty on US-documented ships (19 U.S.C. 1466).",
            "US tariff rates have changed often, so check the current rate before each shipment.",
        ],
        sources: [
            { label: "19 U.S.C. 1309: supplies for vessels", href: "https://www.law.cornell.edu/uscode/text/19/1309" },
            { label: "19 U.S.C. 1466: foreign repairs of vessels", href: "https://www.law.cornell.edu/uscode/text/19/1466" },
        ],
    },
    ports: [
        { name: "Los Angeles and Long Beach, USA", description: "The main container gateway for trade with Asia." },
        { name: "Houston, USA", description: "A centre for tankers, chemicals and offshore work." },
        { name: "New York and New Jersey, USA", description: "The largest East Coast container complex." },
        { name: "Savannah, USA", description: "A large container port in the south-east." },
        { name: "Vancouver, Canada", description: "Canada's largest port, exporting grain, coal and containers." },
        { name: "Montreal, Canada", description: "A river port far inland on the St Lawrence." },
        { name: "Halifax, Canada", description: "A deep Atlantic harbour that stays ice-free." },
        { name: "Manzanillo, Mexico", description: "Mexico's busiest container port, on the Pacific coast." },
    ],
    parts: [
        { label: "Sulzer engine parts", href: "/categories/engine-parts/sulzer", reason: "Some older ships still depend on Sulzer engines and need parts sourced with care." },
        { label: "MAN B&W two-stroke parts", href: "/categories/engine-parts/man-bw-2-stroke", reason: "Two-stroke parts for deep-sea ships calling on all three coasts." },
        { label: "Governor parts", href: "/categories/machinery/governor", reason: "Woodward governors are American-made and fitted to many marine engines." },
        { label: "Air compressor parts", href: "/categories/machinery/air-compressors", reason: "Cold winters make reliable starting air more important." },
    ],
    faqs: [
        { question: "Do you supply Great Lakes ships?", answer: "Yes. Plan deliveries around the winter lay-up, and tell us the berth or yard where the ship will stay." },
        { question: "Can I clear parts in Canada for a ship in Seattle?", answer: "They would still need US customs clearance. It is usually simpler to ship directly to the country where the ship will receive them." },
        { question: "What affects duty on ship parts in North America?", answer: "The country of entry, the ship's flag and trade, the part's origin and its tariff code all matter. A customs broker can confirm the rate before dispatch." },
    ],
    related: [
        { label: "United States", href: "/countries/usa" },
        { label: "Europe", href: "/regions/europe" },
        { label: "Asia Pacific", href: "/regions/asia-pacific" },
    ],
};
