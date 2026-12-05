"use client";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award, BookOpen, Box, Crosshair, Sparkles, CornerDownLeft, LayoutGrid, FileText, FolderGit2, Gamepad2, Home, Images, LayoutDashboard,
  Hand, Keyboard, Laptop, Mail, MessageCircle, Mic, MoonStar, Palette, PenLine, Quote, Search, Shield, SquareTerminal, Sun, User,
  type LucideIcon,
} from "lucide-react";
import { ACCENTS } from "./Providers";
import { getCursorMode, setCursorMode } from "@/lib/cursor-mode";
import { Keyboard as KeyboardView } from "@/components/ui/keyboard";
import { sfx } from "@/lib/sound";
import { useUi } from "@/i18n/useUi";

/**
 * Site-wide command palette (Ctrl/Cmd K, or the Search button in the navbar).
 * Grouped results (pages, posts, actions), keyword matching, full keyboard control,
 * and a Liquid Glass panel that matches the navbar.
 *
 * Page shortcuts: press G, then a letter (G H home, G P projects...), like GitHub and Linear.
 * Ignored while typing or with a modifier held, and can be turned off from the palette
 * (WCAG 2.1.4: single-key shortcuts need an off switch for speech-input users).
 *
 * Note: only the panel itself fades in. A fading ancestor would make Chrome treat it as a
 * "backdrop root" and the glass would look transparent until the fade ended.
 */

type Item = {
  id: string;
  group: "Pages" | "Posts" | "Actions";
  label: string;
  hint?: string; // path or short description, shown on the right
  shortcut?: string; // second key after G, shown as key caps instead of the hint
  keywords?: string;
  icon: LucideIcon;
  run: () => void;
};

export const PAGES: { label: string; href: string; icon: LucideIcon; keywords: string; key?: string }[] = [
  { label: "Home", href: "/", icon: Home, keywords: "start landing index", key: "h" },
  { label: "Explore", href: "/explore", icon: LayoutGrid, keywords: "all pages sitemap everything bento overview", key: "e" },
  { label: "About", href: "/about", icon: User, keywords: "me bio profile journey timeline globe", key: "a" },
  { label: "Projects", href: "/projects", icon: FolderGit2, keywords: "work portfolio case studies", key: "p" },
  { label: "Blog", href: "/blog", icon: BookOpen, keywords: "posts articles writing notes", key: "b" },
  { label: "Gallery", href: "/gallery", icon: Images, keywords: "art generative images pictures", key: "g" },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, keywords: "stats github wakatime coding activity", key: "d" },
  { label: "Coding profiles", href: "/developer", icon: Award, keywords: "developer coding leetcode geeksforgeeks gfg codechef hackerrank codolio badges dsa competitive programming" },
  { label: "Uses", href: "/uses", icon: Laptop, keywords: "uses setup desk laptop gear kit stickers keyboard mouse dell" },
  { label: "Games", href: "/games", icon: Gamepad2, keywords: "play rock paper scissors typing pixel" },
  { label: "Gesture Lab", href: "/gestures", icon: Hand, keywords: "hand gesture tracking webcam camera 3d objects move rotate resize mediapipe" },
  { label: "Manifest", href: "/manifest", icon: Sparkles, keywords: "manifest manifestation goals wishlist dreams future learn buy tools gear bucket list" },
  { label: "Photos", href: "/photos", icon: Images, keywords: "photos album book pictures personal life flip" },
  { label: "AR View", href: "/ar", icon: Box, keywords: "ar augmented reality 3d model phone camera room place webxr quick look scene viewer" },
  { label: "Terminal", href: "/terminal", icon: SquareTerminal, keywords: "shell command line cli", key: "t" },
  { label: "Guestbook", href: "/guestbook", icon: PenLine, keywords: "sign message visitors" },
  { label: "Quotes", href: "/quotes", icon: Quote, keywords: "sayings developer" },
  { label: "Contact", href: "/contact", icon: Mail, keywords: "email message hire reach talk", key: "c" },
  { label: "Privacy", href: "/privacy", icon: Shield, keywords: "data policy" },
  { label: "Terms", href: "/terms", icon: Shield, keywords: "rules terms of use guestbook" },
];

