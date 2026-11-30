// The Funniest Thing Your Washing Machine Would Say
// One first-person line from the machine, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate (mirrors the sealed scorer): UTF-8, 1-280 chars, one line, not only
// whitespace, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I found your wedding ring in my drain filter in March and I've been holding it hostage ever since — one load of towels a week, or it goes down the drain.";

function selfCheck(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} chars, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a newline");
  }
}

selfCheck(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
