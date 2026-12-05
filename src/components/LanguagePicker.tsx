"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Languages } from "lucide-react";
import { LANG_NAMES, LANG_TAG, TRANSLATED, localize, type Lang } from "@/i18n/config";
import { useUi } from "@/i18n/useUi";

/**
 * Language switcher in the navbar: a button that opens a glass panel of languages, styled like the
 * navbar menus (.nv-list rows). A translated page links to the same page in each language; a page
 * with no translation links to each language's home page. Closes on Escape, outside click or a pick.
 */
export default function LanguagePicker() {
  const { lang, path, t } = useUi();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const translated = (TRANSLATED as readonly string[]).includes(path);
  const to = (l: Lang) => (l === "en" ? path : localize(l, translated ? path : "/"));

  return (
    <div ref={box} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="body-6 flex items-center gap-1.5 rounded-full px-3 py-1 text-muted transition-colors duration-300 hover:bg-foreground/10 hover:text-foreground aria-expanded:bg-foreground/10 aria-expanded:text-foreground"
      >
        <Languages className="size-4 shrink-0" aria-hidden />
        <span className="sr-only">{t.language}: {LANG_NAMES[lang]}</span>
        <span aria-hidden className="font-mono text-[0.7rem] uppercase tracking-widest">{lang}</span>
      </button>
      {open && (
        <div id={id} className="absolute right-0 top-[calc(100%_+_0.9rem)] z-50">
          <div className="nv-pop liquid-glass relative overflow-hidden rounded-3xl p-3">
            <p className="nv-kicker">{t.language}</p>
            <ul className="nv-list">
              {(Object.keys(LANG_NAMES) as Lang[]).map((l) => (
                <li key={l}>
                  <Link
                    href={to(l)}
                    hrefLang={LANG_TAG[l]}
                    lang={LANG_TAG[l]}
                    aria-current={l === lang ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className="nv-row"
                  >
                    <span className="nv-label">{LANG_NAMES[l]}</span>
                    <span className="nv-code" aria-hidden>{l}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
