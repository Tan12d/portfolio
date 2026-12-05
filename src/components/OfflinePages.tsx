"use client";
import { useEffect, useState } from "react";
import { routes } from "@/config/seo";

const titles = new Map<string, string>(Object.values(routes).map((r) => [r.path, "absoluteTitle" in r && r.absoluteTitle ? "Home" : r.title]));

/** Lists the pages the service worker has saved, so offline visitors know what they can still open. */
export default function OfflinePages() {
  const [paths, setPaths] = useState<string[]>([]);
  const [from, setFrom] = useState("");
  useEffect(() => {
    const f = new URLSearchParams(location.search).get("from") ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable after mount
    if (f.startsWith("/")) setFrom(f);
    if (!("caches" in window)) return;
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("td-pages-")).map((k) => caches.open(k).then((c) => c.keys()))))
      .then((lists) => {
        const saved = new Set(lists.flat().map((r) => new URL(r.url).pathname).filter((p) => p !== "/offline"));
        setPaths([...saved].sort());
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {from && <p className="body-6 mt-2 text-muted">You tried to open <code className="font-mono text-foreground">{from}</code>. Try again once you&apos;re back online.</p>}
      {paths.length > 0 && <SavedList paths={paths} />}
    </>
  );
}

function SavedList({ paths }: { paths: string[] }) {
  return (
    <nav aria-label="Saved pages" className="mx-auto mt-8 max-w-[480px]">
      <h2 className="caption-3 mb-3 uppercase tracking-widest text-muted">Available offline</h2>
      <ul className="flex flex-wrap justify-center gap-2">
        {paths.map((p) => (
          // Plain <a>: a full page load goes through the service worker, client navigation would need the network.
          <li key={p}><a href={p} className="chip body-5 hover:text-foreground">{titles.get(p) ?? p}</a></li>
        ))}
      </ul>
    </nav>
  );
}
