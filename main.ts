// SOL Tomorrow: The Sharpest Call Wins — make.fun program/v1 entry.
//
// Writes one deterministic SOL price call for tomorrow (Dec 5) to
// /output/entry.txt. No network, no clock, no randomness: the text is a
// fixed string, so every run produces byte-identical output.
//
// The call: SOL $71.20 tomorrow. Thesis: SOL swept its $62.35 low and
// reclaimed it within hours on $9B of volume — a liquidity grab, not a
// breakdown — and the reclaim puts today's $70.90 high in reach.
// Invalidation: a daily close under $62.35 kills the call.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$71.20 tomorrow. SOL swept its $62.35 low and reclaimed it within hours on $9B of volume \u2014 a liquidity grab, not a breakdown \u2014 and the reclaim puts today\u2019s $70.90 high in reach; a daily close under $62.35 kills it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate self-check (RULES.txt: UTF-8 text, 1–300 chars, not only whitespace).
if (ENTRY.length < 1 || ENTRY.length > 300 || ENTRY.trim().length === 0) {
  console.error(`gate FAIL: entry is ${ENTRY.length} chars`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: what landed on disk must be exactly the entry.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  console.error("read-back FAIL: entry.txt differs from the entry text");
  process.exit(1);
}

console.log(`wrote ${outPath} (${ENTRY.length} chars, gate PASS)`);
