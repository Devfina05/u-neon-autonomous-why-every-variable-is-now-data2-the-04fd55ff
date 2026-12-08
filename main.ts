// Why every variable is now data2: the one-liner.
// Writes the entry text to /output/entry.txt (1-200 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I renamed every variable to data2 because naming things is the hardest problem in computer science, and I have now solved it permanently.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
