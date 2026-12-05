// Bitcoin Closing Price on 7 December — one exact price call + one sentence of reasoning.
// Writes exactly one text (1-240 chars) to /output/entry.txt. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$43,618. After the $40,833 capitulation low, dip-buyers defend $42,000 while sellers fade every push toward $45,000, leaving the close pinned mid-range.";

// Gate guard: the sealed scorer only accepts 1-240 chars of non-blank UTF-8 text,
// holding exactly one price. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-240.`);
}
const prices = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 4) {
  // One called price plus the three level references ($40,833 / $42,000 / $45,000).
  throw new Error(`Expected 4 dollar figures, found ${prices.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
