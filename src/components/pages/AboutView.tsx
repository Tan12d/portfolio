import Link from "next/link";
import { hasResume, resumeDownload } from "@/lib/resume";
import PageHeader from "@/components/PageHeader";
import AboutProfile from "@/components/AboutProfile";
import { HomeGlobe, RevealLine } from "@/components/AboutExtras";
import JourneyLog from "@/components/JourneyLog";
import ResumeTicket from "@/components/ResumeTicket";
import { MagneticSpotlightMarquee } from "@/components/ui/magnetic-spotlight-marquee";
import MountWhenVisible from "@/components/MountWhenVisible";
import { journey, site, tech, video } from "@/data/site";
import { ToolsCardClient as ToolsCard } from "@/components/AboutExtras";
import YoutubeEmbed from "@/components/ui/youtube-embed";
import JsonLd from "@/components/seo/JsonLd";
import { person } from "@/config/person";
import { graph, profilePageNode } from "@/lib/seo/structured-data";
import { localize, type Lang } from "@/i18n/config";
import { pages } from "@/i18n/pages";

const tiles = ["typescript", "react", "nextjs", "node", "tailwind", "firebase", "postgres", "git"].map((t) => `/marquee/${t}.svg`);

/** The About page, in any language (src/app/about/page.tsx and src/app/[lang]/about/page.tsx). */
export default function AboutView({ lang }: { lang: Lang }) {
  const t = pages[lang].about;
  return (
    <div className="space-y-24">
      {lang === "en" && <JsonLd data={graph(profilePageNode())} />}
      <section className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
          <div className="reveal flex flex-wrap gap-2">{tech.map((x) => <span key={x} className="chip caption-4">{x}</span>)}</div>
          <p className="reveal body-6 mt-8 text-muted">
            {t.workTogether} <Link href={localize(lang, "/contact")} className="text-foreground underline underline-offset-4">{t.sendMessage}</Link>
            {hasResume() && <>{t.or}<a href={resumeDownload("about")} download="Tanmoy-Das-Resume.pdf" data-umami-event="resume-download" data-umami-event-from="about" className="text-foreground underline underline-offset-4">{t.resume}</a></>}
            {lang === "zh" || lang === "ja" ? "。" : lang === "hi" ? "।" : "."}
          </p>
        </div>
        <div className="reveal flex justify-center">
          <AboutProfile />
        </div>
      </section>

      {/* React Bits Tear Ticket: a boarding pass whose stub downloads the resume */}
      {hasResume() && (
        <section aria-label={t.ticket.hint} className="reveal flex justify-center">
          <ResumeTicket name={person.name} role={person.jobTitle} text={t.ticket} />
        </section>
      )}

      {/* Quick facts + FAQ: plain, crawlable answers (read by search and answer engines as-is) */}
      <section aria-labelledby="quick-answers" className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="reveal">
          <h2 id="quick-answers" className="heading-4 md:heading-3">{t.quick}</h2>
          <p className="body-3 mt-4 text-muted">{t.longBio}</p>
          <dl className="card mt-8 divide-y divide-line p-0">
            {[
              [t.facts.name, person.name],
              [t.facts.role, t.roleValue],
              [t.facts.based, t.basedValue],
              [t.facts.stack, person.skills.join(", ")],
              [t.facts.interests, t.interestsValue],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 px-5 py-3">
                <dt className="caption-3 uppercase tracking-widest text-muted">{k}</dt>
                <dd className="body-6">{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[7.5rem_1fr] gap-4 px-5 py-3">
              <dt className="caption-3 uppercase tracking-widest text-muted">{t.facts.elsewhere}</dt>
              <dd className="body-6 flex flex-wrap gap-x-3 gap-y-1">
                {person.socials.map((s) => (
                  <a key={s.id} href={s.href} rel="me noopener" target="_blank" className="underline underline-offset-4 hover:text-foreground">{s.label}</a>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <div className="grid content-start gap-4">
          {t.faq.map(([q, a]) => (
            <article key={q} className="reveal card p-6">
              <h3 className="title-2">{q}</h3>
              <p className="body-6 mt-2 text-muted">{a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Vengeance UI magnetic spotlight marquee (full bleed): move the cursor over it */}
      <section aria-label={t.whatIDo} className="relative left-1/2 w-screen -translate-x-1/2">
        {/* Perf: its render loop and GSAP marquee never pause, so mount it only near the viewport */}
        <MountWhenVisible className="h-[72vh] min-h-[540px]">
          <MagneticSpotlightMarquee
            className="!h-[72vh] !min-h-[540px]"
            images={tiles}
            title={[]}
            subtitle={t.marqueeSub}
            paragraphs={t.marqueeParas}
            navEmail={`github.com/${site.github}`}
            navLinks={t.marqueeNav}
            footerText={t.marqueeFooter}
          />
        </MountWhenVisible>
      </section>

      {/* The journey as `git log --graph`: education branches off and merges into the career line */}
      <JourneyLog
        title={t.journeyTitle}
        intro={t.journeyDesc}
        entries={journey.map((j, i) => ({ year: j.year, title: t.journey[i]?.[0] ?? j.title, body: t.journey[i]?.[1] ?? j.body, branch: "branch" in j ? j.branch : undefined }))}
      />

      {/* Aceternity tools card + Arise UI YouTube embed (shown once a video ID is set in src/data/site.ts) */}
      <section className={`grid grid-cols-[minmax(0,1fr)] items-center gap-8 ${video.youtubeId ? "md:grid-cols-[1fr_1.4fr]" : "md:grid-cols-2"}`}>
        <div className="reveal flex justify-center">
          <ToolsCard />
        </div>
        {video.youtubeId ? (
          <div className="reveal">
            <h2 className="heading-5 mb-4">{video.title || t.watch}</h2>
            <YoutubeEmbed videoId={video.youtubeId} autoPlay={false} mute={false} loop={false} controls mask={false} className="overflow-hidden rounded-2xl border border-line" />
          </div>
        ) : (
          <div className="reveal">
            <h2 className="heading-4 md:heading-3">{t.toolsetTitle}</h2>
            <p className="body-3 mt-4 text-muted">{t.toolsetBody}</p>
          </div>
        )}
      </section>

      {/* Aceternity SVG mask effect */}
      <section className="reveal">
        <RevealLine />
      </section>

      {/* Aceternity 3D globe */}
      <section className="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="reveal">
          <h2 className="heading-4 md:heading-3">{t.basedTitle}</h2>
          <p className="body-3 mt-4 text-muted">{t.basedBody}</p>
        </div>
        <div className="reveal">
          <HomeGlobe />
        </div>
      </section>
    </div>
  );
}
