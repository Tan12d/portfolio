import Link from "next/link";
import Image from "next/image";
import TaglineReveal from "@/components/TaglineReveal";
import HeroModel from "@/components/HeroModel";
import HeroMascot from "@/components/HeroMascot";
import TechOrbit from "@/components/TechOrbit";
import TextRibbon from "@/components/TextRibbon";
import ExploreMenu from "@/components/ExploreMenu";
import CoverText from "@/components/CoverText";
import { Cards as CraftCards } from "@/blocks/interface-crafts-cards";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { ArrowRight } from "@/components/Icons";
import HeroAnnotations from "@/components/HeroAnnotations";
import HeroLaser from "@/components/HeroLaser";
import PhonePreview from "@/components/PhonePreview";
import CassetteDeck from "@/components/CassetteDeck";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import { withAccents } from "@/components/PageHeader";
import { projects, tech, testimonials } from "@/data/site";
import JsonLd from "@/components/seo/JsonLd";
import { graph, ids, routePageNode } from "@/lib/seo/structured-data";
import { hasResume, resumeDownload } from "@/lib/resume";
import type { CSSProperties } from "react";
import { localize, type Lang } from "@/i18n/config";
import { pages } from "@/i18n/pages";
import { ui } from "@/i18n/ui";

// Same per-project neons as the Projects page.
const TINTS = ["hsl(var(--accent))", "var(--neon-pink)", "var(--neon-blue)"];

const CRAFT_ART = [
  { image: "/gallery/voronoi.webp", className: "bg-accent text-accent-fg" },
  { image: "/gallery/bauhaus.webp", className: "bg-surface border border-line text-foreground" },
  { image: "/gallery/truchet.webp", className: "bg-foreground text-background" },
  { image: "/gallery/flow-field.webp", className: "bg-surface-2 border border-line text-foreground" },
];

