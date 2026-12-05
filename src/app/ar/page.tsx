import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PageHeader from "@/components/PageHeader";
import ArViewer from "@/components/ArViewer";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("ar");

export default function Ar() {
  return (
    <div>
      <JsonLd data={graph(routePageNode("ar"))} />
      <PageHeader
        eyebrow="Lab"
        title="Put it in your *room.*"
        intro="Spin the model on any screen. On a phone or tablet, tap View in your space to place it on your floor or desk through the camera. Nothing is recorded or uploaded; AR runs on your device."
      />
      <ArViewer />
    </div>
  );
}
