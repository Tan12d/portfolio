import type { Lang } from "../config";
import { en, type Pages } from "./en";
import { hi } from "./hi";
import { bn } from "./bn";
import { fr } from "./fr";
import { zh } from "./zh";
import { de } from "./de";
import { ru } from "./ru";
import { ja } from "./ja";

/** Page text per language. Server side only: client components get their slice as props. */
export const pages: Record<Lang, Pages> = { en, hi, bn, fr, zh, de, ru, ja };
export type { Pages };
