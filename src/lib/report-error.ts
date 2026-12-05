/**
 * Browser side of the crash reporter: the error pages call this, and /api/client-error forwards it
 * to Slack. Production only, and skipped offline (failures there are expected, see public/sw.js).
 */
export function reportError(error: Error & { digest?: string }, boundary: "page" | "root") {
  if (process.env.NODE_ENV !== "production" || !navigator.onLine) return;
  const body = JSON.stringify({
    message: String(error?.message ?? error).slice(0, 300),
    digest: error?.digest,
    path: location.pathname,
    boundary,
    browser: navigator.userAgent.slice(0, 160),
  });
  // keepalive lets the report finish even if the visitor reloads or leaves straight away.
  fetch("/api/client-error", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
}
