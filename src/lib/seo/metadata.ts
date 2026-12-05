import type { Metadata } from "next";
import { person } from "@/config/person";
import { routeKicker, routes, seo, type RouteKey, type RouteSeo } from "@/config/seo";
import { absoluteUrl } from "@/lib/seo/url";
import { LANG_TAG, LOCALES, OG_LOCALE, TRANSLATED, localize, splitPath, type Locale } from "@/i18n/config";
import { pages } from "@/i18n/pages";

export type PageSeoInput = {
  /** Short title (the layout template appends " · Tanmoy Das"). */
  title: string;
  description: string;
  /** Site path, used for the canonical URL and og:url. */
  path: string;
  absoluteTitle?: boolean;
  /** Small label above the title in the social image. */
  kicker?: string;
  type?: "website" | "article" | "profile";
  /** false = noindex, nofollow. */
  index?: boolean;
  /** ISO dates (YYYY-MM-DD) for articles. */
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
};

const RSS = { "application/rss+xml": [{ url: "/feed.xml", title: `${person.name} · Blog` }] };

/**
 * Full metadata for one page: title, description, canonical, RSS alternate, Open Graph,
 * X/Twitter card and robots. Child metadata replaces (not merges) `openGraph` and `alternates`,
 * so every page gets the complete set from here.
 */
export function buildMetadata(i: PageSeoInput): Metadata {
  const fullTitle = i.absoluteTitle ? i.title : `${i.title} · ${person.name}`;
  // Every page shares a screenshot of the home page (public/og-home.jpg, 1200x630, ~65 kB).
  // Bump ?v= after replacing the file so WhatsApp, X and others fetch the new one.
  // The per-page title card is still available at /og?title=... (ogImagePath) if wanted back.
  const image = {
    url: "/og-home.jpg?v=1",
    ...seo.ogSize,
    alt: fullTitle,
  };
  const index = i.index !== false;
  // Translated pages list every language version (hreflang); English is the x-default.
  const { lang, path: base } = splitPath(i.path);
  const languages = (TRANSLATED as readonly string[]).includes(base)
    ? { "x-default": base, en: base, ...Object.fromEntries(LOCALES.map((l) => [LANG_TAG[l], localize(l, base)])) }
    : undefined;
  return {
    title: i.absoluteTitle ? { absolute: i.title } : i.title,
    description: i.description,
    alternates: { canonical: i.path, types: RSS, ...(languages ? { languages } : {}) },
    openGraph: {
      type: i.type ?? "website",
      url: i.path,
      siteName: person.name,
      locale: lang === "en" ? seo.locale : OG_LOCALE[lang],
      title: fullTitle,
      description: i.description,
      images: [image],
      ...(i.type === "article"
        ? { publishedTime: i.publishedTime, modifiedTime: i.modifiedTime ?? i.publishedTime, authors: [absoluteUrl("/about")], tags: i.tags }
        : {}),
      ...(i.type === "profile" ? { firstName: person.givenName, lastName: person.familyName } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: i.description,
      creator: person.xHandle,
      images: [image],
    },
    ...(index ? {} : { robots: { index: false, follow: false, googleBot: { index: false, follow: false } } }),
  };
}

/** Metadata for a registered route (src/config/seo.ts), with optional overrides. */
export function pageMetadata(key: RouteKey, overrides: Partial<PageSeoInput> = {}): Metadata {
  const r: RouteSeo = routes[key];
  return buildMetadata({
    title: r.title,
    description: r.description,
    path: r.path,
    absoluteTitle: r.absoluteTitle,
    index: r.index,
    kicker: routeKicker(r),
    ...overrides,
  });
}

/**
 * Metadata for a translated page (/hi/about): translated title and description, its own canonical,
 * and the English social image (the image route's font has no Devanagari, Bengali or CJK glyphs).
 */
export function localeMetadata(key: "home" | "about" | "projects" | "contact" | "uses", lang: Locale): Metadata {
  const en = pageMetadata(key);
  const t = pages[lang].meta[key];
  const m = pageMetadata(key, { title: t.title, description: t.description, path: localize(lang, routes[key].path) });
  return { ...m, openGraph: { ...m.openGraph, images: en.openGraph?.images }, twitter: { ...m.twitter, images: en.twitter?.images } };
}
