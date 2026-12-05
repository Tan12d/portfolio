"use client";
import Link from "next/link";
import { useEffect } from "react";
import { reportError } from "@/lib/report-error";

/** Error boundary for every page: the layout (navbar, footer) stays, only the page area is replaced. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
    reportError(error, "page");
  }, [error]);
  return (
    <div className="py-16 text-center" role="alert">
      <p className="caption-3 font-mono uppercase tracking-widest text-muted">Something broke</p>
      <h1 className="hero-text heading-4 mx-auto mt-6 max-w-[680px] md:heading-2">This page hit an error.</h1>
      <p className="body-3 mt-4 text-muted">Try again, or head home. If it keeps happening, tell me through the contact page.</p>
      {error.digest && <p className="caption-4 mt-2 font-mono text-muted">Ref: {error.digest}</p>}
      <div className="mt-8 flex justify-center gap-3">
        <button onClick={reset} className="btn button-md">Try again</button>
        <Link href="/" className="btn btn-ghost button-md">Back to home</Link>
      </div>
    </div>
  );
}
