"use client";
import { useEffect } from "react";
import { PerspectiveGrid } from "@/components/ui/perspective-grid";

/**
 * Fixed 3D perspective grid behind every page. Content sits on top, so tiles can't receive
 * hover directly: a pointer listener finds the tile under the cursor (elementsFromPoint sees
 * through the content) and lights it in the accent colour.
 * Perf: the lookup runs at most ~30 times a second, and not at all while scrolling.
 */
export default function SiteBackground() {
  // html.is-scrolling while the page scrolls (cleared 150ms after the last scroll event), so expensive
  // effects can switch to cheaper versions mid-scroll (see the Liquid Glass rules in globals.css).
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (!root.classList.contains("is-scrolling")) root.classList.add("is-scrolling");
      clearTimeout(timer);
      timer = setTimeout(() => root.classList.remove("is-scrolling"), 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(timer); root.classList.remove("is-scrolling"); };
  }, []);

  useEffect(() => {
    if (matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, pending = false, last = 0;
    const light = () => {
      pending = false;
      if (document.documentElement.classList.contains("is-scrolling")) return;
      const tile = document.elementsFromPoint(x, y).find((el) => el.classList.contains("tile")) as HTMLElement | undefined;
      if (!tile || tile.classList.contains("tile-on")) return;
      tile.classList.add("tile-on");
      setTimeout(() => tile.classList.remove("tile-on"), 60);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (pending) return;
      const wait = Math.max(0, 33 - (performance.now() - last));
      pending = true;
      setTimeout(() => { last = performance.now(); light(); }, wait);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10">
      <PerspectiveGrid gridSize={24} fadeRadius={75} drift />
    </div>
  );
}
