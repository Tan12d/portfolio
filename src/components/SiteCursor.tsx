"use client";
import { useEffect, useState } from "react";
import SquishyCursor from "@/components/SquishyCursor";
import DraftingCursor from "@/components/DraftingCursor";
import { getCursorMode, type CursorMode } from "@/lib/cursor-mode";

/**
 * Mounts the custom cursor only for fine pointers without reduced motion, and hides native cursors while it runs.
 * Which one: the squishy label cursor (default) or the drafting crosshair, picked in the dock or the command palette.
 */
export default function SiteCursor() {
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState<CursorMode>("squishy");
  useEffect(() => {
    const read = () => setMode(getCursorMode());
    read();
    window.addEventListener("cursor-mode", read);
    return () => window.removeEventListener("cursor-mode", read);
  }, []);
  useEffect(() => {
    const mq = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      setOn(mq.matches);
      if (mq.matches) document.documentElement.setAttribute("data-smooth-cursor", "");
      else document.documentElement.removeAttribute("data-smooth-cursor");
    };
    update();
    mq.addEventListener("change", update);
    return () => { mq.removeEventListener("change", update); document.documentElement.removeAttribute("data-smooth-cursor"); };
  }, []);
  if (!on) return null;
  return mode === "drafting" ? <DraftingCursor /> : <SquishyCursor />;
}
