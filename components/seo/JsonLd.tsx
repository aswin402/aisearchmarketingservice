interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown> | null> | null;
}

export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;
  const cleaned = Array.isArray(data) ? data.filter(Boolean) : data;
  if (Array.isArray(cleaned) && cleaned.length === 0) return null;
  const serialized = JSON.stringify(cleaned).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
