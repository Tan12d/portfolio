// Fallback for the footer's now-playing card: songs Tanmoy has on repeat, shown as "On repeat"
// when ListenBrainz is down or not set up yet (one per day). Empty = the card stays hidden then.
// Showcase only, nothing is played: art is an optional cover image URL, url an optional Spotify
// link (without one the card opens a Spotify search for the song).
export type Song = { title: string; artist: string; album?: string; art?: string; url?: string };

export const songs: Song[] = [
  { title: "The Less I Know The Better", artist: "Tame Impala" },
  { title: "Save Your Tears", artist: "The Weeknd" },
  { title: "People", artist: "Libianca" },
  { title: "Make Me Feel", artist: "Sickmode" },
  { title: "STRUCT (TikTok Version)", artist: "UdieNnx" },
];
