import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Geist, Geist_Mono, Syne, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import SiteSearch from "@/components/SiteSearch";
import SiteDock from "@/components/SiteDock";
import SiteCursor from "@/components/SiteCursor";
import FaviconAnimator from "@/components/FaviconAnimator";
import SiteBackground from "@/components/SiteBackground";
import BootLoader from "@/components/BootLoader";
import SiteFooter from "@/components/SiteFooter";
import FooterCard from "@/components/FooterCard";
import { hasResume } from "@/lib/resume";
import GradualBlur from "@/components/GradualBlur";
import Chatbot from "@/components/Chatbot";
import SmoothScroll from "@/components/SmoothScroll";
import RevealObserver from "@/components/RevealObserver";
import VisitTracker from "@/components/VisitTracker";
import ServiceWorker from "@/components/ServiceWorker";
import ScreenNotice from "@/components/ScreenNotice";
import Script from "next/script";
import { umami } from "@/config/analytics";
import { site } from "@/data/site";
import { person } from "@/config/person";
import { routes } from "@/config/seo";
import { pageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/url";
import { graph, personNode, websiteNode } from "@/lib/seo/structured-data";
import JsonLd from "@/components/seo/JsonLd";
import { getPosts } from "@/lib/blog";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
// Type pairing: Syne ExtraBold for headings and big moments, Instrument Serif (italic) as the accent voice.
const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });

// Site-wide defaults. Each page overrides title, description, canonical, Open Graph and Twitter
// through pageMetadata() (src/lib/seo/metadata.ts) using the registry in src/config/seo.ts.
export const metadata: Metadata = {
  ...pageMetadata("home"),
  metadataBase: new URL(site.url),
  title: { default: routes.home.title, template: `%s · ${person.name}` },
  // No site-wide canonical: each page sets its own, so a page that forgets cannot claim to be "/".
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: `${person.name} · Blog` }] } },
  applicationName: person.name,
  authors: [{ name: person.name, url: absoluteUrl("/about") }],
  creator: person.name,
  publisher: person.name,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  // Search Console / Bing ownership tags, only rendered when the env var is set.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${syne.variable} ${instrumentSerif.variable}`}>
      <head>
        {/* Decide before first paint whether the boot loader shows (once per session). */}
        <script
          dangerouslySetInnerHTML={{
            // Show the photo intro only on a first visit this session, not on data saver or
            // 2G (Chrome often reports "3g" even on fast links, so that is not excluded), no reduced motion. ?boot=on forces it (preview), ?boot=off hides it.
            __html: `(function(){var d=document.documentElement;try{var q=new URLSearchParams(location.search).get("boot");var c=navigator.connection||{};var slow=!!c.saveData||/(^|-)2g$/.test(c.effectiveType||"");var ok=!sessionStorage.getItem("td-booted")&&!slow&&!matchMedia("(prefers-reduced-motion: reduce)").matches;if(q==="on")ok=true;if(q==="off")ok=false;d.classList.add(ok?"booting":"booted")}catch(e){d.classList.add("booted")}})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            // Silences two harmless errors from skipped page transitions (the page still updates), from the
            // very first paint: "...invalid state. Document hidden" (tab hidden as it started; React 19.3 only
            // ignores the older wording) and "...timeout in DOM update" (the new page took over 4 s, mostly a
            // dev server compiling). Other errors are untouched. shortcut: drop the first once React matches it.
            __html: `(function(){function s(e){return e&&e.name&&/^Transition was aborted because of (invalid state|timeout in DOM update)/.test(e.message||"")&&(e.name==="InvalidStateError"||e.name==="TimeoutError")}addEventListener("error",function(v){if(s(v.error))v.preventDefault()});addEventListener("unhandledrejection",function(v){if(s(v.reason))v.preventDefault()})})();`,
          }}
        />
        <noscript>
          <style>{`#boot-loader{display:none}.reveal{opacity:1;transform:none}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen antialiased">
        {/* Site-wide entity: who the site is about and the site itself. Pages reference these by @id. */}
        <JsonLd data={graph(websiteNode(), personNode())} />
        <BootLoader />
        {/* Liquid Glass refraction filter (used by .liquid-glass in Chromium via backdrop-filter: url()) */}
        <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
          <filter id="lg-refract" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="22" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <Providers>
          <SiteBackground />
          <a href="#main" className="button-sm sr-only z-50 rounded-full bg-foreground px-3 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="mx-auto max-w-5xl px-4 pb-24 pt-32 md:px-6">
            {/* Page transition: only the page content animates on navigation; navbar, dock and footer hold still */}
            <ViewTransition name="page" default="page">{children}</ViewTransition>
          </main>
          <footer className="mx-auto max-w-5xl px-4 pb-8 md:px-6">
            <FooterCard resume={hasResume()} />
          </footer>
          <SiteFooter />
          {/* React Bits gradual blur: content softens as it scrolls under the dock (3 layers: each one is a backdrop blur redone every scroll frame) */}
          <GradualBlur target="page" position="bottom" height="5rem" strength={2} layers={3} curve="bezier" exponential opacity={1} zIndex={30} />
          <SiteSearch posts={getPosts().map(({ slug, title }) => ({ slug, title }))} />
          <SiteDock />
          <Chatbot />
          <SiteCursor />
          <FaviconAnimator />
          <RevealObserver />
          <VisitTracker />
          <ServiceWorker />
          <ScreenNotice />
          {/* Umami: cookieless page views. Only on the live domain, and skipped for Do Not Track and inside frames. */}
          {umami.enabled && (
            <>
              <Script src={umami.src} data-website-id={umami.id} data-domains={new URL(site.url).hostname} data-do-not-track="true" strategy="afterInteractive" />
            </>
          )}
          <SmoothScroll />
        </Providers>
      </body>
    </html>
  );
}
