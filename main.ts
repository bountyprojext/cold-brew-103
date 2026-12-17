// Cold brew concentrate, written as a repeatable ratio rather than a vibe.
// The 80g-water bloom and the no-squeeze filter are the anti-bitter moves.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe: string =
  "80g med-dark coffee, ~1mm coarse grind + 640g 20°C water (1:8): bloom in 80g water 60s, add rest of water, stir 10s, steep 14h. Paper-filter, never squeeze. Dilute 1:1; 7d fridge.";

function emit(target: string): void {
  mkdirSync(dirname(target) || ".", { recursive: true });
  writeFileSync(target, recipe + "\n", "utf8");
}

// Guard the bounty cap so a future tweak cannot silently overflow it.
if (recipe.length > 180) {
  throw new Error(`entry is ${recipe.length} chars, cap is 180`);
}

const localOnly = process.argv.includes("--local");

if (localOnly) {
  emit("./entry.txt");
} else {
  try {
    emit("/output/entry.txt");
  } catch {
    emit("./entry.txt");
  }
}

console.log(recipe);
console.log(`(${recipe.length} characters)`);
