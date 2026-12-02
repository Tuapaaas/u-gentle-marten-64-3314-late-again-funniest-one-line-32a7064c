import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original funny line: a late excuse for the boss.
const LINE =
  "My elevator called a staff meeting between floors this morning, and I stayed out of professional courtesy.";

// Self-check: the sealed scorer wants UTF-8 text, 1-159 characters,
// not only whitespace, exactly one line.
const charCount = [...LINE].length;
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (charCount < 1 || charCount > 159) {
  throw new Error(`line must be 1-159 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${charCount} characters to ${join(outDir, "entry.txt")}`);
