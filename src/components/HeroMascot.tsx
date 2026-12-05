"use client";
import { useEffect, useRef, useState } from "react";
import { Mascot } from "page-mascot";
import { sfx, type Sfx } from "@/lib/sound";

// Expression cells in the reactions sheet, left to right, top to bottom (page-mascot's order),
// and the sound each one makes. Blink is the idle blink, so it stays silent.
const REACTION_SOUNDS: (Sfx | null)[] = [null, "chime", "twinkle", "surprise", "twinkle", "boop", "hum", "wobble", "boop"];

/**
 * Chibi Tanmoy that turns his head toward the cursor and reacts when clicked.
 * Sheets are built from characters/tanmoy/ by the page-mascot skill into public/mascots/.
 *
 * page-mascot has no reaction callback, so the sound is picked by watching which cell of the
 * reactions sheet becomes visible.
 *
 * The reactions sheet (about 145 kB) is only shown after a click, so it is fetched on the first
 * hover, touch or keyboard focus instead of on page load (page-mascot always renders its hidden layer).
 */
export default function HeroMascot({ size = 120, className }: { size?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [wake, setWake] = useState(false);
  const wakeUp = () => setWake(true);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let last = "";
    const check = () => {
      const el = [...root.querySelectorAll<HTMLElement>("*")].find((e) => e.style.backgroundImage.includes("reactions"));
      if (!el) return;
      const shown = el.style.opacity !== "0";
      const key = shown ? el.style.backgroundPosition : "";
      if (key === last) return;
      last = key;
      if (!shown) return;
      const [x, y] = el.style.backgroundPosition.split(" ").map((v) => Math.round(parseFloat(v) / 50));
      const sound = REACTION_SOUNDS[y * 3 + x];
      if (sound) sfx(sound);
    };
    const mo = new MutationObserver(check);
    mo.observe(root, { subtree: true, attributes: true, attributeFilter: ["style"] });
    return () => mo.disconnect();
  }, []);

  return (
    // data-cursor gives the squishy cursor its label over the mascot.
    <div ref={ref} data-cursor="Boop" className={className} onPointerEnter={wakeUp} onTouchStart={wakeUp} onFocusCapture={wakeUp}>
      <Mascot
        directions="/mascots/tanmoy-directions.webp"
        // an empty data: URL until woken, so the hidden layer fetches nothing
        reactions={wake ? "/mascots/tanmoy-reactions.webp" : "data:,"}
        size={size}
        label="cartoon Tanmoy"
      />
    </div>
  );
}
