import type { NextConfig } from "next";
import { umami } from "./src/config/analytics";

const dev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy: every outside host the site loads from, and nothing else.
 * Add a host here when a feature starts loading from a new one (docs/SECURITY.md lists why each is here).
 * shortcut: scripts allow 'unsafe-inline' because Next.js and the boot script inject inline scripts;
 * nonces would force every page to render per request. Revisit if the site gets user-generated HTML.
 */
const csp = [
  "default-src 'self'",
  // jsDelivr: MediaPipe runtime for the Gesture Lab. wasm-unsafe-eval: its WebAssembly. unsafe-eval: dev only (React refresh).
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net${umami.enabled ? ` ${umami.hosts.join(" ")}` : ""}${dev ? " 'unsafe-eval'" : ""}`,
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://unpkg.com https://api.microlink.io https://tile.openstreetmap.org https://coverartarchive.org https://*.archive.org https://github.com https://avatars.githubusercontent.com",
  "font-src 'self' data:",
  // blob: model-viewer (/ar) reads the model and its textures through blob URLs.
  `connect-src 'self' blob: https://cdn.jsdelivr.net https://storage.googleapis.com https://github-contributions-api.jogruber.de https://unpkg.com${umami.enabled ? ` ${umami.hosts.join(" ")}` : ""}${dev ? " ws: http://localhost:*" : ""}`,
  "media-src 'self' blob:",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const config: NextConfig = {
  // Dev server only: phones on the LAN, and cloudflared quick tunnels (https, needed to test /ar on a phone).
  allowedDevOrigins: ["192.168.1.2", "*.trycloudflare.com"],
  // Pin the workspace root to this folder: a stray package-lock.json in the home directory
  // otherwise makes Next.js guess the wrong root and print a warning on every start.
  turbopack: { root: __dirname },
  // Docker only (the Dockerfile sets DOCKER_BUILD=1): a self-contained server in .next/standalone.
  // Vercel and local builds keep the default output.
  ...(process.env.DOCKER_BUILD === "1" ? { output: "standalone" as const } : {}),
  reactCompiler: false,
  poweredByHeader: false,
  // Security headers on every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy-Report-Only", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          // camera=(self): the Gesture Lab needs the webcam; nothing else does.
          { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=(), payment=(), usb=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      // The service worker must never be served from a cache, or updates would stall.
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
    ];
  },
  // Permanent (308) redirects for likely guesses and old-style feed URLs, so they never 404 or
  // split ranking signals. Trailing slashes are already redirected by Next.js.
  // Static project sites in public/<name> (Islet, TV Home): serve each index at /<name>.
  async rewrites() {
    return [
      { source: "/islet", destination: "/islet/index.html" },
      { source: "/tv-home", destination: "/tv-home/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/posts", destination: "/blog", permanent: true },
      { source: "/posts/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/rss", destination: "/feed.xml", permanent: true },
      { source: "/blog/hello-world", destination: "/blog/building-my-portfolio", permanent: true },
      { source: "/rss.xml", destination: "/feed.xml", permanent: true },
      { source: "/feed", destination: "/feed.xml", permanent: true },
    ];
  },
};

export default config;
