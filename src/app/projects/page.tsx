import type { Metadata } from "next";
import ProjectsView from "@/components/pages/ProjectsView";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata("projects");

export default function Projects() {
  return <ProjectsView lang="en" />;
}
