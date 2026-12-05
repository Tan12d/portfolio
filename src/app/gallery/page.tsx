import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import GalleryContent from "@/components/GalleryContent";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode, galleryListNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("gallery");

export default function Gallery() {
  return (
    <div>
      <JsonLd data={graph(routePageNode("gallery", "CollectionPage", { mainEntity: { "@id": galleryListNode()["@id"] } }), galleryListNode())} />
      <GalleryContent />
    </div>
  );
}
