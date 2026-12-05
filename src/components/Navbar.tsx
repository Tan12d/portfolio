"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/data/site";
import { Menu, MenuItem, ProductItem, HoveredLink } from "@/components/ui/navbar-menu";
import { Command } from "./Icons";
import { sfx } from "@/lib/sound";
import { useUi } from "@/i18n/useUi";
import LanguagePicker from "./LanguagePicker";
import GooeyNav from "@/components/ui/gooey-nav";
import { useAccentRgb } from "@/hooks/useAccentRgb";

// Which top-level menu each page belongs to, so the gooey pill rests on the section you are in.
const SECTIONS = [
  ["/projects", "/gallery", "/dashboard", "/blog", "/developer", "/uses"],
  ["/games", "/gestures", "/ar", "/terminal", "/guestbook", "/quotes"],
  ["/explore", "/about", "/photos", "/manifest", "/contact", "/privacy"],
];


// WebGL logo loads after the page; until then (and without WebGL) the plain monogram stands in.
const LiquidPill = dynamic(() => import("./LiquidPill"), { ssr: false });
const LiquidLogo = dynamic(() => import("./LiquidLogo"), {
  ssr: false,
  loading: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/brand/td-monogram.svg" alt="" width={40} height={30} className="h-[30px] w-[40px] object-contain p-0.5 opacity-80 dark:invert" />
  ),
});

