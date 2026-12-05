import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";
import Peep from "react-peeps";
import { manifest } from "@/data/manifest";

export const metadata: Metadata = pageMetadata("manifest");

/** Goals, dreams, values and wishlist: a Notion-style hero, an overall progress card, then one card per list with its own bar. */
export default function Manifest() {
  const all = manifest.flatMap((g) => g.items);
  const done = all.filter((w) => w.done).length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;

  return (
    <div>
      <JsonLd data={graph(routePageNode("manifest"))} />

      {/* Hero in the style of Notion's: a tight headline with icons set into the words, a short line,
          one button, then a row of hand-drawn people (Open Peeps by Pablo Stanley, CC0, via react-peeps). */}
      <header className="mx-hero">
        <h1 className="mx-headline">
          My <span className="mx-ico" aria-hidden>🎯</span>goals, <span className="mx-ico" aria-hidden>✨</span>wishes,
          <br /> &amp; <span className="mx-ico" aria-hidden>📚</span>learning. Manifested.
        </h1>
        <p className="mx-lede">A public record of my goals, dreams, values and wishlist.<br />Updated as I grow, in public.</p>
        <a href="#list" className="mx-cta">See the list <span aria-hidden>↓</span></a>
        <div className="mx-peeps" aria-hidden>
          <Peep body="Device" hair="LongBangs" face="Calm" accessory="None" facialHair="None" strokeColor="currentColor" backgroundColor="var(--bg)" style={{ width: "100%", height: "auto" }} />
          <Peep body="PointingUp" hair="ShortWavy" face="SmileBig" accessory="None" facialHair="None" strokeColor="currentColor" backgroundColor="var(--bg)" style={{ width: "100%", height: "auto" }} />
          <Peep body="Paper" hair="LongCurly" face="Smile" accessory="GlassRound" facialHair="None" strokeColor="currentColor" backgroundColor="var(--bg)" style={{ width: "100%", height: "auto" }} />
        </div>
      </header>

      <div id="list" className="mx-auto max-w-[760px] scroll-mt-24">
      <p className="mx-eyebrow">Personal</p>
      <h2 className="mx-title">Manifest <span aria-hidden>📜</span></h2>

      <div className="mx-total">
        <div>
          <p className="mx-total-count">{done} / {all.length} completed</p>
          <p className="mx-total-sub">Keep pushing forward! <span aria-hidden>🚀</span></p>
        </div>
        <p className="mx-total-pct" aria-label={`${pct}% completed`}>{pct}%</p>
      </div>

      <div className="mx-grid">
        {manifest.map((g) => {
          const d = g.items.filter((w) => w.done).length;
          return (
            <section key={g.id} aria-labelledby={`mx-${g.id}`} className="mx-card">
              <div className="mx-head">
                <h3 id={`mx-${g.id}`} className="mx-h2"><span aria-hidden>{g.emoji}</span> {g.title}</h3>
                <span className="mx-count">{d}/{g.items.length}</span>
              </div>
              <p className="mx-blurb">{g.blurb}</p>
              <div className="mx-bar" role="img" aria-label={`${d} of ${g.items.length} done`}><i style={{ width: `${g.items.length ? (d / g.items.length) * 100 : 0}%` }} /></div>
              <ul className="mx-list">
                {g.items.map((w) => (
                  <li key={w.title} className={w.done ? "is-done" : ""}>
                    <span className="mx-mark" aria-hidden>{w.done ? "✓" : ""}</span>
                    <span>{w.title}</span>
                    {w.done && <span className="sr-only"> (done)</span>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      </div>
    </div>
  );
}
