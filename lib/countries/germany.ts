import type { Location } from "@/lib/locations/types";

export const germany: Location = {
    slug: "germany",
    name: "Germany",
    inText: "Germany",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in Germany | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in Germany: Hamburg, Bremerhaven, Kiel, Rostock and more, with EU duty relief and customs notes. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Germany",
        description:
            "Spare parts for seagoing ships, ferries and offshore wind vessels on Germany's North Sea and Baltic coasts, and for fleets managed from Hamburg.",
    },
    overview: [
        "Germany's ports sit on two seas joined by the Kiel Canal. A ship can be in Hamburg one day and the Baltic the next, so it helps to plan delivery around the canal transit as well as the port call.",
        "The country is also home to well-known four-stroke engine makers. MAN's marine engine business, renamed Everllence in 2025, is based in Augsburg, and MaK engines were developed in Kiel. Their engines power ships far beyond Germany.",
    ],
    delivery: [
        { situation: "Container ship in Hamburg", advice: "The port lies well up the River Elbe. Share the terminal and berth time, as stays are planned closely." },
        { situation: "Passing through the Kiel Canal", advice: "Ask your agent about delivery at the Brunsbüttel or Kiel-Holtenau locks. Only small packages are practical." },
        { situation: "Offshore wind vessel", advice: "Deliver to the operator's base in Cuxhaven, Emden or another service port before the next crew change." },
        { situation: "Fleet managed from Germany, ship elsewhere", advice: "Invoice the German office and ship directly to the vessel's next port." },
    ],
    customs: {
        points: [
            "Parts arriving from outside the EU normally need an import declaration. EU rules allow a lower or zero duty rate under the end-use procedure for listed purposes such as shipbuilding.",
            "End-use needs an authorisation. The holder must be established in the EU and provide a guarantee, so it suits yards and regular importers more than one-off buyers.",
            "German rules on ship's supplies apply to ships that can show they are sailing to a foreign port or beyond the coastal area. Ask your agent whether your spares can be handled this way.",
        ],
        sources: [
            { label: "European Commission: end-use procedure", href: "https://taxation-customs.ec.europa.eu/customs-4/customs-procedures-import-and-export/what-importation/specific-use_en" },
            { label: "German Customs Ordinance, section 27", href: "https://www.gesetze-im-internet.de/zollv/__27.html" },
        ],
    },
    ports: [
        { name: "Hamburg", description: "Germany's largest seaport, with container terminals, repair yards and many ship managers." },
        { name: "Bremerhaven", description: "A North Sea port known for containers, car carriers and ship repair." },
        { name: "Wilhelmshaven", description: "A deep-water port with a container terminal, energy imports and a naval base." },
        { name: "Kiel", description: "A Baltic ferry and cruise port at the eastern end of the Kiel Canal." },
        { name: "Rostock", description: "A Baltic port for ferries, bulk cargo and offshore industry." },
        { name: "Lübeck-Travemünde", description: "A ro-ro port linking Germany with Scandinavia and the Baltic states." },
        { name: "Cuxhaven", description: "A port at the mouth of the Elbe that handles offshore wind components." },
        { name: "Emden", description: "A car export port near the Dutch border, also serving offshore wind." },
    ],
    parts: [
        { label: "MAN B&W four-stroke parts", href: "/categories/engine-parts/man-bw-4-stroke", reason: "MAN four-stroke parts for propulsion and auxiliary engines, from older L23/30 to larger V-engines." },
        { label: "Turbocharger parts", href: "/categories/machinery/turbocharger", reason: "KBB and MAN turbochargers are German-made and widely fitted on four-stroke engines." },
        { label: "Marine pump parts", href: "/categories/machinery/pumps", reason: "Allweiler and KSB are German pump makers found on many ships." },
        { label: "Oil purifier parts", href: "/categories/machinery/oil-purifier", reason: "GEA Westfalia separators are a common choice for fuel and lube oil." },
    ],
    faqs: [
        { question: "Is there duty relief for ship parts imported into Germany?", answer: "There can be. The EU end-use procedure allows a reduced or zero duty rate for listed uses such as shipbuilding. It needs an authorisation, an EU-based holder and a guarantee." },
        { question: "Can you deliver to a ship in the Kiel Canal?", answer: "Small packages can sometimes be handed over at the locks through the ship's agent. Larger parts should go to Hamburg, Kiel or the next port." },
        { question: "Do you supply parts for German marine equipment?", answer: "Yes. We source parts for MAN four-stroke engines, KBB turbochargers, Allweiler and KSB pumps, Heinzmann governors and GEA Westfalia separators." },
        { question: "We manage ships from Hamburg. Can you deliver elsewhere?", answer: "Yes. Send one request with each ship's name, next port and ETA. We can quote separate deliveries on one enquiry." },
    ],
    related: [
        { label: "Europe", href: "/regions/europe" },
        { label: "United Kingdom", href: "/countries/uk" },
        { label: "Greece", href: "/countries/greece" },
    ],
};
