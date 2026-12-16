import type { Location } from "@/lib/locations/types";

export const africa: Location = {
    slug: "africa",
    name: "Africa",
    inText: "Africa",
    kind: "Region",
    metaTitle: "Marine Spare Parts Supplier in Africa | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for ships in Africa: Durban, Mombasa, Lagos, Tema, Tanger Med, Port Said and more, with delivery advice. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Africa",
        description:
            "Ship engine and machinery spare parts for vessels calling at African ports or sailing round the Cape, with practical advice on where to take delivery.",
    },
    overview: [
        "For many African voyages, the best delivery port is not the nearest one. Clearance times vary widely, so it can be quicker to send parts to a hub such as Durban, Tanger Med or Las Palmas than to a smaller port.",
        "Ships sailing round the Cape of Good Hope, instead of through Suez, pass South Africa with few other chances to take on parts. Cape Town and Durban are the usual stops.",
    ],
    delivery: [
        { situation: "Sailing round the Cape", advice: "Ask your agent about off-port delivery by launch at Cape Town or Durban. Weather can delay it, so have a fallback." },
        { situation: "Waiting for the Suez Canal", advice: "Port Said and Suez agents can arrange delivery at anchor, if the paperwork is ready before arrival." },
        { situation: "Offshore work in West Africa", advice: "Deliver to the oil field supply base, and check local content and import permit rules first." },
        { situation: "Calling at a smaller port", advice: "Carry critical spares on board, or receive them at the previous hub." },
    ],
    customs: {
        points: [
            "Each country has its own import rules. Some West and East African states ask for pre-shipment inspection or a cargo tracking note, and goods can be held without one.",
            "Mark packages \"Ship's spares in transit\" with the ship's name only if your agent confirms that this is how they will be cleared.",
            "Ask the agent for the exact consignee wording before dispatch. Corrections after arrival are a common cause of delay.",
        ],
        sources: [
        ],
    },
    ports: [
        { name: "Durban, South Africa", description: "The busiest container port in southern Africa, with ship repair services." },
        { name: "Cape Town, South Africa", description: "A repair and supply stop for ships rounding the Cape." },
        { name: "Richards Bay, South Africa", description: "A large coal export port." },
        { name: "Walvis Bay, Namibia", description: "A port used for repair, fishing and offshore supply." },
        { name: "Mombasa, Kenya", description: "The main gateway to East Africa." },
        { name: "Dar es Salaam, Tanzania", description: "A port serving Tanzania and its inland neighbours." },
        { name: "Lagos, Nigeria", description: "Nigeria's main port area, with Apapa, Tin Can Island and Lekki." },
        { name: "Tema, Ghana", description: "Ghana's main container port, near Accra." },
        { name: "Luanda, Angola", description: "A supply port for Angola's offshore oil industry." },
        { name: "Tanger Med, Morocco", description: "A large transhipment port on the Strait of Gibraltar." },
        { name: "Port Said and Alexandria, Egypt", description: "Mediterranean ports, with Port Said at the northern end of the Suez Canal." },
    ],
    parts: [
        { label: "Marine pump parts", href: "/categories/machinery/pumps", reason: "Cooling and ballast pumps are hard to replace far from a workshop, so spare seals and bearings are worth carrying." },
        { label: "Air compressor parts", href: "/categories/machinery/air-compressors", reason: "A compressor fault in a remote port can stop the ship from starting." },
        { label: "MAN B&W four-stroke parts", href: "/categories/engine-parts/man-bw-4-stroke", reason: "Offshore and coastal vessels mostly use four-stroke engines." },
        { label: "Oil purifier parts", href: "/categories/machinery/oil-purifier", reason: "Fuel quality varies between ports, which puts more load on purifiers." },
    ],
    faqs: [
        { question: "Which African port is best for receiving spares?", answer: "It depends on the route. Durban and Cape Town suit ships rounding the Cape, Tanger Med suits the Strait of Gibraltar, and Port Said suits ships using Suez." },
        { question: "What spares should a ship carry before a West Africa voyage?", answer: "Carry the parts that can stop the ship: fuel injection parts, exhaust valves, piston rings, pump seals and starting air compressor valves." },
        { question: "Why do spare parts get held at customs?", answer: "Common reasons are the wrong consignee wording, a missing inspection or tracking document, and an invoice value that does not match the goods. Your agent should check the documents before dispatch." },
    ],
    related: [
        { label: "Middle East", href: "/regions/middle-east" },
        { label: "Europe", href: "/regions/europe" },
        { label: "United Arab Emirates", href: "/countries/uae" },
    ],
};
