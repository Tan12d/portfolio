import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PageHeader from "@/components/PageHeader";
import PhotoBook from "@/components/PhotoBook";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata("photos");

export default function Photos() {
  return (
    <div>
      <JsonLd data={graph(routePageNode("photos"))} />
      <PageHeader
        eyebrow="Photos"
        title="Life outside *code.*"
        intro="A small album of moments away from the keyboard. Flip through it like a book: drag a page corner, click a page, or use the arrow keys."
      />
      <PhotoBook name={site.name} />
    </div>
  );
}
