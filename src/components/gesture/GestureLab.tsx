"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { HandLandmarker } from "@mediapipe/tasks-vision";
import { sfx } from "@/lib/sound";
import PaperCrumple from "@/components/ui/paper-crumple";

/**
 * Hand Gesture Lab: move, rotate and resize 3D objects with your hands, through the webcam.
 *
 * Hand tracking is MediaPipe's HandLandmarker (21 points per hand, up to two hands), running fully
 * in the browser on the GPU. Video frames never leave the device. Its runtime (~15 MB) and model
 * (~8 MB) load from jsDelivr / Google's model store only after "Start camera" is pressed.
 *
 * Gestures (all with the palm facing the camera):
 *   Pinch (thumb + index) on an object ........ grab and move it; push your hand toward or away
 *                                                from the camera to bring it nearer or further
 *   Pinch with thumb + middle finger ........... rotate it: drag to spin, roll your wrist to twist
 *   Pinch with both hands on the same object ... resize by pulling apart / pushing together,
 *                                                spin by turning your hands like a steering wheel
 *   Make a fist and hold for a second .......... reset every object
 *
 * Paper mode (React Bits Paper Crumple): close your hand to crumple a sheet, open it to smooth it out.
 * The shapes ignore your hands meanwhile, so the fist doesn't reset them.
 *
 * Without a camera, the mouse works too: drag to move, Shift-drag (or right-drag) to rotate,
 * scroll over an object to resize.
 */

type Pt = { x: number; y: number; z: number };

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
/** How closed a hand is, 0 = open palm .. 1 = fist: fingertips to wrist, measured in palm lengths (open ≈ 1.9, fist ≈ 1). */
export function closure(lm: Pt[]) {
  const palm = dist(lm[0], lm[9]) || 1;
  const reach = [8, 12, 16, 20].reduce((sum, i) => sum + dist(lm[i], lm[0]), 0) / 4 / palm;
  return Math.min(1, Math.max(0, (1.85 - reach) / 0.8));
}
export type HandInput = { lm: Pt[]; id: string };

