"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun, Moon, Sun } from "lucide-react";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";
import { site } from "@/data/site";
import SocialClay from "@/components/SocialClay";
import CarbonMeter from "@/components/CarbonMeter";
import NowPlaying from "@/components/NowPlaying";
import { useUi } from "@/i18n/useUi";
import type { Ui } from "@/i18n/ui";

// Labels are keys into the interface dictionary (src/i18n/ui.ts).
type NavKey = keyof Ui["nav"];
const groups: { title: NavKey; links: [NavKey, string][] }[] = [
  { title: "work", links: [["projects", "/projects"], ["gallery", "/gallery"], ["blog", "/blog"], ["dashboard", "/dashboard"], ["codingProfiles", "/developer"], ["uses", "/uses"]] },
  { title: "play", links: [["games", "/games"], ["gestureLab", "/gestures"], ["ar", "/ar"], ["terminal", "/terminal"], ["guestbook", "/guestbook"], ["quotes", "/quotes"]] },
  { title: "info", links: [["about", "/about"], ["photos", "/photos"], ["manifest", "/manifest"], ["contact", "/contact"], ["privacy", "/privacy"], ["terms", "/terms"], ["allPages", "/explore"], ["siteGraph", "/graph"]] },
];

/** Live time in Jamshedpur. Rendered after mount so server and browser HTML match. */
function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      Jamshedpur <span className="tabular-nums text-foreground">{time ?? "--:--"}</span> IST
    </span>
  );
}

type Weather = { temp: number; feels: number; humidity: number; wind: number; label: string; icon: string; day: boolean };

const WEATHER_ICONS = {
  clear: [Sun, Moon], partly: [CloudSun, CloudMoon], cloud: [Cloud, Cloud], fog: [CloudFog, CloudFog],
  drizzle: [CloudDrizzle, CloudDrizzle], rain: [CloudRain, CloudRain], snow: [CloudSnow, CloudSnow], storm: [CloudLightning, CloudLightning],
} as const;

/** Current weather in Jamshedpur (via /api/weather, cached 15 min). Shows nothing if it can't load. */
function LocalWeather() {
  const [w, setW] = useState<Weather | null>(null);
  useEffect(() => {
    const load = () => fetch("/api/weather").then((r) => (r.ok ? r.json() : null)).then((d) => d && !d.error && setW(d)).catch(() => {});
    load();
    const id = setInterval(load, 15 * 60 * 1000);
    return () => clearInterval(id);
  }, []);
  if (!w) return null;
  const Icon = (WEATHER_ICONS[w.icon as keyof typeof WEATHER_ICONS] ?? WEATHER_ICONS.cloud)[w.day ? 0 : 1];
  return (
    <span className="footer-weather" title={`Feels like ${w.feels}°C · Humidity ${w.humidity}% · Wind ${w.wind} km/h`}>
      <Icon className="size-3.5" aria-hidden />
      <span className="tabular-nums text-foreground">{w.temp}°C</span> {w.label}
      <span className="sr-only">, feels like {w.feels}°C, humidity {w.humidity}%, wind {w.wind} km/h</span>
    </span>
  );
}

/**
 * Footer link body: an accent tick slides in, then the label rolls letter by letter into the accent
 * colour (each letter's text-shadow is the incoming copy). Screen readers get the plain text.
 */
function LinkInner({ text }: { text: string }) {
  let i = 0;
  return (
    <>
      <span className="fl-tick" aria-hidden />
      <span className="sr-only">{text}</span>
      <span className="fl-label" aria-hidden>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="fl-w">
              {[...word].map((c, k) => <span key={k} className="fl-c" style={{ "--i": i++ } as React.CSSProperties}>{c}</span>)}
            </span>
          </span>
        ))}
      </span>
      <ArrowUpRight className="fl-arrow size-3.5 shrink-0" aria-hidden />
    </>
  );
}

/**
 * Footer card: a closing call to action, grouped rolling links, live local time and a
 * back-to-top button. A soft spotlight follows the cursor (CSS variables only, no animation loop).
 */
export default function FooterCard({ resume = false }: { resume?: boolean }) {
  const { t, path, href: to } = useUi();
  return (
    <div
      className="footer-card relative overflow-hidden rounded-3xl border border-line bg-surface p-6 md:p-10"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
      }}
    >
      <div className="relative grid gap-12 md:grid-cols-[1.3fr_1fr]">
        {/* Call to action */}
        <div className="flex flex-col">
          <p className="caption-3 uppercase tracking-widest text-muted">{t.footer.kicker}</p>
          <h2 className="hero-text heading-4 mt-4 max-w-[480px] md:heading-3">
            {t.footer.title1}
            <br />
            <em>{t.footer.title2}</em>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <InteractiveHoverLink href={to("/contact")} className="button-md border-line">{t.footer.start}</InteractiveHoverLink>
          </div>
          {/* what I am listening to (via ListenBrainz; hidden until it is connected). It stretches to the
              bottom of the column so the space beside the taller links column isn't left empty. */}
          <div className="mt-8 flex flex-1"><NowPlaying /></div>
        </div>

        {/* Links, with the social keys below them, level with the now-playing card */}
        <div className="flex flex-col justify-between gap-8">
        <nav aria-label={t.footer.nav} className="fl-nav grid grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="caption-3 uppercase tracking-widest text-muted">{t.nav[g.title]}</p>
              <ul className="mt-4 space-y-3">
                {g.title === "info" && resume && (
                  <li>
                    <a href="/api/resume?from=footer" download="Tanmoy-Das-Resume.pdf" data-umami-event="resume-download" data-umami-event-from="footer" className="fl body-6">
                      <LinkInner text={t.footer.resume} />
                    </a>
                  </li>
                )}
                {g.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={to(href)} className="fl body-6" aria-current={path === href ? "page" : undefined}>
                      <LinkInner text={t.nav[label]} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <SocialClay size="sm" className="kc-fill" />
        </div>
      </div>

      {/* Live CO2 estimate for this visit, measured in the browser */}
      <div className="relative">
        <CarbonMeter />
      </div>

      {/* Bottom row */}
      <div className="relative mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="caption-5 text-muted">© {new Date().getFullYear()} {site.name} · Press Ctrl K to jump anywhere</p>
        <p className="caption-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted"><LocalTime /><LocalWeather /></p>
        <button
          type="button"
          onClick={() => {
            // Glide with Lenis when it is running; otherwise a native scroll.
            const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
            if (lenis) lenis.scrollTo(0);
            else window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          }}
          className="group inline-flex size-10 items-center justify-center self-start rounded-full border border-line text-muted transition-colors duration-300 hover:bg-foreground hover:text-background sm:self-auto"
          aria-label={t.footer.top}
        >
          <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}
