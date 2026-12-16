import type { Location } from "@/lib/locations/types";

export const singapore: Location = {
    slug: "singapore",
    name: "Singapore",
    inText: "Singapore",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in Singapore | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships calling at Singapore: delivery to anchorages, Tuas, Jurong and Sembawang yards, with GST rules for ship spares. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Singapore",
        description:
            "Ship engine and machinery spare parts for vessels at anchor, at the terminals or in a Singapore shipyard, planned around short port stays.",
    },
    overview: [
        "Singapore is one of the busiest places in the world to refuel, repair and supply ships. Port stays are short, and many ships only anchor for bunkers, so the delivery window often matters more than the distance.",
        "The other common case is a planned yard stay in Tuas or Sembawang. Parts for a docking can arrive early and be checked against the work list before the ship is opened up.",
    ],
    delivery: [
        { situation: "At an eastern or western anchorage", advice: "Name the anchorage, not just the port. Parts go out by launch through your agent or launch company." },
        { situation: "At Tuas or Pasir Panjang terminal", advice: "Give the terminal, berth window and agent, because access is arranged per ship." },
        { situation: "In a Tuas or Sembawang shipyard", advice: "Deliver to the yard store with the ship's name, hull number and project manager on each package." },
        { situation: "Passing through without calling", advice: "Parts can be shipped onward to the next port as transhipment cargo." },
    ],
    customs: {
        points: [
            "Singapore Customs does not treat ship spares as sea stores. Spares that will be fitted to a ship while it is in Singapore must not be declared as sea stores, and GST is payable.",
            "Those spares need an In-Payment (GST) permit. Importers in the Major Exporter Scheme or the Import GST Deferment Scheme may use an In-Non-Payment permit instead.",
            "Cargo that is only transhipped is not subject to duty or GST, but a transhipment permit may be needed.",
        ],
        sources: [
            { label: "Singapore Customs: sea stores and ship spares", href: "https://www.customs.gov.sg/doing-business/export-operations/export-procedures/supply-of-air-sea-stores/" },
            { label: "Singapore Customs: transhipment procedures", href: "https://www.customs.gov.sg/doing-business/transhipment-operations/transhipment-procedures/transhipment-procedures-overview/" },
            { label: "IRAS: GST for marine and shipping", href: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/specific-business-sectors/marine-and-shipping" },
        ],
    },
    ports: [
        { name: "Tuas Port", description: "The new container mega-port in the west, which is taking over from the older city terminals in stages." },
        { name: "Pasir Panjang Terminal", description: "A large container terminal on the south-west coast." },
        { name: "Jurong Port", description: "A multi-purpose port for general, bulk and project cargo." },
        { name: "Singapore anchorages", description: "Bunkering, waiting and crew-change areas off the east and west coasts, served by launch." },
        { name: "Sembawang", description: "A long-established ship repair area on the north coast, opposite Johor." },
        { name: "Tuas shipyards", description: "Large repair and conversion yards in the west, including sites run by Seatrium, formed from Keppel's and Sembcorp's marine businesses." },
        { name: "Benoi and Gul", description: "Industrial basins in Jurong with workshops and smaller yards for coastal and offshore craft." },
    ],
    parts: [
        { label: "MAN B&W two-stroke parts", href: "/categories/engine-parts/man-bw-2-stroke", reason: "Large container ships, tankers and bulk carriers passing through mostly use two-stroke main engines." },
        { label: "Ballast water treatment parts", href: "/categories/machinery/ballast-water-treatment-systems", reason: "Yard stays are a good time to service ballast water treatment systems." },
        { label: "Turbocharger parts", href: "/categories/machinery/turbocharger", reason: "Turbocharger overhauls are often timed with a Singapore call." },
        { label: "Azimuth thruster parts", href: "/categories/machinery/azimuth-thrusters", reason: "Offshore and harbour craft based here rely on thrusters." },
    ],
    faqs: [
        { question: "Is GST payable on ship spares delivered in Singapore?", answer: "Yes, if the spares will be installed while the ship is in Singapore. Singapore Customs says they are subject to GST, must not be declared as sea stores and need the right permit. GST schemes may let registered importers defer payment." },
        { question: "Can you deliver to a ship at anchor in Singapore?", answer: "Yes, by launch through your local agent. Send the anchorage name, ETA, expected departure time and any limits on lifting gear." },
        { question: "How early should docking spares be ordered?", answer: "Send the list as soon as the docking date is set. Large castings and crankshafts need the most time. Gaskets and seals can follow once the job list is final." },
        { question: "Can spares be sent on from Singapore to another port?", answer: "Yes. Goods that are only passing through can move as transhipment cargo, which is not subject to duty or GST. The permit needed depends on the goods and route." },
    ],
    related: [
        { label: "Asia Pacific", href: "/regions/asia-pacific" },
        { label: "Indonesia", href: "/countries/indonesia" },
        { label: "Japan", href: "/countries/japan" },
    ],
};
