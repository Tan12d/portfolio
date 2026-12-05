import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PageHeader from "@/components/PageHeader";
import BentoTile from "@/components/BentoTile";
import { getPosts } from "@/lib/blog";
import { quotes, site, tech } from "@/data/site";
import type { CSSProperties } from "react";
import { BRAND, codingProfiles } from "@/data/developer";
import { getCodolioStats } from "@/lib/codolio";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("explore");
// The Coding profiles tile shows live solved counts (Codolio, cached 6 h).
export const revalidate = 21_600;

// A small static slice of the ASCII torus for the Home tile.
const ASCII = [
  "      @@@@@@@@$$$$      ",
  "   $$##########***##    ",
  " ##**!!!!!!==;;;;::!!*  ",
  "**!!==;;::~~--,,..::!!* ",
  "!!==;:~-,.      .,~:==! ",
  " ==;:-..          .-:=  ",
  "  ;:~-..        ..-~:   ",
  "    ~~--,,....,,--~~    ",
].join("\n");

// Decorative contribution-style grid for the Dashboard tile (fixed pattern, not real data).
const NEONS = ["hsl(var(--accent))", "var(--neon-pink)", "var(--neon-blue)"];
const CELLS = Array.from({ length: 5 * 18 }, (_, i) => [0, 1, 0, 2, 1, 3, 0, 1, 2, 4, 1, 0, 2][(i * 7 + (i % 5)) % 13]);

