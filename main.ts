// The Fridge Texts at 3AM — one weird, specific text from the fridge.
// Gate: /output/entry.txt, UTF-8, 1-160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "u up? u left my door cracked and the butter is sweating through its foil pajamas. i labeled ur last dumpling 'do not emotionally adopt'. come claim it, coward";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
