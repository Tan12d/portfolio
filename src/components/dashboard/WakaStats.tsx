"use client";
import { useState } from "react";

/**
 * WakaTime coding stats for the Dashboard: headline numbers, time per day and languages. Totals
 * come from the per-day figures so every number on the card agrees; languages are shown as shares
 * of the week. Charts use the site lime, and every value is also printed as text.
 */

export type Slice = { name: string; seconds: number; percent: number };
export type Waka = {
  text?: string;
  error?: string;
  days?: { date: string; seconds: number; text: string }[];
  languages?: Slice[];
  editors?: Slice[];
  categories?: Slice[];
};

const fmt = (sec: number) => {
  const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
};
const dayName = (iso: string, style: "short" | "long" = "short") =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: style, timeZone: "UTC" });
const fullDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export default function WakaStats({ data }: { data: Waka }) {
  const days = data.days ?? [];
  const total = days.reduce((s, d) => s + d.seconds, 0);
  const best = days.reduce<(typeof days)[number] | null>((b, d) => (!b || d.seconds > b.seconds ? d : b), null);

  return (
    <div className="ws">
      <header className="ws-head">
        <h2 className="title-4 text-muted">Coding activity</h2>
        <span className="ws-src">Last 7 days · via WakaTime</span>
      </header>

      <div className="ws-tiles">
        <Tile label="Total coding time" value={fmt(total)} />
        <Tile label="Daily average" value={fmt(days.length ? total / days.length : 0)} />
        <Tile label="Best day" value={best ? fmt(best.seconds) : "—"} note={best ? dayName(best.date, "long") : undefined} />
      </div>

      {days.length > 0 && <DailyBars days={days} bestDate={best?.date} />}

      {data.languages?.length ? <div className="mt-[26px]"><Languages items={data.languages} /></div> : null}
    </div>
  );
}

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="ws-tile">
      <p className="ws-tile-label">{label}</p>
      <p className="ws-tile-value">{value}</p>
      {note && <p className="ws-tile-note">{note}</p>}
    </div>
  );
}

/** Time per day: one series, so one colour and no legend; the title names it. */
function DailyBars({ days, bestDate }: { days: { date: string; seconds: number; text: string }[]; bestDate?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const maxH = Math.max(1, Math.ceil(Math.max(...days.map((d) => d.seconds)) / 3600 / 2) * 2); // round up to an even hour
  const ticks = Array.from({ length: maxH / 2 + 1 }, (_, i) => i * 2);
  return (
    <figure className="ws-daily">
      <figcaption className="ws-sub">Time per day</figcaption>
      <div className="ws-plot" role="img" aria-label={`Coding time per day: ${days.map((d) => `${dayName(d.date, "long")} ${fmt(d.seconds)}`).join(", ")}.`}>
        <div className="ws-axis" aria-hidden>
          {ticks.map((t) => <span key={t} style={{ bottom: `${(t / maxH) * 100}%` }}>{t}h</span>)}
        </div>
        <div className="ws-bars" onPointerLeave={() => setHover(null)}>
          {ticks.map((t) => <i key={t} className="ws-grid-line" style={{ bottom: `calc(22px + (100% - 22px) * ${t / maxH})` }} aria-hidden />)}
          {days.map((d, i) => {
            const pct = (d.seconds / 3600 / maxH) * 100;
            return (
              // Focusable so keyboard users get the same per-day readout as hover.
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              <div key={d.date} className="ws-col" data-on={hover === i || undefined} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0} aria-label={`${fullDate(d.date)}: ${fmt(d.seconds)}`}>
                <span className="ws-bar" style={{ height: `${Math.max(pct, d.seconds ? 1.5 : 0)}%` }}>
                  {d.date === bestDate && <b className="ws-best">{fmt(d.seconds)}</b>}
                </span>
                <span className="ws-day">{dayName(d.date)}</span>
                {hover === i && (
                  <span className="ws-tip" role="tooltip">
                    <span>{fullDate(d.date)}</span>
                    <b>{fmt(d.seconds)}</b>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <details className="ws-table">
        <summary>View as table</summary>
        <table>
          <thead><tr><th scope="col">Day</th><th scope="col">Coding time</th></tr></thead>
          <tbody>{days.map((d) => <tr key={d.date}><td>{fullDate(d.date)}</td><td>{fmt(d.seconds)}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

/** Languages: ranked horizontal bars in one colour; the names and shares are printed beside them. */
function Languages({ items }: { items: Slice[] }) {
  const max = Math.max(...items.map((x) => x.percent), 1);
  return (
    <figure className="ws-langs">
      <figcaption className="ws-sub">Languages</figcaption>
      <ul>
        {items.map((x) => (
          <li key={x.name} title={`${x.name}: ${x.percent.toFixed(1)}% of coding time`}>
            <span className="ws-lang-name">{x.name}</span>
            <span className="ws-track" aria-hidden><span className="ws-fill" data-other={x.name === "Other" || undefined} style={{ width: `${(x.percent / max) * 100}%` }} /></span>
            <span className="ws-lang-pct">{x.percent.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
