import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("home");

export default function Home() {
  return <HomeView lang="en" />;
}
