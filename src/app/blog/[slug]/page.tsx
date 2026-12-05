import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { person } from "@/config/person";
import { getPosts, md } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo/metadata";
import { ogImagePath } from "@/lib/seo/url";
import { blogPostingNode, breadcrumbNode, graph, webPageNode, type Crumb } from "@/lib/seo/structured-data";

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

const getPost = (slug: string) => getPosts().find((x) => x.slug === slug);

/** "2026-11-12" -> "12 November 2026" (UTC, so the server and client agree). */
const longDate = (d: string) => {
  const t = new Date(d);
  return isNaN(+t) ? d : t.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: p.title,
    description: p.summary,
    path: `/blog/${p.slug}`,
    kicker: "Writing",
    type: "article",
    publishedTime: p.date || undefined,
    modifiedTime: p.updated || undefined,
    tags: p.tags,
  });
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: p.title, path },
  ];
  return (
    <article className="mx-auto max-w-[680px]">
      <JsonLd
        data={graph(
          webPageNode({ path, name: p.title, description: p.summary, breadcrumb: true, image: ogImagePath(p.title, "Writing"), extra: { mainEntity: { "@id": blogPostingNode(p)["@id"] } } }),
          blogPostingNode(p),
          breadcrumbNode(path, crumbs),
        )}
      />
      <Breadcrumbs crumbs={crumbs} />
      <p className="caption-4 mt-8 text-muted">
        By <Link href="/about" rel="author" className="text-foreground underline underline-offset-4">{person.name}</Link>
        {p.date && <> · <time dateTime={p.date}>{longDate(p.date)}</time></>}
        {p.updated && p.updated !== p.date && <> · Updated <time dateTime={p.updated}>{longDate(p.updated)}</time></>}
        {" · "}{p.minutes} min read
      </p>
      <div
        className="prose mt-2 max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-h1:text-4xl prose-blockquote:not-italic prose-blockquote:border-line prose-code:before:content-none prose-code:after:content-none"
        dangerouslySetInnerHTML={{ __html: md(p.body) }}
      />
      {p.tags.length > 0 && (
        <ul aria-label="Topics" className="mt-10 flex flex-wrap gap-2">
          {p.tags.map((t) => <li key={t} className="chip caption-4">{t}</li>)}
        </ul>
      )}
    </article>
  );
}
