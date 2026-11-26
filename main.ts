// The Comment Above the Code — make.fun entry.
//
// Writes one painfully honest developer comment to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output). The line is the ammo-judged winner of ten
// candidates: a comment left above fragile production code, funny because
// it is true.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: 86 characters, one line, written exactly as-is —
// no trailing newline, so the file holds precisely the judged entry.
const LINE =
  "// If you are reading this, the deploy already failed. I just haven't told anyone yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function main(): void {
  // Gate the raw line itself: it must already be a single non-blank line
  // of 1-200 characters, exactly as the sealed scorer will measure it.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0 || /\r|\n/.test(LINE)) {
    throw new Error("entry must be a single non-blank line");
  }
  // Create the output folder if needed; never delete it (the grader mounts it).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
