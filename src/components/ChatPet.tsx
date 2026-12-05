"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sfx } from "@/lib/sound";

/**
 * Byte: the chat button as a little 3D pet (original character, three.js).
 *
 * A glossy lime blob with capsule eyes, pink cheeks and a springy antenna. It
 *   - turns its head and leans toward the cursor wherever it is on the page,
 *   - breathes, blinks every few seconds and wobbles its antenna,
 *   - dozes off ("z z z") after 25 s without any pointer or key activity, and startles awake,
 *   - hops when clicked and when the chat opens, and looks up at the chat panel while it's open,
 *   - shows a speech bubble now and then, and when you hover it.
 *
 * Cheap on purpose: one 96 px canvas, a handful of meshes, paused in background tabs. Visitors who
 * prefer reduced motion get a still pet (no follow, no hops). Without WebGL the plain icon shows.
 */

const IDLE_MS = 25_000;
const LINES = ["Ask me anything!", "Psst… I know Tanmoy's stack", "Need help finding something?", "I don't bite. Mostly."];

export default function ChatPet({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const openRef = useRef(open);
  const hopRef = useRef<() => void>(() => {});
  const [ok, setOk] = useState(true);
  const [bubble, setBubble] = useState<string | null>(null);
  const [asleep, setAsleep] = useState(false);
  openRef.current = open;

  useEffect(() => {
    const canvas = canvasRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      setOk(false);
      return;
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SIZE = 96;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(SIZE, SIZE, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    camera.position.set(0, 0.15, 5.2);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x334422, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(-2, 3, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff2e97, 1.2);
    rim.position.set(3, -1, -2);
    scene.add(rim);

    // ── build Byte
    const root = new THREE.Group(); // hops and squashes
    const head = new THREE.Group(); // turns toward the cursor
    root.add(head);
    scene.add(root);

    const body = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.MeshPhysicalMaterial({ color: "#CCFF00", roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.6, sheenColor: new THREE.Color("#f3ffb0") }),
    );
    body.scale.set(1.05, 0.92, 0.95);
    head.add(body);

    const ink = new THREE.MeshPhysicalMaterial({ color: "#111111", roughness: 0.15, clearcoat: 1 });
    const white = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    const eyes = [-0.34, 0.34].map((x) => {
      const eye = new THREE.Group();
      const ball = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.18, 6, 16), ink);
      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 8), white);
      glint.position.set(-0.04, 0.09, 0.09);
      eye.add(ball, glint);
      eye.position.set(x, 0.12, 0.86);
      head.add(eye);
      return eye;
    });

    const cheekMat = new THREE.MeshBasicMaterial({ color: "#FF2E97", transparent: true, opacity: 0.45 });
    [-0.58, 0.58].forEach((x) => {
      const c = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), cheekMat);
      c.position.set(x, -0.12, 0.79);
      c.rotation.y = x * 0.6;
      head.add(c);
    });

    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 24, Math.PI), ink);
    mouth.position.set(0, -0.12, 0.9);
    mouth.rotation.z = Math.PI; // a smile
    head.add(mouth);

    // Antenna: a stalk and a pink bulb on a spring.
    const antenna = new THREE.Group();
    antenna.position.set(0.1, 0.86, 0);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.42, 10), new THREE.MeshStandardMaterial({ color: "#9fcc00", roughness: 0.4 }));
    stalk.position.y = 0.21;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshPhysicalMaterial({ color: "#FF2E97", emissive: "#FF2E97", emissiveIntensity: 0.35, roughness: 0.2, clearcoat: 1 }));
    bulb.position.y = 0.46;
    antenna.add(stalk, bulb);
    head.add(antenna);

    // ── behaviour state
    const st = {
      yaw: 0, pitch: 0, tYaw: 0, tPitch: 0,
      ant: 0, antV: 0, // antenna spring
      hop: 0, hopV: 0, // vertical hop spring
      squash: 1,
      blinkAt: 2 + Math.random() * 3, blink: 0,
      lastActive: performance.now(), asleep: false, sleepAmt: 0,
      hover: false,
    };
    const ptr = { x: innerWidth / 2, y: innerHeight / 2 };

    const wake = (now: number) => {
      st.lastActive = now;
      if (st.asleep) {
        st.asleep = false;
        setAsleep(false);
        hop(0.9);
        sfx("surprise");
        say("Oh! Hi 👋", 2200);
      }
    };
    const onMove = (e: PointerEvent) => { ptr.x = e.clientX; ptr.y = e.clientY; wake(performance.now()); };
    const onKey = () => wake(performance.now());
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);

    const hop = (strength = 1) => {
      if (reduce) return;
      st.hopV += 5.5 * strength;
      st.antV += 9 * strength;
    };
    hopRef.current = () => hop(1);

    // Speech bubble: shown briefly now and then (never while the chat is open or Byte sleeps).
    let bubbleTimer: ReturnType<typeof setTimeout> | undefined;
    const say = (text: string, ms = 3200) => {
      clearTimeout(bubbleTimer);
      setBubble(text);
      bubbleTimer = setTimeout(() => setBubble(null), ms);
    };
    let lineIx = 0;
    const chatter = setInterval(() => {
      if (!openRef.current && !st.asleep && !document.hidden && Math.random() < 0.6) say(LINES[lineIx++ % LINES.length]);
    }, 14_000);
    const firstHello = setTimeout(() => { if (!openRef.current) say(LINES[0], 3600); }, 4000);

    const el = canvas.parentElement!;
    const onEnter = () => { st.hover = true; if (!openRef.current && !st.asleep) say("Ask me anything!", 2000); hop(0.35); };
    const onLeave = () => { st.hover = false; };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    // ── loop
    let raf = 0;
    let last = performance.now();
    let t = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      // Sleep after a quiet spell.
      if (!st.asleep && !openRef.current && now - st.lastActive > IDLE_MS) {
        st.asleep = true;
        setAsleep(true);
        setBubble(null);
      }
      st.sleepAmt += ((st.asleep ? 1 : 0) - st.sleepAmt) * Math.min(1, dt * 2.5);

      // Where to look: the cursor; while chatting, up-left at the panel; asleep, down.
      const r = canvas.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (openRef.current) { st.tYaw = -0.45; st.tPitch = -0.35; }
      else if (st.asleep || reduce) { st.tYaw = 0; st.tPitch = st.asleep ? 0.3 : 0; }
      else {
        st.tYaw = Math.max(-0.75, Math.min(0.75, (ptr.x - cx) / 500));
        st.tPitch = Math.max(-0.5, Math.min(0.45, (ptr.y - cy) / 500));
      }
      const k = 1 - Math.exp(-dt * 7);
      st.yaw += (st.tYaw - st.yaw) * k;
      st.pitch += (st.tPitch - st.pitch) * k;
      head.rotation.set(st.pitch, st.yaw, -st.yaw * 0.15);

      // Springs: hop and antenna.
      st.hopV += (-60 * st.hop - 7 * st.hopV) * dt;
      st.hop += st.hopV * dt;
      const antTarget = -st.yaw * 0.6 + Math.sin(t * 1.7) * (reduce ? 0 : 0.08);
      st.antV += (-90 * (st.ant - antTarget) - 6 * st.antV) * dt;
      st.ant += st.antV * dt;
      antenna.rotation.z = st.ant;
      antenna.rotation.x = -st.pitch * 0.4 + st.sleepAmt * 0.5;

      // Breathing (slower and deeper asleep) and squash-and-stretch from the hop.
      const breath = reduce ? 0 : Math.sin(t * (st.asleep ? 1.4 : 2.4)) * (st.asleep ? 0.035 : 0.022);
      const stretch = 1 + Math.max(-0.12, Math.min(0.12, st.hopV * 0.025));
      root.scale.set((1 - breath * 0.5) / Math.sqrt(stretch), (1 + breath) * stretch, 1);
      root.position.y = Math.max(-0.05, st.hop * 0.35) - st.sleepAmt * 0.08 + (st.hover && !reduce ? Math.sin(t * 9) * 0.015 : 0);

      // Blink every few seconds; eyes close asleep.
      if (!reduce && t > st.blinkAt) { st.blink = 1; st.blinkAt = t + 2.5 + Math.random() * 3.5; }
      st.blink = Math.max(0, st.blink - dt * 9);
      const lid = Math.max(st.sleepAmt, st.blink > 0.5 ? 1 - (st.blink - 0.5) * 2 : st.blink * 2);
      const open01 = 1 - lid * 0.9;
      eyes.forEach((e) => { e.scale.y = open01; });
      mouth.scale.setScalar(1 - st.sleepAmt * 0.4);

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(chatter);
      clearTimeout(firstHello);
      clearTimeout(bubbleTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); }
      });
      renderer.dispose();
    };
  }, []);

  // Hop whenever the chat opens or closes.
  useEffect(() => { hopRef.current(); setBubble(null); }, [open]);

  return (
    <div className="relative">
      {bubble && !open && (
        <div className="pet-bubble pointer-events-none absolute bottom-[78px] right-2 whitespace-nowrap" role="status" aria-live="polite">
          {bubble}
        </div>
      )}
      {asleep && !open && <span className="pet-zzz pointer-events-none absolute -top-1 right-1" aria-hidden>z<span>z</span><span>z</span></span>}
      <button
        type="button"
        onClick={() => { sfx("boop"); onToggle(); }}
        aria-label={open ? "Close chat" : "Open chat with Byte, the site assistant"}
        aria-expanded={open}
        data-cursor={open ? "Close" : "Chat"}
        className="pet-btn relative grid size-[88px] place-items-center rounded-full"
      >
        {open && <span className="pet-close" aria-hidden>×</span>}
        {ok ? (
          <canvas ref={canvasRef} className="-m-1 size-[96px] max-w-none" aria-hidden />
        ) : (
          <span className="btn grid h-12 w-12 place-items-center !p-0 shadow-lg" aria-hidden>💬</span>
        )}
      </button>
    </div>
  );
}
