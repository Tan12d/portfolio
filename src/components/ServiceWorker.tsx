"use client";
import { useEffect } from "react";

/** Registers public/sw.js (offline support). Production only: in dev a service worker would serve stale code. */
export default function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch((e) => console.warn("Service worker not registered:", e));
  }, []);
  return null;
}
