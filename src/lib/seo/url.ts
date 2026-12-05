import { site } from "@/data/site";

/** The canonical origin, no trailing slash (e.g. https://tanmoydas.runs-on.dev). */
export const baseUrl = site.url.replace(/\/$/, "");

/** Absolute URL for a site path or an already-absolute URL. "/" maps to the bare origin. */
export function absoluteUrl(pathOrUrl = "/"): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  const p = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return p === "/" ? baseUrl : `${baseUrl}${p.replace(/\/$/, "")}`;
}

/** Social preview image for a page, rendered by app/og/route.tsx. */
export function ogImagePath(title: string, kicker?: string): string {
  const q = new URLSearchParams({ title });
  if (kicker) q.set("kicker", kicker);
  return `/og?${q.toString()}`;
}
