// Dev launcher behind `npm run dev` (the plain server is still `npm run dev:raw`).
//
// 1. Env check: keys marked `# required` in .env.example must be set (process env or a local env
//    file) and non-empty, or it lists the missing names and exits 1. Values are never printed.
// 2. Starts `next dev --hostname 0.0.0.0` and passes its output through (colours kept).
// 3. On "Ready": prints the local + LAN URL with a QR code, opens the browser, shows a desktop
//    notification and pings DEV_WEBHOOK_URL (Slack or Discord). Compile errors get a notification
//    too, at most one per 10 s. Each extra is wrapped on its own, so a failure never touches the server.
//
// Opt-outs: NO_OPEN=1 skips the browser. CI skips the browser and the webhook. No DEV_WEBHOOK_URL, no ping.
import { spawn, execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { fileURLToPath } from "node:url";
import os from "node:os";
import path from "node:path";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CI = !!process.env.CI;

// Same files Next.js loads in dev, lowest priority first; the real process env wins over all of them.
const fileEnv = {};
for (const f of [".env", ".env.development", ".env.local", ".env.development.local"]) {
  const p = path.join(ROOT, f);
  if (existsSync(p)) Object.assign(fileEnv, parseEnv(readFileSync(p, "utf8")));
}
const env = { ...fileEnv, ...process.env };

// ---- 1. env check -------------------------------------------------------------------------------
function requiredKeys(example) {
  return example
    .split(/\r?\n/)
    .filter((l) => /^\s*[A-Z0-9_]+\s*=.*#\s*required\b/i.test(l))
    .map((l) => l.split("=")[0].trim());
}
const examplePath = path.join(ROOT, ".env.example");
const required = existsSync(examplePath) ? requiredKeys(readFileSync(examplePath, "utf8")) : [];
const missing = required.filter((k) => !env[k] || !String(env[k]).trim());
if (missing.length) {
  console.error(`\n\x1b[31m✖ Missing required env keys\x1b[0m (set them in .env.local; see .env.example):`);
  for (const k of missing) console.error(`  - ${k}`);
  console.error("");
  process.exit(1);
}

// ---- 2. the real dev server ---------------------------------------------------------------------
const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextBin, "dev", "--hostname", "0.0.0.0", ...process.argv.slice(2)], {
  cwd: ROOT,
  env: { ...process.env, FORCE_COLOR: process.env.FORCE_COLOR ?? "1" },
  stdio: ["inherit", "pipe", "pipe"],
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    if (!child.killed) child.kill(sig);
  });
}
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 0 : 1)));

const strip = (s) => s.replace(/\x1b\[[0-9;]*m/g, "");
let port = Number(env.PORT) || 3000;
let ready = false;
let lastError = 0;

function watch(stream, out) {
  stream.on("data", (buf) => {
    out.write(buf);
    const text = strip(buf.toString());
    const local = text.match(/Local:\s+https?:\/\/[^:\s]+:(\d+)/);
    if (local) port = Number(local[1]); // Next may pick another port if this one is busy
    if (!ready && /✓ Ready in|Ready in \d/.test(text)) {
      ready = true;
      onReady();
    }
    if (/⨯|Failed to compile|Module not found|Build Error/.test(text) && Date.now() - lastError > 10_000) {
      lastError = Date.now();
      const line = text.split("\n").find((l) => /⨯|Failed|Module not found|Error/.test(l))?.trim() ?? "Compile error";
      notify("Dev server error", line.slice(0, 200));
    }
  });
}
watch(child.stdout, process.stdout);
watch(child.stderr, process.stderr);

// ---- 3. extras ----------------------------------------------------------------------------------
function lanAddress() {
  for (const list of Object.values(os.networkInterfaces())) {
    for (const a of list ?? []) if (a.family === "IPv4" && !a.internal) return a.address;
  }
  return null;
}

// Runs in its own hidden process: on Windows, node-notifier's SnoreToast writes errors such as
// "Notifications are disabled" straight to the console (not stdout), so this keeps them out of the terminal.
function notify(title, message) {
  try {
    const code = `require("node-notifier").notify(${JSON.stringify({ title, message, sound: false })}, () => {})`;
    spawn(process.execPath, ["-e", code], { cwd: ROOT, detached: true, windowsHide: true, stdio: "ignore" }).unref();
  } catch {}
}

async function onReady() {
  const local = `http://localhost:${port}`;

  try {
    const ip = lanAddress();
    console.log(`\n  Local:    ${local}`);
    if (ip) {
      const network = `http://${ip}:${port}`;
      console.log(`  Network:  ${network}  (scan to open on your phone)\n`);
      const { default: qr } = await import("qrcode-terminal");
      qr.generate(network, { small: true });
    } else {
      console.log("  Network:  no LAN address found, QR code skipped\n");
    }
  } catch {}

  try {
    if (!CI && process.env.NO_OPEN !== "1") {
      const { default: open } = await import("open");
      await open(local);
    }
  } catch {}

  notify("Dev server ready", local);

  try {
    const url = env.DEV_WEBHOOK_URL;
    if (url && !CI) {
      let branch = "unknown";
      try {
        branch = execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
      } catch {}
      const name = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8")).name;
      const msg = `Dev server started: ${name} on ${branch} · ${os.hostname()} · ${new Date().toLocaleString()}`;
      const body = /discord(app)?\.com\/api\/webhooks/.test(url) ? { content: msg } : { text: msg };
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(3000),
      });
    }
  } catch {}
}
