export default function Section({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section>
            <h2 className="text-2xl font-bold leading-tight lg:text-4xl">{title}</h2>
            {children}
        </section>
    );
}
