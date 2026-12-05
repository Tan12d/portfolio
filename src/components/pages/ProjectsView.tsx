import PageHeader from "@/components/PageHeader";
import { ArrowUpRight } from "@/components/Icons";
import Spotlight from "@/components/Spotlight";
import { SiGithub } from "react-icons/si";
import type { CSSProperties } from "react";
import { LinkPreview } from "@/components/ui/link-preview";
import { projects } from "@/data/site";
import Image from "next/image";
import HoverRevealCard from "@/components/cards/HoverRevealCard";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode, projectsListNode } from "@/lib/seo/structured-data";
import type { Lang } from "@/i18n/config";
import { pages } from "@/i18n/pages";

// Each project gets its own neon, cycling through the site's three.
const TINTS = ["hsl(var(--accent))", "var(--neon-pink)", "var(--neon-blue)"];
const isRepo = (u: string) => /^https:\/\/github\.com\//.test(u);

// Hover preview uses the project's own screenshot: Microlink's free screenshots run out (HTTP 429) and showed a broken image.
function ProjectLink({ url, img, className, children }: { url: string; img?: string; className: string; children: React.ReactNode }) {
  if (img) return <LinkPreview url={url} isStatic imageSrc={img} className={className}>{children}</LinkPreview>;
  return <a href={url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

/** The Projects page, in any language (src/app/projects/page.tsx and src/app/[lang]/projects/page.tsx). */
export default function ProjectsView({ lang }: { lang: Lang }) {
  const t = pages[lang].projects;
  return (
    <div>
      {lang === "en" && <JsonLd data={graph(routePageNode("projects", "CollectionPage", { mainEntity: { "@id": projectsListNode()["@id"] } }), projectsListNode())} />}
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <ol className="pj-list">
        {projects.map((p, i) => {
          const url = p.live || p.href;
          const tr = t.items[p.title];
          const host = url ? new URL(url).host.replace(/^www\./, "") : t.privateHost;
          const n = String(i + 1).padStart(2, "0");
          return (
            <li key={p.title} className="reveal" style={{ "--pj": TINTS[i % TINTS.length] } as CSSProperties}>
              <Spotlight className={`pj-card ${i % 2 ? "pj-flip" : ""}`} aria-labelledby={`pj-${i}`}>
                <span className="pj-rim" aria-hidden />
                <span className="pj-ghost" aria-hidden>{n}</span>

                <div className="pj-body">
                  <p className="pj-meta">
                    <span className="pj-num">{n}</span>
                    {p.year && <span>{p.year}</span>}
                  </p>
                  <h2 id={`pj-${i}`} className="pj-title">{p.title}</h2>
                  <p className="body-5 mt-4 text-muted">{tr?.desc ?? p.desc}</p>

                  {(p.role || p.challenge) && (
                    <dl className="pj-facts">
                      {p.role && (<div><dt>{t.role}</dt><dd>{tr?.role ?? p.role}</dd></div>)}
                      {p.challenge && (<div><dt>{t.challenge}</dt><dd>{tr?.challenge ?? p.challenge}</dd></div>)}
                    </dl>
                  )}

                  <ul className="pj-tags" aria-label={t.builtWith}>
                    {p.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>

                  <div className="pj-actions">
                    {url ? (
                      <ProjectLink url={url} img={p.image?.src} className="pj-btn pj-btn-main">
                        {p.live || !isRepo(url) ? t.visit : t.github} <ArrowUpRight />
                      </ProjectLink>
                    ) : (
                      <span className="pj-private">{t.private}</span>
                    )}
                    {p.repo && p.repo !== url && (
                      <ProjectLink url={p.repo} img={p.repoImage} className="pj-btn pj-btn-ghost">
                        <SiGithub aria-hidden /> {t.source}
                      </ProjectLink>
                    )}
                  </div>
                </div>

                {/* Browser-window mockup: tilted in 3D, straightens on hover */}
                <div className="pj-stage" aria-hidden={!p.image}>
                  <div className="pj-window">
                    <div className="pj-bar">
                      <i /><i /><i />
                      <span className="pj-url">{host}</span>
                    </div>
                    {p.image ? (
                      <div className="pj-screen">
                        <Image src={p.image.src} alt={tr?.alt ?? p.image.alt} width={p.image.width} height={p.image.height}
                          sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
                        <span className="pj-glare" />
                      </div>
                    ) : (
                      <div className="pj-screen pj-poster">
                        <span className="pj-poster-kicker">{p.tags.join(" · ")}</span>
                        <span className="pj-poster-word">{p.title}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Spotlight>
            </li>
          );
        })}
      </ol>

      {/* Aceternity background-overlay card: a second artwork fades in on hover */}
      <section className="mt-16 grid items-center gap-8 md:grid-cols-2">
        <div className="reveal">
          <h2 className="heading-4 md:heading-3">{t.sideTitle}</h2>
          <p className="body-3 mt-4 text-muted">{t.sideBody}</p>
        </div>
        <div className="reveal">
          <HoverRevealCard href="/gallery" image="/gallery/mountains.webp" hoverImage="/gallery/aurora.webp" title={t.galleryTitle} description={t.galleryDesc} />
        </div>
      </section>
    </div>
  );
}
