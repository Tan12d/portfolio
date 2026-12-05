import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("about");

export default function About() {
  return <AboutView lang="en" />;
}
