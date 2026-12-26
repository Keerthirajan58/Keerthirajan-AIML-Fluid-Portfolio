import { toJsonLd } from "@/lib/structuredData";

/** A schema.org block for search engines; browsers never run it. */
export function StructuredData({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd(data) }}
    />
  );
}
