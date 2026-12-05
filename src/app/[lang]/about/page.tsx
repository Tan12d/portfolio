import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";
import { localeMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  return localeMetadata("about", (await params).lang as Locale);
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  return <AboutView lang={(await params).lang as Locale} />;
}
