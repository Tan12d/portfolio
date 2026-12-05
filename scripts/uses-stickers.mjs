/**
 * Builds the /uses stickers: trims the empty transparent border, caps the size, writes <folder>/stickers/<name>.webp
 * and the list as JSON. Gear: public/uses/*.webp ("Company - Item.webp" or "Item.webp", ≤720px) -> src/data/uses.json.
 * Software: public/uses-software/*.png ("Name.png", ≤400px) -> src/data/uses-software.json.
 * Run after adding or changing an image:
 *   npm run uses:stickers
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

/** "Raegr - Rapid Gear X30 Mouse" -> { company: "Raegr", item: "Rapid Gear X30 Mouse" } */
export function parseName(base) {
  const i = base.indexOf(" - ");
  const tidy = (s) => s.trim().replace(/(\d)\s*degree\b/gi, "$1°");
  return i < 0 ? { company: "", item: tidy(base) } : { company: tidy(base.slice(0, i)), item: tidy(base.slice(i + 3)) };
}

// Photos shot upside down; turned 180° here so the originals stay untouched.
const UPSIDE_DOWN = new Set(["Raegr - Rapid Gear X30 Keyboard", "Gizga Essentials - Laptop Bag", "Laptop Cooling Pad"]);

// Software logos keep their own file names; a few get their proper spelling here.
const SOFTWARE_NAMES = { Vscode: "VS Code", Github: "GitHub", "Intellij Idea": "IntelliJ IDEA" };

/** Trims, caps at `max` px and writes every image in `src` to `src`/stickers as WebP, then the list to `json`. */
async function build({ src, ext, max, json, name, rotate = () => 0 }) {
  const out = path.join(src, "stickers");
  fs.mkdirSync(out, { recursive: true });
  const items = [];
  for (const file of fs.readdirSync(src).filter((f) => f.toLowerCase().endsWith(ext)).sort()) {
    const base = file.slice(0, -ext.length);
    const webp = `${base}.webp`;
    const { data, info } = await sharp(path.join(src, file))
      .rotate(rotate(base))
      .trim()
      .resize(max, max, { fit: "inside", withoutEnlargement: true })
      .extend({ top: 6, bottom: 6, left: 6, right: 6, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 88 })
      .toBuffer({ resolveWithObject: true });
    fs.writeFileSync(path.join(out, webp), data);
    items.push({ ...name(base), src: `/${src.slice("public/".length)}/stickers/${encodeURIComponent(webp)}`, width: info.width, height: info.height });
  }
  fs.writeFileSync(json, JSON.stringify(items, null, 2) + "\n");
  console.log(`${items.length} stickers -> ${out}, list -> ${json}`);
}

// Gear: "Company - Item.webp" in public/uses.
await build({ src: "public/uses", ext: ".webp", max: 720, json: "src/data/uses.json", name: parseName, rotate: (b) => (UPSIDE_DOWN.has(b) ? 180 : 0) });
// Software: "Name.png" in public/uses-software; shown smaller, so 400px is plenty.
await build({ src: "public/uses-software", ext: ".png", max: 400, json: "src/data/uses-software.json", name: (b) => ({ company: "", item: SOFTWARE_NAMES[b] ?? b }) });

// self-check of the name rule
const t = parseName("Portronics - K9 360degree Metallic Laptop Stand");
if (t.company !== "Portronics" || t.item !== "K9 360° Metallic Laptop Stand" || parseName("Laptop Cooling Pad").company !== "") throw new Error("parseName broke");
