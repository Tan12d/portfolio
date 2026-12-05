"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth scrolling with Lenis.
 *
 * - Mouse wheel and trackpad scrolling glide; touch screens keep their native scrolling.
 * - Off for visitors who prefer reduced motion (the page scrolls natively).
 * - Holds still while the first-visit intro runs (html.booting) or while a modal has locked the
 *   page (search palette sets body overflow: hidden), so the page never moves underneath them.
 * - Inner scroll boxes (chat, terminal, search results) scroll on their own: Lenis leaves wheel
 *   events inside any scrollable element alone, and elements marked data-lenis-prevent too.
 * - A wheel event something else already claimed (e.g. scrolling to resize a shape in the
 *   Gesture Lab) doesn't also scroll the page.
 * - Hash links (#main, #art-…) glide to their target; route changes start at the top.
 *
 * Other code can reach it via window.__lenis (the back-to-top button uses it).
 */
export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -96 }, // clear the fixed navbar
      allowNestedScroll: true,
      autoRaf: true,
      virtualScroll: ({ event }) =>
        !event.defaultPrevented && !html.classList.contains("booting") && document.body.style.overflow !== "hidden",
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // The intro locks scrolling with html.booting; keep Lenis stopped until it ends.
    const sync = () => (html.classList.contains("booting") ? lenis.stop() : lenis.start());
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => {
      mo.disconnect();
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // New page: jump to the top immediately (no glide from the old scroll position), and let Lenis
  // re-measure the page height.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (!lenis) return;
    if (!location.hash) lenis.scrollTo(0, { immediate: true, force: true });
    lenis.resize();
  }, [path]);

  return null;
}
