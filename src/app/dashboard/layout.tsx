import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";

// The dashboard is a client component, so its metadata and JSON-LD live here.
export const metadata: Metadata = pageMetadata("dashboard");

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={graph(routePageNode("dashboard", "WebPage"))} />
      {children}
    </>
  );
}
