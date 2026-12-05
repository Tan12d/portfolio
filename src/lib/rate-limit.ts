/**
 * Fixed-window rate limit keyed by client IP, for the write endpoints (chat, contact, guestbook).
 * shortcut: memory is per server instance and resets on cold start, so a determined attacker spread
 * across instances gets more; move the counter to Firestore or Upstash Redis if abuse shows up.
 */
const hits = new Map<string, { count: number; reset: number }>();

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

/** Returns a 429 Response when `key` is over `limit` requests per `windowMs`, otherwise null. */
export function rateLimit(req: Request, scope: string, limit: number, windowMs: number): Response | null {
  const now = Date.now();
  const key = `${scope}:${clientIp(req)}`;
  const e = hits.get(key);
  if (!e || now > e.reset) {
    hits.set(key, { count: 1, reset: now + windowMs });
    if (hits.size > 5000) for (const [k, v] of hits) if (now > v.reset) hits.delete(k); // keep memory bounded
    return null;
  }
  if (++e.count <= limit) return null;
  const retry = Math.ceil((e.reset - now) / 1000);
  return Response.json({ error: "Too many requests. Please wait a moment and try again." }, { status: 429, headers: { "Retry-After": String(retry) } });
}
