import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

// Entry: one sentence, 130 characters of text (131 with the trailing
// newline), inside the 1-199 character gate. One period, at the very end.
const TEXT =
  "Sorry I'm late — the elevator opened on the 13th floor and my own reflection refused to let me leave without a performance review.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Remove any stale entry from a previous run, then write the fresh line.
// The /output directory itself is never deleted.
if (existsSync(outFile)) {
  rmSync(outFile);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TEXT + "\n", "utf8");
