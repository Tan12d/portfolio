"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Rating } from "@tgwf/co2";

/**
 * Live carbon footprint of this visit, measured in the visitor's own browser.
 * Bytes = what the browser actually downloaded (Resource Timing transferSize, so cached files count
 * as 0), converted to grams of CO2e with CO2.js (Green Web Foundation, Sustainable Web Design
 * model v4). The A+ to F rating is SWD's per-page-view scale, so it grades the average per page viewed
 * in this visit (the total keeps growing as you browse; grading the total would always end at F).
 * Nothing is sent anywhere.
 * Updates as the visitor browses, since this is a single-page app and every new file is counted.
 */

type Reading = { bytes: number; grams: number; rating: Rating; views: number };
const GRADES: Rating[] = ["A+", "A", "B", "C", "D", "E", "F"];

// shortcut: hosting is assumed not to be green; switch to green=true if the host runs on renewable energy
const GREEN_HOSTING = false;

function downloaded(): number {
  let total = 0;
  for (const e of performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]) total += e.transferSize || 0;
  for (const e of performance.getEntriesByType("resource") as PerformanceResourceTiming[]) total += e.transferSize || 0;
  return total;
}
const fmtBytes = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(2)} MB` : `${Math.round(b / 1e3)} kB`);
const fmtGrams = (g: number) => (g < 0.01 ? `${(g * 1000).toFixed(1)} mg` : `${g.toFixed(g < 1 ? 3 : 2)} g`);

export default function CarbonMeter() {
  const [r, setR] = useState<Reading | null>(null);
  const [open, setOpen] = useState(false);
  // page views in this visit: the meter lives in the root layout, so it sees every client-side navigation
  const pathname = usePathname();
  const views = useRef(new Set<string>());
  const refresh = useRef<() => void>(() => {});
  useEffect(() => {
    views.current.add(pathname);
    refresh.current();
  }, [pathname]);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    let model: { perByte: (b: number, g?: boolean) => number | { total: number; rating: Rating } } | null = null;
    try { performance.setResourceTimingBufferSize(2000); } catch { /* older browsers */ }

    const update = () => {
      if (!model || cancelled) return;
      const bytes = downloaded();
      const n = Math.max(1, views.current.size);
      // CO2.js returns a bare 0 (not { total, rating }) for 0 bytes, e.g. when everything came from the offline cache.
      const total = model.perByte(bytes, GREEN_HOSTING);
      const perPage = model.perByte(bytes / n, GREEN_HOSTING);
      setR({ bytes, views: n, grams: typeof total === "number" ? total : total.total, rating: typeof perPage === "number" ? "A+" : perPage.rating });
    };
    refresh.current = () => soon();
    const soon = () => { clearTimeout(timer); timer = window.setTimeout(update, 600); }; // batch bursts of downloads

    // load the model after the page has settled, so the meter never slows the first paint
    const start = async () => {
      const { co2 } = await import("@tgwf/co2");
      if (cancelled) return;
      model = new co2({ model: "swd", version: 4, rating: true });
      update();
    };
    // pages with a running WebGL scene may never go idle, so the idle wait gives up after 3s
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o: { timeout: number }) => number }).requestIdleCallback;
    const later = () => (ric ? ric(start, { timeout: 3000 }) : setTimeout(start, 1000));
    if (document.readyState === "complete") later();
    else addEventListener("load", later, { once: true });

    const po = typeof PerformanceObserver !== "undefined" ? new PerformanceObserver(soon) : null;
    try { po?.observe({ type: "resource", buffered: false }); } catch { /* unsupported */ }
    return () => { cancelled = true; clearTimeout(timer); po?.disconnect(); };
  }, []);

  const grade = r ? GRADES.indexOf(r.rating) : -1;
  return (
    <section className="cm" aria-label="Carbon footprint of this visit" data-open={open || undefined}>
      <div className="cm-row">
        <div className="cm-figure">
          <span className="cm-leaf" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </span>
          <div>
            <p className="cm-k">Carbon footprint of this visit</p>
            <p className="cm-v" aria-live="polite">
              {r ? <>{fmtGrams(r.grams)} <small>CO₂e</small></> : <span className="cm-wait">Measuring…</span>}
            </p>
            <p className="cm-sub">{r ? `${fmtBytes(r.bytes)} downloaded over ${r.views} ${r.views === 1 ? "page" : "pages"} · rated per page` : "Counting what your browser downloads"}</p>
          </div>
        </div>

        <div className="cm-scale" role="img" aria-label={r ? `Rating ${r.rating} per page view, on a scale from A+ (cleanest) to F` : "Rating pending"}>
          {GRADES.map((g, i) => (
            <span key={g} className="cm-step" data-grade={g} data-on={i === grade || undefined} aria-hidden>{g}</span>
          ))}
          <span className="cm-scale-ends" aria-hidden><span>cleaner</span><span>dirtier</span></span>
        </div>

        <button type="button" className="cm-more" aria-expanded={open} aria-controls="cm-how" onClick={() => setOpen((o) => !o)}>
          How it&apos;s measured
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>

      <div id="cm-how" className="cm-how" hidden={!open}>
        <p>
          Your browser adds up the data it actually downloaded on this visit (files it already had cached count as zero).{" "}
          <a href="https://www.thegreenwebfoundation.org/co2-js/" target="_blank" rel="noopener noreferrer">CO2.js</a>{" "}
          turns that into grams of CO₂ using the Sustainable Web Design model (v4). Its A+ to F rating is per page view, so the grade uses the average per page you have opened here.
          Hosting is counted as {GREEN_HOSTING ? "running on green energy" : "standard grid electricity"}. Nothing is sent anywhere.
        </p>
      </div>
    </section>
  );
}
