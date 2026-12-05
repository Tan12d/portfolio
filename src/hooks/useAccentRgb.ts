"use client";
import { useEffect, useState } from "react";

/** The current accent as rgb(): WebGL effects (GooeyNav, LaserFlow) read hex/rgb, not hsl(var(--accent)). Follows the accent picker. */
export function useAccentRgb() {
  const [rgb, setRgb] = useState("rgb(204, 255, 0)");
  useEffect(() => {
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;color:hsl(var(--accent))";
    document.body.appendChild(probe);
    const read = () => setRgb(getComputedStyle(probe).color);
    read();
    // The accent picker changes --accent on <html>.
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    return () => { mo.disconnect(); probe.remove(); };
  }, []);
  return rgb;
}
