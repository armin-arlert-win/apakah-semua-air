// Apakah Semua Air Sama? — make.fun entry
// Writes one line answering "are all waters the same?" to /output/entry.txt.
// Gate: 1-140 characters (counted as Unicode code points, so the em dash
// counts once), non-blank, deterministic — no input, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — air yang sama mensucikan wudumu dan menenggelamkan kapal: suci atau celaka, tergantung di mana ia bertemu denganmu.";

// Count code points, not UTF-16 units, so multi-byte characters are exact.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry must be 1-140 chars, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${charCount} chars to /output/entry.txt`);
