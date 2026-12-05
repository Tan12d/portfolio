"use client";
import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import ActivityTerrain from "@/components/kokonutui/activity-terrain";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";
import { site } from "@/data/site";
import { StackedBars, type VisitDay } from "@/components/traffic/StackedBars";
import YearPicker from "@/components/YearPicker";
import WakaStats, { type Waka } from "@/components/dashboard/WakaStats";
import CodolioStats from "@/components/dashboard/CodolioStats";
import type { CodolioStats as Codolio } from "@/lib/codolio";


export default function Dashboard() {
  const [wk, setWk] = useState<Waka | null>(null);
  const [cd, setCd] = useState<Codolio | { error: string } | null>(null);
  const [visits, setVisits] = useState<VisitDay[] | null>(null);
  const [gh, setGh] = useState<{ date: string; count: number }[] | null>(null);
  const [totals, setTotals] = useState<Record<string, number>>({});
  const [period, setPeriod] = useState("last"); // "last" = the last 12 months, or a year like "2024"
  useEffect(() => {
    // Every year in one request (public feed, no token). It arrives newest year first, so sort by date.
    fetch(`https://github-contributions-api.jogruber.de/v4/${site.github}?y=all`)
      .then((r) => r.json())
      .then((d) => {
        setGh([...(d.contributions ?? [])].sort((a, b) => a.date.localeCompare(b.date)));
        setTotals(d.total ?? {});
      })
      .catch(() => setGh([]));
    fetch("/api/visits", { cache: "no-store" }).then((r) => r.json()).then((d) => setVisits(d.days ?? [])).catch(() => setVisits([]));
    fetch("/api/wakatime").then((r) => r.json()).then(setWk).catch(() => setWk({ error: "Could not load WakaTime data." }));
    fetch("/api/codolio").then((r) => r.json()).then(setCd).catch(() => setCd({ error: "Could not load Codolio stats." }));  }, []);

  // the days to draw: the last 365 up to today, or one calendar year (never days still in the future)
  const today = new Date().toISOString().slice(0, 10);
  const past = (gh ?? []).filter((d) => d.date <= today);
  const lastYear = past.slice(-365);
  const shown = period === "last" ? lastYear : past.filter((d) => d.date.startsWith(period));
  const yearOptions = [
    { value: "last", label: "Last 12 months", total: lastYear.reduce((n, d) => n + d.count, 0) },
    ...Object.keys(totals).sort().reverse().map((y) => ({ value: y, label: y, total: totals[y] })),
  ];

  return (
    <div>
      <PageHeader eyebrow="Dashboard" title="What I've been coding *lately.*" />
      <div className="space-y-4">
        {/* Aceternity text flipping board */}
        <section className="reveal" aria-label="Status board: now building this portfolio, based in Jamshedpur">
          <TextFlippingBoard rows={["", "  NOW BUILDING", "  THIS PORTFOLIO", "", "  BASED IN JAMSHEDPUR", ""]} className="max-w-none border border-line !bg-surface" />
        </section>
        <section className="reveal card p-6">
          {!wk && (
            <>
              <h2 className="title-4 text-muted">Coding activity</h2>
              <div className="mt-4 grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}</div>
              <div className="skeleton mt-6 h-[200px] w-full rounded-2xl" />
            </>
          )}
          {wk && !wk.error && <WakaStats data={wk} />}
          {wk?.error && (
            <>
              <h2 className="title-4 text-muted">Coding activity</h2>
              <div className="mt-4 rounded-lg bg-background p-6 text-center">
                <p className="body-6 text-muted">{wk.error}</p>
              </div>
            </>
          )}
        </section>
        <section className="reveal card p-6">
          {!cd && (
            <>
              <h2 className="title-4 text-muted">Problem solving</h2>
              <div className="mt-4 grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}</div>
              <div className="skeleton mt-6 h-[140px] w-full rounded-2xl" />
            </>
          )}
          {cd && "solved" in cd && <CodolioStats data={cd} />}
          {cd && "error" in cd && (
            <>
              <h2 className="title-4 text-muted">Problem solving</h2>
              <div className="mt-4 rounded-lg bg-background p-6 text-center">
                <p className="body-6 text-muted">{cd.error}</p>
              </div>
            </>
          )}
        </section>
        <section className="reveal">
          <h2 className="title-4 mb-3 text-muted">Website visits</h2>
          {/* Bencho "Stacked bars" block, fed by the anonymous counter in /api/visits */}
          {visits ? <StackedBars days={visits} /> : <div className="skeleton h-[260px] w-full rounded-[18px]" />}
        </section>
        <section className="reveal">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 className="title-4 text-muted">GitHub activity</h2>
            {Object.keys(totals).length > 0 && (
              <YearPicker label="Show GitHub activity for" options={yearOptions} value={period} onChange={setPeriod} />
            )}
          </div>
          {/* Kokonut UI Activity Terrain (MIT), fed by public GitHub contributions */}
          {!gh ? (
            <div className="skeleton h-[380px] w-full rounded-3xl" />
          ) : shown.length ? (
            <ActivityTerrain
              key={period} // a fresh mount replays the rise-up intro for each period
              title={`@${site.github} on GitHub`}
              data={shown.map((d) => d.count)}
              endDate={shown[shown.length - 1].date}
              rangeLabel={period === "last" ? undefined : `in ${period}`}
              className="max-w-none border-line bg-surface dark:border-line dark:bg-surface"
            />
          ) : (
            <div className="card p-6 text-center"><p className="body-6 text-muted">Could not load GitHub activity.</p></div>
          )}
        </section>
      </div>
    </div>
  );
}
