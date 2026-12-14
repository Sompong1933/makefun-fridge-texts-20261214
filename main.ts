// The Fridge Texts at 3AM
// One line: the text a fridge would send its owner at 3am.
// Gate: /output/entry.txt is UTF-8 text of 1 to 160 characters.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Revised: "stood in my light" is the fridge's-eye view — it watched,
// it remembers, and the needy little "come back" is the whole text.
const line =
  "u up? last night u stood in my light eating shredded cheese by the handful like a raccoon with a mortgage. i saved u the cold drawer. come back";
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable; stdout is the entry.
}
