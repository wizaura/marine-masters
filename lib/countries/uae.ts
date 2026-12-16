import type { Location } from "@/lib/locations/types";

export const uae: Location = {
    slug: "uae",
    name: "United Arab Emirates",
    inText: "the UAE",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in UAE | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in the UAE: delivery to Jebel Ali, Khalifa Port, Fujairah and Khor Fakkan, with free zone and customs notes. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in UAE",
        description:
            "Marine engine and machinery spare parts for ships at Jebel Ali, Abu Dhabi, Fujairah and Khor Fakkan. Tell us the port and ETA, and we will quote the parts and delivery together.",
    },
    overview: [
        "The UAE has two coasts, and that shapes every spare parts delivery. Jebel Ali, Port Rashid and Khalifa Port are inside the Gulf. Fujairah and Khor Fakkan are on the Gulf of Oman, outside the Strait of Hormuz.",
        "Many ships stop at Fujairah only for bunkers or orders and never enter the Gulf. If yours is one of them, sending parts to a Dubai address adds a road transfer and a launch trip, so tell us the coast as well as the country.",
    ],
    delivery: [
        { situation: "Alongside at Jebel Ali or Khalifa Port", advice: "Deliver to your agent or free zone warehouse, then to the berth once the gate pass is ready." },
        { situation: "At Fujairah anchorage", advice: "Consign to the local agent on the east coast and allow time for a supply launch. Keep each package within the ship's crane and launch limits." },
        { situation: "In dry dock in Dubai", advice: "Send overhaul parts to the yard before the docking date, marked with the ship's name and yard job number." },
        { situation: "Offshore support vessel in the Gulf", advice: "Deliver to the operator's base, because these vessels often change berth at short notice." },
    ],
    customs: {
        points: [
            "Goods entering the UAE mainland are subject to duty under the GCC Common Customs Law. Goods destined for a free zone are exempt while they stay there.",
            "Goods imported for re-export may need a deposit or guarantee equal to the duty instead of payment.",
            "The India–UAE trade agreement (CEPA) has been in force since May 2022. Parts of Indian origin may qualify for a lower rate with the right certificate of origin. Parts made elsewhere do not qualify just because they ship from India.",
        ],
        sources: [
            { label: "US International Trade Administration: UAE customs regulations", href: "https://www.trade.gov/country-commercial-guides/united-arab-emirates-customs-regulations" },
        ],
    },
    ports: [
        { name: "Jebel Ali Port", description: "Dubai's main container port, next to a large free zone where parts can be held before delivery to the ship." },
        { name: "Khalifa Port", description: "Abu Dhabi's deep-water container and industrial port, on the coast between Abu Dhabi and Dubai." },
        { name: "Port of Fujairah", description: "A major bunkering port on the Gulf of Oman. Deliveries here are often made at anchor by launch." },
        { name: "Khor Fakkan", description: "Sharjah's east coast container port, reached without passing through the Strait of Hormuz." },
        { name: "Port Rashid", description: "Dubai's older city port, now known for cruise ships, with large dry docks close by." },
        { name: "Mina Zayed", description: "Abu Dhabi's city port, used by cruise, general cargo and local vessels." },
        { name: "Hamriyah Port", description: "A Sharjah port beside a free zone, used by smaller cargo ships and marine workshops." },
        { name: "Saqr Port", description: "A bulk port in Ras Al Khaimah that ships stone and other dry cargo." },
    ],
    parts: [
        { label: "Oil purifier parts", href: "/categories/machinery/oil-purifier", reason: "Bunkering at Fujairah puts fuel quality in focus, and purifier seals and discs wear faster with dirty fuel." },
        { label: "Plate heat exchanger parts", href: "/categories/machinery/plate-heat-exchanger", reason: "Warm Gulf seawater leaves less cooling margin, so dirty or worn plates show up sooner as high temperatures." },
        { label: "MAN B&W four-stroke parts", href: "/categories/engine-parts/man-bw-4-stroke", reason: "Four-stroke engines are common on offshore support vessels and as ship generators." },
        { label: "Marine pump parts", href: "/categories/machinery/pumps", reason: "Cooling pumps work hard in high seawater temperatures." },
    ],
    faqs: [
        { question: "Can you deliver spare parts to a ship at Fujairah anchorage?", answer: "Yes, through a local agent and supply launch. Send the ship's ETA, the agent's contact and the length of stay. Package size and weight matter, because everything is lifted from a launch." },
        { question: "Do ship spares attract customs duty in the UAE?", answer: "It depends on where they go. Mainland imports are subject to duty under the GCC Common Customs Law, while goods held in a free zone are exempt. Your agent should confirm the right entry for a ship in transit." },
        { question: "Can parts be held in Jebel Ali until my ship arrives?", answer: "Parts can usually be held with a free zone warehouse or your agent. Tell us the ETA when you ask for a quote so storage can be planned." },
        { question: "Which is better for delivery, Dubai or the east coast?", answer: "Use the coast your ship will call at. Dubai suits ships entering the Gulf. Fujairah or Khor Fakkan suits ships that stay in the Gulf of Oman." },
    ],
    related: [
        { label: "Middle East", href: "/regions/middle-east" },
        { label: "Singapore", href: "/countries/singapore" },
        { label: "Africa", href: "/regions/africa" },
    ],
};
