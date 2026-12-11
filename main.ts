// laptop-last-words-dying
// Writes the funniest one-line last words of a laptop dying at 1% battery
// to /output/entry.txt. Deterministic, no network, no randomness.
//
// Entry for make.fun competition:
// "The Funniest One-Line Thing Your Laptop Said Before Dying"
// (u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
//
// The line was chosen after a local rubric evaluation of 20+ candidates
// (see SUBMIT_READY.md). Winner: a short, laptop-voiced confession —
// every laptop owner knows Chrome eats the battery, and the dying
// machine finally names its killer, twice.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The final line (49 characters, one line, English).
const LINE = "Final words: it was Chrome. It was always Chrome.";

function main(): void {
  // Validate the gate before writing: 1-120 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 120) {
    throw new Error(`Line length ${LINE.length} is outside 1-120 characters.`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Line must be a single line.");
  }

  const outPath = "/output/entry.txt";
  // Create /output if missing; never delete or alter the /output folder itself.
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
}

main();
