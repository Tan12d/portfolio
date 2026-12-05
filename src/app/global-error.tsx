"use client";
import "./globals.css";
import { useEffect } from "react";
import { reportError } from "@/lib/report-error";

/** Last-resort boundary when the root layout itself fails. It replaces <html>, so it is self-contained. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => reportError(error, "root"), [error]);
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-background p-6 text-center text-foreground antialiased">
        <main role="alert">
          <h1 className="heading-4">The site failed to load.</h1>
          <p className="body-3 mt-4 text-muted">Please try again in a moment.</p>
          <button onClick={reset} className="btn button-md mt-8">Reload</button>
        </main>
      </body>
    </html>
  );
}