export default async function Explore() {
  const stats = await getCodolioStats();
  const posts = getPosts();
  const latest = posts[0];
  const [quote, author] = quotes[new Date().getDate() % quotes.length];

  return (
    <div>
      <JsonLd data={graph(routePageNode("explore"))} />
      <PageHeader eyebrow="Explore" title="The whole site, *in one grid.*" intro="Every page in one place, including the corners the menus don't reach. Pick a tile." />

      <div className="bento-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Home: feature tile */}
        <BentoTile href="/" eyebrow="Start here" title="Home" description="The hero, selected work, the toolbox in orbit and more." className="sm:col-span-2 sm:row-span-2">
          <div className="flex h-full flex-col justify-between gap-4">
            <p className="hero-text heading-4 lg:heading-3">
              I build fast, <em>focused</em> web apps
            </p>
            <pre aria-hidden className="bento-zoom overflow-hidden font-mono text-[11px] leading-[13px] text-accent/80">{ASCII}</pre>
          </div>
        </BentoTile>

        {/* Gallery: tall image tile */}
        <BentoTile href="/gallery" eyebrow="Art" title="Gallery" description="Twelve generative pieces drawn by code." className="sm:row-span-2">
          <div className="absolute inset-0 -m-5 mb-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gallery/flow-field.webp" alt="" loading="lazy" className="bento-zoom h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
          </div>
        </BentoTile>

        {/* About */}
        <BentoTile href="/about" eyebrow="Me" title="About" description="Profile, journey and the globe.">
          <div className="flex h-full items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.avatar} alt="" width={56} height={56} loading="lazy" className="bento-zoom size-14 rounded-full border border-line object-cover" />
            <p className="body-6 text-muted">{site.location}</p>
          </div>
        </BentoTile>

        {/* Projects */}
        <BentoTile href="/projects" eyebrow="Work" title="Projects" description="Things I've built and shipped.">
          <div className="absolute inset-0 -m-5 mb-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gallery/bauhaus.webp" alt="" loading="lazy" className="bento-zoom h-full w-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
          </div>
        </BentoTile>

        {/* Blog: wide tile with the latest post */}
        <BentoTile href="/blog" eyebrow="Writing" title="Blog" description={`${posts.length} ${posts.length === 1 ? "post" : "posts"} on building for the web.`} className="sm:col-span-2">
          {latest && (
            <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-background/60 p-4">
              <p className="caption-4 text-muted">Latest · {latest.date} · {latest.minutes} min read</p>
              <p className="title-2 mt-1">{latest.title}</p>
              <p className="body-6 mt-1 line-clamp-1 text-muted">{latest.summary}</p>
            </div>
          )}
        </BentoTile>

        {/* Coding profiles: platform logos in their brand colours, with live solved counts */}
        <BentoTile href="/developer" eyebrow="Practice" title="Coding profiles" description={stats ? `${stats.solved} questions solved across LeetCode, GeeksforGeeks, CodeChef and HackerRank.` : "LeetCode, GeeksforGeeks, CodeChef, HackerRank and my badges."} className="sm:col-span-2 sm:row-span-2">
          <div aria-hidden className="bento-zoom grid h-full grid-cols-2 content-center gap-3">
            {codingProfiles.map((p) => {
              const b = BRAND[p.name];
              const Icon = b.icon;
              const n = stats?.platforms.find((x) => x.name === p.codolio)?.solved;
              return (
                <div key={p.name} className="dv-chip" style={{ "--brand-l": b.light, "--brand-d": b.dark } as CSSProperties}>
                  <Icon className="size-6 shrink-0" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-foreground">{p.name}</span>
                    {n !== undefined && <span className="block font-mono text-xs text-muted">{n} solved</span>}
                  </span>
                </div>
              );
            })}
          </div>
        </BentoTile>

        {/* Dashboard */}
        <BentoTile href="/dashboard" eyebrow="Stats" title="Dashboard" description="Coding time and GitHub activity.">
          <div aria-hidden className="bento-zoom grid h-full content-center gap-[3px]" style={{ gridTemplateColumns: "repeat(18, minmax(0, 1fr))" }}>
            {CELLS.map((v, i) => (
              <span key={i} className="aspect-square rounded-[2px]" style={{ background: v === 0 ? "var(--surface-2)" : NEONS[v % 3], opacity: v === 0 ? 1 : 0.45 + v * 0.14 }} />
            ))}
          </div>
        </BentoTile>

        {/* Gesture Lab: 2x2 feature tile */}
        <BentoTile href="/gestures" eyebrow="Lab" title="Gesture Lab" description="Move, rotate and resize 3D shapes with your hands through the webcam." className="sm:col-span-2 sm:row-span-2">
          <div aria-hidden className="bento-zoom relative flex h-full items-center justify-center">
            <span className="absolute left-[18%] top-[22%] size-16 rotate-12 rounded-2xl bg-neon-blue/80" />
            <span className="absolute right-[20%] top-[30%] size-14 rounded-full bg-neon-pink/80" />
            <span className="absolute bottom-[18%] left-[38%] size-20 rounded-full border-[10px] border-accent/80" />
            <span className="relative text-7xl drop-shadow-lg transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">🤏</span>
          </div>
        </BentoTile>

        {/* Games */}
        <BentoTile href="/games" eyebrow="Play" title="Games" description="Rock paper scissors, typing test, pixel trail.">
          <div aria-hidden className="bento-zoom flex h-full items-center justify-center gap-3 text-4xl">
            <span className="transition-transform duration-500 group-hover:-rotate-12">✊</span>
            <span className="transition-transform delay-75 duration-500 group-hover:-translate-y-1">✋</span>
            <span className="transition-transform delay-150 duration-500 group-hover:rotate-12">✌</span>
          </div>
        </BentoTile>

        {/* Terminal */}
        <BentoTile href="/terminal" eyebrow="Shell" title="Terminal" description="Explore the site by typing commands.">
          <div aria-hidden className="flex h-full flex-col justify-center rounded-2xl bg-[#131209] p-4 font-mono text-xs leading-5 text-[#e5e5e5]">
            <p><span className="text-accent">$</span> whoami</p>
            <p className="text-white/60">tanmoy</p>
            <p><span className="text-accent">$</span> help<span className="bento-caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-[#e5e5e5]" /></p>
          </div>
        </BentoTile>

        {/* Quotes: wide */}
        <BentoTile href="/quotes" eyebrow="Words" title="Quotes" description="Lines I keep coming back to." className="sm:col-span-2">
          <figure className="flex h-full flex-col justify-center">
            <blockquote className="serif-accent text-2xl leading-snug">“{quote}”</blockquote>
            <figcaption className="caption-4 mt-2 text-muted">{author} · quote of the day</figcaption>
          </figure>
        </BentoTile>

        {/* Contact */}
        <BentoTile href="/contact" eyebrow="Say hi" title="Contact" description="Start a project or ask a question.">
          <div className="flex h-full items-center">
            <span className="btn button-sm">Start a project</span>
          </div>
        </BentoTile>

        {/* Guestbook */}
        <BentoTile href="/guestbook" eyebrow="Visitors" title="Guestbook" description="Leave a note for future visitors." className="sm:col-span-2">
          <div aria-hidden className="flex h-full flex-col justify-center gap-2">
            <span className="caption-4 w-fit max-w-full truncate rounded-2xl rounded-bl-sm border border-line bg-background/60 px-3 py-1.5">Love the ASCII torus!</span>
            <span className="caption-4 ml-auto w-fit max-w-full truncate rounded-2xl rounded-br-sm bg-accent/15 px-3 py-1.5 text-accent">Thanks for stopping by</span>
          </div>
        </BentoTile>

        {/* Tech stack (links to About, where the toolbox lives) */}
        <BentoTile href="/about" eyebrow="Toolbox" title="Stack" description="What I build with." className="sm:col-span-2">
          <div className="flex h-full flex-wrap content-center gap-1.5">
            {tech.map((t) => <span key={t} className="chip caption-4 !bg-background">{t}</span>)}
          </div>
        </BentoTile>

        {/* Each blog post gets its own tile */}
        {posts.map((p) => (
          <BentoTile key={p.slug} href={`/blog/${p.slug}`} eyebrow="Blog post" title={p.title} description={p.summary}>
            <div className="flex h-full items-center">
              <span className="caption-4 rounded-full border border-line px-3 py-1 text-muted">{p.minutes} min read</span>
            </div>
          </BentoTile>
        ))}

        {/* Privacy */}
        <BentoTile href="/privacy" eyebrow="Fine print" title="Privacy" description="What this site collects (not much).">
          <div aria-hidden className="flex h-full items-center">
            <svg viewBox="0 0 24 24" className="bento-zoom size-12 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.4 7.5 9.5 4.3-1.1 7.5-5 7.5-9.5V6L12 3Z" /><path d="m9 12 2 2 4-4" /></svg>
          </div>
        </BentoTile>

        {/* The 404 page, reached through a page that doesn't exist */}
        <BentoTile href="/this-page-does-not-exist" eyebrow="Secret" title="Lost page" description="Where broken links end up. It's ASCII." className="sm:col-span-2">
          <div aria-hidden className="flex h-full items-center justify-center">
            <span className="bento-glitch heading-2 text-accent" data-text="404">404</span>
          </div>
        </BentoTile>
      </div>
    </div>
  );
}
