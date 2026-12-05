/**
 * What Tanmoy is listening to, for the footer, via ListenBrainz (fed by a scrobbler such as Pano
 * Scrobbler or Web Scrobbler, which reports Spotify plays). Uses LISTENBRAINZ_USERNAME; no key, it
 * reads public data. Returns the track playing now, or the last one played.
 * Album art comes from the Cover Art Archive when ListenBrainz has matched the song to a release.
 * The answer is kept in memory for 15 s so ListenBrainz is asked at most that often.
 * If ListenBrainz is down (and nothing is cached) or not set up, it answers with a song from
 * src/data/songs.ts marked `fallback: true`, which the card labels "On repeat", never as live.
 */
import { songs } from "@/data/songs";

const user = process.env.LISTENBRAINZ_USERNAME;
const API = "https://api.listenbrainz.org/1/user";

let cached: { at: number; body: unknown } | null = null;

type Listen = {
  listened_at?: number;
  track_metadata?: {
    track_name?: string;
    artist_name?: string;
    release_name?: string;
    mbid_mapping?: { caa_id?: number; caa_release_mbid?: string };
  };
};

const get = async (path: string) => {
  // 10 s: a cold first connection to ListenBrainz can take ~6 s.
  const r = await fetch(`${API}/${encodeURIComponent(user!)}/${path}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) }).catch(() => null);
  const d = r?.ok ? await r.json().catch(() => null) : null;
  return d?.payload?.listens as Listen[] | undefined;
};

// Same song all day so the card doesn't change on every poll; null when the list is empty.
const fallback = () => {
  if (!songs.length) return null;
  const s = songs[Math.floor(Date.now() / 86_400_000) % songs.length];
  return {
    configured: true, playing: false, fallback: true,
    track: { title: s.title, artist: s.artist, album: s.album ?? "", art: s.art ?? null, url: s.url ?? `https://open.spotify.com/search/${encodeURIComponent(`${s.title} ${s.artist}`)}` },
  };
};

export async function GET() {
  if (!user) return Response.json(fallback() ?? { configured: false });
  if (cached && Date.now() - cached.at < 15_000) return Response.json(cached.body);

  const [now, recent] = await Promise.all([get("playing-now"), get("listens?count=1")]);
  if (!now && !recent) {
    // A failed call keeps showing the last good answer instead of hiding the card.
    if (cached) return Response.json(cached.body);
    const fb = fallback();
    if (fb) return Response.json(fb);
    return Response.json({ configured: true, track: null, error: "ListenBrainz unavailable." }, { status: 502 });
  }

  const playing = !!now?.[0]?.track_metadata?.track_name;
  const l = playing ? now![0] : recent?.[0];
  const m = l?.track_metadata;
  let body: unknown = { configured: true, track: null };
  if (m?.track_name) {
    const title = m.track_name, artist = m.artist_name ?? "";
    // Playing-now entries are usually unmatched, so fall back to the last listen's art when it's the same song.
    const map = m.mbid_mapping ?? (recent?.[0]?.track_metadata?.track_name === title ? recent[0].track_metadata?.mbid_mapping : undefined);
    body = {
      configured: true,
      playing,
      playedAt: !playing && l?.listened_at ? new Date(l.listened_at * 1000).toISOString() : undefined,
      track: {
        title,
        artist,
        album: m.release_name ?? "",
        art: map?.caa_release_mbid && map.caa_id ? `https://coverartarchive.org/release/${map.caa_release_mbid}/${map.caa_id}-250.jpg` : null,
        // ListenBrainz has no Spotify links, so open the song in Spotify search
        url: `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}`,
      },
    };
  }
  cached = { at: Date.now(), body };
  return Response.json(body);
}
