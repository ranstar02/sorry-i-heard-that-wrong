// Sorry, I Heard That Wrong — make.fun bounty entry
// A smart speaker apologises after mishearing its owner.
// Writes exactly one line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// defaulting to /output/entry.txt. Deterministic, no network, no inputs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I heard 'wake me at seven' as 'wake me at heaven' — I did my best, but the afterlife has a strict no-alarm policy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
