"use client";
import { useEffect, useRef, useState } from "react";
import { getSoundState, sfx, subscribeSound } from "@/lib/sound";

// Parts of the photo (public/cassette/deck.webp, 900 x 986) that move, in image pixels.
const IMG = { w: 900, h: 986, src: "/cassette/deck.webp" };
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const box = (x: number, y: number, w: number, h: number) => ({ left: pct(x, IMG.w), top: pct(y, IMG.h), width: pct(w, IMG.w), height: pct(h, IMG.h) });

/** A window onto one region of the photo: the box sits over the region and shows that crop of it. */
function Crop({ x, y, w, h, className, round }: { x: number; y: number; w: number; h: number; className: string; round?: boolean }) {
  return (
    <span className={className} style={{ ...box(x, y, w, h), borderRadius: round ? "50%" : undefined }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG.src} alt="" draggable={false} style={{ width: pct(IMG.w, w), height: pct(IMG.h, h), left: pct(-x, w), top: pct(-y, h) }} />
    </span>
  );
}
const R = 38; // reel hub radius
const reel = (cx: number, cy: number) => ({ x: cx - R, y: cy - R, w: R * 2, h: R * 2 });

/**
 * The owner's cassette recorder. Pressing it plays their tape (public/cassette/tape.m4a): PLAY latches
 * down, the reel hubs (crops of the same photo) spin and the counter runs. Press again to stop.
 * Muting the site from the dock stops it too.
 */
export default function CassetteDeck({ play, stop }: { play: string; stop: string }) {
  const tape = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const unsub = subscribeSound(() => { const s = getSoundState(); if (!s.sfx && !s.music) tape.current?.pause(); });
    return () => { unsub(); tape.current?.pause(); };
  }, []);

  // Builds the tape on first hover or focus, so it has downloaded by the time PLAY is pressed.
  const ensure = () => {
    if (!tape.current) {
      const t = Object.assign(new Audio("/cassette/tape.m4a"), { preload: "auto" });
      t.addEventListener("play", () => setPlaying(true));
      t.addEventListener("pause", () => setPlaying(false));
      t.addEventListener("timeupdate", () => setCount(Math.floor(t.currentTime * 2) % 1000)); // a tape counter turns faster than seconds
      t.addEventListener("ended", () => { t.currentTime = 0; setCount(0); });
      tape.current = t;
    }
    return tape.current;
  };

  const toggle = () => {
    sfx("thock");
    const t = ensure();
    if (t.paused) t.play().catch(() => setPlaying(false));
    else t.pause();
  };

  return (
    <button type="button" onClick={toggle} onPointerEnter={ensure} onFocus={ensure} aria-pressed={playing} aria-label={playing ? stop : play} data-cursor={playing ? "Stop" : "Play"}
      className={`tape-deck ${playing ? "is-playing" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="tape-photo" src={IMG.src} alt="" width={IMG.w} height={IMG.h} loading="lazy" draggable={false} />
      <Crop className="tape-reel" round {...reel(370, 450)} />
      <Crop className="tape-reel" round {...reel(660, 450)} />
      <Crop className="tape-key" x={477} y={820} w={66} h={121} />
      <span className="tape-counter" style={box(228, 181, 69, 29)} aria-hidden>
        {String(count).padStart(3, "0").split("").map((d, i) => <i key={i}>{d}</i>)}
      </span>
    </button>
  );
}
