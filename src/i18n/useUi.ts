"use client";
import { usePathname } from "next/navigation";
import { localize, splitPath } from "./config";
import { ui } from "./ui";

/** The current language (from the URL), its interface text, and a link helper that keeps the language. */
export function useUi() {
  const { lang, path } = splitPath(usePathname() ?? "/");
  return { lang, path, t: ui[lang], href: (h: string) => localize(lang, h) };
}
