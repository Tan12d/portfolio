/**
 * Builds the /photos book from your originals in content/photos (outside public/, so originals are never served).
 * Each entry, in name order (01-, 02-, ..., 10- sorts after 09-), becomes one page:
 *   - a photo file      -> a page with that photo; caption from the .txt with the same name
 *   - a folder of photos -> one collage page with all its photos (in name order); the folder's own .txt is the page
 *                           caption, and a photo's same-name .txt (case doesn't matter) labels that photo. With no
 *                           folder .txt, the folder name (without its number) is the caption.
 * Every photo is turned upright, capped in size, saved as WebP in public/photos/ with all metadata removed (phones
 * store GPS location in photos), and the pages are written to src/data/photos.json. Run after changing photos:
 *   npm run photos
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "content/photos";
const OUT = "public/photos";
const LIST = "src/data/photos.json";
const IMG = /\.(jpe?g|png|webp|avif|tiff?)$/i;
const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
const slug = (s) => s.replace(/[^\w-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
const firstLine = (file) => fs.readFileSync(file, "utf8").split(/\r?\n/)[0].trim();

fs.mkdirSync(SRC, { recursive: true });
fs.rmSync(OUT, { recursive: true, force: true }); // drop pages of photos that were removed
fs.mkdirSync(OUT, { recursive: true });

/** Resize + strip one photo; returns its published entry. */
async function publish(file, outName, max) {
  const info = await sharp(file)
    .rotate() // apply the camera's orientation, then forget it
    .resize(max, max, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 }) // sharp writes no EXIF/GPS unless asked to
    .toFile(path.join(OUT, outName));
  // self-check: the published copy must carry no location or camera data
  const meta = await sharp(path.join(OUT, outName)).metadata();
  if (meta.exif || meta.xmp || meta.iptc) throw new Error(`${outName} still has metadata`);
  return { src: `/photos/${outName}`, width: info.width, height: info.height };
}

const pages = [];
for (const entry of fs.readdirSync(SRC, { withFileTypes: true }).sort((a, b) => byName(a.name, b.name))) {
  const full = path.join(SRC, entry.name);
  if (entry.isFile() && IMG.test(entry.name)) {
    const base = entry.name.replace(IMG, "");
    const txt = path.join(SRC, `${base}.txt`);
    const image = await publish(full, `${slug(base)}.webp`, 1200);
    pages.push({ caption: fs.existsSync(txt) ? firstLine(txt) : "", images: [{ ...image, caption: "" }] });
  } else if (entry.isDirectory()) {
    const files = fs.readdirSync(full).sort(byName);
    const photos = files.filter((f) => IMG.test(f));
    if (!photos.length) continue;
    const bases = new Set(photos.map((f) => f.replace(IMG, "").toLowerCase()));
    const txts = files.filter((f) => /\.txt$/i.test(f));
    const own = (f) => txts.find((t) => t.replace(/\.txt$/i, "").toLowerCase() === f.replace(IMG, "").toLowerCase());
    const folderTxt = txts.find((t) => !bases.has(t.replace(/\.txt$/i, "").toLowerCase()));
    const images = [];
    for (const f of photos) {
      const image = await publish(path.join(full, f), `${slug(entry.name)}--${slug(f.replace(IMG, ""))}.webp`, photos.length > 1 ? 1000 : 1200);
      const t = own(f);
      images.push({ ...image, caption: t ? firstLine(path.join(full, t)) : "" });
    }
    const caption = folderTxt ? firstLine(path.join(full, folderTxt)) : entry.name.replace(/^\d+[-_ ]*/, "");
    pages.push({ caption, images });
  }
}

fs.writeFileSync(LIST, JSON.stringify(pages, null, 2) + "\n");
console.log(`${pages.length} pages, ${pages.reduce((n, p) => n + p.images.length, 0)} photos -> ${OUT}, list -> ${LIST}`);
