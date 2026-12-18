"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { SITE_URL, qrMatrix, qrPng } from "@/lib/qr";
import { sfx } from "@/lib/sound";

/**
 * Bloom: a floating neon flower whose petals scatter and settle into a working QR code for the
 * site, then gather back into the flower. Tap (or press Enter / Space) to toggle.
 *
 * - One petal per dark QR module (549 for the site URL at error-correction level H, which keeps
 *   the code readable even though every module is a rounded petal rather than a square).
 * - The flower is a phyllotaxis head (golden-angle spiral): lime at the heart, neon pink, then
 *   neon blue at the rim. In QR form the petals turn deep enough to scan against a white card
 *   with a four-module quiet zone, as the QR spec asks.
 * - One InstancedMesh, so the whole flower is a single draw call. The scene only renders while on
 *   screen, and stops altogether once a QR has settled (it is a still image then).
 */

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const FLIGHT = 1.35; // seconds for one petal's flight
const SPREAD = 0.55; // stagger across all petals, seconds

const FLOWER = [new THREE.Color("#CCFF00"), new THREE.Color("#FF2E97"), new THREE.Color("#2979FF")];
// Deep enough for any phone camera to read against white.
const INK = [new THREE.Color("#0a0a0a"), new THREE.Color("#0b1e6e"), new THREE.Color("#5c0b2e")];

type Mode = "flower" | "qr";

