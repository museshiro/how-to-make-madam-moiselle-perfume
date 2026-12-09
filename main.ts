// How to Make Madam Moiselle Perfume — inspired-by recipe entry.
// Writes the recipe to /output/entry.txt. Node only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

// Recipe: 26 drops total in 15ml alcohol — 9 top (orange 3, mandarin 2,
// bergamot 2, orange blossom 2), 8 heart (Turkish rose 3, jasmine 2,
// ylang ylang 2, mimosa 1), 9 base (patchouli 2, white musk 2, vanilla 2,
// vetiver 1, tonka 1, opoponax 1). Shake weekly; rest 4 weeks in the dark.
const RECIPE: string =
  "Inspired-by Madam Moiselle: 26 drops in 15ml alcohol, orange 3, mandarin 2, bergamot 2, orange blossom 2; Turkish rose 3, jasmine 2, ylang ylang 2, mimosa 1; patchouli 2, white musk 2, vanilla 2, vetiver 1, tonka 1, opoponax 1. Shake weekly; rest 4 wks dark. Patch-test; no flame.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

// Runtime gate: refuse to write anything unless the recipe fits 1-280 chars.
if (RECIPE.length < MIN_LENGTH || RECIPE.length > MAX_LENGTH) {
  throw new Error(
    `Recipe must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${RECIPE.length}.`,
  );
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, RECIPE, "utf8");
  console.log(`Wrote ${RECIPE.length} characters to ${OUTPUT_PATH}`);
} catch (error) {
  console.error(`Failed to write ${OUTPUT_PATH}:`, error);
  process.exit(1);
}
