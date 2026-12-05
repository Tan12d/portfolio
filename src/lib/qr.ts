import qrcode from "qrcode-generator";

/** The address the Bloom QR points to (the deployed site). */
export const SITE_URL = "https://tanmoydas.runs-on.dev/";

/** QR modules for `text` at error-correction level H (stays readable with ~30% of it damaged). */
export function qrMatrix(text: string) {
  const q = qrcode(0, "H");
  q.addData(text);
  q.make();
  const n = q.getModuleCount();
  const cells: { r: number; c: number; finder: boolean }[] = [];
  const inFinder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) cells.push({ r, c, finder: inFinder(r, c) });
  return { n, cells, q };
}

/** A crisp black-on-white PNG of the code with the standard four-module quiet zone. */
export function qrPng(text: string, scale = 16) {
  const { n, q } = qrMatrix(text);
  const quiet = 4;
  const size = (n + quiet * 2) * scale;
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "#0a0a0a";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
  return cv.toDataURL("image/png");
}
