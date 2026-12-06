// One Line, 2027 — a single bold sentence predicting 2027.
//
// The entry is one fixed line (no randomness, no input, no network):
// by 2027 an AI takes first authorship on a Nobel-winning paper, and the
// committee spends longer arguing over the byline than the discovery.
// The program writes exactly that line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), with no trailing newline,
// so the file holds the sentence and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By 2027 an AI will be first author on a Nobel-winning paper — and the committee will spend longer debating the byline than the discovery.";

// The gate only accepts 1–200 characters of non-blank UTF-8 text, so the
// program refuses to write anything that would fail it instead of
// silently producing an invalid entry.
const MAX_CHARS = 200;
const charCount = [...PREDICTION].length;
if (charCount < 1 || charCount > MAX_CHARS || PREDICTION.trim().length === 0) {
  throw new Error(
    `prediction is ${charCount} characters, outside the 1–${MAX_CHARS} range`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
