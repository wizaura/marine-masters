import type { Location } from "@/lib/locations/types";

export const indonesia: Location = {
    slug: "indonesia",
    name: "Indonesia",
    inText: "Indonesia",
    kind: "Country",
    metaTitle: "Marine Spare Parts Supplier in Indonesia | Ship Engine & Machinery Parts",
    metaDescription:
        "Marine spare parts for Indonesian ships and ports: Tanjung Priok, Surabaya, Batam, Balikpapan and more, with import and delivery notes. Request a quote.",
    hero: {
        title: "Marine Spare Parts Supplier in Indonesia",
        description:
            "Engine and machinery spare parts for coastal fleets, tugs, ferries and cargo ships across the Indonesian islands.",
    },
    overview: [
        "Indonesia is an island nation, so the port of entry and the ship's location are often different places. A part that clears in Jakarta may still need a domestic flight or ferry to reach a ship in Sulawesi or Kalimantan.",
        "Much of the demand comes from domestic ships: tugs and coal barges, inter-island ferries, small tankers and general cargo ships. Many of them run medium-speed and auxiliary engines from Japanese makers.",
    ],
    delivery: [
        { situation: "Ship in Jakarta or Surabaya", advice: "Clear and deliver through the same port to avoid a second domestic leg." },
        { situation: "Ship in an outer island port", advice: "Plan two legs: import through a main gateway, then domestic air or sea freight. Pack for repeated handling." },
        { situation: "Yard stay in Batam", advice: "Check the rules with the yard first. Batam is a free trade zone, so goods are handled differently from the rest of the country." },
        { situation: "Tug and barge fleet", advice: "Combine spares for several vessels in one import instead of clearing many small parcels." },
    ],
    customs: {
        points: [
            "The importer needs the right import registration. Agree who will be the importer of record before parts are shipped.",
            "Government Regulation 49 of 2022 sets out VAT relief for certain strategic goods, including some ships and ship spare parts. Not every buyer or part qualifies, so ask your customs broker before relying on it.",
            "India and ASEAN have a goods trade agreement. Parts of Indian origin may get a lower duty rate with the correct certificate of origin.",
        ],
        sources: [
            { label: "Indonesian Government Regulation 49 of 2022 (text)", href: "https://peraturan.go.id/files/Salinan+PP+Nomor+49+Tahun+2022.pdf" },
        ],
    },
    ports: [
        { name: "Tanjung Priok, Jakarta", description: "The country's busiest port and the usual gateway for imported parts." },
        { name: "Tanjung Perak, Surabaya", description: "The main port for eastern Indonesia, close to shipbuilding and repair yards." },
        { name: "Batam", description: "A free trade zone near Singapore with many shipyards building tugs, barges and offshore vessels." },
        { name: "Balikpapan", description: "An oil and coal port in East Kalimantan serving tankers, tugs and offshore vessels." },
        { name: "Belawan, Medan", description: "The main port in North Sumatra, on the Strait of Malacca." },
        { name: "Makassar", description: "A South Sulawesi hub linking the western and eastern islands." },
        { name: "Bitung", description: "A port in North Sulawesi with a large fishing industry." },
        { name: "Tanjung Emas, Semarang", description: "The main port of Central Java." },
    ],
    parts: [
        { label: "Yanmar engine parts", href: "/categories/engine-parts/yanmar", reason: "Yanmar engines are widely used on tugs, ferries and as ship generators." },
        { label: "Daihatsu engine parts", href: "/categories/engine-parts/daihatsu", reason: "Daihatsu auxiliary engines are common on Japanese-built ships that now trade in Indonesia." },
        { label: "Air compressor parts", href: "/categories/machinery/air-compressors", reason: "Starting air is essential on ships far from a service workshop." },
        { label: "Governor parts", href: "/categories/machinery/governor", reason: "Tugs and ferries change load often, which wears governors and linkages." },
    ],
    faqs: [
        { question: "Can you deliver spare parts outside Jakarta and Surabaya?", answer: "Yes. Tell us the island and nearest port or airport. The quote can then allow for the domestic leg, which can take longer to arrange than the international one." },
        { question: "Do Indonesian ship owners pay VAT on imported spare parts?", answer: "Some ships and spare parts can get VAT relief under Government Regulation 49 of 2022. Eligibility depends on the buyer, the vessel and the part, so your customs broker should confirm it first." },
        { question: "Can parts be delivered to a shipyard in Batam?", answer: "Yes. Batam is a free trade zone with its own customs handling. Ask the yard who will receive the goods and which documents they need." },
        { question: "Do you supply parts for older Japanese engines?", answer: "Yes, we source parts for Yanmar, Daihatsu and Mitsubishi engines. For older models, send the nameplate photo and a photo of the old part, since part numbers may have changed." },
    ],
    related: [
        { label: "Asia Pacific", href: "/regions/asia-pacific" },
        { label: "Singapore", href: "/countries/singapore" },
        { label: "Japan", href: "/countries/japan" },
    ],
};
