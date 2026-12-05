/**
 * Public content filters. src/data/site.ts still holds template entries like "{{Project name}}";
 * anything containing a {{placeholder}} is kept off structured data, the sitemap, the RSS feed
 * and the llms files, so machines never read made-up content.
 */
import { gallery } from "@/data/gallery";
import { journey, projects, type Project } from "@/data/site";

export const isPlaceholder = (...values: (string | undefined)[]) => values.some((v) => !!v && /\{\{[^}]*\}\}/.test(v));

/** Projects with real content. */
export const publicProjects = (): Project[] => projects.filter((p) => !isPlaceholder(p.title, p.desc));

/** Journey milestones with real content. */
export const publicJourney = () => journey.filter((j) => !isPlaceholder(j.year, j.title, j.body));

/** Generative artworks (all real). */
export const artworks = () => gallery;

/** A GitHub repository URL (github.com/owner/repo), not just a profile. */
export const isRepoUrl = (url?: string) => !!url && /^https:\/\/github\.com\/[^/]+\/[^/]+/.test(url);
