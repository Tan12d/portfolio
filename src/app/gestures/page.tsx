import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PageHeader from "@/components/PageHeader";
import GestureLab from "@/components/gesture/GestureLab";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";
import WebGLBoundary from "@/components/WebGLBoundary";

export const metadata: Metadata = pageMetadata("gestures");

export default function Gestures() {
  return (
    <div>
      <JsonLd data={graph(routePageNode("gestures"))} />
      <PageHeader
        eyebrow="Lab"
        title="Move things with your *hands.*"
        intro="Turn on your camera and grab the shapes: pinch to move, pinch with your middle finger to rotate, pinch with both hands to resize. Hand tracking runs in your browser, so your video never leaves your device."
      />
      <WebGLBoundary fallback={<p className="mx-auto max-w-xl px-6 py-16 text-center text-muted">This lab needs WebGL, which this browser has turned off.</p>}>
        <GestureLab />
      </WebGLBoundary>
    </div>
  );
}