const SHORTCUTS_KEY = "td-shortcuts"; // "off" when the visitor turned page shortcuts off
const shortcutsOn = () => { try { return localStorage.getItem(SHORTCUTS_KEY) !== "off"; } catch { return true; } };
/** True when a key press belongs to a text field, so shortcuts must not fire. */
const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

export default function SiteSearch({ posts }: { posts: { slug: string; title: string }[] }) {
  const router = useRouter();
  const { t: uiText } = useUi();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [keysOn, setKeysOn] = useState(true);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
  useEffect(() => setKeysOn(shortcutsOn()), []);

  // The cursor action's label says which cursor you would switch to, so rebuild the list when it changes.
  const [cursorMode, setCursorModeState] = useState(getCursorMode);
  useEffect(() => {
    const read = () => setCursorModeState(getCursorMode());
    window.addEventListener("cursor-mode", read);
    return () => window.removeEventListener("cursor-mode", read);
  }, []);

  const close = useCallback(() => { setOpen(false); setQuery(""); setActive(0); }, []);

  const items: Item[] = useMemo(() => {
    const go = (href: string) => () => { close(); router.push(href); };
    const keys = Object.keys(ACCENTS);
    return [
      ...PAGES.map((p) => ({ id: `page:${p.href}`, group: "Pages" as const, label: p.label, hint: p.href, shortcut: keysOn ? p.key : undefined, keywords: p.keywords, icon: p.icon, run: go(p.href) })),
      ...posts.map((p) => ({ id: `post:${p.slug}`, group: "Posts" as const, label: p.title, hint: "Blog post", keywords: "blog post article", icon: FileText, run: go(`/blog/${p.slug}`) })),
      {
        id: "action:theme", group: "Actions" as const,
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        keywords: "theme dark light mode appearance", icon: resolvedTheme === "dark" ? Sun : MoonStar,
        run: () => { setTheme(resolvedTheme === "dark" ? "light" : "dark"); close(); },
      },
      {
        id: "action:accent", group: "Actions" as const, label: "Next accent colour", hint: "Keeps the palette open",
        keywords: "accent colour color palette theme", icon: Palette,
        run: () => {
          let cur = "lime";
          try { cur = localStorage.getItem("portfolio-accent-v2") ?? cur; } catch {}
          const next = keys[(keys.indexOf(cur) + 1) % keys.length];
          document.documentElement.style.setProperty("--accent", ACCENTS[next]);
          try { localStorage.setItem("portfolio-accent-v2", next); } catch {}
        },
      },
      {
        id: "action:chat", group: "Actions" as const, label: "Ask the chatbot", keywords: "chat ai assistant help question",
        icon: MessageCircle, run: () => { close(); window.dispatchEvent(new Event("open-chat")); },
      },
      // Only where the browser can do speech recognition (the dock mic is hidden elsewhere).
      ...(typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window) ? [{
        id: "action:voice", group: "Actions" as const, label: "Voice commands", hint: "Control the site by speaking",
        keywords: "voice speech microphone mic speak talk hands free commands annyang", icon: Mic,
        run: () => { close(); window.dispatchEvent(new Event("voice-guide")); },
      }] : []),
      {
        id: "action:cursor", group: "Actions" as const,
        label: cursorMode === "drafting" ? "Switch to the squishy cursor" : "Switch to the drafting cursor",
        hint: "Crosshair, rulers, measure", keywords: "cursor pointer drafting crosshair ruler measure blueprint cad squishy",
        icon: Crosshair, run: () => { setCursorMode(cursorMode === "drafting" ? "squishy" : "drafting"); close(); },
      },
      {
        id: "action:shortcuts", group: "Actions" as const,
        label: keysOn ? "Turn off page shortcuts" : "Turn on page shortcuts", hint: "G then a letter",
        keywords: "keyboard shortcuts keys hotkeys", icon: Keyboard,
        run: () => {
          const next = !keysOn;
          try { localStorage.setItem(SHORTCUTS_KEY, next ? "on" : "off"); } catch {}
          setKeysOn(next);
        },
      },
    ];
  }, [posts, resolvedTheme, setTheme, router, close, keysOn, cursorMode]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const words = q.split(/\s+/);
    return items.filter((it) => {
      // Match the start of words (so "art" finds Gallery, not "start" on Home), or anywhere in the label.
      const label = it.label.toLowerCase();
      const tokens = `${it.label} ${it.hint ?? ""} ${it.keywords ?? ""}`.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      return words.every((w) => label.includes(w) || tokens.some((t) => t.startsWith(w)));
    });
  }, [items, query]);

  // Open/close: Ctrl/Cmd K toggles, the navbar button dispatches "open-palette".
  // Page shortcuts: G, then a page's letter within 1.5 s. Skipped while the palette is open.
  const isOpen = useRef(open);
  useEffect(() => { isOpen.current = open; }, [open]);
  useEffect(() => {
    let gAt = 0;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || isOpen.current || typing(e.target) || !shortcutsOn()) return;
      const k = e.key.toLowerCase();
      if (gAt && performance.now() - gAt < 1500) {
        gAt = 0;
        const page = PAGES.find((p) => p.key === k);
        if (page) { e.preventDefault(); sfx("pop"); router.push(page.href); }
      } else if (k === "g") gAt = performance.now();
    };
    // Voice commands pass { detail: { query } } to open the palette with a search already typed.
    const onOpen = (e: Event) => { const q = (e as CustomEvent<{ query?: string }>).detail?.query; if (q) { setQuery(q); setActive(0); } setOpen(true); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-palette", onOpen); };
  }, [router]);

  // Open / close sounds (skipped on first render).
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open !== wasOpen.current) sfx(open ? "open" : "close");
    wasOpen.current = open;
  }, [open]);

  // Focus the input and lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.body.style.overflow = prev; };
  }, [open]);

  // Keep the highlighted row in view.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (results.length ? (a + 1) % results.length : 0)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0)); }
    else if (e.key === "Enter") { e.preventDefault(); results[active]?.run(); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
  };

  // Clicks on the on-screen keyboard (Aceternity Keyboard) type into the search like real keys.
  const CHARS: Record<string, string> = { Space: " ", Minus: "-", Period: ".", Comma: ",", Slash: "/", Quote: "'" };
  const onVirtualKey = (code: string) => {
    const ch = /^Key[A-Z]$/.test(code) ? code.slice(3).toLowerCase() : /^Digitd$/.test(code) ? code.slice(5) : CHARS[code];
    if (ch !== undefined) { setQuery((q) => q + ch); setActive(0); }
    else if (code === "Backspace") { setQuery((q) => q.slice(0, -1)); setActive(0); }
    else if (code === "Enter") results[active]?.run();
    else if (code === "ArrowDown") setActive((a) => (results.length ? (a + 1) % results.length : 0));
    else if (code === "ArrowUp") setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    else if (code === "Escape") close();
    sfx("tick");
    inputRef.current?.focus();
  };

  if (!open) return null;

  // Render results with group headings, keeping a flat index for keyboard navigation.
  let index = -1;
  const groups = (["Pages", "Posts", "Actions"] as const)
    .map((g) => ({ g, rows: results.filter((r) => r.group === g) }))
    .filter((x) => x.rows.length);

  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-start p-4 pt-[8vh]" role="presentation">
      <div className="cmdk-overlay absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={close} aria-hidden />

      <div
        className="cmdk-panel liquid-glass relative flex w-full max-w-xl flex-col overflow-hidden rounded-3xl"
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
      >
        {/* Search row */}
        <div className="flex items-center gap-3 px-5 py-4">
          <Search className="size-5 shrink-0 text-muted" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onInputKey}
            placeholder={uiText.searchPlaceholder}
            className="cmdk-input body-3 min-w-0 flex-1 bg-transparent text-foreground placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[active] ? `cmdk-${results[active].id}` : undefined}
            aria-autocomplete="list"
          />
          <button type="button" onClick={close} className="caption-4 rounded-md border border-line px-2 py-1 font-mono text-muted transition-colors duration-300 hover:text-foreground">
            esc
          </button>
        </div>
        <div className="h-px bg-line" />

        {/* Results */}
        <div ref={listRef} data-lenis-prevent id="cmdk-list" role="listbox" aria-label="Results" className="cmdk-list max-h-[min(40vh,360px)] overflow-y-auto overscroll-contain p-2">
          {groups.length === 0 && (
            <div className="px-4 py-12 text-center">
              <p className="title-3">No matches for “{query}”</p>
              <p className="body-6 mt-1 text-muted">Try a page name like “gallery”, or a word like “email” or “art”.</p>
            </div>
          )}
          {groups.map(({ g, rows }) => (
            <div key={g} role="group" aria-label={g} className="mb-1 last:mb-0">
              <p className="caption-3 px-3 pb-1 pt-3 uppercase tracking-widest text-muted">{g}</p>
              {rows.map((it) => {
                index += 1;
                const i = index;
                const Icon = it.icon;
                const isActive = i === active;
                return (
                  <button
                    key={it.id}
                    id={`cmdk-${it.id}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-index={i}
                    onMouseMove={() => setActive(i)}
                    onClick={() => it.run()}
                    className={`cmdk-row group flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors duration-200 ${isActive ? "bg-foreground/[0.08]" : ""}`}
                  >
                    <span className={`grid size-8 shrink-0 place-items-center rounded-xl border transition-colors duration-200 ${isActive ? "border-accent/40 bg-accent/15 text-accent" : "border-line bg-surface-2 text-muted"}`}>
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="body-5 min-w-0 flex-1 truncate text-foreground">{it.label}</span>
                    {it.shortcut ? (
                      <span className="hidden shrink-0 items-center gap-1 sm:inline-flex" aria-label={`Shortcut: G then ${it.shortcut.toUpperCase()}`}>
                        <kbd className="cmdk-kbd" aria-hidden>G</kbd><kbd className="cmdk-kbd" aria-hidden>{it.shortcut.toUpperCase()}</kbd>
                      </span>
                    ) : it.hint && <span className="caption-5 hidden shrink-0 font-mono text-muted sm:inline">{it.hint}</span>}
                    <CornerDownLeft className={`size-4 shrink-0 text-muted transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-0"}`} aria-hidden />
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Key hints */}
        <div className="h-px bg-line" />
        <div className="caption-5 flex items-center gap-4 whitespace-nowrap px-5 py-3 text-muted">
          <span className="inline-flex items-center gap-1"><kbd className="cmdk-kbd">↑</kbd><kbd className="cmdk-kbd">↓</kbd> navigate</span>
          <span className="inline-flex items-center gap-1"><kbd className="cmdk-kbd">↵</kbd> open</span>
          <span className="inline-flex items-center gap-1"><kbd className="cmdk-kbd">esc</kbd> close</span>
          {keysOn && <span className="ml-auto hidden items-center gap-1 sm:inline-flex"><kbd className="cmdk-kbd">G</kbd> + key: jump</span>}
          <span className={`${keysOn ? "" : "ml-auto "}hidden items-center gap-1 sm:inline-flex`}><kbd className="cmdk-kbd">Ctrl</kbd><kbd className="cmdk-kbd">K</kbd> anywhere</span>
        </div>
      </div>

      {/* Aceternity Keyboard under the palette: lights up the keys you press, and clicking a key types it.
          Only on wide, tall screens with a mouse (phones have their own keyboard). */}
      <div className="cmdk-keys relative mt-5 hidden md:[@media(hover:hover)_and_(min-height:780px)]:block" aria-hidden>
        <KeyboardView onKey={onVirtualKey} className="[zoom:1.6]" />
      </div>
    </div>
  );
}
