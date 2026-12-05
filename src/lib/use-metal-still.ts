"use client";
import { useEffect, useState } from "react";

/**
 * True while the liquid metal shaders should hold still: during page scroll (html.is-scrolling,
 * set by SiteBackground) and under reduced motion. Passing speed 0 to a Paper shader stops its
 * render loop entirely, so a still shader costs nothing.
 */
export function useMetalStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches || root.classList.contains("is-scrolling"));
    update();
    const mo = new MutationObserver(update);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    mq.addEventListener("change", update);
    return () => { mo.disconnect(); mq.removeEventListener("change", update); };
  }, []);
  return still;
}