export default function BloomQR({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toggleRef = useRef<() => void>(() => {});
  const [mode, setMode] = useState<Mode>("flower");
  const [noGL, setNoGL] = useState<string | null>(null); // plain QR image when WebGL is unavailable

  useEffect(() => {
    const el = wrap.current!;
    const canvas = canvasRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      // WebGL off, blocklisted GPU or too many live contexts: "Error creating WebGL context" used to crash the page
      setNoGL(qrPng(SITE_URL));
      return undefined;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, 9);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 4, 6);
    scene.add(key);

    const { n, cells } = qrMatrix(SITE_URL);
    const N = cells.length;
    const QR_SIZE = 3.4; // world units across the modules
    const s = QR_SIZE / n;

    // White card with the quiet zone; fades in under the QR.
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry((n + 8) * s, (n + 8) * s),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }),
    );
    card.position.z = -0.12;
    scene.add(card);

    // Rounded square: a soft blade when stretched into a petal, a near-solid module in the code.
    const geo = new RoundedBoxGeometry(1, 1, 1, 3, 0.3);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.05 });
    // uFlat fades the lighting out as the petals settle into the code: a scanner needs flat dark
    // modules on white, while the flower looks best shaded.
    const flat = { value: 0 };
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uFlat = flat;
      shader.fragmentShader = shader.fragmentShader
        .replace("void main() {", "uniform float uFlat;\nvoid main() {")
        .replace("#include <opaque_fragment>", "outgoingLight = mix(outgoingLight, diffuseColor.rgb, uFlat);\n#include <opaque_fragment>");
    };
    const mesh = new THREE.InstancedMesh(geo, mat, N);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    // Pistil
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16), new THREE.MeshStandardMaterial({ color: "#CCFF00", emissive: "#CCFF00", emissiveIntensity: 0.4, roughness: 0.3 }));
    scene.add(heart);

    // Pose A (flower) and pose B (QR) for every petal.
    const up = new THREE.Vector3(0, 1, 0);
    const R = 1.75;
    const petals = cells.map((cell, i) => {
      // Phyllotaxis head: inner petals small and upright, outer ones long and opening out.
      const t = (i + 0.5) / N;
      const r = Math.sqrt(t) * R;
      const a = i * GOLDEN;
      const dir = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
      const fPos = new THREE.Vector3(dir.x * r, dir.y * r, 0.9 * (1 - t) - 0.25 + Math.sin(i * 1.7) * 0.03);
      // Point the petal's long axis outward and tilt it toward the viewer the nearer the centre.
      const outward = new THREE.Vector3(dir.x, dir.y, 1.6 * (1 - t) + 0.15).normalize();
      const fQuat = new THREE.Quaternion().setFromUnitVectors(up, outward);
      const len = 0.16 + 0.34 * t;
      const fScale = new THREE.Vector3(0.11 + 0.08 * t, len, 0.035);
      const flowerCol = t < 0.33 ? FLOWER[0].clone().lerp(FLOWER[1], t / 0.33 * 0.35) : t < 0.7 ? FLOWER[1].clone() : FLOWER[1].clone().lerp(FLOWER[2], (t - 0.7) / 0.3);

      const qPos = new THREE.Vector3((cell.c - (n - 1) / 2) * s, -(cell.r - (n - 1) / 2) * s, 0);
      // Slightly larger than a cell so neighbours overlap: no gaps for a scanner to trip on.
      const qScale = new THREE.Vector3(s * 1.1, s * 1.1, s * 0.35);
      const ink = cell.finder ? INK[0] : INK[(cell.r * 7 + cell.c * 3) % 3];
      // Flights start from the middle out, so the bloom ripples across the code.
      const delay = (Math.hypot(qPos.x, qPos.y) / (QR_SIZE * 0.72)) * SPREAD + Math.random() * 0.12;
      return { fPos, fQuat, fScale, flowerCol, qPos, qScale, ink, delay, swirl: (Math.random() - 0.5) * 2 };
    });

    // Animation state
    let target: Mode = "flower";
    let started = -1; // time the current transition began (s), -1 = at rest
    let from: Mode = "flower";
    let spin = 0;
    let visible = true;

    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3();
    const col = new THREE.Color();
    const spinQ = new THREE.Quaternion();
    const tmpQ = new THREE.Quaternion();
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    const place = (time: number) => {
      // Flower pose sways and turns slowly; the QR pose stays square to the camera.
      spinQ.setFromEuler(new THREE.Euler(Math.sin(time * 0.5) * 0.12, Math.sin(time * 0.37) * 0.25, spin));
      const el2 = started < 0 ? 1 : time - started;
      let settled = true;
      for (let i = 0; i < N; i++) {
        const P = petals[i];
        // k: 0 = flower, 1 = QR
        let k: number;
        if (started < 0) k = target === "qr" ? 1 : 0;
        else {
          const d = target === "qr" ? P.delay : SPREAD + 0.12 - P.delay; // reverse order on the way back
          const raw = Math.min(1, Math.max(0, (el2 - d) / FLIGHT));
          if (raw < 1) settled = false;
          const e = ease(raw);
          k = from === target ? (target === "qr" ? 1 : 0) : target === "qr" ? e : 1 - e;
        }
        // Flower pose (with spin applied)
        p.copy(P.fPos).applyQuaternion(spinQ);
        tmpQ.copy(spinQ).multiply(P.fQuat);
        // Blend to QR pose, flying out toward the viewer and swirling on the way.
        const arc = Math.sin(Math.PI * k);
        p.lerp(P.qPos, k);
        p.z += arc * 1.6;
        p.x += arc * P.swirl * 0.35;
        q.copy(tmpQ).slerp(new THREE.Quaternion(), k);
        sc.copy(P.fScale).lerp(P.qScale, k);
        m4.compose(p, q, sc);
        mesh.setMatrixAt(i, m4);
        col.copy(P.flowerCol).lerp(P.ink, Math.min(1, k * 1.15));
        mesh.setColorAt(i, col);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      // Card and pistil follow the overall progress.
      const overall = started < 0 ? (target === "qr" ? 1 : 0) : target === "qr" ? Math.min(1, el2 / (FLIGHT + SPREAD)) : 1 - Math.min(1, el2 / (FLIGHT + SPREAD));
      (card.material as THREE.MeshBasicMaterial).opacity = Math.max(0, overall * 1.4 - 0.4);
      flat.value = overall * overall;
      heart.scale.setScalar(Math.max(0.001, 1 - overall * 1.3));
      heart.position.set(0, 0, 0.75).applyQuaternion(spinQ);
      if (started >= 0 && settled) { started = -1; from = target; }
      return started < 0 && target === "qr"; // a settled QR doesn't need redrawing
    };

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Fit the QR card (the larger pose) into the frame with a margin.
      const need = ((n + 8) * s) / 2 + 0.35;
      const fitH = need / Math.tan((camera.fov * Math.PI) / 360);
      camera.position.z = Math.max(fitH, fitH / camera.aspect);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(el);
    resize();

    let raf = 0;
    let t0 = performance.now();
    let last = t0;
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce && !(started < 0 && target === "qr")) spin += dt * 0.12;
      const still = place((now - t0) / 1000);
      renderer.render(scene, camera);
      if (!still) kick();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { rootMargin: "100px" });
    io.observe(el);
    const onVis = () => kick();
    document.addEventListener("visibilitychange", onVis);

    toggleRef.current = () => {
      const now = (performance.now() - t0) / 1000;
      from = started < 0 ? target : from;
      target = target === "qr" ? "flower" : "qr";
      if (reduce) { started = -1; from = target; }
      else started = now;
      setMode(target);
      sfx(target === "qr" ? "twinkle" : "whoosh");
      kick();
    };

    // Dev-only: grab the current frame, to check that the bloomed QR really scans.
    if (process.env.NODE_ENV !== "production") {
      const w = window as unknown as Record<string, unknown>;
      w.__bloomShot = (type = "image/png", q = 0.8) => { place((performance.now() - t0) / 1000); renderer.render(scene, camera); return canvas.toDataURL(type, q); };
      w.__bloomToggle = () => toggleRef.current();
      // Renders the current frame and runs it through jsQR, the way a phone camera would read it.
      w.__bloomDecode = async (src?: HTMLCanvasElement) => {
        const { default: jsQR } = await import("jsqr");
        if (src) {
          const d = src.getContext("2d")!.getImageData(0, 0, src.width, src.height);
          return jsQR(d.data, d.width, d.height)?.data ?? null;
        }
        place((performance.now() - t0) / 1000);
        renderer.render(scene, camera);
        const c2 = document.createElement("canvas");
        c2.width = canvas.width; c2.height = canvas.height;
        const x = c2.getContext("2d")!;
        x.fillStyle = "#000"; x.fillRect(0, 0, c2.width, c2.height);
        x.drawImage(canvas, 0, 0);
        const img = x.getImageData(0, 0, c2.width, c2.height);
        return jsQR(img.data, img.width, img.height)?.data ?? null;
      };
    }

    kick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      geo.dispose(); mat.dispose(); card.geometry.dispose(); (card.material as THREE.Material).dispose();
      heart.geometry.dispose(); (heart.material as THREE.Material).dispose();
      renderer.dispose();
    };
  }, []);

  if (noGL) {
    return (
      <div className={`relative grid place-items-center ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a data: URL, nothing for next/image to optimise */}
        <img src={noGL} alt={`QR code for ${SITE_URL}`} className="w-3/5 max-w-64 rounded-2xl" />
        <p className="caption-4 absolute bottom-3 left-0 right-0 text-center text-muted">Scan me</p>
      </div>
    );
  }

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <button
        type="button"
        onClick={() => toggleRef.current()}
        className="absolute inset-0 rounded-3xl"
        aria-label={mode === "qr" ? "Gather the petals back into a flower" : "Bloom the flower into a QR code for this site"}
        aria-pressed={mode === "qr"}
        data-cursor={mode === "qr" ? "Gather" : "Bloom"}
      />
      <p className="caption-4 pointer-events-none absolute bottom-3 left-0 right-0 text-center text-muted">
        {mode === "qr" ? "Scan me · tap to gather the petals" : "Tap the flower to bloom a QR code"}
      </p>
    </div>
  );
}
