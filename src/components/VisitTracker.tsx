"use client";
import { useEffect } from "react";

const SEARCH = /(^|\.)(google|bing|duckduckgo|yahoo|baidu|yandex|ecosia|brave|startpage)\./;
const SOCIAL = /(^|\.)(facebook|fb|instagram|t|x|twitter|linkedin|lnkd|youtube|youtu|reddit|threads|pinterest|tiktok|whatsapp|telegram)\.(com|co|me|net|org|in|be)$/;

/** Where this visit came from, judged only from document.referrer's host. */
function sourceOf(): "direct" | "search" | "social" | "referral" {
  if (!document.referrer) return "direct";
  let host = "";
  try { host = new URL(document.referrer).hostname.replace(/^www\./, ""); } catch { return "direct"; }
  if (host === location.hostname) return "direct";
  if (SEARCH.test(host)) return "search";
  if (SOCIAL.test(host)) return "social";
  return "referral";
}

/**
 * Counts one visit per browser session for the Traffic chart on the dashboard. Anonymous: it sends
 * only the source category and whether this browser has visited before (a localStorage flag, no
 * cookie, no ID). Automated browsers are skipped.
 */
export default function VisitTracker() {
  useEffect(() => {
    try {
      if (navigator.webdriver || sessionStorage.getItem("td-visit")) return;
      sessionStorage.setItem("td-visit", "1");
      const fresh = !localStorage.getItem("td-seen");
      localStorage.setItem("td-seen", "1");
      const body = JSON.stringify({ source: sourceOf(), fresh });
      if (!navigator.sendBeacon?.("/api/visits", new Blob([body], { type: "application/json" }))) {
        fetch("/api/visits", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
      }
    } catch { /* storage blocked: skip counting */ }
  }, []);
  return null;
}
