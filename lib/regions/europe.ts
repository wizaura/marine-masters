import type { Location } from "@/lib/locations/types";

export const europe: Location = {
    slug: "europe",
    name: "Europe",
    inText: "Europe",
    kind: "Region",
    metaTitle: "Marine Spare Parts Supplier in Europe | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts across Europe: Rotterdam, Antwerp, Hamburg, Piraeus, Gothenburg and more, with EU and UK customs notes. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Europe",
        description:
            "Ship engine and machinery spare parts for North Sea, Baltic and Mediterranean ports, inside and outside the EU.",
    },
    overview: [
        "For spare parts, Europe's most important line is the customs border. The EU is one customs area, so parts cleared in Rotterdam can travel by road to Genoa. The UK and Norway are outside it and need their own clearance.",
        "This makes a single EU delivery point useful for a fleet. One import can serve several ships, as long as the parts are cleared properly the first time.",
    ],
    delivery: [
        { situation: "Several ships in EU ports", advice: "Import once, then send parts by road to each port." },
        { situation: "Ship calling at Rotterdam and Felixstowe", advice: "Deliver before or after the Channel, but not split across it." },
        { situation: "Norwegian ferry or offshore vessel", advice: "Clear into Norway directly. It is outside the EU customs union." },
        { situation: "Mediterranean cruise or ferry season", advice: "Book overhauls in winter, when engines are free and yards can plan the work." },
    ],
    customs: {
        points: [
            "The EU end-use procedure allows reduced or zero duty for listed uses, including shipbuilding. It needs an authorisation, an EU-established holder and a guarantee.",
            "The UK has its own relief, called authorised use, for parts fitted to or carried on eligible ships.",
            "The India–EU trade agreement was concluded in January 2026 but was not yet in force when we last checked. Normal EU duty rates still apply to parts of Indian origin.",
        ],
        sources: [
            { label: "European Commission: end-use procedure", href: "https://taxation-customs.ec.europa.eu/customs-4/customs-procedures-import-and-export/what-importation/specific-use_en" },
            { label: "GOV.UK: authorised use for ship work", href: "https://www.gov.uk/guidance/authorised-use-end-use/ship-work" },
        ],
    },
    ports: [
        { name: "Rotterdam, Netherlands", description: "Europe's largest seaport, with a wide network of marine workshops." },
        { name: "Antwerp-Bruges, Belgium", description: "A container and chemical port on the Scheldt and the North Sea." },
        { name: "Hamburg, Germany", description: "A large container port on the River Elbe." },
        { name: "Le Havre, France", description: "A major Channel container port." },
        { name: "Gothenburg, Sweden", description: "Scandinavia's largest port." },
        { name: "Oslo, Norway", description: "The Norwegian capital's port for ferries and cargo." },
        { name: "Valencia, Spain", description: "A leading Mediterranean container port." },
        { name: "Genoa, Italy", description: "A cargo, cruise and ship repair port in north-west Italy." },
        { name: "Piraeus, Greece", description: "The main port and shipping centre of Greece." },
    ],
    parts: [
        { label: "Bergen engine parts", href: "/categories/engine-parts/bergen", reason: "Bergen engines are Norwegian-built and common on ferries and offshore vessels." },
        { label: "Wärtsilä engine parts", href: "/categories/engine-parts/wartsila", reason: "Wärtsilä four-stroke engines power many European ferries and cruise ships." },
        { label: "Marine pump parts", href: "/categories/machinery/pumps", reason: "DESMI, Allweiler, Grundfos and KSB are European pump makers." },
        { label: "Oil purifier parts", href: "/categories/machinery/oil-purifier", reason: "Alfa Laval and GEA Westfalia separators are fitted across the fleet." },
    ],
    faqs: [
        { question: "Can one delivery serve ships in several EU countries?", answer: "Yes. Once parts are cleared into free circulation in one EU country, they can normally move to another without a second import. This does not include the UK or Norway." },
        { question: "Does the India–EU trade agreement reduce duty on ship spares?", answer: "Not yet, as far as we know. It was concluded in January 2026 but had not come into force when we last checked in December 2026. Ask your customs broker for the current position." },
        { question: "Do you deliver to Norway and the UK?", answer: "Yes. Both are outside the EU customs union, so parts need separate clearance. Tell us the importer's name and registration number early." },
    ],
    related: [
        { label: "Germany", href: "/countries/germany" },
        { label: "Greece", href: "/countries/greece" },
        { label: "United Kingdom", href: "/countries/uk" },
    ],
};
