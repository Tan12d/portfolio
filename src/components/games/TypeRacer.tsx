"use client";
import { useEffect, useRef, useState } from "react";
import ArcadePixel, { ARCADE_SPRITES } from "@/components/smoothui/arcade-pixel";
import { useThemeColors } from "@/lib/theme-colors";
import { sfx } from "@/lib/sound";

/**
 * Typing test as an arcade race: live WPM, accuracy and time on LED readouts, a pixel invader that
 * runs along a track to the finish flag as you type, a blinking block caret, and a results screen with
 * your speed in pixel letters, a rank and your best score (kept in this browser only).
 * A real <input> sits invisibly over the text so phones, paste-blocking and screen readers still work.
 * Styles: .arc-* in globals.css.
 */

const WORDS = "the quick brown fox jumps over a lazy dog while coding clean fast and simple web apps every single day pixels glow bright on an old arcade screen press start to play".split(" ");
const LEN = 14;
const RANKS: [number, string][] = [[0, "WARMING UP"], [30, "STEADY HANDS"], [50, "QUICK FINGERS"], [70, "SPEED DEMON"], [90, "KEYBOARD WIZARD"]];
const BEST_KEY = "games:typing-best";

const pick = () => Array.from({ length: LEN }, () => WORDS[Math.floor(Math.random() * WORDS.length)]).join(" ");
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };

export default function TypeRacer() {
  const theme = useThemeColors();
  const accent = theme?.accent ?? "#ccff00";
  const [target, setTarget] = useState("");
  const [text, setText] = useState("");
  const [start, setStart] = useState(0);
  const [now, setNow] = useState(0);
  const [end, setEnd] = useState(0);
  const [keys, setKeys] = useState({ total: 0, wrong: 0 });
  const [best, setBest] = useState(0);
  const [focused, setFocused] = useState(false);
  const [frame, setFrame] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const reset = (focus = true) => {
    setTarget(pick()); setText(""); setStart(0); setEnd(0); setKeys({ total: 0, wrong: 0 });
    if (focus) input.current?.focus();
  };
  useEffect(() => { const t = setTimeout(() => { reset(false); setBest(readBest()); }, 0); return () => clearTimeout(t); }, []);

  // Tick the live readouts (and the runner's two-step) while a run is going.
  const running = start > 0 && !end;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => { setNow(Date.now()); setFrame((f) => !f); }, 200);
    return () => clearInterval(id);
  }, [running]);

  const change = (v: string) => {
    if (end || !target) return;
    const s = start || Date.now();
    if (v.length > text.length) {
      // Count every added character: fast typing or autocomplete can add several in one change.
      let wrong = 0;
      for (let i = text.length; i < v.length; i++) if (v[i] !== target[i]) wrong++;
      sfx(wrong ? "error" : "key");
      setKeys((k) => ({ total: k.total + v.length - text.length, wrong: k.wrong + wrong }));
    }
    setStart(s); setNow(Date.now()); setText(v);
    if (v === target) {
      const t = Date.now();
      setEnd(t);
      const score = Math.round(target.length / 5 / ((t - s) / 60000));
      if (score > best) { setBest(score); try { localStorage.setItem(BEST_KEY, String(score)); } catch { /* private mode */ } }
      setTimeout(() => sfx("win"), 120);
    }
  };

  const elapsed = start ? ((end || now || start) - start) / 1000 : 0;
  const correct = [...text].filter((ch, i) => ch === target[i]).length;
  const wpm = elapsed > 0.5 ? Math.round(correct / 5 / (elapsed / 60)) : 0;
  const acc = keys.total ? Math.round(((keys.total - keys.wrong) / keys.total) * 100) : 100;
  const progress = target ? text.length / target.length : 0;
  const rank = [...RANKS].reverse().find(([min]) => wpm >= min)![1];
  const done = end > 0;

  return (
    <section className="reveal arc-panel p-5 sm:p-7" aria-label="Typing test">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="arc-kicker">Game 02 · {LEN} words</p>
          <h2 className="heading-5 mt-1 text-white">Typing Speed</h2>
        </div>
        <span className="arc-tag">BEST {String(best).padStart(3, "0")} WPM</span>
      </header>

      {/* HUD */}
      <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {[["WPM", String(wpm).padStart(3, "0"), accent], ["ACCURACY", `${acc}%`, acc >= 95 ? accent : acc >= 85 ? "var(--neon-blue)" : "var(--neon-pink)"], ["TIME", `${elapsed.toFixed(1)}s`, "#fff"]].map(([k, v, c]) => (
          <div key={k} className="arc-stat">
            <dt className="text-[10px] tracking-[0.25em] text-white/45">{k}</dt>
            <dd className="arc-led" style={{ color: c }}>{v}</dd>
          </div>
        ))}
      </dl>

      {/* Track: the invader runs to the flag as you type */}
      <div className="arc-track mt-4" aria-hidden>
        <div className="arc-track-fill" style={{ width: `${progress * 100}%` }} />
        <div className="arc-runner" style={{ left: `calc(${progress * 100}% - ${progress * 44}px)` }}>
          <ArcadePixel sprite={frame ? ARCADE_SPRITES.alienAlt : ARCADE_SPRITES.alien} palette={["transparent", accent]} pixelSize={4} gap={0} glow={0.8} />
        </div>
        <span className="arc-flag" />
      </div>

      {/* Text + invisible input */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- mouse shortcut to focus the input; keyboard users tab to it */}
      <div className="arc-screen relative mt-4" onClick={() => input.current?.focus()}>
        <p className="font-mono text-lg leading-[1.9] sm:text-xl" aria-hidden>
          {target.split("").map((ch, i) => {
            const typed = i < text.length;
            const cls = typed ? (text[i] === ch ? "arc-ok" : "arc-bad") : i === text.length && !done ? "arc-cur" : "text-white/30";
            return <span key={i} className={cls}>{ch === " " && typed && text[i] !== ch ? "·" : ch}</span>;
          })}
        </p>
        <input
          ref={input}
          aria-label={`Type this text: ${target}`}
          className="absolute inset-0 h-full w-full cursor-text opacity-0"
          value={text}
          maxLength={target.length}
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          onChange={(e) => change(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          onPaste={(e) => e.preventDefault()}
          disabled={done}
        />
        {!focused && !start && !done && <span className="arc-press">CLICK HERE &amp; START TYPING</span>}

        {done && (
          <div className="arc-result" role="status">
            <ArcadePixel text={`${wpm} WPM`} animate="type" speed={2} palette={["transparent", accent]} pixelSize={6} gap={1} glow crt />
            <p className="font-mono text-sm tracking-[0.3em] text-white">{rank}</p>
            <p className="font-mono text-xs text-white/55">{acc}% accuracy · {elapsed.toFixed(1)}s{wpm >= best && wpm > 0 ? " · NEW BEST!" : ""}</p>
            {/* eslint-disable-next-line jsx-a11y/no-autofocus -- the input just got disabled; keep focus instead of dropping it to <body> */}
            <button type="button" className="btn button-sm mt-1" onClick={() => reset()} autoFocus>Play again</button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-white/40">Typos glow pink · backspace fixes them</p>
        {!done && <button type="button" className="arc-move !flex-row !px-3 !py-1.5 text-xs text-white" onClick={() => reset()}>New text</button>}
      </div>
    </section>
  );
}
