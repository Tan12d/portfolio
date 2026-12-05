import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";

// The guestbook is a client component, so its metadata and JSON-LD live here.
export const metadata: Metadata = pageMetadata("guestbook");

export default function GuestbookLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={graph(routePageNode("guestbook", "WebPage"))} />
      {children}
    </>
  );
}
