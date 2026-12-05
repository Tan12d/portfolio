"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Aceternity "author card" (from the free cards collection), turned into a reusable blog card:
 * background cover image, author avatar, read time, title and summary. Darkens on hover. Without a
 * cover, the post's tags fill the background as large outlined type.
 */
export default function AuthorCard({
  href,
  image,
  avatar,
  author,
  meta,
  title,
  summary,
  tags = [],
}: {
  href: string;
  image: string;
  avatar: string;
  author: string;
  meta: string;
  title: string;
  summary: string;
  tags?: string[];
}) {
  return (
    <Link href={href} className="group/card block w-full">
      <div
        className="relative flex h-96 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-line bg-cover bg-center p-4 shadow-xl"
        style={image ? { backgroundImage: `url(${image})` } : undefined}
      >
        {!image && (
          <div aria-hidden className="ac-type absolute inset-0">
            {tags.map((t) => <span key={t}>{t}</span>)}
          </div>
        )}
        {/* Dark at the top (byline) and bottom (title, summary) so text reads over screenshot covers */}
        <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(to_bottom,rgb(0_0_0/0.85),rgb(0_0_0/0.6)_30%,rgb(0_0_0/0.78)_55%,rgb(0_0_0/0.95))] transition duration-300 group-hover/card:bg-black/70" />
        <div className="relative z-10 flex flex-row items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="100" width="100" alt="" src={avatar} className="h-10 w-10 rounded-full border-2 object-cover" />
          <div className="flex flex-col">
            <p className="body-5 text-white">{author}</p>
            <p className="caption-5 text-white/70">{meta}</p>
          </div>
        </div>
        <div className={cn("relative z-10")}>
          <h2 className="heading-6 text-white">{title}</h2>
          <p className="body-6 my-4 text-white/90">{summary}</p>
        </div>
      </div>
    </Link>
  );
}
