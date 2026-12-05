import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";

// The terminal is a client component, so its metadata and JSON-LD live here.
export const metadata: Metadata = pageMetadata("terminal");

export default function TerminalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={graph(routePageNode("terminal", "WebPage"))} />
      {children}
    </>
  );
}
