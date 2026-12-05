"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Elements already revealed (kept across route changes, so nothing replays).
const shown = new WeakSet<Element>();

/**
 * One IntersectionObserver for every `.reveal` element; each fades and rises in once.
 *
 * - The reveal is played with the Web Animations API (fill: "forwards") rather than by adding a
 *   class. Adding a class changed `className` on elements React had not finished hydrating yet,
 *   which React reports as a hydration mismatch. An animation changes no attribute at all.
 * - A MutationObserver picks up `.reveal` elements that arrive later: page content that streams in
 *   after a loading skeleton, lazily loaded sections, and so on. Without it, anything rendered after
 *   the first scan would stay invisible.
 */
export default function RevealObserver() {
  const path = usePathname();
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = (el: Element) => {
      if (shown.has(el)) return;
      shown.add(el);
      el.animate(
        reduce
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }],
        { duration: reduce ? 300 : 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      );
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    const watch = (root: ParentNode) => {
      if (root instanceof Element && root.matches(".reveal") && !shown.has(root)) io.observe(root);
      root.querySelectorAll?.(".reveal").forEach((el) => { if (!shown.has(el)) io.observe(el); });
    };
    watch(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => { if (n instanceof Element) watch(n); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path]);
  return null;
}
