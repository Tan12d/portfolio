import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";
import { codolioProfileUrl, getCodolioStats } from "@/lib/codolio";
import { getDailyDevStats } from "@/lib/dailydev";
import { site } from "@/data/site";
import { BRAND, certificates, codingProfiles, devCards, githubImages, leetcodeAwards, leetcodeBadges, type DevImage } from "@/data/developer";


export const metadata: Metadata = pageMetadata("developer");
// Solved counts come from Codolio; re-render with its 6 hour cache.
export const revalidate = 21_600;

export default async function Developer() {
  const [stats, daily] = await Promise.all([getCodolioStats(), getDailyDevStats()]);
  const solvedOn = (name: string) => stats?.platforms.find((p) => p.name === name)?.solved;
  const total = stats?.solved ?? 0;
  const links: { name: string; handle: string; href: string; value?: number; unit: string; share?: number }[] = [
    ...codingProfiles.map((p) => {
      const n = solvedOn(p.codolio);
      return { name: p.name, handle: p.handle, href: p.href, value: n, unit: n ? "solved" : "Problems", share: n && total ? n / total : undefined };
    }),
    { name: "Codolio", handle: "Tan12d", href: codolioProfileUrl, value: stats?.solved, unit: stats ? "in total" : "All platforms" },
    // Shown only with DAILY_DEV_TOKEN set: the handle and link come from the API.
    ...(daily ? [{ name: "daily.dev", handle: daily.username, href: daily.permalink, ...(daily.maxStreak ? { value: daily.maxStreak, unit: "day streak" } : { value: daily.reputation, unit: "reputation" }) }] : []),
    { name: "GitHub", handle: site.github, href: `https://github.com/${site.github}`, unit: "Code" },
    { name: "Medium", handle: "tanmoy234am", href: "https://medium.com/@tanmoy234am", unit: "Writing" },
    { name: "DEV", handle: "tan12d", href: "https://dev.to/tan12d", unit: "Community" },
    { name: "npm", handle: "tan12d", href: "https://www.npmjs.com/~tan12d", unit: "npx tanmoy-das" },
    { name: "Gravatar", handle: "tanmoy234am", href: "https://gravatar.com/tanmoy234am", unit: "Profile" },
  ];

  return (
    <div>
      <JsonLd data={graph(routePageNode("developer", "CollectionPage"))} />
      <PageHeader
        eyebrow="Developer"
        title="Where I *practise.*"
        intro={`My problem solving profiles, badges and yearly recaps${stats ? `: ${stats.solved} questions solved across ${stats.platforms.length} platforms, on ${stats.activeDays} active days` : ""}.`}
      />

      <section aria-labelledby="dv-profiles" className="mt-4">
        <h2 id="dv-profiles" className="title-4 mb-4 text-muted">Profiles</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => {
            const b = BRAND[l.name];
            const Icon = b.icon;
            return (
              <li key={l.name} className="reveal">
                <a href={l.href} target="_blank" rel="me noopener noreferrer" className="dv-card" data-cursor="Open" style={{ "--brand-l": b.light, "--brand-d": b.dark } as CSSProperties}>
                  <span className="dv-icon" aria-hidden><Icon className="size-6" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="title-2 block text-foreground">{l.name}</span>
                    <span className="caption-4 block truncate font-mono text-muted">@{l.handle}</span>
                  </span>
                  <span className="dv-stat">
                    {l.value !== undefined && <b>{l.value.toLocaleString("en-IN")}</b>}
                    <small>{l.unit}</small>
                  </span>
                  <ArrowUpRight className="dv-arrow" aria-hidden />
                  {l.share !== undefined && (
                    <span className="dv-share" aria-hidden><i style={{ width: `${Math.max(l.share * 100, 2)}%` }} /></span>
                  )}
                  <span className="sr-only">{l.share !== undefined ? `, ${Math.round(l.share * 100)}% of all solved` : ""} (opens {l.name} in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <Gallery id="dv-cards" title="Profile cards" items={devCards} className="grid grid-cols-2 gap-4 md:grid-cols-3" aspect="aspect-[3/5]" />
      <Gallery id="dv-badges" title="LeetCode badges" items={leetcodeBadges} className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7" aspect="aspect-square" fit="contain" small />
      <Gallery id="dv-awards" title="LeetCode award letters" items={leetcodeAwards} className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5" aspect="aspect-[9/16]" />
      <Gallery id="dv-certs" title="Certificates & badges" items={certificates} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aspect="aspect-[3/2]" fit="contain" />
      <Gallery id="dv-github" title="GitHub recaps" items={githubImages} className="grid gap-4 sm:grid-cols-2" aspect="aspect-[4/3]" />
    </div>
  );
}

/** A titled grid of images; each opens full size in a new tab. */
function Gallery({ id, title, items, className, aspect, fit = "cover", small }: { id: string; title: string; items: DevImage[]; className: string; aspect: string; fit?: "cover" | "contain"; small?: boolean }) {
  return (
    <section aria-labelledby={id} className="mt-16">
      <h2 id={id} className="title-4 mb-4 text-muted">{title}</h2>
      <ul className={className}>
        {items.map((img) => (
          <li key={img.src} className="reveal">
            <a href={img.src} target="_blank" rel="noopener noreferrer" className="group block">
              <span className={`relative block overflow-hidden rounded-2xl border border-line bg-surface ${aspect} ${small ? "p-2" : ""}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={small ? "120px" : "(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"}
                  className={`${fit === "contain" ? "object-contain p-2" : "object-cover object-top"} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                />
              </span>
              <span className={`${small ? "caption-4 text-center" : "body-5"} mt-2 block text-foreground`}>{img.title}</span>
              <span className="sr-only">(opens the full image in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
