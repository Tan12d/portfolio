"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { getSoundState, setAllSound, sfx, subscribeSound } from "@/lib/sound";
import WebGLBoundary from "@/components/WebGLBoundary";

gsap.registerPlugin(useGSAP);

// The glass key is WebGL and fairly large, so it loads only for visitors who actually get the intro.
const GlassKey = dynamic(() => import("./originkit/SingleGlassKeyboard"), { ssr: false });
/**
 * First-visit intro, in two stages:
 *
 *   1. Start screen: a black screen with Originkit's Single Glass Keyboard (a raymarched glass
 *      keycap). Pressing it (click, Enter or Space) starts the intro. That press is also the
 *      gesture browsers need before audio, so sound and music are live from here on.
 *   2. Photo loader, inspired by Noomo Labs' loader and built with a GSAP timeline:
 *
 *   LOADING ( photo rolling along a pill track ) 87%
 *        -> the track falls away, the photo rolls to the centre and grows into a round
 *           "Enter" button between TANMOY and DAS ->
 *        -> click (or any key) and the circle swells over the whole screen and dissolves into the site.
 *
 * - The inline script in the layout decides before first paint whether this shows at all
 *   (first visit this session, no reduced motion, not on 2G / data saver). Everyone else gets
 *   `html.booted` and never sees it. Preview: ?boot=on forces it, ?boot=off hides it.
 * - Progress waits for the page and the photo to finish loading, so the number means something.
 * - The click that enters the site is also the gesture browsers need before playing audio, so the
 *   music (on by default) starts right as the site appears. The chip at the bottom mutes it all.
 */

const KEY = "td-booted";
const LEFT_A = "LOADING";
const LEFT_B = "TANMOY";
const RIGHT_B = "DAS";
const SOUND_DEFAULT = { sfx: true, music: true };

const chars = (word: string, cls: string) =>
  word.split("").map((c, i) => <span key={i} className={`nl-ch ${cls}`}>{c}</span>);