/** Top bar in Apple-style Liquid Glass: name, Aceternity navbar menu (desktop), search and contact. The dock handles navigation on phones. */
export default function Navbar() {
  const [active, setActiveRaw] = useState<string | null>(null);
  const { t, href, path } = useUi();
  const menus = [t.nav.work, t.nav.play, t.nav.about];
  const section = SECTIONS.findIndex((list) => list.some((p) => path === p || path.startsWith(`${p}/`)));
  const open = active ? menus.indexOf(active) : -1;
  const pill = open >= 0 ? open : section; // -1: not in any menu (e.g. home), so no pill
  const accent = useAccentRgb();

  // Centre of each gooey label, to hang its dropdown panel under it.
  const rowRef = useRef<HTMLDivElement>(null);
  const [centers, setCenters] = useState<number[]>([]);
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const box = row.getBoundingClientRect();
      setCenters([...row.querySelectorAll<HTMLElement>("ul:not([aria-hidden]) [data-gooey-index]")].map((li) => {
        const r = li.getBoundingClientRect();
        return r.left - box.left + r.width / 2;
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    return () => ro.disconnect();
  }, [t]);
  const hoverMenu = (e: React.SyntheticEvent) => {
    const li = (e.target as Element).closest<HTMLElement>("[data-gooey-index]");
    if (li) setActive(menus[Number(li.dataset.gooeyIndex)]);
  };
  const setActive = (v: string | null) => {
    setActiveRaw((cur) => { if (v && v !== cur) sfx("tick"); return v; });
  };
  return (
    // The full-width header lets the pointer through to the page; only the pill (and its dropdowns) catches it.
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <div
        className="lg-host metal-nav pointer-events-auto relative flex items-center gap-2 rounded-full py-2 pl-2 pr-2"
        onPointerEnter={() => sfx("shing")}
        onPointerMove={(e) => {
          // Feed the pointer position to the glass highlight (.liquid-glass::after).
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--lg-x", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--lg-y", `${e.clientY - r.top}px`);
        }}
      >
        {/* The glass lives on its own layer: an element with backdrop-filter becomes a "backdrop root",
            which would stop the dropdown panels (children of this pill) from seeing the page behind them. */}
        <span aria-hidden className="liquid-glass pointer-events-none absolute inset-0 -z-10 rounded-full" />
        {/* Liquid metal surface over the glass; the glass stays underneath as the fallback while the
            shader loads or when WebGL is unavailable. */}
        <LiquidPill />
        {/* Thin chrome edge that catches the light on hover, matching the liquid metal logo. */}
        <span aria-hidden className="metal-rim -z-10" />
        <Link href={href("/")} aria-label={`${site.name}, home`} className="mr-2 flex items-center gap-2 font-display text-sm font-extrabold tracking-tight">
          {/* Dark recess so the chrome TD stands out against the chrome pill. */}
          <span className="grid h-9 place-items-center rounded-full bg-black/60 px-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.25)]">
            <LiquidLogo />
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <Menu setActive={setActive} className="hidden md:flex">
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- only catches clicks bubbling from real links, which Enter fires too */}
          <div ref={rowRef} className="relative" onMouseOver={hoverMenu} onFocus={hoverMenu}
            // Close the dropdown once a link in it is picked; otherwise it stays open over the new page.
            onClick={(e) => { if ((e.target as Element).closest("a")) setActive(null); }}>
          {/* React Bits Gooey Nav draws the three labels; the liquid pill sits on your section and flows to the menu you open. */}
          <GooeyNav
            items={menus.map((label) => ({ label }))}
            activeIndex={Math.max(0, pill)}
            onChange={(i) => setActive(menus[i])}
            frame={false}
            size="sm"
            color={pill < 0 ? "rgba(0, 0, 0, 0)" : accent}
            activeTextColor={pill < 0 ? "var(--muted)" : "var(--accent-fg)"}
            particleCount={10}
            style={{ "--gn-muted": "var(--fg)", "--gn-ink": "var(--fg)" } as CSSProperties}
          />
          <MenuItem setActive={setActive} active={active} item={t.nav.work} anchor={centers[0] ?? 0}>
            <div className="nv-grid">
              <ProductItem title={t.nav.projects} href={href("/projects")} src="/nav/projects.webp" description={t.navDesc.projects} />
              <ProductItem title={t.nav.gallery} href="/gallery" src="/gallery/flow-field.webp" description={t.navDesc.gallery} />
              <ProductItem title={t.nav.dashboard} href="/dashboard" src="/nav/dashboard.webp" description={t.navDesc.dashboard} />
              <ProductItem title={t.nav.blog} href="/blog" src="/nav/blog.webp" description={t.navDesc.blog} />
              <ProductItem title={t.nav.codingProfiles} href="/developer" src="/developer/Github_contributions.png" description={t.navDesc.developer} />
              <ProductItem title={t.nav.uses} href={href("/uses")} src="/uses/setup.jpg" description={t.navDesc.uses} />
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item={t.nav.play} anchor={centers[1] ?? 0}>
            <div className="nv-list">
              <HoveredLink href="/games">{t.nav.games}</HoveredLink>
              <HoveredLink href="/gestures">{t.nav.gestureLab}</HoveredLink>
              <HoveredLink href="/ar">{t.nav.ar}</HoveredLink>
              <HoveredLink href="/terminal">{t.nav.terminal}</HoveredLink>
              <HoveredLink href="/guestbook">{t.nav.guestbook}</HoveredLink>
              <HoveredLink href="/quotes">{t.nav.quotes}</HoveredLink>
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item={t.nav.about} anchor={centers[2] ?? 0}>
            <div className="nv-list">
              <HoveredLink href="/explore">{t.nav.allPages}</HoveredLink>
              <HoveredLink href={href("/about")}>{t.nav.aboutMe}</HoveredLink>
              <HoveredLink href="/photos">{t.nav.photos}</HoveredLink>
              <HoveredLink href="/manifest">{t.nav.manifest}</HoveredLink>
              <HoveredLink href={href("/contact")}>{t.nav.contact}</HoveredLink>
              <HoveredLink href="/privacy">{t.nav.privacy}</HoveredLink>
              <HoveredLink href="/graph">{t.nav.siteGraph}</HoveredLink>
            </div>
          </MenuItem>
          </div>
        </Menu>
        <button
          onClick={() => window.dispatchEvent(new Event("open-palette"))}
          aria-label={t.searchLabel}
          className="body-6 flex items-center gap-2 rounded-full px-3 py-1 text-muted transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground"
        >
          <Command /> <span className="hidden lg:inline">{t.nav.search}</span>
        </button>
        <LanguagePicker />
        <Link href={href("/contact")} className="btn button-sm">{t.nav.contact}</Link>
      </div>
    </header>
  );
}
