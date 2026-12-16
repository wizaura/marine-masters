import type { Location } from "@/lib/locations/types";

export const middleEast: Location = {
    slug: "middle-east",
    name: "Middle East",
    inText: "the Middle East",
    kind: "Region",
    metaTitle: "Marine Spare Parts Supplier in the Middle East | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts across the Gulf, Red Sea and Gulf of Oman: UAE, Saudi Arabia, Qatar, Oman, Kuwait and Bahrain ports. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in the Middle East",
        description:
            "Ship engine and machinery spare parts for tankers, offshore vessels and cargo ships in the Gulf, the Red Sea and the Gulf of Oman.",
    },
    overview: [
        "The Middle East is three delivery areas, not one. Gulf ports lie behind the Strait of Hormuz. Oman and the UAE's east coast face open sea. Jeddah and Yanbu are on the Red Sea, a long drive across Saudi Arabia from the Gulf.",
        "When you send an enquiry, name the sea area first. It decides the airport, the agent and whether parts can go by road.",
    ],
    delivery: [
        { situation: "Tanker loading inside the Gulf", advice: "Stays at oil terminals are short and access is strict. Delivery at an anchorage before loading is often easier." },
        { situation: "Ship waiting off Fujairah or Sohar", advice: "Use a Gulf of Oman agent and a launch, so the ship does not need to enter the Gulf." },
        { situation: "Ship using the Red Sea", advice: "Consider Jeddah, the main commercial port on that coast." },
        { situation: "Jack-up or offshore vessel", advice: "Deliver to the field operator's supply base. Passes for people and vehicles can take longer than the freight." },
    ],
    customs: {
        points: [
            "The six Gulf Cooperation Council states (the UAE, Saudi Arabia, Qatar, Oman, Kuwait and Bahrain) share a common customs law, but each runs its own clearance and documents.",
            "Goods for a UAE free zone are exempt from duty while they remain there, so it can be a useful place to hold fleet spares.",
            "India has trade agreements with the UAE and Oman. A lower duty applies only to goods that meet the origin rules.",
        ],
        sources: [
            { label: "US International Trade Administration: UAE customs regulations", href: "https://www.trade.gov/country-commercial-guides/united-arab-emirates-customs-regulations" },
        ],
    },
    ports: [
        { name: "Jebel Ali, UAE", description: "The region's main container hub, with a large free zone." },
        { name: "Fujairah, UAE", description: "Bunkering and anchorage outside the Strait of Hormuz." },
        { name: "King Abdulaziz Port, Dammam", description: "Saudi Arabia's main port on the Gulf." },
        { name: "Jeddah Islamic Port", description: "Saudi Arabia's main Red Sea port." },
        { name: "Hamad Port, Qatar", description: "Qatar's main commercial port, south of Doha." },
        { name: "Sohar, Oman", description: "An industrial port on the Gulf of Oman." },
        { name: "Salalah, Oman", description: "A container transhipment port on the Arabian Sea." },
        { name: "Shuwaikh, Kuwait", description: "A commercial port next to Kuwait City." },
        { name: "Khalifa Bin Salman Port, Bahrain", description: "Bahrain's main container and general cargo port." },
    ],
    parts: [
        { label: "MAN B&W two-stroke parts", href: "/categories/engine-parts/man-bw-2-stroke", reason: "Crude tankers and large container ships use two-stroke main engines." },
        { label: "MAN B&W four-stroke parts", href: "/categories/engine-parts/man-bw-4-stroke", reason: "Offshore vessels and generators rely on four-stroke engines." },
        { label: "Fresh water generator parts", href: "/categories/machinery/fresh-water-generators", reason: "Fresh water is costly in port, so a working generator saves money at sea." },
        { label: "Plate heat exchanger parts", href: "/categories/machinery/plate-heat-exchanger", reason: "High seawater temperatures expose fouled coolers quickly." },
    ],
    faqs: [
        { question: "Which Middle East countries do you deliver to?", answer: "We arrange delivery to the UAE, Saudi Arabia, Qatar, Oman, Kuwait and Bahrain, subject to the port's access rules and each country's customs requirements." },
        { question: "Can parts move by road between Gulf countries?", answer: "Often, yes, but each border needs its own documents. For urgent parts, flying directly to the country where the ship is can be simpler." },
        { question: "Where should I receive parts if my ship will not enter the Gulf?", answer: "Fujairah, Khor Fakkan, Sohar and Salalah are all reached without passing through the Strait of Hormuz." },
    ],
    related: [
        { label: "United Arab Emirates", href: "/countries/uae" },
        { label: "Africa", href: "/regions/africa" },
        { label: "Asia Pacific", href: "/regions/asia-pacific" },
    ],
};
