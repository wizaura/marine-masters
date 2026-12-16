import type { Location } from "@/lib/locations/types";

export const greece: Location = {
    slug: "greece",
    name: "Greece",
    inText: "Greece",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in Greece | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for Greek shipping: delivery to Piraeus, Perama, Elefsina and the islands, or to Greek-managed fleets worldwide. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Greece",
        description:
            "Spare parts for Greek-managed fleets, island ferries and ships repairing around Piraeus, with delivery to Greece or to the ship's next port.",
    },
    overview: [
        "Greek companies control one of the largest merchant fleets in the world, and most are run from Athens and Piraeus. The buyer is in Greece, but the ship is often in Asia or the Americas, so the delivery address changes with every order.",
        "Local demand is different. Ferries run hard through the summer and do most of their repairs in winter, while the yards and workshops around Perama, Salamina and Elefsina work all year.",
    ],
    delivery: [
        { situation: "Order placed in Piraeus, ship abroad", advice: "Keep the purchase order in Greece and deliver to the ship's agent at the next port." },
        { situation: "Repair at Perama or Elefsina", advice: "Deliver to the yard or workshop, and name the person who will receive the goods." },
        { situation: "Island ferry", advice: "Send parts to Piraeus, Rafina or Lavrio, where the ferry returns, rather than to an island." },
        { situation: "Winter ferry overhaul", advice: "Order early in the autumn. Many ferries are repaired in the same months, so workshops are busy." },
    ],
    customs: {
        points: [
            "Parts from outside the EU need customs clearance, unless they move under a transit procedure to a ship or another destination.",
            "The EU end-use procedure can reduce duty for listed uses such as shipbuilding. It needs an authorisation held by a company established in the EU.",
            "Greece has specific customs procedures for supplying vessels, set by ministerial decision. Ask your customs broker which one fits your ship's flag and voyage.",
        ],
        sources: [
            { label: "European Commission: end-use procedure", href: "https://taxation-customs.ec.europa.eu/customs-4/customs-procedures-import-and-export/what-importation/specific-use_en" },
            { label: "AADE: supplying fishing and other vessels", href: "https://www.aade.gr/en/customs/customs-services-citizens/supplying-fishing-and-other-vessels" },
        ],
    },
    ports: [
        { name: "Piraeus", description: "Greece's main port for containers, ferries and cruise ships, and the centre of its shipping business." },
        { name: "Perama", description: "A ship repair zone next to Piraeus with many specialist workshops." },
        { name: "Elefsina", description: "A bay west of Athens with shipyards, oil terminals and lay-up berths." },
        { name: "Thessaloniki", description: "The main port of northern Greece and a gateway to the Balkans." },
        { name: "Patras", description: "A ferry port with routes to Italy." },
        { name: "Heraklion", description: "Crete's main port for ferries, cruise ships and cargo." },
        { name: "Volos", description: "A cargo and ferry port in central Greece." },
        { name: "Alexandroupolis", description: "A north-eastern port of growing importance for energy and transport." },
        { name: "Lavrio", description: "A port south-east of Athens for ferries and yachts." },
    ],
    parts: [
        { label: "MAN B&W two-stroke parts", href: "/categories/engine-parts/man-bw-2-stroke", reason: "Greek-managed tankers and bulk carriers mostly use large two-stroke main engines." },
        { label: "Wärtsilä engine parts", href: "/categories/engine-parts/wartsila", reason: "Wärtsilä four-stroke engines are common on ferries and as generators." },
        { label: "Sulzer engine parts", href: "/categories/engine-parts/sulzer", reason: "Older ships in managed fleets may still run Sulzer engines." },
        { label: "Ballast water treatment parts", href: "/categories/machinery/ballast-water-treatment-systems", reason: "Fleets on many trade routes need working ballast water treatment systems." },
    ],
    faqs: [
        { question: "Can a Greek ship manager order parts for a ship in another country?", answer: "Yes, and this is common. Send the ship's name, next port, ETA and agent. The invoice can go to your office in Greece while the parts go to the ship." },
        { question: "Can you deliver to workshops in Perama?", answer: "Yes. Give the workshop's name and address, the ship's name and the person receiving the goods, because one street can hold many workshops." },
        { question: "When should ferry operators order winter overhaul parts?", answer: "Start in late summer with long-lead items such as liners, pistons and crankshafts. Seals and gaskets can be added once the engine has been inspected." },
        { question: "Do you quote for several ships at once?", answer: "Yes. One spreadsheet with ship name, engine type, part number, quantity and delivery port works well for fleet orders." },
    ],
    related: [
        { label: "Europe", href: "/regions/europe" },
        { label: "Germany", href: "/countries/germany" },
        { label: "United Arab Emirates", href: "/countries/uae" },
    ],
};
