import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Handwritten entry: my robot vacuum staged a small coup in the bathroom.
const ENTRY =
  "My Roomba pushed the bathroom door shut, trapped me inside, and sat outside beeping like it was running standup without me.";

// Gate: the sealed scorer only accepts 1–180 characters of non-whitespace
// UTF-8 text. Refuse to write an entry that would be rejected outright.
const MIN_CHARS = 1;
const MAX_CHARS = 180;
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} chars, outside the ${MIN_CHARS}–${MAX_CHARS} gate`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
