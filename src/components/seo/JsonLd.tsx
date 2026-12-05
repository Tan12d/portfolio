import type { JsonLdGraph, JsonLdNode } from "@/lib/seo/structured-data";

/**
 * Renders schema.org JSON-LD as a server-side <script>, so crawlers read it without running JS.
 * "<" is escaped so content can never close the script tag early.
 */
export default function JsonLd({ data }: { data: JsonLdGraph | JsonLdNode }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c"); // the 6 characters \u003c; JSON reads them back as "<"
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
