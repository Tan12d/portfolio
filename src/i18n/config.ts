/**
 * Languages. English lives at the normal URLs (/about); each translation under its own prefix
 * (/hi/about). Only the pages in TRANSLATED have translations; every other page stays English.
 */
export const LOCALES = ["hi", "bn", "fr", "zh", "de", "ru", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export type Lang = "en" | Locale;

/** Each language's name in its own script, for the picker. */
export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  hi: "हिन्दी",
  bn: "বাংলা",
  fr: "Français",
  zh: "中文",
  de: "Deutsch",
  ru: "Русский",
  ja: "日本語",
};

/** BCP 47 tags for <html lang> and hreflang (the Chinese text is Simplified). */
export const LANG_TAG: Record<Lang, string> = { en: "en", hi: "hi", bn: "bn", fr: "fr", zh: "zh-Hans", de: "de", ru: "ru", ja: "ja" };
/** Open Graph locales. */
export const OG_LOCALE: Record<Lang, string> = { en: "en_IN", hi: "hi_IN", bn: "bn_IN", fr: "fr_FR", zh: "zh_CN", de: "de_DE", ru: "ru_RU", ja: "ja_JP" };

export const TRANSLATED = ["/", "/about", "/projects", "/contact", "/uses"] as const;

export const isLocale = (s: string | undefined): s is Locale => (LOCALES as readonly string[]).includes(s ?? "");

/** "/hi/about" -> { lang: "hi", path: "/about" }; "/games" -> { lang: "en", path: "/games" }. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const seg = pathname.split("/")[1];
  if (!isLocale(seg)) return { lang: "en", path: pathname };
  return { lang: seg, path: pathname.slice(seg.length + 1) || "/" };
}

/** The URL of `href` in `lang`: prefixed when that page is translated, the English page otherwise. */
export function localize(lang: Lang, href: string): string {
  const [path, rest = ""] = href.split(/(?=[?#])/);
  if (lang === "en" || !(TRANSLATED as readonly string[]).includes(path)) return href;
  return `/${lang}${path === "/" ? "" : path}${rest}`;
}
