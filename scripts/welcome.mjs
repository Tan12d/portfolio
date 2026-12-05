// First-run welcome for people who clone this repo. Runs before `npm run dev` (the "predev" script):
// a gradient banner, a typed greeting, and an optional hello to the author on Slack.
//
// Polite by design:
//   - Asks first. Nothing is sent unless you say yes; the prompt says exactly what goes out
//     (your name, OS, Node version; the server guesses your country from your IP and keeps nothing).
//   - Runs once: a .welcomed file (git-ignored) marks it done, whatever you answered.
//   - Silent in CI and in non-interactive shells. Never blocks for long: a server slower than 8 s, or down, is skipped.
//   - Skip it entirely: SKIP_WELCOME=1, or `npm run dev --no-welcome`, or `node scripts/welcome.mjs --no-welcome`.
//   - See it again: `node scripts/welcome.mjs --force`. All options: `node scripts/welcome.mjs --help`.
// The webhook lives on the server (/api/welcome); this script never sees a secret.
//
// Libraries (dev dependencies): citty (arguments and --help), @clack/prompts (questions), figlet and
// gradient-string (banner), cli-progress (sending bar), terminal-link (clickable links). If they aren't
// installed yet, the script quietly does nothing.
import { existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import os from "node:os";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const MARK = `${ROOT}.welcomed`;
const SITE = "https://tanmoydas.runs-on.dev";
const ENDPOINT = process.env.WELCOME_URL || `${SITE}/api/welcome`;

// A broken or missing welcome must never stop the dev server, so every failure ends quietly.
const citty = await import("citty").catch(() => null);
if (citty) {
  const main = citty.defineCommand({
    meta: { name: "welcome", description: "First-run welcome for this portfolio (runs before npm run dev)." },
    args: {
      force: { type: "boolean", description: "Show it again even if it already ran (.welcomed exists)" },
      welcome: { type: "boolean", default: true, description: "Use --no-welcome to skip it" },
    },
    run: async ({ args }) => {
      const skip =
        !args.welcome ||
        process.env.SKIP_WELCOME === "1" ||
        process.env.npm_config_welcome === "false" || // npm run dev --no-welcome
        process.env.CI ||
        !process.stdin.isTTY ||
        !process.stdout.isTTY ||
        (existsSync(MARK) && !args.force);
      if (!skip) await welcome();
    },
  });
  if (process.argv.includes("--help") || process.argv.includes("-h")) await citty.showUsage(main);
  else await citty.runCommand(main, { rawArgs: process.argv.slice(2) }).catch(() => {});
}

async function welcome() {
  let p, figlet, gradient, cliProgress, terminalLink, card;
  try {
    [p, { default: figlet }, { default: gradient }, { default: cliProgress }, { default: terminalLink }, card] = await Promise.all([
      import("@clack/prompts"), import("figlet"), import("gradient-string"), import("cli-progress"), import("terminal-link"),
      import("../packages/card/card.mjs"),
    ]);
  } catch {
    return; // dev dependencies not installed yet
  }
  const brand = gradient(["#ccff00", "#ff2e97", "#2e6bff"]);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const type = async (text, ms = 14) => { for (const ch of text) { process.stdout.write(ch); await sleep(ms); } process.stdout.write("\n"); };

  console.log("\n" + brand.multiline(figlet.textSync("Tanmoy", { font: "ANSI Shadow" })));
  await type("  Thanks for cloning my portfolio. Have a look around, break things, make it yours.\n");

  p.intro(brand(" first run "));
  const ok = await p.confirm({
    message: "Say hi to me? Your name, OS and Node version will be sent to me on Slack (your country is guessed from your IP, nothing is stored).",
    initialValue: true,
  });

  if (ok === true) {
    const name = await p.text({
      message: "What's your name?",
      placeholder: "Ada Lovelace",
      validate: (v) => (!v?.trim() ? "A name, or a nickname, please" : v.trim().length > 40 ? "40 characters max" : undefined),
    });
    if (!p.isCancel(name)) {
      // The bar creeps towards 90% while waiting (the real duration is unknown), then fills when the server answers.
      const bar = new cliProgress.SingleBar(
        { format: `${brand("│")}  Sending your hello  {bar}  {percentage}%`, barsize: 24, hideCursor: true, clearOnComplete: true },
        cliProgress.Presets.shades_classic,
      );
      let value = 0;
      bar.start(100, 0);
      const creep = setInterval(() => { value += (90 - value) / 12; bar.update(Math.round(value)); }, 120);
      const sent = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), os: `${os.type()} ${os.release()} (${os.arch()})`, node: process.version }),
        signal: AbortSignal.timeout(8000), // a cold dev server compiling the route can take ~5 s
      }).then((r) => r.ok, () => false);
      clearInterval(creep);
      bar.update(100);
      bar.stop();
      if (sent) p.log.success(`Hello sent. Nice to meet you, ${name.trim()}!`);
      else p.log.warn("Couldn't reach my server, no worries. Carry on!");
    }
  } else {
    p.log.info("No problem, nothing was sent.");
  }

  writeFileSync(MARK, `Welcome shown ${new Date().toISOString()}. Delete this file, or run with --force, to see it again.\n`);
  console.log();
  await card.showPortrait(card.cardWidth()); // same animated ASCII portrait as `npx tanmoy-das`
  console.log("\n" + card.renderCard() + "\n");
  p.outro(`Starting the dev server. ${brand("Happy Coding!")} 🧑🏾‍💻  ${terminalLink("Live site", SITE)} · ${terminalLink("Say hi", `${SITE}/contact`)}`);
  process.stdout.write("\x07"); // a small beep
}
