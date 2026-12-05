"use client";
import { useEffect } from "react";

/**
 * Sets <html lang> on translated pages (the root layout renders lang="en" for every route) and puts
 * it back when leaving. shortcut: the server HTML still says "en" on the <html> tag; the page
 * content is wrapped in an element with the right lang, and hreflang tags tell search engines.
 */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = "en"; };
  }, [lang]);
  return null;
}
