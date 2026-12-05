import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";

// The contact page is a client component, so its metadata and JSON-LD live here.
export const metadata: Metadata = pageMetadata("contact");

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={graph(routePageNode("contact", "ContactPage"))} />
      {children}
    </>
  );
}
