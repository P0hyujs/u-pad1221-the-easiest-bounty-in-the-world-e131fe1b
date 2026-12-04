// The Easiest Bounty in the World — one word: apricity
// apricity (n.): the warmth of the sun on a cold winter's day.
// Why this word: real English word, sensory and concrete (not abstract), beautiful
// in one breath, and fresh — not the obvious first word anyone reaches for
// (love, freedom, serendipity, petrichor), so it avoids the duplicate-word trap
// where byte-identical entries share one rate and the earlier receipt wins.
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1–280 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "apricity";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");

// Read-back gate verification: exactly one word, 1–280 chars, no whitespace-only.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== WORD) throw new Error(`read-back mismatch: ${JSON.stringify(back)}`);
if (!/^[^\s]+$/.test(back)) throw new Error("entry is not exactly one word");
if (back.length < 1 || back.length > 280) throw new Error(`length ${back.length} out of gate`);
console.log(`easiest-bounty: verified entry.txt (${back.length} chars, 1 word)`);
