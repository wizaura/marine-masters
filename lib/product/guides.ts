/**
 * General engineering facts per part or machinery type, keyed by Sanity slug.
 * Keep these true of the type as a whole: anything specific to one product
 * (part numbers, sizes, intervals) belongs on the product in Sanity.
 */
export type Guide = {
    /** One sentence: what it does. */
    purpose: string;
    /** What a buyer should check or measure, beyond the part number. */
    identify: string;
    /** Ordered by size and grade, so it has no nameplate or part number. */
    orderedBySize?: boolean;
};

const partGuides: Record<string, Guide> = {
    "piston": {
        purpose: "A piston transfers combustion pressure through the connecting rod or piston rod to the crankshaft.",
        identify: "the cylinder bore, piston crown shape, ring groove count and any casting marks",
    },
    "nozzle": {
        purpose: "A fuel injection nozzle atomises fuel into the combustion chamber.",
        identify: "the code etched on the nozzle body, the number of spray holes, hole diameter and spray angle",
    },
    "cam-roller": {
        purpose: "A cam roller follows the camshaft profile to operate the fuel pump or valve gear.",
        identify: "the roller outside diameter, width, bore and whether it serves the fuel pump or valve gear",
    },
    "connecting-rod": {
        purpose: "A connecting rod links the piston side of the engine to the crankshaft.",
        identify: "the centre distance, big-end and small-end bores, and the marks stamped on the rod and cap",
    },
    "water-pump": {
        purpose: "A water pump circulates cooling water around the engine.",
        identify: "the pump nameplate, direction of rotation, connection sizes and whether it handles fresh water or sea water",
    },
    "valve-seat": {
        purpose: "A valve seat is the ring that the inlet or exhaust valve closes against to seal the cylinder.",
        identify: "whether it is for inlet or exhaust, the outside diameter, height and seat angle",
    },
    "piston-rod": {
        purpose: "A piston rod connects the piston to the crosshead in a crosshead engine.",
        identify: "the rod diameter, overall length, end connections and any stamped marks",
    },
    "cylinder-head": {
        purpose: "A cylinder head closes the top of the cylinder and carries the valves and fuel injector.",
        identify: "the casting number, valve arrangement and whether it is needed bare or complete with valves",
    },
    "piston-ring": {
        purpose: "Piston rings seal combustion gas and control lubricating oil between the piston and cylinder liner.",
        identify: "the ring position, cylinder bore, ring height, radial width and any coating",
    },
    "hydraulic-tools": {
        purpose: "Hydraulic tools tension and release large engine studs and nuts during overhaul.",
        identify: "the stud thread size, working pressure and the engine fastening the tool is for",
    },
    "water-jacket": {
        purpose: "A water jacket contains the cooling water around the cylinder liner.",
        identify: "the casting number, inside diameter, height and water connection positions",
    },
    "plunger": {
        purpose: "A fuel pump plunger moves inside a matched barrel to pressurise fuel for injection.",
        identify: "the code etched on the plunger or barrel, the plunger diameter and the helix direction",
    },
    "bearing": {
        purpose: "An engine bearing supports a rotating shaft or journal on a film of lubricating oil.",
        identify: "the bearing position, journal diameter, shell width and whether it is standard size or undersize",
    },
    "lubricator": {
        purpose: "A lubricator meters oil to the points that need it, such as the cylinder liner.",
        identify: "the lubricator nameplate, number of outlets and drive arrangement",
    },
    "gasket": {
        purpose: "A gasket seals the joint between two fixed surfaces against gas, oil or water.",
        identify: "the joint it seals, the inside and outside diameters, thickness and material",
    },
    "anti-polishing-ring": {
        purpose: "An anti-polishing ring sits at the top of the cylinder liner and limits carbon build-up on the piston crown.",
        identify: "the cylinder bore, ring height, outside diameter and the liner version fitted",
    },
    "valve-spindle": {
        purpose: "A valve spindle opens and closes the inlet or exhaust port of the cylinder.",
        identify: "whether it is for inlet or exhaust, the stem diameter, head diameter and overall length",
    },
    "exhaust-valve-cage": {
        purpose: "An exhaust valve cage is a removable housing that holds the exhaust valve and its seat.",
        identify: "the casting number, cooling arrangement and whether it is needed bare or complete",
    },
    "cylinder-liner": {
        purpose: "A cylinder liner forms the replaceable bore in which the piston runs.",
        identify: "the cylinder bore, overall length, collar diameter and whether an anti-polishing ring is fitted",
    },
    "o-ring": {
        purpose: "An O-ring seals a joint by being compressed in a groove.",
        identify: "the inside diameter, cross-section, material and the joint it seals",
    },
    "crankshaft": {
        purpose: "A crankshaft converts the up-and-down movement of the pistons into rotation.",
        identify: "the number of cylinders, main and crankpin journal diameters, and the forging or class stamp",
    },
    "injector": {
        purpose: "A fuel injector delivers a timed, atomised charge of fuel to the cylinder.",
        identify: "the holder code, nozzle code, opening pressure and overall length",
    },
};

