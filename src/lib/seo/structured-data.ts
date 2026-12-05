/**
 * Schema.org JSON-LD builders. Nodes reference each other by stable `@id`s, so the Person and
 * WebSite are described once (in the root layout) and every page points at them instead of
 * repeating them. Everything here mirrors content visible on the page; nothing is invented.
 */
import { knowsAbout, person } from "@/config/person";
import { routeKicker, routes, seo, type RouteKey } from "@/config/seo";
import type { Post } from "@/lib/blog";
import { artworks, isRepoUrl, publicProjects } from "@/lib/content/public";
import { absoluteUrl, baseUrl, ogImagePath } from "@/lib/seo/url";

export type JsonLdNode = { "@type": string | string[]; "@id"?: string; [key: string]: unknown };
export type JsonLdGraph = { "@context": "https://schema.org"; "@graph": JsonLdNode[] };

export const ids = {
  person: `${baseUrl}/#person`,
  website: `${baseUrl}/#website`,
  webpage: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
  article: (path: string) => `${absoluteUrl(path)}#article`,
};

const ref = (id: string) => ({ "@id": id });

export const graph = (...nodes: (JsonLdNode | null | undefined | false)[]): JsonLdGraph => ({
  "@context": "https://schema.org",
  "@graph": nodes.filter(Boolean) as JsonLdNode[],
});

export function personNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: person.name,
    givenName: person.givenName,
    familyName: person.familyName,
    url: baseUrl,
    image: absoluteUrl(person.image),
    jobTitle: person.jobTitle,
    description: person.shortBio,
    address: {
      "@type": "PostalAddress",
      addressLocality: person.location.city,
      addressRegion: person.location.region,
      addressCountry: person.location.countryCode,
    },
    knowsAbout,
    sameAs: person.sameAs,
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: baseUrl,
    name: person.name,
    description: person.shortBio,
    inLanguage: seo.language,
    author: ref(ids.person),
    publisher: ref(ids.person),
  };
}

type WebPageInput = { path: string; name: string; description: string; type?: string | string[]; breadcrumb?: boolean; image?: string; extra?: Record<string, unknown> };

export function webPageNode({ path, name, description, type = "WebPage", breadcrumb, image, extra }: WebPageInput): JsonLdNode {
  return {
    "@type": type,
    "@id": ids.webpage(path),
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: seo.language,
    isPartOf: ref(ids.website),
    author: ref(ids.person),
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image ?? ogImagePath(name)) },
    ...(breadcrumb ? { breadcrumb: ref(ids.breadcrumb(path)) } : {}),
    ...extra,
  };
}

/** WebPage node for a registered route. */
export function routePageNode(key: RouteKey, type?: string | string[], extra?: Record<string, unknown>): JsonLdNode {
  const r = routes[key];
  const abs = "absoluteTitle" in r && r.absoluteTitle;
  const name = abs ? r.title : `${r.title} · ${person.name}`;
  // Same image URL as the page's og:image (lib/seo/metadata.ts).
  const image = ogImagePath(abs ? person.name : r.title, routeKicker(r));
  return webPageNode({ path: r.path, name, description: r.description, type, image, extra });
}

export type Crumb = { name: string; path: string };

export function breadcrumbNode(path: string, crumbs: Crumb[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": ids.breadcrumb(path),
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

/** ProfilePage for /about: the page whose main subject is the Person. */
export function profilePageNode(): JsonLdNode {
  return routePageNode("about", ["WebPage", "ProfilePage"], { mainEntity: ref(ids.person), about: ref(ids.person) });
}

const postPath = (p: Post) => `/blog/${p.slug}`;

export function blogPostingNode(p: Post): JsonLdNode {
  const path = postPath(p);
  return {
    "@type": "BlogPosting",
    "@id": ids.article(path),
    mainEntityOfPage: ref(ids.webpage(path)),
    url: absoluteUrl(path),
    headline: p.title,
    description: p.summary,
    ...(p.date ? { datePublished: p.date, dateModified: p.updated || p.date } : {}),
    author: ref(ids.person),
    publisher: ref(ids.person),
    image: absoluteUrl(ogImagePath(p.title, "Writing")),
    inLanguage: seo.language,
    wordCount: p.words,
    timeRequired: `PT${p.minutes}M`,
    ...(p.tags.length ? { keywords: p.tags.join(", ") } : {}),
    isPartOf: { "@type": "Blog", "@id": `${absoluteUrl("/blog")}#blog` },
  };
}

/** Blog index: a CollectionPage whose main entity is the Blog and its posts. */
export function blogNode(posts: Post[]): JsonLdNode {
  return {
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    url: absoluteUrl("/blog"),
    name: `${person.name} · Blog`,
    description: routes.blog.description,
    author: ref(ids.person),
    publisher: ref(ids.person),
    inLanguage: seo.language,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": ids.article(postPath(p)),
      url: absoluteUrl(postPath(p)),
      headline: p.title,
      description: p.summary,
      ...(p.date ? { datePublished: p.date } : {}),
      author: ref(ids.person),
    })),
  };
}

/** Projects as an ItemList: SoftwareSourceCode when a repository is known, CreativeWork otherwise. */
export function projectsListNode(): JsonLdNode {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl("/projects")}#projects`,
    name: `Projects by ${person.name}`,
    itemListElement: publicProjects().map((p, i) => {
      const repo = p.repo ?? (isRepoUrl(p.href) ? p.href : undefined);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": repo ? "SoftwareSourceCode" : "CreativeWork",
          name: p.title,
          description: p.desc,
          ...(p.live || p.href ? { url: p.live || p.href } : {}),
          ...(repo ? { codeRepository: repo, programmingLanguage: p.tags } : { keywords: p.tags.join(", ") }),
          ...(p.year ? { dateCreated: p.year } : {}),
          ...(p.image ? { image: absoluteUrl(p.image.src) } : {}),
          creator: ref(ids.person),
        },
      };
    }),
  };
}

/** Gallery: each artwork as a VisualArtwork made by code. */
export function galleryListNode(): JsonLdNode {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl("/gallery")}#artworks`,
    name: `Generative art by ${person.name}`,
    itemListElement: artworks().map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VisualArtwork",
        name: a.title,
        image: absoluteUrl(a.src),
        artform: "Generative art",
        artMedium: "Digital image rendered by a Python program",
        description: a.technique,
        dateCreated: a.year,
        creator: ref(ids.person),
      },
    })),
  };
}

