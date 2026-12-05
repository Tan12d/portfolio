// Tanmoy Das's terminal business card. No dependencies, so `npx tanmoy-das` starts instantly.
// Also imported by scripts/welcome.mjs in the portfolio repo, so both show the same card.

const tty = process.stdout.isTTY && !process.env.NO_COLOR;
const esc = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s);
const lime = esc("38;2;204;255;0"), pink = esc("38;2;255;46;151"), blue = esc("38;2;46;107;255");
const bold = esc("1"), dim = esc("2");

/** A clickable link (OSC 8) in terminals that support it; plain text elsewhere. */
export const link = (url, text = url) => (tty ? `\x1b]8;;${url}\x07${text}\x1b]8;;\x07` : text);

export const LINKS = [
  ["Portfolio", "https://tanmoydas.runs-on.dev", "tanmoydas.runs-on.dev"],
  ["GitHub", "https://github.com/Tan12d", "github.com/Tan12d"],
  ["LinkedIn", "https://www.linkedin.com/in/tanmoy-das-tan12d", "in/tanmoy-das-tan12d"],
  ["Instagram", "https://www.instagram.com/tanmoydas.dev/", "@tanmoydas.dev"],
  ["YouTube", "https://www.youtube.com/@TanmoyDas-z7e", "@TanmoyDas-z7e"],
  ["Facebook", "https://www.facebook.com/profile.php?id=100094377555124", "facebook.com/profile.php?id=100094377555124"],
  ["X", "https://x.com/TanmoyDas478401", "@TanmoyDas478401"],
];

const visible = (s) => s.replace(/\x1b\]8;;[^\x07]*\x07/g, "").replace(/\x1b\[[0-9;]*m/g, "").length;

/**
 * The ASCII portrait (built from a photo by scripts/card-portrait.mjs), centred over a block `width` wide.
 * In a colour terminal it "decodes" in: each glyph flickers as a random character, then settles into
 * the photo's glyph and colour, over about a second. Piped output, NO_COLOR and CI get the plain version.
 */
export async function showPortrait(width) {
  const { PORTRAIT } = await import("./portrait.mjs");
  const cols = Math.max(...PORTRAIT.map(([g]) => g.length));
  const pad = " ".repeat(Math.max(0, Math.floor((width - cols) / 2)));
  const out = process.stdout;
  if (!tty || process.env.CI || (out.columns ?? 80) < cols) {
    console.log(PORTRAIT.map(([g]) => pad + g).join("\n"));
    return;
  }
  const ESC = "\x1b[";
  const rgb = (hex, x) => [0, 2, 4].map((o) => parseInt(hex.slice(x * 6 + o, x * 6 + o + 2), 16)).join(";");
  const NOISE = "01<>/\\|{}[]#$%&*+=?";
  const at = PORTRAIT.map(([g]) => [...g].map(() => Math.random())); // when each glyph settles (0 to 1)
  const cell = (row, x, p) => {
    const [g, hex] = PORTRAIT[row];
    if (g[x] === " ") return " ";
    if (at[row][x] < p) return `${ESC}38;2;${rgb(hex, x)}m${g[x]}`;
    if (at[row][x] < p + 0.3) return `${ESC}38;2;204;255;0;2m${NOISE[(Math.random() * NOISE.length) | 0]}${ESC}22m`;
    return " ";
  };
  // Each line is cleared first so a redraw never leaves old glyphs behind.
  const frame = (p) => PORTRAIT.map(([g], row) => `${ESC}2K${pad}${[...g].map((_, x) => cell(row, x, p)).join("")}${ESC}0m`).join("\n");
  // Redrawing moves the cursor back up, which a terminal can't do past its top edge:
  // a window shorter than the portrait gets the finished picture in one go.
  if ((out.rows ?? 24) <= PORTRAIT.length) { console.log(frame(2)); return; }
  const up = `${ESC}${PORTRAIT.length - 1}A\r`;
  const restore = () => out.write(`${ESC}0m${ESC}?25h`);
  process.once("SIGINT", () => { restore(); process.exit(130); });
  // Hide the cursor, and make room first so any scrolling happens before the animation starts.
  out.write(`${ESC}?25l` + "\n".repeat(PORTRAIT.length - 1) + up);
  const FRAMES = 30;
  for (let k = 0; k <= FRAMES; k++) {
    const t = k / FRAMES;
    const p = k === FRAMES ? 2 : 1 - (1 - t) ** 2; // ease out; the last frame shows everything
    out.write((k ? up : "") + frame(p));
    await new Promise((r) => setTimeout(r, 38));
  }
  out.write("\n");
  restore();
}


/** The card's outer width in columns, so the portrait can be centred above it. */
export const cardWidth = () => visible(renderCard().split("\n")[0]);

export function renderCard() {
  const lines = [
    `${bold(lime("Tanmoy Das"))}  ${dim("·")}  Full stack developer`,
    dim("Jamshedpur, India  ·  TypeScript, React, Next.js, Node.js"),
    "",
    ...LINKS.map(([label, url, text]) => `${pink(label.padEnd(10))} ${link(url, blue(text))}`),
    "",
    `${dim("Say hi:")} ${link("https://tanmoydas.runs-on.dev/contact", lime("tanmoydas.runs-on.dev/contact"))}`,
    `${dim("Card:")}   npx tanmoy-das`,
  ];
  const width = Math.max(...lines.map(visible)) + 4;
  const edge = (l, r) => dim(l + "─".repeat(width - 2) + r);
  return [
    edge("╭", "╮"),
    ...lines.map((l) => `${dim("│")} ${l}${" ".repeat(width - 3 - visible(l))}${dim("│")}`),
    edge("╰", "╯"),
  ].join("\n");
}
