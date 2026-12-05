"use client";
import { useState } from "react";
import { GlassPhoneDuo } from "@/components/glassyui/glass-phone-duo";

/**
 * This site on a foldable phone (Glassy UI "Glass Phone Duo", WebGL 2). Tap to fold or unfold it:
 * open shows the wide inner screen, closed shows the narrow cover screen.
 * The screenshots come from `npm run phone-shots` (public/phone/).
 */
export default function PhonePreview({ title }: { title: string }) {
  const [open, setOpen] = useState(true);
  return (
    <button
      type="button"
      aria-pressed={!open}
      aria-label={title}
      onClick={() => setOpen((o) => !o)}
      className="block w-[min(560px,90vw)] cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent))]"
    >
      <GlassPhoneDuo open={open} screenSrc="/phone/screen.jpg" coverSrc="/phone/cover.jpg" screenAlt={title} coverAlt={title} />
    </button>
  );
}
