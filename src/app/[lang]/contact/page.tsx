import type { Metadata } from "next";
import ContactView from "@/components/pages/ContactView";
import { localeMetadata } from "@/lib/seo/metadata";
import { pages } from "@/i18n/pages";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return localeMetadata("contact", (await params).lang as Locale);
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  return <ContactView t={pages[(await params).lang as Locale].contact} />;
}
