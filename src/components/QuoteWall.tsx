"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Copy } from "lucide-react";
import { sileo } from "sileo";
import { sfx } from "@/lib/sound";

/**
 * Quotes page: one quote on a large "stage", plus a numbered index of all of them.
 * Picking a row (or Previous / Next) puts that quote on the stage. Starts on the quote of the
 * day, chosen on the server so the first render matches.
 */
export default function QuoteWall({ quotes, start }: { quotes: readonly (readonly [string, string])[]; start: number }) {
  const [i, setI] = useState(start);
  const [q, by] = quotes[i];
  const n = quotes.length;
  const pad = (x: number) => String(x + 1).padStart(2, "0");

  const go = (next: number) => {
    setI((next + n) % n);
    sfx("tick");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`“${q}” (${by})`);
      sileo.success({ title: "Quote copied", description: by });
    } catch {
      sileo.error({ title: "Couldn't copy", description: "Your browser blocked clipboard access. Select the text instead." });
    }
  };

  return (
    <div className="space-y-12">
      {/* Stage */}
      <section className="reveal qt-stage" aria-label="Featured quote">
        <span className="qt-mark" aria-hidden>“</span>
        <div className="qt-meta">
          <span className="caption-3 uppercase tracking-widest text-muted">
            {i === start ? "Quote of the day" : "Quote"} · <span className="tabular-nums text-foreground">{pad(i)}</span> / {pad(n - 1)}
          </span>
          <ol className="qt-dots" aria-hidden>
            {quotes.map((_, k) => <li key={k} data-on={k === i || undefined} />)}
          </ol>
        </div>

        {/* key re-mounts the figure so each quote rises in; aria-live announces the new one */}
        <figure key={i} className="qt-figure" aria-live="polite">
          <blockquote className="qt-quote">{q}</blockquote>
          <figcaption className="qt-by"><span aria-hidden className="qt-dash" />{by}</figcaption>
        </figure>

        <div className="qt-controls">
          <button type="button" className="qt-btn" onClick={() => go(i - 1)} aria-label="Previous quote" data-cursor="Prev">
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button type="button" className="qt-btn" onClick={() => go(i + 1)} aria-label="Next quote" data-cursor="Next">
            <ArrowRight className="size-4" aria-hidden />
          </button>
          <button type="button" className="qt-btn qt-btn-text button-sm" onClick={copy} data-cursor="Copy">
            <Copy className="size-4" aria-hidden /> Copy
          </button>
        </div>
      </section>

      {/* Index */}
      <section aria-labelledby="qt-index-h">
        <h2 id="qt-index-h" className="caption-3 mb-4 uppercase tracking-widest text-muted">All {n} quotes</h2>
        <ol className="qt-list">
          {quotes.map(([text, author], k) => (
            <li key={text} className="reveal">
              <button type="button" className="qt-row" aria-pressed={k === i} onClick={() => { go(k); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}>
                <span className="qt-num tabular-nums" aria-hidden>{pad(k)}</span>
                <span className="qt-row-text">
                  <span className="body-3 text-foreground">{text}</span>
                  <span className="caption-4 text-muted">{author}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
