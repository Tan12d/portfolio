"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import { SITE_URL, qrMatrix } from "@/lib/qr";
import { withAccents } from "@/components/PageHeader";

// <model-viewer> is a web component; this tells TypeScript about the attributes used below.
type ModelViewerAttrs = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src: string; alt: string; ar?: boolean; "ar-modes"?: string; "ar-scale"?: string; "camera-controls"?: boolean;
  "camera-orbit"?: string; "min-camera-orbit"?: string; "max-camera-orbit"?: string; "disable-pan"?: boolean; "touch-action"?: string; "shadow-intensity"?: string; "interaction-prompt"?: string; poster?: string;
};
declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX { interface IntrinsicElements { "model-viewer": ModelViewerAttrs } }
}

type Support = "checking" | "ar" | "no-ar" | "insecure";

/** The model shown on /ar. Replace public/ar/model.glb with your own .glb (metres, floor at y = 0). */
const MODEL = "/ar/model.glb";

/**
 * 3D model you can spin on any screen and place in your room on a phone, via Google's model-viewer:
 * WebXR or Scene Viewer on Android, Quick Look on iPhone/iPad (model-viewer builds the USDZ itself).
 * Phones and tablets get a big "View in your space" button; desktops get a QR code to open this page on a phone.
 * The 3D view is limited to the room's open side; in AR people walk around it, so that can't be limited.
 */
export default function ArViewer() {
  const ref = useRef<HTMLElement & { canActivateAR?: boolean; activateAR?: () => void }>(null);
  const [support, setSupport] = useState<Support>("checking");
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Loaded only on this page: model-viewer bundles its own three.js renderer.
    import("@google/model-viewer").catch(() => {});
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onLoad = () => {
      setLoaded(true);
      // AR (camera) only works on https or localhost.
      setSupport(!isSecureContext ? "insecure" : el.canActivateAR ? "ar" : "no-ar");
    };
    el.addEventListener("load", onLoad);
    return () => el.removeEventListener("load", onLoad);
  }, []);

  // The QR points to this page on the live site (a localhost address wouldn't open on a phone).
  const qr = useMemo(() => {
    const url = typeof window === "undefined" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? `${SITE_URL}ar` : `${location.origin}/ar`;
    return { url, ...qrMatrix(url) };
  }, []);

  const copy = () =>
    navigator.clipboard?.writeText(qr.url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }).catch(() => {});

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="card relative overflow-hidden p-0">
        <model-viewer
          ref={ref}
          src={MODEL}
          alt="A 3D model you can rotate, zoom and place in your room"
          ar
          ar-modes="webxr scene-viewer quick-look"
          ar-scale="auto"
          camera-controls
          // The model is a room corner open toward +x and +z (walls at -x and -z, floor on top). Keep the
          // camera on the open side and above the floor: theta 0deg = from +z, 90deg = from +x; phi 0deg =
          // straight down, 90deg = floor level. No panning, so the view can't slide under or behind it either.
          camera-orbit="45deg 65deg auto"
          min-camera-orbit="-5deg 15deg auto"
          max-camera-orbit="95deg 80deg auto"
          disable-pan
          touch-action="pan-y"
          shadow-intensity="1"
          interaction-prompt="auto"
          style={{ width: "100%", height: "min(70svh, 560px)", background: "transparent", display: "block" }}
        >
          {/* model-viewer's own AR button; it only shows where AR can start. */}
          <button
            slot="ar-button"
            type="button"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-fg shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View in your space
          </button>
        </model-viewer>
        {!loaded && <p className="absolute inset-0 grid place-items-center text-sm text-muted" aria-live="polite">Loading the 3D model…</p>}
      </div>

      <aside className="card ar-card space-y-5 p-6" aria-live="polite">
        <span className="ar-badge"><span className="ar-dot" aria-hidden /> AR · no app needed</span>

        {support === "insecure" ? (
          <>
            <h2 className="heading-5">{withAccents("Needs a *secure* link")}</h2>
            <p className="text-muted">AR only starts on an https address. Open this page on your phone instead:</p>
            <a className="ar-url" href={`${SITE_URL}ar`}>{SITE_URL}ar</a>
          </>
        ) : (
          <>
            <h2 className="heading-5">{withAccents(support === "ar" ? "Ready for your *room.*" : "See it in your *room.*")}</h2>
            <ol className="ar-steps">
              {support !== "ar" && <li><span><b>Scan</b> the code with your phone camera.</span></li>}
              <li><span><b>Tap</b> View in your space and allow the camera.</span></li>
              <li><span><b>Move</b> your phone slowly until it finds the floor.</span></li>
              <li><span><b>Drag</b> to move it, pinch to resize, twist to turn.</span></li>
            </ol>

            {support !== "ar" && (
              <div className="flex flex-col items-center gap-5">
                <div className="ar-scan">
                  <svg viewBox={`-2 -2 ${qr.n + 4} ${qr.n + 4}`} role="img" aria-label={`QR code that opens ${qr.url}`} shapeRendering="crispEdges">
                    {qr.cells.map(({ r, c }) => <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0a0a0a" />)}
                  </svg>
                  <span className="ar-line" aria-hidden />
                </div>
                <div className="space-y-2 text-center">
                  <p className="caption-5 font-mono uppercase tracking-widest text-muted">Works on</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="ar-pill">Android · ARCore</span>
                    <span className="ar-pill">iPhone · iOS 12+</span>
                  </div>
                </div>
              </div>
            )}

            <button type="button" className="ar-url" onClick={copy} aria-label={`Copy link ${qr.url}`}>
              <span className="truncate">{qr.url.replace(/^https?:\/\//, "")}</span>
              <span className="ar-copy">{copied ? "Copied" : "Copy"}</span>
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
