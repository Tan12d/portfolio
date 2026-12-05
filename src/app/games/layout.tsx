import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";

// The games page is a client component, so its metadata and JSON-LD live here.
export const metadata: Metadata = pageMetadata("games");

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={graph(routePageNode("games", "WebPage"))} />
      {children}
    </>
  );
}
