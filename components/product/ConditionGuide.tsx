import DataTable from "./DataTable";
import Section from "./Section";

const ROWS = [
    [
        "Genuine",
        "Supplied under the equipment maker's own brand",
        "Maker's packaging, part number and any certificate",
    ],
    [
        "OEM",
        "Made by a manufacturer that supplies equipment makers, sold under its own brand",
        "Manufacturer's name and cross-reference to the maker's part number",
    ],
    [
        "Reconditioned",
        "A used part that has been inspected and restored for further service",
        "Inspection report, measured dimensions and warranty terms",
    ],
];

export default function ConditionGuide() {
    return (
        <Section title="Genuine, OEM or reconditioned?">
            <DataTable
                caption="Differences between genuine, OEM and reconditioned parts"
                columns={["Type", "What it is", "What to ask for"]}
                rows={ROWS}
            />
        </Section>
    );
}
