// Sorry, I Heard That Wrong — make.fun bounty entry
// A smart speaker apologises after mishearing its owner.
// Writes exactly one line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output/entry.txt. Deterministic, no network, no inputs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I heard 'wake me at seven' as 'wake me at heaven' — I did my best, but the afterlife has a strict no-alarm policy.";

// Gate guardrail: the entry must be one line of 1-140 characters.
// Fail loudly instead of writing an entry the scorer would reject.
const length = [...LINE].length;
if (LINE.length === 0 || length > 140 || LINE.includes("\n")) {
  throw new Error(
    `entry line must be 1-140 characters on one line, got ${length} characters`,
  );
}

// An empty or blank MAKEFUN_OUTPUT_DIR counts as unset, so a stray
// empty variable cannot break the default output location.
const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outDir = rawOutDir ? rawOutDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
