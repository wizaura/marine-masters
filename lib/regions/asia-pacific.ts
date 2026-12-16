import type { Location } from "@/lib/locations/types";

export const asiaPacific: Location = {
    slug: "asia-pacific",
    name: "Asia Pacific",
    inText: "Asia Pacific",
    kind: "Region",
    metaTitle: "Marine Spare Parts Supplier in Asia Pacific | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts across Asia Pacific: Singapore, Japan, Indonesia, China, South Korea, Malaysia and Australia. Docking and port delivery. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Asia Pacific",
        description:
            "Spare parts for ships docking, loading or bunkering between Singapore, North-East Asia and Australia.",
    },
    overview: [
        "Most of the world's large ships are built and dry-docked in Asia Pacific. Orders here often follow a docking plan, with the parts list written months ahead and changes added once the engine is opened.",
        "The rest are fast calls at very large container and bulk ports. For those, an accurate berth time is worth more than a low freight rate.",
    ],
    delivery: [
        { situation: "Dry docking in China or South Korea", advice: "Ask the yard whether owner-supplied parts can enter under its own bonded arrangement, then use its address format exactly." },
        { situation: "Passing through the Strait of Malacca", advice: "Singapore, Port Klang and Tanjung Pelepas are close together. Pick the one where the ship actually stops." },
        { situation: "Loading bulk cargo in Australia", advice: "Loading ports can be very remote. Delivery at the discharge port is often simpler." },
        { situation: "Trading between smaller islands", advice: "Use a main hub for import, then a domestic carrier." },
    ],
    customs: {
        points: [
            "There is no single customs area. Each country has its own import rules, so the same parcel may need different documents in each port.",
            "India has goods trade agreements with ASEAN, Singapore, Japan, South Korea and Australia. Each has its own certificate of origin.",
            "Wooden crates generally need heat treatment and an ISPM 15 stamp. Australia checks this closely.",
        ],
        sources: [
            { label: "Singapore Customs: sea stores and ship spares", href: "https://www.customs.gov.sg/doing-business/export-operations/export-procedures/supply-of-air-sea-stores/" },
            { label: "Japan Customs: loading ship's stores of foreign goods", href: "https://www.customs.go.jp/english/procedures/m49010/cn.htm" },
        ],
    },
    ports: [
        { name: "Singapore", description: "Bunkering, repair and transhipment hub." },
        { name: "Shanghai, China", description: "The world's busiest container port." },
        { name: "Ningbo-Zhoushan, China", description: "The largest port by cargo tonnage, with many repair yards nearby." },
        { name: "Busan, South Korea", description: "The main Korean transhipment port, close to large shipyards." },
        { name: "Hong Kong", description: "A container port with a long history of ship management." },
        { name: "Port Klang, Malaysia", description: "The main port for Kuala Lumpur, on the Strait of Malacca." },
        { name: "Tanjung Pelepas, Malaysia", description: "A transhipment port just across the water from Singapore." },
        { name: "Manila, Philippines", description: "The main gateway to the Philippine islands." },
        { name: "Yokohama, Japan", description: "A major Tokyo Bay port." },
        { name: "Melbourne, Australia", description: "Australia's largest container and general cargo port." },
    ],
    parts: [
        { label: "Mitsubishi UE engine parts", href: "/categories/engine-parts/mitsubishi", reason: "Mitsubishi UE engines are mostly fitted on Asian-built ships." },
        { label: "Yanmar engine parts", href: "/categories/engine-parts/yanmar", reason: "Yanmar generator engines are found on ships built across the region." },
        { label: "Turbocharger parts", href: "/categories/machinery/turbocharger", reason: "Mitsubishi MET and IHI turbochargers are often paired with Asian-built engines." },
        { label: "Deck crane parts", href: "/categories/machinery/cranes", reason: "Tsuji, IHI and other deck cranes are common on Asian-built bulk carriers." },
    ],
    faqs: [
        { question: "Can you send parts to a shipyard in China or South Korea?", answer: "Yes. Give the yard's full address, the ship's name and hull number, and the docking dates. Ask the yard how it receives parts supplied by the owner, as this affects the customs entry." },
        { question: "Which hub is best for a ship in the Strait of Malacca?", answer: "The best one is where your ship already plans to stop. Singapore, Port Klang and Tanjung Pelepas are all practical, so a small change in the schedule should not decide it alone." },
        { question: "Do wooden crates need special treatment?", answer: "Many countries require solid wood packing to be heat-treated and marked under ISPM 15. Plywood cases are often an easier choice." },
    ],
    related: [
        { label: "Singapore", href: "/countries/singapore" },
        { label: "Japan", href: "/countries/japan" },
        { label: "Indonesia", href: "/countries/indonesia" },
    ],
};