/** The photo loader itself (stage 2), mounted once the start key is pressed. */
function PhotoIntro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const sound = useSyncExternalStore(subscribeSound, getSoundState, () => SOUND_DEFAULT);
  const soundOn = sound.sfx || sound.music;

  useGSAP((_, contextSafe) => {
    const el = root.current!;
    const html = document.documentElement;
    // The head script decided not to show the intro this time.
    if (!html.classList.contains("booting")) { onDone(); return; }

    const q = gsap.utils.selector(el);
    const track = q(".nl-track")[0] as HTMLElement;
    const ball = q(".nl-ball")[0] as HTMLElement;
    const pct = q(".nl-pct-num")[0] as HTMLElement;
    const img = q(".nl-ball img")[0] as HTMLImageElement;

    // Starting poses for everything that appears later, then reveal the intro.
    gsap.set(q(".nl-b"), { yPercent: 110 });
    el.classList.add("is-live");

    // Where the ball can travel inside the track, re-measured on resize.
    let travel = 0;
    const measure = () => { travel = track.clientWidth - ball.offsetWidth - 2 * ball.offsetLeft; };
    measure();
    let alive = true; // React dev mode runs this setup twice; late callbacks from the discarded run must do nothing
    document.fonts?.ready.then(() => { if (alive) { measure(); render(); } });

    const state = { p: 0 };
    const render = () => {
      gsap.set(ball, { x: (state.p / 100) * travel, rotation: state.p * 3.6 });
      pct.textContent = String(Math.round(state.p)).padStart(2, "0");
    };

    // 1. Build-in: letters rise, the track draws itself, the ball pops in.
    const intro = gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(q(".nl-a"), { yPercent: 110, duration: 0.9, stagger: 0.045 })
      .from(track, { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9, ease: "expo.out" }, "<0.15")
      .from(ball, { scale: 0, duration: 0.6, ease: "back.out(2)" }, "<0.35")
      .from(q(".nl-pct"), { yPercent: 110, duration: 0.8 }, "<")
      .from(q(".nl-sound, .nl-hint-load"), { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, "<0.1");

    // 2. Progress: ease up to 90%, then finish once the page and the photo are actually ready.
    const ready = Promise.all([
      document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true })),
      img.decode().catch(() => undefined),
      new Promise((r) => setTimeout(r, 2200)), // never shorter than this, so the build-in can breathe
    ]);
    const loading = gsap.to(state, { p: 90, duration: 2.2, ease: "power1.inOut", onUpdate: render, delay: 0.4 });

    let canEnter = false;
    let idle: gsap.core.Timeline | undefined;

    // 3. Gate: track falls away, photo rolls to centre and grows into the Enter button.
    let gateScale = 2.5;
    const toGate = contextSafe!(() => {
      if (!alive) return;
      measure(); // fonts may have loaded since the first measure, which changes the track size
      const centreX = travel / 2;
      // Phones stack the words in a column, so the button can be much bigger: half the screen width.
      const narrow = matchMedia("(max-width: 640px)").matches;
      gateScale = narrow ? (innerWidth * 0.5) / ball.offsetWidth : 2.5;
      const circle = ball.offsetWidth * gateScale;
      gsap.set(q(".nl-bracket"), { width: circle * 1.18, height: circle * 1.18, margin: 0, xPercent: -50, yPercent: -50 });
      // In the column layout, push TANMOY up and DAS down to make room for the circle.
      const push = narrow ? Math.max(0, circle / 2 - track.offsetHeight / 2) + 12 : 0;
      gsap.timeline({ defaults: { ease: "power4.inOut" }, onComplete: () => { canEnter = true; startIdle(); } })
        .to(state, { p: 100, duration: 0.5, ease: "power2.out", onUpdate: render })
        .to(q(".nl-a"), { yPercent: -110, duration: 0.6, stagger: 0.03, ease: "power3.in" }, "+=0.15")
        .to(q(".nl-pct"), { yPercent: -110, duration: 0.6, ease: "power3.in" }, "<")
        .to(track, { borderColor: "rgba(10,10,10,0)", duration: 0.5 }, "<0.2")
        .to(ball, { x: centreX, rotation: 720, duration: 0.8 }, "<") // ends upright: a whole number of turns
        .to(ball, { scale: gateScale, duration: 1, ease: "expo.inOut" }, "<0.35")
        .to(q(".nl-slot-left"), { y: -push, duration: 1, ease: "expo.inOut" }, "<")
        .to(q(".nl-slot-right"), { y: push, duration: 1, ease: "expo.inOut" }, "<")
        .set(q(".nl-line-b"), { visibility: "visible" }, "<0.45")
        .fromTo(q(".nl-b"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.045, ease: "power4.out" }, "<")
        .fromTo(q(".nl-arrow"), { xPercent: -60, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out" }, "<0.3")
        .fromTo(q(".nl-bracket"), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: "expo.out" }, "<")
        .fromTo(q(".nl-enter"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "<0.2")
        .to(q(".nl-hint-load"), { autoAlpha: 0, duration: 0.3 }, "<")
        .fromTo(q(".nl-hint-gate"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, "<");
    });

    // Gentle life while waiting: the button breathes and the arrow nudges.
    const startIdle = contextSafe!(() => {
      idle = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } })
        .to(ball, { scale: gateScale * 1.03, duration: 1.4 })
        .to(q(".nl-arrow"), { x: 14, duration: 1.4 }, "<");
    });

    ready.then(() => { if (!alive) return; if (!loading.isActive()) toGate(); else loading.eventCallback("onComplete", toGate); });

    // 4. Exit: the circle swells past the edges of the screen, then the intro dissolves into the site.
    let leaving = false;
    const enter = contextSafe!(() => {
      if (!canEnter || leaving) return;
      leaving = true;
      idle?.kill();
      sfx("boot");
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      const r = ball.getBoundingClientRect();
      const cover = (Math.hypot(innerWidth, innerHeight) / r.width) * Number(gsap.getProperty(ball, "scale")) * 1.1;
      gsap.timeline({
        onComplete: () => {
          html.classList.remove("booting", "boot-reveal");
          html.classList.add("booted");
          onDone();
        },
      })
        .to([q(".nl-b"), q(".nl-arrow")], { yPercent: -110, duration: 0.5, stagger: 0.02, ease: "power3.in" })
        .to(q(".nl-bracket"), { scale: 1.6, autoAlpha: 0, duration: 0.5, ease: "power3.in" }, "<")
        .to(q(".nl-enter, .nl-foot"), { autoAlpha: 0, duration: 0.3 }, "<")
        .to(ball, { scale: cover, duration: 1.2, ease: "expo.inOut" }, "<0.15")
        .to(img, { scale: 1.25, duration: 1.2, ease: "expo.inOut" }, "<")
        // The page has been hidden behind the intro (globals.css); show it as the loader dissolves.
        .to(el, { autoAlpha: 0, duration: 0.55, ease: "power2.out", onStart: () => html.classList.add("boot-reveal") }, "-=0.35");
    });

    // Clicking during loading fast-forwards it; after that, a click or any key enters.
    const onClick = contextSafe!((e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(".nl-sound")) return;
      if (canEnter) enter();
      else if (loading.isActive()) { intro.progress(1); loading.progress(1); }
    });
    const onKey = (e: KeyboardEvent) => {
      if (["Shift", "Control", "Alt", "Meta", "Tab"].includes(e.key)) return;
      if (canEnter) { e.preventDefault(); enter(); }
    };
    const onResize = () => { measure(); render(); };
    el.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    // Safety net: if something never finishes loading, still let people in.
    const failSafe = setTimeout(() => { if (!canEnter && !leaving) { loading.kill(); toGate(); } }, 9000);

    return () => {
      alive = false;
      clearTimeout(failSafe);
      el.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, { scope: root });


  return (
    <div ref={root} className="nl" role="dialog" aria-modal="true" aria-label="Intro. Press any key or click to enter the site.">
      <div className="nl-row">
        {/* Left word: LOADING, then TANMOY in the same slot */}
        <span className="nl-slot nl-slot-left" aria-hidden>
          <span className="nl-line">{chars(LEFT_A, "nl-a")}</span>
          <span className="nl-line nl-line-b">{chars(LEFT_B, "nl-b")}</span>
        </span>

        {/* Track with the photo ball; the ball becomes the Enter button */}
        <span className="nl-track">
          <span className="nl-bracket" aria-hidden />
          <button type="button" className="nl-ball" aria-label="Enter the site">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/intro/tanmoy.webp" alt="" width={800} height={800} draggable={false} />
            <span className="nl-enter">Enter</span>
          </button>
        </span>

        {/* Right: percentage, then DAS -> */}
        <span className="nl-slot nl-slot-right" aria-hidden>
          <span className="nl-line nl-pct"><span className="nl-pct-num">00</span><sup>%</sup></span>
          <span className="nl-line nl-line-b">{chars(RIGHT_B, "nl-b")}<span className="nl-arrow">→</span></span>
        </span>
      </div>

      <div className="nl-foot">
        <button
          type="button"
          className="nl-sound"
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute the site" : "Turn sound on"}
          onClick={() => setAllSound(!soundOn)}
        >
          <span className={`nl-wave ${soundOn ? "is-on" : ""}`} aria-hidden><i /><i /><i /><i /><i /></span>
          {soundOn ? "On" : "Off"}
        </button>
        <p className="nl-hint nl-hint-load">This site uses sound to feel more alive.<br />Mute it here or in the dock, anytime.</p>
        <p className="nl-hint nl-hint-gate">Click anywhere or press any key to enter</p>
      </div>
    </div>
  );
}

