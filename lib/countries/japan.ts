import type { Location } from "@/lib/locations/types";

export const japan: Location = {
    slug: "japan",
    name: "Japan",
    inText: "Japan",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in Japan | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in Japan: Yokohama, Nagoya, Kobe, Imabari and more. Yanmar, Daihatsu and Mitsubishi engine parts. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Japan",
        description:
            "Spare parts for Japanese-built engines and machinery, delivered to ships and yards in Japan or to Japanese-built ships anywhere in the world.",
    },
    overview: [
        "Japan matters twice in ship spares. It is a busy place for ships to call and dock, and it is where many of the world's marine engines, purifiers and pumps were designed.",
        "That means buyers often ask for Japanese-brand parts even when the ship is nowhere near Japan. If your ship is Japanese-built, tell us the yard and hull number as well as the engine type, because equipment fitted at the yard can differ from the standard model.",
    ],
    delivery: [
        { situation: "Calling at Tokyo Bay", advice: "Use the exact port. Tokyo, Yokohama, Kawasaki and Chiba are separate ports around the same bay." },
        { situation: "Docking in the Seto Inland Sea", advice: "Send parts to the yard in Imabari, Hiroshima or nearby, and check whether it accepts deliveries on weekends and holidays." },
        { situation: "Coastal ship in domestic trade", advice: "Parts are imported normally, with the operator or its agent as importer." },
        { situation: "Japanese-built ship elsewhere", advice: "Ship straight to the next port. There is no need to route the parts through Japan." },
    ],
    customs: {
        points: [
            "Foreign goods loaded as ship's stores on a ship trading overseas need customs approval before they leave the customs area.",
            "The ship's master or a ship chandler can make that declaration. Customs looks at whether the type and quantity suit the ship and voyage.",
            "The legal definition of ship's stores lists fuel, food, rope and similar goods, not engine spares by name. Ask your agent how your parts should be declared.",
            "The India–Japan trade agreement (CEPA) has been in force since 2011 and can lower duty on parts of Indian origin that meet its rules.",
        ],
        sources: [
            { label: "Japan Customs: loading ship's stores of foreign goods", href: "https://www.customs.go.jp/english/procedures/m49010/cn.htm" },
            { label: "Japan Customs Act (English translation)", href: "https://www.japaneselawtranslation.go.jp/en/laws/view/3510/en" },
        ],
    },
    ports: [
        { name: "Yokohama", description: "A major international port in Tokyo Bay for container, car and cruise ships." },
        { name: "Tokyo", description: "The capital's container port, mainly serving imports for the Kanto area." },
        { name: "Nagoya", description: "Japan's largest port by cargo tonnage, with heavy car and steel exports." },
        { name: "Kobe", description: "A historic trading port and a base for marine equipment companies." },
        { name: "Osaka", description: "Container and ferry port serving the Kansai region." },
        { name: "Hakata, Fukuoka", description: "Kyushu's main container port, close to South Korea." },
        { name: "Hiroshima", description: "A Seto Inland Sea port in an area known for shipbuilding and vehicles." },
        { name: "Imabari", description: "A shipbuilding and ship-owning city, with many yards and marine suppliers." },
    ],
    parts: [
        { label: "Yanmar engine parts", href: "/categories/engine-parts/yanmar", reason: "Yanmar EY, N and M series parts for propulsion and generator engines." },
        { label: "Daihatsu engine parts", href: "/categories/engine-parts/daihatsu", reason: "Daihatsu DK, DL and DS series parts for generator and propulsion engines." },
        { label: "Mitsubishi UE engine parts", href: "/categories/engine-parts/mitsubishi", reason: "Mitsubishi UEC two-stroke parts for main engines." },
        { label: "Fresh water generator parts", href: "/categories/machinery/fresh-water-generators", reason: "Sasakura fresh water generators are often found on Japanese-built ships." },
    ],
    faqs: [
        { question: "Which Japanese engine brands do you supply parts for?", answer: "We source parts for Yanmar, Daihatsu and Mitsubishi UE engines, as well as machinery from makers such as Shinko, Sasakura, IHI and Tanabe." },
        { question: "Can I order Japanese engine parts for a ship outside Japan?", answer: "Yes. Most Japanese-built ships trade worldwide, so we quote delivery to the port where the ship will be, not only to Japan." },
        { question: "How are ship spares cleared for a foreign ship in Japan?", answer: "Loading foreign goods as ship's stores needs customs approval before the goods leave the customs area. Engine spares are not named in the legal definition, so your agent should confirm the correct declaration." },
        { question: "What helps identify parts for an older Japanese engine?", answer: "Send the engine nameplate, the builder's yard and hull number, and a photo of the part with any stamped numbers. Makers sometimes replace old part numbers with new ones." },
    ],
    related: [
        { label: "Asia Pacific", href: "/regions/asia-pacific" },
        { label: "Singapore", href: "/countries/singapore" },
        { label: "Indonesia", href: "/countries/indonesia" },
    ],
};
