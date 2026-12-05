import type { CodolioStats as Stats } from "@/lib/codolio";
import { codolioProfileUrl } from "@/lib/codolio";

/**
 * Problem-solving card on the Dashboard, from /api/codolio. Reuses the coding-activity card's
 * styles (ws-*): stat tiles, a 100% difficulty bar with a legend, and ranked bars per platform.
 * Every number is printed, so colour is never the only signal.
 */
export default function CodolioStats({ data }: { data: Stats }) {
  const diff = [
    { name: "Easy", n: data.easy },
    { name: "Medium", n: data.medium },
    { name: "Hard", n: data.hard },
  ].filter((x) => x.n > 0);
  const diffTotal = diff.reduce((s, x) => s + x.n, 0);
  const max = Math.max(...data.platforms.map((p) => p.solved), 1);
  const fmt = (x: number) => x.toLocaleString("en-IN");

  return (
    <div className="ws">
      <header className="ws-head">
        <h2 className="title-4 text-muted">Problem solving</h2>
        <a href={codolioProfileUrl} target="_blank" rel="noopener noreferrer" className="ws-src hover:text-foreground">
          All platforms · via Codolio ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>

      <div className="ws-tiles">
        <Tile label="Questions solved" value={fmt(data.solved)} note={data.awards ? `${data.awards} awards and badges` : undefined} />
        <Tile label="Active days" value={fmt(data.activeDays)} note={data.lastActive ? `Last active ${new Date(data.lastActive).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : undefined} />
        <Tile label="Best streak" value={`${fmt(data.maxStreak)} days`} />
      </div>

      <div className="ws-grid">
        {diffTotal > 0 && (
          <figure className="ws-seg">
            <figcaption className="ws-sub">By difficulty</figcaption>
            <div className="ws-seg-bar" role="img" aria-label={`By difficulty: ${diff.map((x) => `${x.name} ${x.n}`).join(", ")}.`}>
              {diff.map((x, i) => (
                <span key={x.name} className="ws-seg-part" style={{ flexGrow: x.n, background: `var(--ws-c${i + 1})` }} title={`${x.name}: ${x.n}`} />
              ))}
            </div>
            <ul className="ws-legend">
              {diff.map((x, i) => (
                <li key={x.name}><i style={{ background: `var(--ws-c${i + 1})` }} aria-hidden />{x.name}<b>{fmt(x.n)}</b></li>
              ))}
            </ul>
          </figure>
        )}

        <figure className="ws-langs cd-platforms">
          <figcaption className="ws-sub">By platform</figcaption>
          <ul>
            {data.platforms.map((p) => (
              <li key={p.name} title={`${p.name}: ${p.solved} solved`}>
                <span className="ws-lang-name">{p.name}</span>
                <span className="ws-track" aria-hidden><span className="ws-fill" style={{ width: `${(p.solved / max) * 100}%` }} /></span>
                <span className="ws-lang-pct">{fmt(p.solved)}</span>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </div>
  );
}

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="ws-tile">
      <p className="ws-tile-label">{label}</p>
      <p className="ws-tile-value">{value}</p>
      {note && <p className="ws-tile-note">{note}</p>}
    </div>
  );
}
