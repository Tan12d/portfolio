"use client";
import { useEffect, useState } from "react";

export type ThemeColors = { fg: string; bg: string; muted: string; line: string; surface: string; accent: string; dark: boolean };

const FALLBACK: ThemeColors = { fg: "#ffffff", bg: "#000000", muted: "#9b9b9b", line: "#272727", surface: "#181818", accent: "#5547eb", dark: true };

/** Resolve any CSS colour (hex, rgb, hsl with vars already substituted) to #rrggbb using the browser. */
function toHex(probe: HTMLElement, value: string): string {
  probe.style.color = "";
  probe.style.color = value;
  const m = getComputedStyle(probe).color.match(/[\d.]+/g);
  if (!m) return "#000000";
  return "#" + m.slice(0, 3).map((n) => Math.round(+n).toString(16).padStart(2, "0")).join("");
}

function read(): ThemeColors {
  const root = getComputedStyle(document.documentElement);
  const probe = document.createElement("span");
  probe.style.display = "none";
  document.body.appendChild(probe);
  const v = (name: string) => root.getPropertyValue(name).trim();
  const colors = {
    fg: toHex(probe, v("--fg")),
    bg: toHex(probe, v("--bg")),
    muted: toHex(probe, v("--muted")),
    line: toHex(probe, v("--line")),
    surface: toHex(probe, v("--surface")),
    accent: toHex(probe, `hsl(${v("--accent")})`),
    dark: document.documentElement.classList.contains("dark"),
  };
  probe.remove();
  return colors;
}

/**
 * The site's live theme colours as hex strings, for components that draw on canvas/SVG or
 * compute tints and so can't use CSS variables. Updates when the theme or accent changes.
 * Returns null until mounted so server and first client render match.
 */
export function useThemeColors(): ThemeColors | null {
  const [colors, setColors] = useState<ThemeColors | null>(null);
  useEffect(() => {
    const update = () => setColors(read());
    const t = setTimeout(update, 0);
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => { clearTimeout(t); mo.disconnect(); };
  }, []);
  return colors;
}

export { FALLBACK as FALLBACK_COLORS };
