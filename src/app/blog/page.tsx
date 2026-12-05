import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { WarpHeading } from "@/components/FancyHeadings";
import AuthorCard from "@/components/cards/AuthorCard";
import { FollowerPointerCard } from "@/components/ui/following-pointer";
import { getPosts } from "@/lib/blog";
import { site } from "@/data/site";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode, blogNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("blog");

export default function Blog() {
  const posts = getPosts();
  return (
    <div>
      <JsonLd data={graph(routePageNode("blog", "CollectionPage", { mainEntity: { "@id": blogNode(posts)["@id"] } }), blogNode(posts))} />
      <WarpHeading text="Blog" eyebrow="Notes on building for the web" intro="Move your cursor over the title to bend it." />
      {!posts.length && (
        <div className="card p-10 text-center">
          <p className="title-3">No posts yet</p>
          <p className="body-6 mt-2 text-muted">Add a Markdown file to content/blog and it will show up here.</p>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          // relative + hover z-index: .reveal animates a transform, which traps the pointer label in this
          // card's layer; lifting the hovered card keeps its label above the neighbouring cards.
          <div key={p.slug} className="reveal relative hover:z-10 focus-within:z-10">
            {/* Aceternity following pointer: a labelled pointer follows the cursor over the card */}
            <FollowerPointerCard title={`Read: ${p.title}`} className="rounded-2xl">
              {/* Aceternity author card, with the post's cover (or its tags as type) as the background */}
              <AuthorCard
                href={`/blog/${p.slug}`}
                image={p.cover}
                tags={p.tags}
                avatar={site.avatar}
                author={site.name}
                meta={`${p.date} · ${p.minutes} min read`}
                title={p.title}
                summary={p.summary}
              />
            </FollowerPointerCard>
          </div>
        ))}
      </div>
    </div>
  );
}
