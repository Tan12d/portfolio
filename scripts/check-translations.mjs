// Fails the build when a translation is incomplete. Runs before `npm run build` (the "prebuild" script).
// Compares every language in src/i18n/ui.ts and src/i18n/pages/ against English and reports:
//   missing   a key English has but the language doesn't (TypeScript can't see these inside the
//             project-text map, keyed by project title, or optional fields)
//   extra     a key the language has but English no longer does (stale text)
//   empty     an empty string
//   length    a list with a different number of entries than English (FAQ, timeline, tags…)
//   english   text identical to English with 4+ words, i.e. pasted but never translated
//   todo      a TODO / TBD / FIXME / [translate] marker
// Run on its own: npm run check:i18n
import { createJiti } from "jiti";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../src/", import.meta.url));
const jiti = createJiti(import.meta.url, { alias: { "@/": src } });
const { ui } = await jiti.import("../src/i18n/ui.ts");
const { pages } = await jiti.import("../src/i18n/pages/index.ts");

// Paths whose text may legitimately stay in English in every language (names, tech lists).
// Format: "<dictionary>.<path>", e.g. "pages.about.interestsValue". Keep this short.
const ALLOW_ENGLISH = new Set([
  "pages.contact.message", // "03 · Dil ki baat · Message": the Hindi phrase is the design; "Message" is also French
]);
// Sentence pieces around an inline word that may be empty because of word order
// (Japanese puts the whole sentence after "warp speed"; English has nothing after it).
const MAY_BE_EMPTY = new Set(["pages.home.cta2", "pages.home.warpAfter"]);

const TODO = /\b(TODO|TBD|FIXME|XXX)\b|\[translate\]/i;
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const kind = (v) => (Array.isArray(v) ? "list" : v === null ? "null" : typeof v);

function compare(ref, val, path, out) {
  if (ref === undefined) return; // optional in English (e.g. a project without a screenshot)
  if (val === undefined) return out.push(["missing", path]);
  if (kind(ref) !== kind(val)) return out.push(["missing", `${path} (expected ${kind(ref)}, got ${kind(val)})`]);
  if (Array.isArray(ref)) {
    if (ref.length !== val.length) out.push(["length", `${path} (English has ${ref.length}, this has ${val.length})`]);
    ref.forEach((r, i) => compare(r, val[i], `${path}[${i}]`, out));
    return;
  }
  if (kind(ref) === "object") {
    for (const k of Object.keys(ref)) compare(ref[k], val[k], `${path}.${k}`, out);
    for (const k of Object.keys(val)) if (!(k in ref)) out.push(["extra", `${path}.${k}`]);
    return;
  }
  if (typeof val !== "string") return;
  if (!val.trim()) { if (ref.trim() && !MAY_BE_EMPTY.has(path)) out.push(["empty", path]); }
  else if (TODO.test(val)) out.push(["todo", `${path}: "${val.slice(0, 60)}"`]);
  else if (val === ref && words(val) >= 4 && !ALLOW_ENGLISH.has(path)) out.push(["english", `${path}: "${val.slice(0, 60)}"`]);
}

const dictionaries = { ui, pages };
const report = new Map(); // lang -> problems
for (const [name, dict] of Object.entries(dictionaries)) {
  for (const lang of Object.keys(dict)) {
    if (lang === "en") continue;
    const out = [];
    compare(dict.en, dict[lang], name, out);
    if (out.length) report.set(lang, [...(report.get(lang) ?? []), ...out]);
  }
}

const langs = Object.keys(ui).filter((l) => l !== "en");
if (!report.size) {
  console.log(`✓ Translations complete: ${langs.join(", ")} match English.`);
} else {
  const total = [...report.values()].reduce((n, p) => n + p.length, 0);
  console.error(`\n✗ Incomplete translations: ${total} problem${total === 1 ? "" : "s"} in ${report.size} language${report.size === 1 ? "" : "s"}\n`);
  for (const [lang, problems] of report) {
    console.error(`  ${lang} (${problems.length})`);
    for (const [type, where] of problems) console.error(`    ${type.padEnd(8)} ${where}`);
    console.error("");
  }
  console.error("Fix these in src/i18n/ui.ts or src/i18n/pages/<lang>.ts (English is the reference).");
  console.error("Text that should stay English everywhere can go in ALLOW_ENGLISH in scripts/check-translations.mjs.\n");
  process.exitCode = 1;
}
