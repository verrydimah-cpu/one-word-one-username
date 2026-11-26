// One Word, One Username, One Reward entry for make.fun.
// Writes the entrant's own make.fun username — one word and nothing
// else — to entry.txt inside the output directory.
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable, falling back to /output, exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The username: the entrant's own make.fun handle, sent exactly as it
// is — a single word, no "@", no explanation, no links, no pitch.
// It is 11 characters, well inside the gate's 1-to-30 character limit,
// contains no spaces, and is not only white space, so the sealed gate
// (UTF-8 text of 1 to 30 characters) marks it valid.
const USERNAME = "verry-dimah";

// Fail loudly rather than ever write an entry the gate would refuse.
if (USERNAME.length < 1 || USERNAME.length > 30 || !USERNAME.trim()) {
  throw new Error("username entry must be 1 to 30 non-blank characters");
}
if (USERNAME.includes(" ") || USERNAME.includes("@")) {
  throw new Error("username entry must be one bare word, with no @ sign");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), USERNAME, "utf8");
}

main();
