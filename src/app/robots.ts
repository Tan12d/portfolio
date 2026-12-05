import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";
import { baseUrl } from "@/lib/seo/url";

/**
 * /robots.txt. Everything public is crawlable; only the API routes are kept out. Search and AI
 * crawlers are named explicitly (src/config/seo.ts) so the policy is deliberate and easy to change.
 * A crawler that matches a named group ignores the "*" group, so each group repeats the disallow.
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = [...seo.disallow];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...seo.crawlers.map((c) => (c.allow ? { userAgent: c.agent, allow: "/", disallow } : { userAgent: c.agent, disallow: "/" })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
