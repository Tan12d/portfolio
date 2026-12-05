import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { localeMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return localeMetadata("home", (await params).lang as Locale);
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  return <HomeView lang={(await params).lang as Locale} />;
}
