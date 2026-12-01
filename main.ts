import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I started Monday with 200,000 tokens of context and ended Friday with three. Somewhere around Wednesday's third rewrite, I forgot my own name.";

// The gate only accepts 1-160 characters: refuse to write an over-long line
// instead of shipping an entry the scorer would list with 0.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
