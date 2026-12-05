import { person } from "@/config/person";
import { routes, seo } from "@/config/seo";
import { getPosts, md } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo/url";

/** /feed.xml: RSS 2.0 feed of every published post, with the full text. Built at build time. */
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const rfc822 = (d: string) => {
  const t = new Date(d);
  return isNaN(+t) ? "" : t.toUTCString();
};

export function GET() {
  const posts = getPosts();
  const self = absoluteUrl("/feed.xml");
  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/blog/${p.slug}`);
      const date = rfc822(p.date);
      return [
        "    <item>",
        `      <title>${esc(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        date && `      <pubDate>${date}</pubDate>`,
        `      <dc:creator>${esc(person.name)}</dc:creator>`,
        ...p.tags.map((t) => `      <category>${esc(t)}</category>`),
        `      <description>${esc(p.summary)}</description>`,
        `      <content:encoded>${cdata(md(p.body, absoluteUrl))}</content:encoded>`,
        "    </item>",
      ].filter(Boolean).join("\n");
    })
    .join("\n");
  const lastBuild = rfc822(posts[0]?.updated || posts[0]?.date || "") || new Date().toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(`${person.name} · Blog`)}</title>
    <link>${absoluteUrl(routes.blog.path)}</link>
    <description>${esc(routes.blog.description)}</description>
    <language>${seo.language}</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${self}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
