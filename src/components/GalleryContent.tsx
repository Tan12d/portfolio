"use client";
import dynamic from "next/dynamic";
import { Code2, Palette, Sparkles } from "lucide-react";
import { gallery } from "@/data/gallery";
import { CylinderCarousel } from "@/components/ui/cylinder-carousel";
import { CircularGallery } from "@/components/ui/circular-gallery";
import { ImageRevealList } from "@/components/ui/image-reveal-list";
import { DirectionAwareHover } from "@/components/ui/direction-aware-hover";
import { PixelatedImageTrail } from "@/components/ui/pixelated-image-trail";
import { HeroParallax } from "@/components/ui/hero-parallax";
import MountWhenVisible from "@/components/MountWhenVisible";
import WebGLBoundary from "@/components/WebGLBoundary";

// WebGL (ogl) and scroll-driven pieces render only in the browser.
const ScrollExpand = dynamic(() => import("@/components/ScrollExpand"), { ssr: false, loading: () => <div className="skeleton h-[60vh] w-full" /> });
const MorphSlider = dynamic(() => import("@/components/MorphSlider"), { ssr: false, loading: () => <div className="skeleton aspect-[16/10] w-full" /> });
const RippleDistortion = dynamic(() => import("@/components/RippleDistortion"), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });
// Pixel Image randomises its tile delays while rendering, so it must render in the browser only.
const PixelImage = dynamic(() => import("@/components/ui/pixel-image").then((m) => m.PixelImage), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });
const ScrollDissolveReveal = dynamic(() => import("@/components/ui/scroll-dissolve-reveal").then((m) => m.ScrollDissolveReveal), { ssr: false, loading: () => <div className="skeleton h-[60vh] w-full" /> });
const FluidGlass = dynamic(() => import("@/components/FluidGlass"), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });
const StaggeredGrid = dynamic(() => import("@/components/ui/staggered-grid").then((m) => m.StaggeredGrid), { ssr: false, loading: () => <div className="skeleton h-[80vh] w-full" /> });

const srcs = gallery.map((a) => a.src);
const by = (slug: string) => gallery.find((a) => a.slug === slug)!;

function SectionTitle({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="reveal mb-8 max-w-[680px]">
      <h2 className="heading-4 md:heading-3">{title}</h2>
      <p className="body-3 mt-3 text-muted">{hint}</p>
    </div>
  );
}

