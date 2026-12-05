import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PageHeader from "@/components/PageHeader";
import SiteGraph from "@/components/SiteGraph";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("graph");

export default function GraphPage() {
  return (
    <div>
      <JsonLd data={graph(routePageNode("graph"))} />
      <PageHeader eyebrow="Site graph" title="Every page, *one constellation.*" intro="The whole site mapped like a knowledge graph. Hover a star to see what it connects to, drag it around, click to fly there." />
      <SiteGraph />
    </div>
  );
}
