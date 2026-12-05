import type { Metadata } from "next";
import UsesView from "@/components/pages/UsesView";
import { localeMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/uses">): Promise<Metadata> {
  return localeMetadata("uses", (await params).lang as Locale);
}

export default async function Page({ params }: PageProps<"/[lang]/uses">) {
  return <UsesView lang={(await params).lang as Locale} />;
}
