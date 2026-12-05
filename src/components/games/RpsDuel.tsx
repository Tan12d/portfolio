"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import ArcadePixel from "@/components/smoothui/arcade-pixel";
import { useThemeColors } from "@/lib/theme-colors";
import { sfx } from "@/lib/sound";

/**
 * Rock Paper Scissors as an arcade duel: glowing pixel-art hands (you in the accent colour, the CPU in
 * neon pink) shake through a "ROCK · PAPER · SCISSORS · SHOOT" countdown, then the result types out in
 * pixel letters. Scoreboard, win streak and the last rounds as pips. Keys 1/2/3 or R/P/S play.
 * Styles: .arc-* in globals.css. Reduced motion skips the countdown.
 */

// "#" = main colour, "2" = highlight. Hand-drawn 14-wide sprites.
const grid = (rows: string[]) => rows.map((r) => Array.from(r, (ch) => (ch === "." ? 0 : ch === "2" ? 2 : 1)));
const HANDS = [
  grid([
    "..............",
    "..2#.2#.2#.2#.",
    "..##.##.##.##.",
    "..##.##.##.##.",
    ".############.",
    "#2222222#####.",
    "#############.",
    ".############.",
    "..##########..",
    "...########...",
    "....######....",
  ]),
  grid([
    ".....##.##....",
    "..##.##.##.##.",
    "..##.##.##.##.",
    "..##.##.##.##.",
    "..##.##.##.##.",
    "#############.",
    ".############.",
    "..##2222222##.",
    "..###########.",
    "...#########..",
    "....#######...",
  ]),
  grid([
    "..##......##..",
    "..##......##..",
    "...##....##...",
    "...##....##...",
    "....##..##....",
    "...########...",
    "..##########..",
    "..#22222####..",
    "..##########..",
    "...########...",
    "....######....",
  ]),
];
const NAMES = ["Rock", "Paper", "Scissors"];
const BEATS = ["ROCK", "PAPER", "SCISSORS", "SHOOT!"];
const RESULT = [
  { text: "DRAW", color: "var(--neon-blue)" },
  { text: "YOU WIN", color: "" }, // accent, filled in at render
  { text: "YOU LOSE", color: "var(--neon-pink)" },
];
const HIGHLIGHT = "rgba(255,255,255,0.85)";

type Round = { p: number; c: number; r: number };

