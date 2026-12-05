"use client";
import { useUi } from "@/i18n/useUi";
import dynamic from "next/dynamic";
import { MaskContainer } from "@/components/ui/svg-mask-effect";
import { site } from "@/data/site";

// react-three-fiber, drei and three.js load only here, in the browser.
const Globe3D = dynamic(() => import("@/components/ui/3d-globe").then((m) => m.Globe3D), {
  ssr: false,
  loading: () => <div className="skeleton mx-auto aspect-square w-full max-w-md rounded-full" />,
});

// The tools card's sparkles pick random positions while rendering, so render it in the browser only
// (server-rendering it causes a hydration mismatch).
export const ToolsCardClient = dynamic(() => import("@/components/cards/ToolsCard"), {
  ssr: false,
  loading: () => <div className="skeleton h-[26rem] w-full max-w-sm rounded-xl" />,
});

/** Aceternity 3D globe with a marker on Jamshedpur. */
export function HomeGlobe() {
  const { t } = useUi();
  return (
    <Globe3D
      className="h-[28rem]"
      markers={[{ lat: 22.8046, lng: 86.2029, src: site.avatar, label: t.place, size: 0.08 }]}
      config={{ autoRotateSpeed: 0.4, enableZoom: false, atmosphereColor: "#5547eb", initialRotation: { x: 0.3, y: -1.3 } }}
    />
  );
}

/** Aceternity SVG mask effect: a cursor lens reveals the line underneath. */
export function RevealLine() {
  const { t } = useUi();
  return (
    <MaskContainer
      className="h-[26rem] rounded-2xl border border-line"
      revealText={
        <p className="heading-4 mx-auto max-w-2xl text-center md:heading-3">
          {t.reveal.hover}
        </p>
      }
    >
      <span className="heading-4 md:heading-3">
        {t.reveal.a}<span className="text-accent">{t.reveal.b}</span>{t.reveal.c}
      </span>
    </MaskContainer>
  );
}
