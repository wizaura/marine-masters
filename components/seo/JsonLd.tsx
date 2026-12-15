type Props = {
    id?: string;
    data: Record<string, unknown>;
};

/**
 * Renders structured data as a native <script> so it is part of the
 * server HTML. next/script would inject it with JavaScript, which hides it
 * from crawlers that don't run scripts.
 */
export default function JsonLd({ id, data }: Props) {
    return (
        <script
            id={id}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    );
}
