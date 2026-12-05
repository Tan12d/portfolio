"use client";
import { useEffect, useState } from "react";

/**
 * Footer card: what Tanmoy is listening to right now (album art and a live equaliser), or the last
 * track with how long ago. Data comes from ListenBrainz, fed Spotify plays by a scrobbler, via
 * /api/now-playing; it polls every 30 s while the tab is visible. Clicking opens the song in
 * Spotify. When ListenBrainz is down or not set up, the route sends a song from src/data/songs.ts
 * (`fallback`), shown as "On repeat"; with no songs there either, it renders nothing.
 */
type Track = { title: string; artist: string; album: string; art: string | null; url: string };
type Data = { configured: boolean; playing?: boolean; fallback?: boolean; playedAt?: string; track: Track | null };

function ago(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 90) return "just now";
  const m = s / 60, h = m / 60, d = h / 24;
  if (m < 60) return `${Math.round(m)} min ago`;
  if (h < 24) return `${Math.round(h)} hr${Math.round(h) === 1 ? "" : "s"} ago`;
  return `${Math.round(d)} day${Math.round(d) === 1 ? "" : "s"} ago`;
}

export default function NowPlaying() {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    let stop = false;
    const load = () => {
      if (document.hidden) return;
      fetch("/api/now-playing").then((r) => (r.ok ? r.json() : null)).then((d) => { if (!stop && d) setData(d); }).catch(() => {});
    };
    load();
    const poll = setInterval(load, 30_000);
    document.addEventListener("visibilitychange", load);
    return () => { stop = true; clearInterval(poll); document.removeEventListener("visibilitychange", load); };
  }, []);

  if (!data?.configured || !data.track) return null;
  const t = data.track;
  const live = !!data.playing;

  return (
    <a
      href={t.url} target="_blank" rel="noopener noreferrer" className="np" data-live={live || undefined} data-cursor="Listen"
      // A blurred copy of the cover tints the card (.np::before).
      style={t.art ? ({ "--np-bg": `url("${t.art}")` } as React.CSSProperties) : undefined}
    >
      <span className="np-art" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element -- album art from the Cover Art Archive, already sized */}
        {t.art ? <img src={t.art} alt="" width={56} height={56} /> : <span className="np-art-blank">♪</span>}
      </span>
      <span className="np-body">
        <span className="np-label">
          {live ? <span className="np-eq"><i /><i /><i /><i /></span> : <SpotifyMark />}
          {live ? "Now playing" : data.fallback ? "On repeat" : `Last played · ${data.playedAt ? ago(data.playedAt) : "recently"}`}
        </span>
        <span className="np-title">{t.title}</span>
        <span className="np-artist">{t.artist}</span>
        <span className="sr-only"> (opens in Spotify)</span>
      </span>
      {live && <SpotifyMark className="np-mark" />}
    </a>
  );
}

function SpotifyMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`np-logo ${className}`} width="14" height="14" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="#1DB954" />
      <path d="M6.5 9.4c3.7-1.1 7.9-.8 11 1M7.2 12.6c3-.9 6.4-.6 9 .9M7.8 15.6c2.4-.6 4.9-.4 7 .8" stroke="#0a0a0a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
