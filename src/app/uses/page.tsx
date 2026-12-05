import type { Metadata } from "next";
import UsesView from "@/components/pages/UsesView";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("uses");

export default function Uses() {
  return <UsesView lang="en" />;
}