/** Stage 1: the black start screen with the glass key. Fades away once pressed. */
function StartGate({ onStart, leaving, onGone }: { onStart: () => void; leaving: boolean; onGone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(root.current!.querySelector(".sg-hint"), { autoAlpha: 0, y: 12, duration: 0.9, delay: 0.8, ease: "power3.out" });
  }, { scope: root });

  useGSAP(() => {
    if (!leaving) return;
    gsap.to(root.current, { autoAlpha: 0, duration: 0.7, ease: "power2.inOut", delay: 0.15, onComplete: onGone });
  }, { dependencies: [leaving], scope: root });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onStart(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStart]);

  return (
    // Keys are handled by the window listener above, so any key starts it.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      ref={root}
      className="sg"
      role="button"
      tabIndex={0}
      aria-label="Press the key to start"
      data-cursor="Start"
      onClick={onStart}
    >
      <div className="sg-key" aria-hidden>
        <WebGLBoundary><GlassKey legend="start" font={{ fontFamily: "Syne", fontWeight: 800, fontSize: "34px", letterSpacing: "-0.02em" }} /></WebGLBoundary>
      </div>
      <p className="sg-hint">Press the key to start</p>
    </div>
  );
}

/**
 * Intro controller: black start screen -> photo loader -> site. Server-rendered as a plain black
 * screen so a first visit never flashes the page; `html.booted` (set by the head script for
 * everyone else) hides it before first paint.
 */
export default function BootLoader() {
  const [booting, setBooting] = useState(false);
  const [stage, setStage] = useState<"gate" | "intro" | "done">("gate");
  const [gateGone, setGateGone] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("booting")) setBooting(true);
    else setStage("done");
  }, []);

  if (stage === "done") return null;

  return (
    <div id="boot-loader">
      {stage === "intro" && <PhotoIntro onDone={() => setStage("done")} />}
      {!gateGone && (
        booting
          ? <StartGate onStart={() => setStage((s) => (s === "gate" ? "intro" : s))} leaving={stage === "intro"} onGone={() => setGateGone(true)} />
          : <div className="sg" aria-hidden />
      )}
    </div>
  );
}
