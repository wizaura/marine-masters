type Props = {
    caption: string;
    columns?: string[];
    rows: string[][];
};

/** Semantic table; the first cell of each row is its header. */
export default function DataTable({ caption, columns, rows }: Props) {
    return (
        <div className="mt-8 overflow-x-auto rounded-3xl border border-neutral-200">
            <table className="w-full border-collapse text-left">
                <caption className="sr-only">{caption}</caption>

                {columns && (
                    <thead className="bg-neutral-100">
                        <tr>
                            {columns.map((column) => (
                                <th key={column} scope="col" className="px-5 py-4 font-semibold">
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>
                )}

                <tbody className="divide-y divide-neutral-200">
                    {rows.map(([heading, ...cells]) => (
                        <tr key={heading} className="align-top">
                            <th
                                scope="row"
                                className={`px-5 py-4 ${columns ? "font-semibold" : "w-2/5 font-normal text-neutral-600"}`}
                            >
                                {heading}
                            </th>

                            {cells.map((cell, index) => (
                                <td key={index} className="px-5 py-4">
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
