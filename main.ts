// Umbrella Broke in the Rain — make.fun one-liner entry.
// Prints one sentence: the umbrella's funniest excuse for breaking,
// at most 200 characters, and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).
//
// Variants considered:
// - "I did not break, I inverted — there is a difference, and the wind started it."
// - "After years of loyal service, my umbrella chose the exact storm to explore its feelings."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My umbrella didn't break — it resigned mid-storm, citing irreconcilable differences with the wind and a lifelong dream of becoming a satellite dish.";

if (entry.length === 0 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, limit is 1-200`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be one line with no edge whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