const machineryGuides: Record<string, Guide> = {
    "oil-purifier": {
        purpose: "An oil purifier uses centrifugal force to remove water and solids from fuel oil or lubricating oil.",
        identify: "the machine type, bowl number and the oil it handles",
    },
    "hydraulics": {
        purpose: "Hydraulic pumps and motors convert between mechanical power and pressurised oil flow for deck and ship machinery.",
        identify: "the full type code, displacement, direction of rotation, shaft type and mounting flange",
    },
    "governor": {
        purpose: "A governor holds engine speed steady by adjusting the fuel supply as load changes.",
        identify: "the governor type, speed range and the engine it controls",
    },
    "fresh-water-generators": {
        purpose: "A fresh water generator produces fresh water from sea water on board.",
        identify: "the model, daily capacity and plate type or plate count",
    },
    "azimuth-thrusters": {
        purpose: "An azimuth thruster turns through 360 degrees to propel and steer a vessel.",
        identify: "the thruster model, input power and the assembly the part belongs to",
    },
    "ballast-water-treatment-systems": {
        purpose: "A ballast water treatment system treats ballast water to limit the transfer of aquatic organisms between ports.",
        identify: "the system model, rated flow and the component code",
    },
    "plate-heat-exchanger": {
        purpose: "A plate heat exchanger transfers heat between two fluids through a pack of thin metal plates.",
        identify: "the plate model, plate count, plate material, gasket material and connection sizes",
    },
    "control-panel": {
        purpose: "A control panel monitors and operates ship machinery.",
        identify: "the panel model, supply voltage, and the module or card number",
    },
    "stockless-anchors-and-anchor-chains": {
        purpose: "Anchors and anchor chain hold a vessel in position at anchorage.",
        identify: "the anchor weight or chain diameter, steel grade, length and the class certificate required",
        orderedBySize: true,
    },
    "air-compressors": {
        purpose: "A marine air compressor supplies compressed air for engine starting, control systems and general service.",
        identify: "the compressor type, discharge pressure, capacity and cooling method",
    },
    "turbocharger": {
        purpose: "A turbocharger uses exhaust gas energy to supply the engine with compressed air.",
        identify: "the full turbocharger type, specification code and the engine it serves",
    },
    "cranes": {
        purpose: "A ship crane lifts cargo, stores or equipment on board.",
        identify: "the crane type, safe working load, outreach and the assembly the part belongs to",
    },
    "pumps": {
        purpose: "A marine pump moves water, oil or other liquids around the ship's systems.",
        identify: "the pump type, flow rate, head, impeller size and the liquid handled",
    },
};

const fallback: Guide = {
    purpose: "",
    identify: "the nameplate details, main dimensions and any numbers stamped on the old part",
};

export function getGuide(partSlug?: string, machinerySlug?: string): Guide {
    return (
        (partSlug && partGuides[partSlug]) ||
        (machinerySlug && machineryGuides[machinerySlug]) ||
        fallback
    );
}
