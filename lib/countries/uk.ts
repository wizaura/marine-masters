import type { Location } from "@/lib/locations/types";

export const uk: Location = {
    slug: "uk",
    name: "United Kingdom",
    inText: "the UK",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in UK | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in the UK: Southampton, Felixstowe, Immingham, Tyne and more, with UK duty relief for ship work explained. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in UK",
        description:
            "Engine and machinery spare parts for cargo ships, ferries, offshore vessels and workboats around the UK coast.",
    },
    overview: [
        "The UK left the EU customs system, so spares delivered here are cleared separately from those sent to Rotterdam or Antwerp. If your ship calls at both, choosing the right port can save a second customs entry.",
        "UK demand is mixed: container ships in the south, bulk and ro-ro on the Humber, ferries at Dover, and offshore energy vessels in the North Sea. Each has a different window for delivery.",
    ],
    delivery: [
        { situation: "Container ship at Felixstowe or Southampton", advice: "Book around the berth window and allow time for port security checks." },
        { situation: "Ferry on a fixed route", advice: "Deliver to the operator's engineering store, so parts are ready for the overnight stop." },
        { situation: "North Sea offshore vessel", advice: "Send parts to the base port, such as Aberdeen or the Tyne, before the crew change." },
        { situation: "Ship calling at the UK and the EU", advice: "Pick one side for delivery. Moving spares across the Channel afterwards means another customs process." },
    ],
    customs: {
        points: [
            "UK authorised use relief can remove customs duty on goods that will be fitted to eligible ships, including spares kept on board for future repairs.",
            "You must be established in the UK and authorised to use it. For spares, the relief is complete once the parts are received on board.",
            "VAT has its own rules. Some parts for qualifying ships can be relieved, but a duty relief does not cover VAT automatically.",
            "The India–UK trade agreement (CETA) came into force on 15 July 2026. Parts of Indian origin may qualify for a lower duty with proof of origin.",
        ],
        sources: [
            { label: "GOV.UK: authorised use for ship work", href: "https://www.gov.uk/guidance/authorised-use-end-use/ship-work" },
            { label: "India Briefing: trade agreement tracker", href: "https://www.india-briefing.com/news/india-fta-tracker-2026-updates-42864.html/" },
        ],
    },
    ports: [
        { name: "Southampton", description: "A deep-water port on the south coast for cruise ships, containers and car carriers." },
        { name: "Felixstowe", description: "The UK's busiest container port, on the Suffolk coast." },
        { name: "London", description: "Terminals along the Thames, including Tilbury and London Gateway." },
        { name: "Immingham", description: "A large bulk, energy and ro-ro port on the Humber." },
        { name: "Hull", description: "A Humber port with ferry services, general cargo and offshore wind work." },
        { name: "Liverpool", description: "The main container port on the west coast, with links to Ireland." },
        { name: "Tyne", description: "A north-east port with an engineering history and offshore energy work." },
        { name: "Dover", description: "The busiest ferry port for crossings to France." },
    ],
    parts: [
        { label: "Bergen engine parts", href: "/categories/engine-parts/bergen", reason: "Bergen engines are found on ferries and offshore vessels in northern Europe." },
        { label: "Wärtsilä engine parts", href: "/categories/engine-parts/wartsila", reason: "Wärtsilä four-stroke engines are common on ferries and offshore ships." },
        { label: "Azimuth thruster parts", href: "/categories/machinery/azimuth-thrusters", reason: "Offshore vessels and ferries depend on thrusters for manoeuvring." },
        { label: "Governor parts", href: "/categories/machinery/governor", reason: "Regulateurs Europa governors have British roots and are still in service on many engines." },
    ],
    faqs: [
        { question: "Is there duty relief on ship spares imported into the UK?", answer: "Yes, authorised use can relieve customs duty on parts for eligible ships, including spares carried for later use. You need to be established in the UK and hold an authorisation from HMRC." },
        { question: "Does the India–UK trade deal apply to ship spares?", answer: "It can apply to parts that count as Indian origin under the agreement, with proof of origin. A part made in Japan or Germany does not qualify because it ships from India." },
        { question: "Can you deliver to offshore support vessels?", answer: "Yes. Send the base port, crew change date and any weight limit. Parts should reach the operator's store before the vessel returns." },
        { question: "Should I take delivery in the UK or the Netherlands?", answer: "Choose the port where the ship stays longer and where your importer is set up. The two are separate customs areas, so moving parts between them later adds paperwork." },
    ],
    related: [
        { label: "Europe", href: "/regions/europe" },
        { label: "Germany", href: "/countries/germany" },
        { label: "Greece", href: "/countries/greece" },
    ],
};
