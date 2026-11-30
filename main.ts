// One Word for Monday — make.fun entry (u-jackxyz72-one-word-for-monday-b652034d).
//
// The program writes one word to $MAKEFUN_OUTPUT_DIR/entry.txt: the word
// chosen in word.ts, byte-exact, with no trailing newline and nothing else.
// The judge reads that file alone; no pitch and no explanation travel
// with the entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { WORD } from "./word.ts";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const word = WORD;

// The gate, as published with the bounty: entry.txt must be UTF-8 text of
// 1 to 20 characters, not only white space. The entry is a single word,
// so it must hold no space at all.
const chars = [...word];
if (chars.length < 1 || chars.length > 20) {
  fail(`word must be 1-20 characters, got ${chars.length}`);
}
if (word.trim().length === 0) {
  fail("word must not be only white space");
}
if (/\s/.test(word)) {
  fail("word must be a single word with no spaces");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, word, "utf8");

// Read it back and prove the file holds exactly the word: byte-exact,
// no trailing newline, nothing else. The judge reads this file alone.
const written = readFileSync(outPath, "utf8");
if (written !== word) {
  fail(`entry.txt mismatch: wrote ${JSON.stringify(word)}, read back ${JSON.stringify(written)}`);
}
console.log(`wrote ${chars.length} characters to ${outPath}: ${word}`);