export default function GalleryContent() {
  const featured = by("flow-field");
  const parallax = [...gallery, ...gallery.slice(0, 3)].map((a) => ({ title: a.title, link: `#art-${a.slug}`, thumbnail: a.src }));
  return (
    <div className="space-y-32">
      {/* Aceternity: Hero Parallax (page intro) */}
      <section className="relative left-1/2 -mt-16 w-screen -translate-x-1/2 overflow-x-clip">
        <HeroParallax
          products={parallax}
          title={<>Art made<br /><em>by code.</em></>}
          description="Twelve generative pieces, each drawn by a short Python program. Scroll and every section shows them in a different way."
        />
      </section>

      {/* React Bits: Scroll Expand */}
      <section className="relative left-1/2 w-screen -translate-x-1/2">
        <ScrollExpand src={featured.src} alt={`${featured.title}: ${featured.technique}`} title={featured.title} scrollHint="Scroll to expand" useWindowScroll />
      </section>

      {/* Vengeance UI: Cylinder Carousel */}
      <section>
        <SectionTitle title="The full set, in the round" hint="All twelve pieces on a slowly turning cylinder." />
        <div className="reveal overflow-x-clip py-8">
          <CylinderCarousel images={gallery.map((a) => ({ src: a.src, alt: a.title }))} cardWidth={180} animationDuration={40} />
        </div>
      </section>

      {/* Vengeance UI: Circular Gallery */}
      <section>
        <SectionTitle title="Spin the ring" hint="Drag or scroll over the ring to turn it. Hover a piece to preview it." />
        <div className="reveal overflow-x-clip">
          <CircularGallery images={srcs} showPreview parallax autoRotate />
        </div>
      </section>

      {/* Vengeance UI: Image Reveal List */}
      <section className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <SectionTitle title="Index" hint="Hover a title to reveal the piece. Click to jump to it below." />
        <div className="reveal">
          <ImageRevealList
            items={gallery.map((a, i) => ({ id: a.slug, title: a.title, subtitle: a.technique, image: a.src, number: String(i + 1).padStart(2, "0"), href: `#art-${a.slug}` }))}
          />
        </div>
      </section>

      {/* Aceternity: Direction Aware Hover */}
      <section>
        <SectionTitle title="Every piece" hint="The caption slides in from whichever side your cursor enters." />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((a) => (
            <div key={a.slug} id={`art-${a.slug}`} className="reveal scroll-mt-28">
              <DirectionAwareHover imageUrl={a.src} imageAlt={`${a.title}: ${a.technique}`} className="!h-80 !w-full rounded-2xl md:!h-96" imageClassName="object-cover">
                <p className="title-2 text-white">{a.title}</p>
                <p className="caption-5 text-white/80">{a.technique} · {a.year}</p>
              </DirectionAwareHover>
            </div>
          ))}
        </div>
      </section>

      {/* React Bits: Morph Slider */}
      <section>
        <SectionTitle title="Morphing between pieces" hint="Each slide melts into the next on the GPU. Use the arrows or wait." />
        <div className="reveal aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line">
          <MountWhenVisible className="h-full w-full"><WebGLBoundary><MorphSlider items={gallery.slice(0, 6).map((a) => ({ image: a.src, caption: a.title }))} transition="melt" autoplay showCaptions showControls showIndicators className="h-full w-full" /></WebGLBoundary></MountWhenVisible>
        </div>
      </section>

      {/* React Bits: Ripple Distortion + Magic UI: Pixel Image */}
      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <SectionTitle title="Make waves" hint="Move across the image to ripple it." />
          <div className="reveal aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line">
            <MountWhenVisible className="h-full w-full"><WebGLBoundary><RippleDistortion src={by("interference").src} className="h-full w-full" /></WebGLBoundary></MountWhenVisible>
          </div>
        </div>
        <div>
          <SectionTitle title="Pixel by pixel" hint="The piece assembles itself from tiles, then fades into colour." />
          <div className="reveal mx-auto aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line">
            <PixelImage src={by("phyllotaxis").src} alt={`${by("phyllotaxis").title}: ${by("phyllotaxis").technique}`} grid="8x8" grayscaleAnimation className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* Vengeance UI: Scroll Dissolve Reveal (finally has images to work with) */}
      <section>
        <SectionTitle title="Dissolve" hint="Keep scrolling: one piece burns away to reveal the next." />
        <WebGLBoundary><ScrollDissolveReveal imageFront={by("mountains").src} imageBack={by("aurora").src} containerClassName="h-[250vh]" /></WebGLBoundary>
      </section>

      {/* React Bits: Fluid Glass */}
      <section>
        <SectionTitle title="Look closer" hint="A glass lens follows your cursor. Click to change its shape." />
        <div className="reveal h-[32rem] overflow-hidden rounded-2xl border border-line">
          <WebGLBoundary><FluidGlass src={by("halftone").src} text="Look closer." shape="lens" morphOnClick className="h-full w-full" /></WebGLBoundary>
        </div>
      </section>

      {/* Vengeance UI: Pixelated Image Trail */}
      <section>
        <SectionTitle title="Leave a trail" hint="Move your cursor through the box below." />
        <div className="reveal relative h-[28rem] overflow-hidden rounded-2xl border border-line bg-surface">
          <MountWhenVisible className="absolute inset-0"><PixelatedImageTrail images={srcs} /></MountWhenVisible>
          <p className="caption-4 pointer-events-none absolute inset-x-0 bottom-4 text-center text-muted">Move here</p>
        </div>
      </section>

      {/* Vengeance UI: Staggered Grid */}
      <section className="relative left-1/2 w-screen -translate-x-1/2">
        <StaggeredGrid
          images={srcs}
          centerText="Gallery"
          showFooter={false}
          bentoItems={[
            { id: 1, title: "Code", subtitle: "Python and numpy", description: "Every piece is a short program. Change a seed, get a new piece.", icon: <Code2 className="size-5" />, image: by("voronoi").src },
            { id: 2, title: "Colour", subtitle: "Palettes picked by hand", description: "Four or five colours per piece, chosen before any code is written.", icon: <Palette className="size-5" />, image: by("bauhaus").src },
            { id: 3, title: "Chance", subtitle: "Seeded randomness", description: "Randomness with a fixed seed: surprising once, repeatable forever.", icon: <Sparkles className="size-5" />, image: by("circle-packing").src },
          ]}
        />
      </section>
    </div>
  );
}
