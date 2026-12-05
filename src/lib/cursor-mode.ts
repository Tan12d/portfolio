/** Which custom cursor the visitor picked: the squishy label cursor (default) or the drafting crosshair. */
export type CursorMode = "squishy" | "drafting";
const KEY = "td-cursor";

export function getCursorMode(): CursorMode {
  try { return localStorage.getItem(KEY) === "drafting" ? "drafting" : "squishy"; } catch { return "squishy"; }
}

/** Saves the choice and tells SiteCursor, the dock and the command palette ("cursor-mode" event). */
export function setCursorMode(mode: CursorMode) {
  try { localStorage.setItem(KEY, mode); } catch {}
  window.dispatchEvent(new Event("cursor-mode"));
}