/** The home page, in any language (src/app/page.tsx and src/app/[lang]/page.tsx). */
export default function HomeView({ lang }: { lang: Lang }) {
  const t = pages[lang].home;
  const items = pages[lang].projects.items;
  const href = (h: string) => localize(lang, h);
  return (
    <div className="home-lime space-y-32">
      {lang === "en" && <JsonLd data={graph(routePageNode("home", "WebPage", { about: { "@id": ids.person }, mainEntity: { "@id": ids.person } }))} />}
      {/* Hero */}
      <section className="relative isolate grid items-center gap-12 pt-8 lg:grid-cols-[1.3fr_1fr]">
        {/* React Bits Laser Flow: a beam in the accent colour landing on the terminal card (desktop) */}
        <HeroLaser />
        {/* Underline, circle, highlight: a rough-notation annotation group played in order */}
        <HeroAnnotations>
          {/* Chibi me: watches the cursor, reacts when clicked */}
          <div className="hero-in flex items-end gap-3">
            <HeroMascot size={120} className="-mb-2 -ml-3" />
            <p className="caption-3 mb-3 inline-flex items-center gap-2 uppercase tracking-widest text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" /> {ui[lang].place}
            </p>
          </div>
          <h1 className="hero-in hero-text heading-3 mt-4 max-w-[680px] sm:heading-2 lg:heading-1">
            {withAccents(t.hero1)}
            <br className="hidden sm:block" /> {withAccents(t.hero2, "text-neon-pink")}
          </h1>
          <p className="hero-in body-3 mt-6 max-w-[680px] text-muted">
            {t.introA}
            <span data-annotate className="relative inline-block text-foreground transition-colors duration-500 group-data-[annotated]/notes:text-accent-fg">{t.introHl}</span>
            {t.introB}
          </p>
          <div className="hero-in mt-8 flex flex-wrap items-center gap-4">
            <InteractiveHoverLink href={href("/contact")} className="button-md border-accent !bg-accent text-accent-fg">{t.start}</InteractiveHoverLink>
            {hasResume() && (
              <a href={resumeDownload("home")} download="Tanmoy-Das-Resume.pdf" className="resume-btn" data-cursor="Download" data-umami-event="resume-download" data-umami-event-from="home">
                <span className="resume-btn-icon" aria-hidden>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <g className="resume-btn-arrow"><path d="M12 4v11" /><path d="m7 10 5 5 5-5" /></g>
                    <path d="M5 20h14" />
                  </svg>
                </span>
                <span className="button-md">{t.resume}</span>
                <span className="resume-btn-tag" aria-hidden>PDF</span>
                <span className="sr-only">{t.resumeSr}</span>
              </a>
            )}
            <Link href={href("/projects")} className="body-5 text-muted underline-offset-4 transition-colors duration-300 hover:text-foreground hover:underline">{t.seeWork}</Link>
          </div>
          <p className="hero-in caption-4 mt-10 text-muted">{t.workingWith} {tech.slice(0, 4).join(", ")}</p>
        </HeroAnnotations>

        <div id="hero-card" className="reveal card w-full max-w-lg justify-self-center overflow-hidden p-2 lg:max-w-none">
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="h-3 w-3 rounded-full bg-surface-2" /><span className="h-3 w-3 rounded-full bg-surface-2" /><span className="h-3 w-3 rounded-full bg-surface-2" />
            <span className="caption-5 ml-2 font-mono text-muted">~/tanmoy</span>
          </div>
          <HeroModel drag={t.dragSpin} terminal={t.openTerminal} />
        </div>

      </section>

      {/* Tech stack, Magic UI scroll based velocity */}
      {/* Two crossed "tapes": lime on top, neon pink underneath. */}
      <section aria-label={t.techStack} className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip py-6">
        <div className="relative z-10 -rotate-2 bg-accent py-4 md:py-6">
          <ScrollVelocityContainer className="heading-4 md:heading-2 text-accent-fg">
            <ScrollVelocityRow baseVelocity={3} direction={1}>
              {tech.map((x) => <span key={x} className="mx-6">{x}</span>)}
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>
        <div className="mt-2 rotate-2 bg-neon-pink py-4 md:mt-0 md:py-6">
          <ScrollVelocityContainer className="heading-4 md:heading-2 text-[#0a0a0a]">
            <ScrollVelocityRow baseVelocity={3} direction={-1}>
              {t.tape.map((x) => <span key={x} className="mx-6">{x}</span>)}
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>
      </section>

      {/* Selected work */}
      <section>
        <div className="reveal mb-8 flex items-end justify-between gap-4">
          <h2 className="heading-4 md:heading-3">{withAccents(t.selected)}</h2>
          <Link href={href("/projects")} className="body-5 inline-flex items-center gap-1 text-muted transition-colors duration-300 hover:text-foreground">{t.allProjects} <ArrowRight /></Link>
        </div>
        {/* A quieter take on the Projects page cards: a flat browser window with the screenshot, then the text. */}
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => {
            const url = p.live || p.href;
            const host = url ? new URL(url).host.replace(/^www\./, "") : "private";
            return (
              <Link key={p.title} href={href("/projects")} className="reveal sw-card" style={{ "--pj": TINTS[i % TINTS.length] } as CSSProperties}>
                <div className="sw-window" aria-hidden>
                  <div className="pj-bar"><i /><i /><i /><span className="pj-url">{host}</span></div>
                  {p.image ? (
                    // next/image serves a resized copy (the originals are up to 1888px wide)
                    <Image src={p.image.src} alt={items[p.title]?.alt ?? p.image.alt} width={p.image.width} height={p.image.height} sizes="(min-width: 768px) 50vw, 100vw" />
                  ) : (
                    <div className="pj-poster"><span className="pj-poster-kicker">{p.tags.join(" · ")}</span><span className="pj-poster-word">{p.title}</span></div>
                  )}
                </div>
                <div className="sw-body">
                  <p className="sw-meta"><span>{String(i + 1).padStart(2, "0")}</span>{p.year && <> · {p.year}</>}</p>
                  <h3 className="title-2">{p.title}</h3>
                  <p className="body-6 sw-desc mt-2 text-muted">{items[p.title]?.desc ?? p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((x) => <span key={x} className="chip caption-4 !bg-background">{x}</span>)}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* This site, live inside an iPhone (Avara UI mockup) */}
      <section className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div className="reveal max-w-[560px]">
          <h2 className="heading-4 md:heading-3">{withAccents(t.phoneTitle)}</h2>
          <p className="body-3 mt-4 text-muted">{t.phoneBody}</p>
        </div>
        <div className="reveal justify-self-center">
          <PhonePreview title={t.phoneFrame} />
        </div>
      </section>

      {/* Press play: the owner's cassette recorder with their tape */}
      <section className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
        <div className="reveal justify-self-center">
          <CassetteDeck play={t.tapePlay} stop={t.tapeStop} />
        </div>
        <div className="reveal max-w-[560px] max-md:order-first">
          <h2 className="heading-4 md:heading-3">{withAccents(t.tapeTitle, "text-neon-pink")}</h2>
          <p className="body-3 mt-4 text-muted">{t.tapeBody}</p>
        </div>
      </section>

      {/* Tagline reveal */}
      <section className="py-16">
        <TaglineReveal lines={t.tagline} />
      </section>

      {/* React Bits text loop */}
      <TextRibbon />

      {/* How I work */}
      <section>
        <div className="reveal mb-4 max-w-[680px]">
          <h2 className="heading-4 md:heading-3">{withAccents(t.howWork, "text-neon-pink")}</h2>
          <p className="body-3 mt-4 text-muted">{t.howIntro}</p>
        </div>
        {/* Aceternity interface crafts cards */}
        <div className="reveal h-[36rem] overflow-x-clip">
          <CraftCards items={t.crafts.map(([title, description], i) => ({ title, description, ...CRAFT_ART[i] }))} />
        </div>
      </section>

      {/* Aceternity animated testimonials: shown once real quotes are added in src/data/site.ts */}
      {testimonials.length > 0 && (
        <section>
          <h2 className="reveal heading-4 mb-8 md:heading-3">{t.kindWords}</h2>
          <div className="reveal">
            <AnimatedTestimonials testimonials={testimonials} autoplay />
          </div>
        </section>
      )}

      {/* Toolbox: Vengeance UI solar system */}
      <section>
        <div className="reveal mb-4 max-w-[680px]">
          <h2 className="heading-4 md:heading-3">{withAccents(t.toolbox, "text-neon-blue")}</h2>
          <p className="body-3 mt-4 text-muted">{t.toolboxIntro}</p>
        </div>
        <div className="reveal overflow-x-clip py-16 md:py-24">
          <TechOrbit />
        </div>
      </section>

      {/* Explore: React Bits flowing menu */}
      <section>
        <h2 className="reveal heading-4 mb-8 md:heading-3">{withAccents(t.exploreMore, "text-neon-blue")}</h2>
        <div className="reveal">
          <ExploreMenu />
        </div>
      </section>

      {/* Final CTA */}
      <section className="reveal rounded-3xl bg-accent px-6 py-16 text-center text-accent-fg">
        <h2 className="on-accent heading-4 mx-auto max-w-[680px] md:heading-3">{withAccents(t.cta1)}</h2>
        {/* Aceternity cover */}
        <div className="heading-5 mx-auto mt-4 max-w-[680px] md:heading-4">{t.cta2}<CoverText>{t.warp}</CoverText>{t.warpAfter}</div>
        <p className="body-3 mx-auto mt-4 max-w-[480px] opacity-70">{t.ctaBody}</p>
        <div className="mt-8"><InteractiveHoverLink href={href("/contact")} className="button-md border-accent-fg text-foreground">{t.start}</InteractiveHoverLink></div>
      </section>
    </div>
  );
}
