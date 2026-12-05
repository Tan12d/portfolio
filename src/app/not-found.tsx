import type { Metadata } from "next";
import Link from "next/link";
import NotFoundArt from "@/components/NotFoundArt";

// Next.js answers with a 404 status and adds noindex; this sets a clear title for the tab and logs.
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="caption-3 font-mono uppercase tracking-widest text-muted">Error 404</p>
      <div className="mt-6">
        <NotFoundArt />
      </div>
      <h1 className="hero-text heading-4 mx-auto mt-6 max-w-[680px] md:heading-2">This page doesn&apos;t exist.</h1>
      <p className="body-3 mt-4 text-muted">The link may be old, or the address has a typo.</p>
      <Link href="/" className="btn button-md mt-8">Back to home</Link>
    </div>
  );
}
