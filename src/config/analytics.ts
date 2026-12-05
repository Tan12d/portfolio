/**
 * Umami analytics: cookieless page-view stats. Off until NEXT_PUBLIC_UMAMI_WEBSITE_ID is set,
 * and only loaded in production builds, so local dev never sends data.
 * Read by the root layout (script tag), next.config.ts (CSP hosts) and the privacy page.
 */
const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? "";
/** Umami Cloud by default; set NEXT_PUBLIC_UMAMI_SRC to your own instance's script.js when self-hosting. */
const src = process.env.NEXT_PUBLIC_UMAMI_SRC || "https://cloud.umami.is/script.js";
const origin = new URL(src).origin;

export const umami = {
  enabled: Boolean(id) && process.env.NODE_ENV === "production",
  id,
  src,
  /** Hosts the browser loads the script from and sends events to (added to the CSP). */
  hosts: origin === "https://cloud.umami.is" ? [origin, "https://api-gateway.umami.dev"] : [origin],
};