export default function RpsDuel() {
  const theme = useThemeColors();
  const accent = theme?.accent ?? "#ccff00";
  const [phase, setPhase] = useState<"idle" | "count" | "done">("idle");
  const [beat, setBeat] = useState(0);
  const [round, setRound] = useState<Round | null>(null);
  const [history, setHistory] = useState<Round[]>([]);
  const [streak, setStreak] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const play = useCallback((p: number) => {
    if (phase === "count") return;
    const c = Math.floor(Math.random() * 3);
    const r = (p - c + 3) % 3; // 0 draw, 1 win, 2 loss
    const finish = () => {
      setRound({ p, c, r });
      setHistory((h) => [...h, { p, c, r }].slice(-12));
      setStreak((s) => (r === 1 ? s + 1 : r === 2 ? 0 : s));
      setPhase("done");
      sfx((["draw", "win", "lose"] as const)[r]);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    setPhase("count"); setBeat(0); setRound(null); sfx("whoosh");
    timers.current = [1, 2, 3].map((b) => setTimeout(() => { setBeat(b); sfx(b === 3 ? "thock" : "tick"); }, b * 300));
    timers.current.push(setTimeout(finish, 1150));
  }, [phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey) return;
      const i = ["1", "2", "3"].indexOf(e.key) >= 0 ? ["1", "2", "3"].indexOf(e.key) : ["r", "p", "s"].indexOf(e.key.toLowerCase());
      if (i >= 0) play(i);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [play]);

  const w = history.filter((h) => h.r === 1).length, l = history.filter((h) => h.r === 2).length, d = history.filter((h) => h.r === 0).length;
  const counting = phase === "count";
  const shown = (side: "p" | "c") => (round ? HANDS[round[side]] : HANDS[0]);
  const res = round ? RESULT[round.r] : null;
  const pal = (color: string) => ["transparent", color, HIGHLIGHT];

  return (
    <section className="reveal arc-panel p-5 sm:p-7" aria-label="Rock Paper Scissors">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="arc-kicker">Game 01 · Best of forever</p>
          <h2 className="heading-5 mt-1 text-white">Rock Paper Scissors</h2>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="arc-tag">ROUND {String(history.length + (counting ? 1 : 0)).padStart(2, "0")}</span>
          <span className="arc-tag" data-hot={streak >= 2 || undefined}>STREAK ×{streak}</span>
        </div>
      </header>

      {/* Arena */}
      <div className="arc-arena mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
        <Fighter label="P1 · YOU" color={accent} win={round?.r === 1} shaking={counting} flip={false}>
          <ArcadePixel key={`p${round?.p ?? "x"}`} sprite={shown("p")} palette={pal(accent)} pixelSize={7} gap={1} glow={0.9} />
        </Fighter>

        <div className="flex min-w-[6.5rem] flex-col items-center gap-2 text-center sm:min-w-[11rem]" aria-live="polite">
          {counting ? (
            <span key={beat} className="arc-beat">{BEATS[beat]}</span>
          ) : res ? (
            <>
              <ArcadePixel key={`${history.length}`} text={res.text} animate="type" speed={2} palette={["transparent", res.color || accent]} pixelSize={3} gap={1} glow className="arc-res" />
              <span className="sr-only">{res.text}: your {NAMES[round!.p]} against {NAMES[round!.c]}.</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">{NAMES[round!.p]} vs {NAMES[round!.c]}</span>
            </>
          ) : (
            <span className="arc-vs">VS</span>
          )}
        </div>

        <Fighter label="CPU" color="var(--neon-pink)" win={round?.r === 2} shaking={counting} flip>
          <ArcadePixel key={`c${round?.c ?? "x"}`} sprite={shown("c")} palette={pal("var(--neon-pink)")} pixelSize={7} gap={1} glow={0.9} />
        </Fighter>
      </div>

      {/* Moves */}
      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {HANDS.map((h, i) => (
          <button key={NAMES[i]} type="button" className="arc-move" disabled={counting} onClick={() => play(i)}>
            <ArcadePixel sprite={h} palette={pal(accent)} pixelSize={3} gap={0} glow={0.5} />
            <span className="text-sm font-semibold text-white">{NAMES[i]}</span>
            <kbd className="arc-kbd" aria-hidden>{i + 1}</kbd>
          </button>
        ))}
      </div>

      {/* Score + history */}
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <dl className="flex gap-5 font-mono">
          {[["WIN", w, accent], ["LOSE", l, "var(--neon-pink)"], ["DRAW", d, "var(--neon-blue)"]].map(([k, v, col]) => (
            <div key={k as string}>
              <dt className="text-[10px] tracking-[0.25em] text-white/45">{k}</dt>
              <dd className="arc-led" style={{ color: col as string }}>{String(v).padStart(2, "0")}</dd>
            </div>
          ))}
        </dl>
        <ol className="flex gap-1.5" aria-label="Last rounds">
          {Array.from({ length: 12 }, (_, i) => {
            const h = history[i - (12 - history.length)];
            return <li key={i} className="arc-pip" data-r={h?.r} title={h ? `${NAMES[h.p]} vs ${NAMES[h.c]}` : undefined} />;
          })}
        </ol>
      </footer>
    </section>
  );
}

function Fighter({ label, color, win, shaking, flip, children }: { label: string; color: string; win: boolean; shaking: boolean; flip: boolean; children: React.ReactNode }) {
  return (
    <div className="arc-fighter" data-win={win || undefined} style={{ "--fc": color } as React.CSSProperties}>
      <span className="arc-fighter-label">{label}</span>
      {/* The CPU's hand is mirrored so the two face each other. */}
      <div className={shaking ? "arc-shake" : "arc-land"}>
        <div style={flip ? { transform: "scaleX(-1)" } : undefined}>{children}</div>
      </div>
    </div>
  );
}
