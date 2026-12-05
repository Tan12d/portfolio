import type { Metadata } from "next";
import ProjectsView from "@/components/pages/ProjectsView";
import { localeMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  return localeMetadata("projects", (await params).lang as Locale);
}

export default async function Page({ params }: PageProps<"/[lang]/projects">) {
  return <ProjectsView lang={(await params).lang as Locale} />;
}
