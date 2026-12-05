"use client";
import { useEffect } from "react";

/**
 * Animates the browser-tab icon with the mascot's face.
 *
 * - On the tab: he looks around and blinks every few seconds.
 * - When you switch to another tab he falls asleep (zzz), so the background tab shows a sleeping face.
 * - When you come back he grins, sends a heart, then goes back to looking around.
 *
 * Frames come from one small strip (public/mascots/tanmoy-favicon-frames.webp, 64px each), cut once
 * into data URLs. Each change just swaps the href on the existing icon <link>, so there's no
 * animation loop running, only a timer every second or two. Reduced motion keeps the still face,
 * but still sleeps and wakes with the tab.
 */
const FRAMES = ["center", "left", "right", "up", "blink", "heart", "surprised", "sleepy", "delighted"] as const;
type Frame = (typeof FRAMES)[number];

// [frame, how long to hold it in ms]
const IDLE: [Frame, number][] = [
  ["center", 2600], ["blink", 140], ["center", 1800],
  ["left", 900], ["center", 400], ["right", 900], ["center", 2200],
  ["up", 700], ["center", 1600], ["blink", 140], ["center", 260], ["blink", 140],
];
const WAKE: [Frame, number][] = [["surprised", 450], ["delighted", 1100], ["heart", 1000]];

const SIZE = 64;

export default function FaviconAnimator() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const urls: Partial<Record<Frame, string>> = {};
    // Next renders the icon <link>s from src/app/icon.png; keep their real hrefs to restore on unmount.
    const icons = () => [...document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]')];
    const original = icons().map((l) => [l, l.href] as const);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const show = (f: Frame) => {
      const url = urls[f];
      if (url) for (const l of icons()) l.href = url;
    };

    const play = (seq: [Frame, number][], i = 0, then?: () => void): void => {
      clearTimeout(timer);
      if (cancelled) return;
      if (i >= seq.length) return then ? then() : play(seq, 0);
      const [f, ms] = seq[i];
      show(f);
      timer = setTimeout(() => play(seq, i + 1, then), ms);
    };

    const idle = () => (reduce ? show("center") : play(IDLE));

    const onVisibility = () => {
      clearTimeout(timer);
      if (document.hidden) show("sleepy");
      else if (reduce) show("center");
      else play(WAKE, 0, idle);
    };

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (cancelled) return;
      const c = document.createElement("canvas");
      c.width = c.height = SIZE;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      FRAMES.forEach((f, i) => {
        ctx.clearRect(0, 0, SIZE, SIZE);
        ctx.drawImage(img, i * SIZE, 0, SIZE, SIZE, 0, 0, SIZE, SIZE);
        urls[f] = c.toDataURL("image/png");
      });
      document.addEventListener("visibilitychange", onVisibility);
      if (document.hidden) show("sleepy");
      else idle();
    };
    img.src = "/mascots/tanmoy-favicon-frames.webp";

    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      for (const [l, href] of original) l.href = href;
    };
  }, []);

  return null;
}
