import type { Metadata } from "next";
import Link from "next/link";
import OfflinePages from "@/components/OfflinePages";

// Shown by the service worker for pages you haven't opened before while offline. Kept out of search.
export const metadata: Metadata = { title: "You're offline", robots: { index: false, follow: false } };

export default function Offline() {
  return (
    <div className="py-16 text-center">
      <p className="caption-3 font-mono uppercase tracking-widest text-muted">No connection</p>
      <h1 className="hero-text heading-4 mx-auto mt-6 max-w-[680px] md:heading-2">You&apos;re offline.</h1>
      <p className="body-3 mx-auto mt-4 max-w-[480px] text-muted">
        This page isn&apos;t saved on your device yet. Pages you&apos;ve already visited still work without a connection.
      </p>
      <OfflinePages />
      <Link href="/" className="btn button-md mt-8">Back to home</Link>
    </div>
  );
}
