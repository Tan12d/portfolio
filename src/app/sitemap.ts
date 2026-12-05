import type { MetadataRoute } from "next";
import { indexableRoutes } from "@/config/seo";
import { getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo/url";
import { LOCALES, TRANSLATED, localize } from "@/i18n/config";

const date = (d?: string) => {
  const t = d ? new Date(d) : undefined;
  return t && !isNaN(+t) ? t : undefined;
};

/**
 * /sitemap.xml: every indexable route from src/config/seo.ts plus each blog post. New pages
 * and posts appear automatically; `index: false` routes and drafts are left out. Translated pages
 * (/hi/about and so on) are listed too, at a slightly lower priority than the English original.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const newest = date(posts[0]?.updated || posts[0]?.date);
  return [
    ...indexableRoutes.map(([key, r]) => ({
      url: absoluteUrl(r.path),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      ...(key === "blog" && newest ? { lastModified: newest } : {}),
    })),
    ...indexableRoutes
      .filter(([, r]) => (TRANSLATED as readonly string[]).includes(r.path))
      .flatMap(([, r]) => LOCALES.map((l) => ({ url: absoluteUrl(localize(l, r.path)), changeFrequency: r.changeFrequency, priority: Math.max(0.1, r.priority - 0.1) }))),
    ...posts.map((p) => {
      const modified = date(p.updated || p.date);
      return {
        url: absoluteUrl(`/blog/${p.slug}`),
        changeFrequency: "yearly" as const,
        priority: 0.6,
        ...(modified ? { lastModified: modified } : {}),
      };
    }),
  ];
}
