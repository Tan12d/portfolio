/**
 * Builds /llms.txt (a short map of the site, per https://llmstxt.org) and /llms-full.txt (the
 * curated public content in one Markdown file) from the same config the pages use, so both stay
 * accurate without hand edits. Placeholder content is never included.
 */
import { faq, person } from "@/config/person";
import { indexableRoutes, routes, type RouteGroup, type RouteSeo } from "@/config/seo";
import { quotes } from "@/data/site";
import { getPosts } from "@/lib/blog";
import { artworks, publicJourney, publicProjects } from "@/lib/content/public";
import { absoluteUrl } from "@/lib/seo/url";

const GROUPS: { id: RouteGroup; title: string }[] = [
  { id: "core", title: "Main pages" },
  { id: "writing", title: "Writing" },
  { id: "info", title: "Site and stats" },
  { id: "play", title: "Experiments and extras" },
];

const link = (title: string, url: string, note?: string) => `- [${title}](${url})${note ? `: ${note}` : ""}`;
const routeName = (r: RouteSeo) => (r.absoluteTitle ? "Home" : r.title);

function routesBy(group: RouteGroup) {
  return indexableRoutes.filter(([, r]) => r.group === group).map(([, r]) => link(routeName(r), absoluteUrl(r.path), r.description));
}

const profiles = () => person.socials.map((s) => link(s.label, s.href));

/** /llms.txt */
export function llmsTxt(): string {
  const posts = getPosts();
  const projects = publicProjects();
  const out = [
    `# ${person.name}`,
    "",
    `> ${person.shortBio}`,
    "",
    person.longBio,
    "",
    `Role: ${person.role}. Location: ${person.location.city}, ${person.location.region}, ${person.location.country}. Core stack: ${person.skills.join(", ")}.`,
    "",
    "The full curated text of this site, in one file:",
    "",
    link("llms-full.txt", absoluteUrl("/llms-full.txt"), "profile, projects, blog posts in full, and what each page does"),
    "",
  ];
  for (const g of GROUPS.filter((g) => g.id !== "play")) {
    const items = routesBy(g.id);
    if (g.id === "writing") items.push(...posts.map((p) => link(p.title, absoluteUrl(`/blog/${p.slug}`), p.summary)));
    if (items.length) out.push(`## ${g.title}`, "", ...items, "");
  }
  if (projects.length) out.push("## Projects", "", ...projects.map((p) => link(p.title, p.live || p.href || absoluteUrl("/projects"), p.desc)), "");
  out.push("## Profiles", "", ...profiles(), "");
  out.push("## Optional", "", ...routesBy("play"), link("RSS feed", absoluteUrl("/feed.xml"), "new blog posts"), link("Sitemap", absoluteUrl("/sitemap.xml")), "");
  return out.join("\n");
}

/** /llms-full.txt */
export function llmsFullTxt(): string {
  const posts = getPosts();
  const projects = publicProjects();
  const journey = publicJourney();
  const out: string[] = [
    `# ${person.name}: full site content`,
    "",
    `> ${person.shortBio}`,
    "",
    `Source: ${absoluteUrl("/")}. This file is generated from the site's own content at build time. Content on the live pages wins if the two ever differ.`,
    "",
    "## Profile",
    "",
    person.longBio,
    "",
    `- Name: ${person.name}`,
    `- Role: ${person.role}`,
    `- Location: ${person.location.city}, ${person.location.region}, ${person.location.country}`,
    `- Core stack: ${person.skills.join(", ")}`,
    `- Interests: ${person.interests.join(", ")}`,
    `- About page: ${absoluteUrl(routes.about.path)}`,
    `- Contact: ${absoluteUrl(routes.contact.path)} (contact form; replies by email)`,
    "",
    "### Profiles",
    "",
    ...profiles(),
    "",
    "## Questions and answers",
    "",
    ...faq.flatMap(({ q, a }) => [`### ${q}`, "", a, ""]),
  ];

  if (projects.length) {
    out.push("## Projects", "");
    for (const p of projects) {
      out.push(`### ${p.title}`, "", p.desc, "", `- Stack: ${p.tags.join(", ")}`);
      if (p.role) out.push(`- Role: ${p.role}`);
      if (p.year) out.push(`- Year: ${p.year}`);
      if (p.challenge) out.push(`- Challenge: ${p.challenge}`);
      if (p.href) out.push(`- Link: ${p.href}`);
      if (p.repo) out.push(`- Source: ${p.repo}`);
      out.push("");
    }
  }

  if (journey.length) out.push("## Journey", "", ...journey.map((j) => `- ${j.year}: ${j.title}. ${j.body}`), "");

  if (posts.length) {
    out.push("## Blog posts", "");
    for (const p of posts) {
      out.push(
        `### ${p.title}`,
        "",
        `- URL: ${absoluteUrl(`/blog/${p.slug}`)}`,
        ...(p.date ? [`- Published: ${p.date}`] : []),
        ...(p.updated ? [`- Updated: ${p.updated}`] : []),
        ...(p.tags.length ? [`- Topics: ${p.tags.join(", ")}`] : []),
        `- Summary: ${p.summary}`,
        "",
        // Demote the post's own headings by two levels so they nest under this section.
        p.body.trim().replace(/^(#{1,4})\s/gm, (_, h: string) => `${"#".repeat(Math.min(6, h.length + 3))} `),
        "",
      );
    }
  }

  out.push(
    "## Generative art gallery",
    "",
    `Twelve images, each drawn by a short Python program (numpy). Page: ${absoluteUrl(routes.gallery.path)}`,
    "",
    ...artworks().map((a) => `- ${a.title} (${a.year}): ${a.technique}. Image: ${absoluteUrl(a.src)}`),
    "",
    "## Favourite programming quotes",
    "",
    ...quotes.map(([q, by]) => `- "${q}" (${by})`),
    "",
    "## Every page",
    "",
    ...indexableRoutes.map(([, r]) => link(routeName(r), absoluteUrl(r.path), r.description)),
    "",
    "## Privacy in one line",
    "",
    `No tracking cookies, no stored IP addresses, no ads or analytics companies. Details: ${absoluteUrl(routes.privacy.path)}`,
    "",
  );
  return out.join("\n");
}
