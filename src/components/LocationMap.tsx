"use client";
import { useUi } from "@/i18n/useUi";
import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

/**
 * "Where I am" map for the contact page.
 *
 * - Leaflet (about 40 KB) with OpenStreetMap's standard tiles (no API key). CSS filters restyle them
 *   to match the site: soft greyscale in light mode, inverted dark grey in dark mode.
 * - Nothing loads until the map scrolls near the screen: no script, no tiles, no requests to the
 *   tile server before then. Once loaded it stays (there is no animation loop to pause).
 * - City-level only: the pin marks central Jamshedpur, not an address.
 * - On arrival the view flies in from Jharkhand to the city (skipped under reduced motion).
 * - Scroll-wheel zoom is off so the map never hijacks page scrolling; on touch screens dragging is
 *   off too, so a finger swipe scrolls the page instead of the map.
 */

const CITY: [number, number] = [22.8046, 86.2029]; // central Jamshedpur
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const MAPS_URL = "https://www.google.com/maps/place/Jamshedpur,+Jharkhand,+India";

function useIstTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function LocationMap() {
  const box = useRef<HTMLDivElement>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const [ready, setReady] = useState(false);
  const time = useIstTime();
  const { t } = useUi();

  // Load Leaflet and build the map the first time it comes near the viewport.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || map.current) return;
      io.disconnect();
      const L = (await import("leaflet")).default;
      if (cancelled || !mapEl.current) return;

      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const touch = matchMedia("(pointer: coarse)").matches;
      const m = L.map(mapEl.current, {
        // Start over Jharkhand rather than all of India: a short fly-in loads far fewer tiles from
        // OpenStreetMap's free servers (their usage policy asks sites to keep tile use light).
        center: reduce ? CITY : [23.6, 85.3],
        zoom: reduce ? 11 : 7,
        zoomControl: false,
        scrollWheelZoom: false,
        dragging: !touch,
        attributionControl: true,
      });
      L.control.zoom({ position: "topright" }).addTo(m);
      m.attributionControl.setPrefix(false);
      L.tileLayer(TILES, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(m);

      // Pin: my photo in a lime ring with a soft pulse.
      const icon = L.divIcon({
        className: "loc-pin",
        html: `<span class="loc-pulse"></span><span class="loc-face"><img src="/intro/tanmoy.webp" alt="" /></span>`,
        iconSize: [56, 56],
        iconAnchor: [28, 28],
      });
      L.marker(CITY, { icon, keyboard: false, interactive: false }).addTo(m);

      map.current = m;
      setReady(true);
      if (!reduce) setTimeout(() => !cancelled && m.flyTo(CITY, 11, { duration: 1.8 }), 350);
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      map.current?.remove();
      map.current = null;
    };
  }, []);

  return (
    <section ref={box} aria-label={`${t.map.label}: ${t.place}`} className="loc-map reveal relative h-[420px] overflow-hidden rounded-3xl border border-line bg-surface md:h-[460px]">
      <div ref={mapEl} data-cursor="Drag" className="absolute inset-0" />
      {!ready && <div className="skeleton absolute inset-0" aria-hidden />}

      {/* Info card */}
      <div className="loc-card pointer-events-auto absolute bottom-4 left-4 right-4 z-[500] max-w-[320px] rounded-2xl border border-line bg-background/80 p-4 backdrop-blur-md sm:right-auto">
        <p className="caption-3 uppercase tracking-widest text-muted">{t.map.based}</p>
        <p className="heading-6 mt-1">{t.place}</p>
        <p className="body-6 mt-1 text-muted">
          {t.map.timeA}<span className="tabular-nums text-foreground">{time ?? "--:--"}</span>{t.map.timeB}
        </p>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn button-sm mt-3">{t.map.open}</a>
      </div>
    </section>
  );
}