const MP_VERSION = "1.2.2";
const WASM_BASE = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VERSION}/wasm`;
const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

const CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17],
];

const COLORS = { lime: "#CCFF00", pink: "#FF2E97", blue: "#2979FF" };

type Status = "off" | "loading" | "searching" | "tracking" | "error" | "denied";
type Pinch = "none" | "index" | "middle";

interface HandState {
  pinch: Pinch;
  obj: THREE.Mesh | null;
  offset: THREE.Vector3;
  startSize: number;
  startZ: number;
  last: { x: number; y: number };
  lastRoll: number;
  fistSince: number;
  ndc: { x: number; y: number };
  seen: number;
}

interface TwoHand {
  obj: THREE.Mesh;
  a: string;
  b: string;
  startDist: number;
  startScale: number;
  startAngle: number;
  startRotZ: number;
}

interface Target {
  pos: THREE.Vector3;
  rot: THREE.Euler;
  scale: number;
  home: { pos: THREE.Vector3; rot: THREE.Euler; scale: number };
}

const d2 = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function GestureLab() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<Status>("off");
  const [readout, setReadout] = useState("Mouse mode: drag an object to move it");
  const [resetPct, setResetPct] = useState(0);
  const [mode, setMode] = useState<"shapes" | "paper">("shapes");
  const [squeeze, setSqueeze] = useState(0);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  const hands = useRef<HandInput[]>([]);
  const landmarker = useRef<HandLandmarker | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const detectRaf = useRef(0);
  const engine = useRef<{ reset: () => void } | null>(null);
  const camActive = useRef(false);

  // ─────────────────────────────── 3D scene + gesture engine
  useEffect(() => {
    const stage = stageRef.current!;
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x222233, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 8);
    scene.add(key);
    const rim = new THREE.PointLight(0xccff00, 30, 30);
    rim.position.set(-6, -2, 4);
    scene.add(rim);

    const mat = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.15, emissive: new THREE.Color(c), emissiveIntensity: 0 });
    const objects: THREE.Mesh[] = [
      new THREE.Mesh(new THREE.TorusKnotGeometry(0.8, 0.28, 160, 24), mat(COLORS.lime)),
      new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), mat(COLORS.pink)),
      new THREE.Mesh(new RoundedBoxGeometry(1.6, 1.6, 1.6, 4, 0.22), mat(COLORS.blue)),
    ];
    const homes: [number, number, number][] = [[-3.2, 0.2, 0], [0, -0.1, 0], [3.2, 0.2, 0]];
    objects.forEach((o, i) => {
      const pos = new THREE.Vector3(...homes[i]);
      const rot = new THREE.Euler(0.4, i * 0.6, 0);
      o.position.copy(pos);
      o.rotation.copy(rot);
      o.userData.t = { pos: pos.clone(), rot: rot.clone(), scale: 1, home: { pos: pos.clone(), rot: rot.clone(), scale: 1 } } satisfies Target;
      o.userData.name = ["knot", "gem", "cube"][i];
      scene.add(o);
    });
    const T = (o: THREE.Object3D) => o.userData.t as Target;

    // Screen-space helpers: NDC <-> world point on the plane z = depth.
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const tmp = new THREE.Vector3();
    const onPlane = (x: number, y: number, z: number) => {
      ray.setFromCamera(new THREE.Vector2(x, y), camera);
      plane.constant = -z;
      return ray.ray.intersectPlane(plane, new THREE.Vector3()) ?? new THREE.Vector3(x * 4, y * 3, z);
    };
    // Picks the object under (x, y), or failing that the nearest one within a forgiving radius,
    // since a pinching hand is far less precise than a mouse.
    const pick = (x: number, y: number): THREE.Mesh | null => {
      ray.setFromCamera(new THREE.Vector2(x, y), camera);
      const hit = ray.intersectObjects(objects, false)[0];
      if (hit) return hit.object as THREE.Mesh;
      let best: THREE.Mesh | null = null;
      let bestD = 0.22;
      for (const o of objects) {
        tmp.copy(o.position).project(camera);
        const d = Math.hypot(tmp.x - x, tmp.y - y) - 0.08 * T(o).scale;
        if (d < bestD) { bestD = d; best = o; }
      }
      return best;
    };

    // ── hand gestures
    const states = new Map<string, HandState>();
    let two: TwoHand | null = null;
    let lastReadout = "";
    let lastResetPct = 0;
    const say = (s: string) => { if (s !== lastReadout) { lastReadout = s; setReadout(s); } };
    const label = (o: THREE.Object3D) => o.userData.name as string;

    // Webcam is mirrored on screen, so x is flipped. The middle 80% of the frame maps to the whole
    // stage, so objects near the edges are reachable without leaving the camera's view.
    const toNdc = (p: Pt) => ({ x: clamp(((1 - p.x) - 0.5) / 0.4, -1, 1), y: clamp(-(p.y - 0.5) / 0.4, -1, 1) });

    const resetAll = () => {
      for (const o of objects) {
        const t = T(o);
        t.pos.copy(t.home.pos);
        t.rot.copy(t.home.rot);
        t.scale = t.home.scale;
      }
      sfx("whoosh");
    };
    engine.current = { reset: resetAll };

    const startTwo = (obj: THREE.Mesh, a: string, b: string) => {
      const A = states.get(a)!, B = states.get(b)!;
      two = {
        obj, a, b,
        startDist: Math.max(0.05, Math.hypot(A.ndc.x - B.ndc.x, A.ndc.y - B.ndc.y)),
        startScale: T(obj).scale,
        startAngle: Math.atan2(B.ndc.y - A.ndc.y, B.ndc.x - A.ndc.x),
        startRotZ: T(obj).rot.z,
      };
    };

    const updateHands = (now: number) => {
      const list = hands.current;
      const ids = new Set(list.map((h) => h.id));
      // Hands that left the frame drop whatever they held.
      for (const [id, s] of states) if (!ids.has(id) && now - s.seen > 250) {
        if (two && (two.a === id || two.b === id)) two = null;
        states.delete(id);
      }

      for (const h of list) {
        const lm = h.lm;
        let s = states.get(h.id);
        if (!s) {
          s = { pinch: "none", obj: null, offset: new THREE.Vector3(), startSize: 0, startZ: 0, last: { x: 0, y: 0 }, lastRoll: 0, fistSince: 0, ndc: { x: 0, y: 0 }, seen: now };
          states.set(h.id, s);
        }
        s.seen = now;
        const size = Math.max(0.02, d2(lm[0], lm[9]));
        const dI = d2(lm[4], lm[8]) / size;
        const dM = d2(lm[4], lm[12]) / size;
        // Hysteresis: easy to start a pinch, harder to drop it by accident mid-move.
        const idx = s.pinch === "index" ? dI < 0.5 : dI < 0.32;
        const mid = !idx && (s.pinch === "middle" ? dM < 0.5 : dM < 0.32);
        const pinch: Pinch = idx ? "index" : mid ? "middle" : "none";
        const tip = pinch === "middle" ? lm[12] : lm[8];
        s.ndc = toNdc({ x: (lm[4].x + tip.x) / 2, y: (lm[4].y + tip.y) / 2, z: 0 });
        const roll = Math.atan2(lm[17].y - lm[5].y, lm[17].x - lm[5].x);

        // Fist: every fingertip curled in close to the wrist.
        const fist = pinch === "none" && [8, 12, 16, 20].every((i) => d2(lm[i], lm[0]) / size < 1.05);
        s.fistSince = fist ? s.fistSince || now : 0;

        if (pinch !== s.pinch) {
          // Released
          if (s.pinch !== "none") {
            if (two && (two.a === h.id || two.b === h.id)) {
              const other = two.a === h.id ? two.b : two.a;
              const o = states.get(other);
              if (o && o.obj) { // the other hand keeps holding: re-anchor it
                o.offset.copy(T(o.obj).pos).sub(onPlane(o.ndc.x, o.ndc.y, T(o.obj).pos.z));
                o.startSize = size; o.startZ = T(o.obj).pos.z;
              }
              two = null;
            }
            if (s.obj) sfx("tick");
            s.obj = null;
          }
          // Started
          if (pinch !== "none") {
            const other = [...states.entries()].find(([id, o]) => id !== h.id && o.obj && o.pinch === "index");
            let obj = pick(s.ndc.x, s.ndc.y);
            // A second hand pinching anywhere while the first holds something joins it for resizing.
            if (pinch === "index" && other && (!obj || obj === other[1].obj)) obj = other[1].obj;
            s.obj = obj;
            if (obj) {
              sfx("pop");
              const t = T(obj);
              s.offset.copy(t.pos).sub(onPlane(s.ndc.x, s.ndc.y, t.pos.z));
              s.startSize = size;
              s.startZ = t.pos.z;
              s.last = { ...s.ndc };
              s.lastRoll = roll;
              if (pinch === "index" && other && other[1].obj === obj) startTwo(obj, other[0], h.id);
            }
          }
          s.pinch = pinch;
        }

        // Apply
        if (s.obj && !(two && (two.a === h.id || two.b === h.id))) {
          const t = T(s.obj);
          if (s.pinch === "index") {
            // Push / pull: a bigger hand in frame means it moved toward the camera.
            const z = clamp(s.startZ + (size - s.startSize) * 28, -4, 3.5);
            t.pos.copy(onPlane(s.ndc.x, s.ndc.y, z)).add(s.offset).setZ(z);
            say(`Moving the ${label(s.obj)} · push or pull for depth`);
          } else if (s.pinch === "middle") {
            t.rot.y += (s.ndc.x - s.last.x) * 4;
            t.rot.x -= (s.ndc.y - s.last.y) * 4;
            let dr = roll - s.lastRoll;
            if (dr > Math.PI) dr -= 2 * Math.PI;
            if (dr < -Math.PI) dr += 2 * Math.PI;
            t.rot.z -= dr;
            say(`Rotating the ${label(s.obj)} · roll your wrist to twist`);
          }
          s.last = { ...s.ndc };
          s.lastRoll = roll;
        }
      }

      // Two-hand resize + spin
      if (two) {
        const A = states.get(two.a), B = states.get(two.b);
        if (A && B) {
          const t = T(two.obj);
          const dist = Math.hypot(A.ndc.x - B.ndc.x, A.ndc.y - B.ndc.y);
          t.scale = clamp(two.startScale * (dist / two.startDist), 0.35, 3);
          const ang = Math.atan2(B.ndc.y - A.ndc.y, B.ndc.x - A.ndc.x);
          t.rot.z = two.startRotZ + (ang - two.startAngle);
          t.pos.copy(onPlane((A.ndc.x + B.ndc.x) / 2, (A.ndc.y + B.ndc.y) / 2, t.pos.z));
          say(`Resizing the ${label(two.obj)} · ${Math.round(t.scale * 100)}%`);
        }
      }

      // Fist hold: reset everything after a second.
      const fistStart = Math.min(...[...states.values()].map((s) => s.fistSince || Infinity));
      const pct = isFinite(fistStart) ? clamp((now - fistStart) / 1000, 0, 1) : 0;
      if (Math.abs(pct - lastResetPct) > 0.04 || (pct === 0) !== (lastResetPct === 0)) { lastResetPct = pct; setResetPct(pct); }
      if (pct >= 1) {
        resetAll();
        for (const s of states.values()) s.fistSince = Infinity; // wait for the fist to open before another reset
      }
      if (![...states.values()].some((s) => s.obj) && !two && !mouse.obj) {
        if (pct > 0) say("Hold the fist to reset…");
        else if (list.length) say(list.length === 2 ? "Two hands · pinch an object with both to resize it" : "Hand found · pinch an object to grab it");
        else if (camActive.current) say("Show your hand to the camera");
        else say("Mouse mode: drag an object to move it");
      }

      // Cursor dots for each hand
      const dots = dotsRef.current;
      if (dots) {
        const els = dots.children as HTMLCollectionOf<HTMLElement>;
        let i = 0;
        for (const s of states.values()) {
          const el = els[i++];
          if (!el) break;
          el.style.opacity = "1";
          el.style.transform = `translate(${(s.ndc.x * 0.5 + 0.5) * 100}cqw, ${(0.5 - s.ndc.y * 0.5) * 100}cqh) translate(-50%, -50%) scale(${s.pinch !== "none" ? 0.7 : 1})`;
          el.dataset.pinch = s.pinch;
        }
        for (; i < els.length; i++) els[i].style.opacity = "0";
      }
    };

    // ── mouse fallback
    const mouse = { obj: null as THREE.Mesh | null, rotate: false, offset: new THREE.Vector3(), last: { x: 0, y: 0 } };
    const ndcOf = (e: PointerEvent | WheelEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 };
    };
    const onDown = (e: PointerEvent) => {
      const p = ndcOf(e);
      const o = pick(p.x, p.y);
      if (!o) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      mouse.obj = o;
      mouse.rotate = e.shiftKey || e.button === 2;
      mouse.offset.copy(T(o).pos).sub(onPlane(p.x, p.y, T(o).pos.z));
      mouse.last = p;
      sfx("pop");
    };
    const onMove = (e: PointerEvent) => {
      const p = ndcOf(e);
      if (!mouse.obj) {
        canvas.style.cursor = pick(p.x, p.y) ? "grab" : "default";
        return;
      }
      const t = T(mouse.obj);
      if (mouse.rotate) {
        t.rot.y += (p.x - mouse.last.x) * 4;
        t.rot.x -= (p.y - mouse.last.y) * 4;
        say(`Rotating the ${label(mouse.obj)}`);
      } else {
        t.pos.copy(onPlane(p.x, p.y, t.pos.z)).add(mouse.offset).setZ(t.pos.z);
        say(`Moving the ${label(mouse.obj)}`);
      }
      mouse.last = p;
    };
    const onUp = () => { if (mouse.obj) sfx("tick"); mouse.obj = null; };
    const onWheel = (e: WheelEvent) => {
      const p = ndcOf(e);
      const o = pick(p.x, p.y);
      if (!o) return; // only hijack scrolling while over an object
      e.preventDefault();
      const t = T(o);
      t.scale = clamp(t.scale * Math.exp(-e.deltaY * 0.0015), 0.35, 3);
      say(`Resizing the ${label(o)} · ${Math.round(t.scale * 100)}%`);
    };
    const noMenu = (e: Event) => e.preventDefault();
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    canvas.addEventListener("contextmenu", noMenu);

    // ── render loop (only while on screen and the tab is visible)
    let visible = true;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); });
    io.observe(stage);
    const resize = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Pull the camera back on narrower stages so all three objects stay in frame (they span ~8 units).
      camera.position.z = 10 * Math.max(1, 1.7 / Math.max(0.5, w / h));
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();

    let raf = 0;
    let last = performance.now();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      updateHands(now);
      const k = 1 - Math.exp(-dt * 14);
      for (const o of objects) {
        const t = T(o);
        const held = mouse.obj === o || two?.obj === o || [...states.values()].some((s) => s.obj === o);
        // Untouched objects idle-spin slowly.
        if (!held && !reduce) t.rot.y += dt * 0.25;
        o.position.lerp(t.pos, k);
        o.position.y += reduce || held ? 0 : Math.sin(now / 900 + o.id) * 0.0015;
        o.rotation.set(
          THREE.MathUtils.lerp(o.rotation.x, t.rot.x, k),
          THREE.MathUtils.lerp(o.rotation.y, t.rot.y, k),
          THREE.MathUtils.lerp(o.rotation.z, t.rot.z, k),
        );
        o.scale.setScalar(THREE.MathUtils.lerp(o.scale.x, t.scale, k));
        const m = o.material as THREE.MeshPhysicalMaterial;
        m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, held ? 0.35 : 0, k);
      }
      renderer.render(scene, camera);
      kick();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onVis = () => { last = performance.now(); kick(); };
    document.addEventListener("visibilitychange", onVis);
    kick();

    // Dev-only hook so the gesture logic can be tested without a camera.
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __gestureFeed?: (h: HandInput[]) => void }).__gestureFeed = (h) => { hands.current = h; };
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("contextmenu", noMenu);
      for (const o of objects) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); }
      renderer.dispose();
      engine.current = null;
    };
  }, []);

  // ─────────────────────────────── camera + hand tracking
  const stopCamera = useCallback(() => {
    cancelAnimationFrame(detectRaf.current);
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    camActive.current = false;
    hands.current = [];
    const ov = overlayRef.current;
    ov?.getContext("2d")?.clearRect(0, 0, ov.width, ov.height);
    setStatus("off");
    setReadout("Mouse mode: drag an object to move it");
  }, []);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) { setStatus("error"); return; }
    setStatus("loading");
    try {
      // Ask for the camera first, so a refusal is quick and nothing heavy downloads for nothing.
      const s = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" }, audio: false });
      stream.current = s;
      const video = videoRef.current!;
      video.srcObject = s;
      await video.play();

      if (!landmarker.current) {
        const { FilesetResolver, HandLandmarker } = await import("@mediapipe/tasks-vision");
        const files = await FilesetResolver.forVisionTasks(WASM_BASE);
        landmarker.current = await HandLandmarker.createFromOptions(files, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 2,
          minHandDetectionConfidence: 0.6,
          minHandPresenceConfidence: 0.6,
          minTrackingConfidence: 0.5,
        });
      }
      if (!stream.current) return; // stopped while loading
      camActive.current = true;
      setStatus("searching");

      const ov = overlayRef.current!;
      const ctx = ov.getContext("2d")!;
      let lastTime = -1;
      const loop = () => {
        detectRaf.current = requestAnimationFrame(loop);
        if (document.hidden || video.readyState < 2 || video.currentTime === lastTime) return;
        lastTime = video.currentTime;
        const res = landmarker.current!.detectForVideo(video, performance.now());
        hands.current = res.landmarks.map((lm, i) => ({ lm, id: res.handedness[i]?.[0]?.categoryName ?? String(i) }));
        if (modeRef.current === "paper") {
          // Paper mode: the first hand's closure crumples the sheet (smoothed); the shapes get no hands.
          const target = res.landmarks[0] ? closure(res.landmarks[0]) : 0;
          setSqueeze((v) => { const n = v + (target - v) * 0.35; return Math.abs(n - v) < 0.01 ? v : n; });
          hands.current = [];
        }
        setStatus(hands.current.length ? "tracking" : "searching");

        // Skeleton over the (mirrored) preview.
        if (ov.width !== video.videoWidth) { ov.width = video.videoWidth; ov.height = video.videoHeight; }
        ctx.clearRect(0, 0, ov.width, ov.height);
        ctx.lineWidth = 3;
        for (const lm of res.landmarks) {
          ctx.strokeStyle = "rgba(204,255,0,0.9)";
          ctx.beginPath();
          for (const [a, b] of CONNECTIONS) {
            ctx.moveTo(lm[a].x * ov.width, lm[a].y * ov.height);
            ctx.lineTo(lm[b].x * ov.width, lm[b].y * ov.height);
          }
          ctx.stroke();
          ctx.fillStyle = "#fff";
          for (const p of lm) { ctx.beginPath(); ctx.arc(p.x * ov.width, p.y * ov.height, 3.5, 0, 7); ctx.fill(); }
        }
      };
      loop();
    } catch (err) {
      const name = (err as { name?: string })?.name;
      stopCamera();
      setStatus(name === "NotAllowedError" || name === "SecurityError" ? "denied" : "error");
    }
  }, [stopCamera]);

  // Release the camera and the model when leaving the page.
  useEffect(() => () => {
    cancelAnimationFrame(detectRaf.current);
    stream.current?.getTracks().forEach((t) => t.stop());
    landmarker.current?.close();
    landmarker.current = null;
  }, []);

  const camOn = status === "searching" || status === "tracking" || status === "loading";
  const chip: Record<Status, string> = {
    off: "Camera off · mouse mode",
    loading: "Loading hand tracking…",
    searching: "Looking for your hand",
    tracking: "Tracking",
    error: "Camera unavailable on this device",
    denied: "Camera permission was blocked",
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      {/* Stage */}
      <div ref={stageRef} className="gl-stage relative h-[68vh] min-h-[420px] overflow-hidden rounded-3xl border border-line bg-surface">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-none" />

        {/* One dot per hand, positioned in container units */}
        <div ref={dotsRef} className={`pointer-events-none absolute inset-0 [container-type:size] ${mode === "paper" ? "hidden" : ""}`} aria-hidden>
          <span className="gl-dot" /><span className="gl-dot" />
        </div>

        {/* Status + controls */}
        <div className="absolute left-4 top-4 z-20 flex flex-wrap items-center gap-2">
          <span className={`gl-chip ${status === "tracking" ? "is-live" : ""}`}><i />{chip[status]}</span>
          {camOn
            ? <button type="button" className="btn btn-ghost button-sm" onClick={stopCamera}>Stop camera</button>
            : <button type="button" className="btn button-sm" onClick={startCamera}>Start camera</button>}
          <button type="button" className="btn btn-ghost button-sm" onClick={() => engine.current?.reset()}>Reset</button>
          <div role="group" aria-label="What to play with" className="gl-modes">
            {(["shapes", "paper"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setSqueeze(0); }}>
                {m === "shapes" ? "Shapes" : "Paper"}
              </button>
            ))}
          </div>
        </div>

        {mode === "paper" && (
          // React Bits Paper Crumple over the 3D stage. With the camera on, your hand drives it; without, press and hold.
          <div className="absolute inset-0 grid place-items-center bg-surface pt-10">
            <PaperCrumple
              src="/og-home.jpg"
              alt="A screenshot of the home page printed on paper"
              width={560}
              height={295}
              sceneHeight={520}
              crumpleAmount={0.95}
              squeeze={camOn ? squeeze : undefined}
            />
          </div>
        )}

        <p className="body-6 pointer-events-none absolute bottom-4 left-4 right-4 text-muted sm:right-auto" aria-live="polite">
          {mode === "paper"
            ? camOn ? `Close your hand to crumple, open it to smooth it out · ${Math.round(squeeze * 100)}%` : "Press and hold the paper to crumple it, or start the camera and use your hand"
            : readout}
        </p>

        {resetPct > 0 && (
          <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-background/80 px-3 py-1 caption-4 backdrop-blur">
            Resetting {Math.round(resetPct * 100)}%
          </div>
        )}

        {/* Mirrored webcam preview with the tracked skeleton */}
        <div className={`absolute bottom-4 right-4 w-[180px] overflow-hidden rounded-2xl border border-line bg-black transition-opacity duration-300 sm:w-[220px] ${camOn ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <div className="relative aspect-[4/3] -scale-x-100">
            <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover" muted playsInline />
            <canvas ref={overlayRef} className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      </div>

      {/* Legend */}
      <aside className="card space-y-5 p-6">
        <h2 className="title-1">Gestures</h2>
        <ul className="space-y-4">
          {[
            ["🤏", "Pinch", "Thumb + index on an object grabs it. Move your hand to move it; push toward or pull away from the camera for depth."],
            ["🖖", "Middle pinch", "Thumb + middle finger rotates. Drag to spin it, roll your wrist to twist."],
            ["🙌", "Two-hand pinch", "Pinch the same object with both hands. Pull apart to grow, push together to shrink, turn like a wheel to spin."],
            ["✊", "Fist", "Hold for a second to reset everything."],
            ["📄", "Paper mode", "Close your hand slowly to crumple the sheet, open it to smooth it out again."],
          ].map(([icon, name, text]) => (
            <li key={name} className="flex gap-3">
              <span className="text-2xl leading-none" aria-hidden>{icon}</span>
              <div><p className="title-4">{name}</p><p className="body-6 mt-0.5 text-muted">{text}</p></div>
            </li>
          ))}
        </ul>
        <div className="border-t border-line pt-4">
          <p className="title-4">No camera?</p>
          <p className="body-6 mt-0.5 text-muted">Drag to move, Shift-drag or right-drag to rotate, scroll over an object to resize.</p>
        </div>
        <p className="caption-5 text-muted">Tracking runs entirely in your browser. Video never leaves your device.</p>
      </aside>
    </div>
  );
}
