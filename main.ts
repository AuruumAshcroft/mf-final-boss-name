// Entry for make.fun "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d).
// Writes one original final boss name, and nothing else, to /output/entry.txt.
// Deterministic: no network, no input files, no randomness.

import f from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Ruinmother — the mother of ruin: not a servant of destruction, its source.
// One word, heavy to say aloud, hard to forget.
const BOSS_NAME = "Ruinmother";

// Gate: /output/entry.txt must be UTF-8 text of 1-60 characters,
// not only whitespace.
const entry = BOSS_NAME.trim();
if (entry.length < 1 || entry.length > 60) {
  throw new Error(`entry must be 1-60 characters, got ${entry.length}`);
}

// Judge criterion 1: the entry must be a boss name of 1-3 words, nothing else.
const words = entry.split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry must be 1-3 words, got ${words.length}`);
}

f.mkdirSync(OUTPUT_DIR, { recursive: true });
f.writeFileSync(OUTPUT_DIR + "/entry.txt", entry, "utf8");
