#!/usr/bin/env node
import { cardWidth, renderCard, showPortrait } from "./card.mjs";

console.log();
await showPortrait(cardWidth());
console.log("\n" + renderCard() + "\n");
