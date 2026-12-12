// Iteration v2: toddler-as-hostage-negotiator. Numbers (one banana,
// 23 minutes), a visual gag (shoe worn as a hat), and the ransom
// twist compressed into the last clause.
// Parent review: 117/119 chars with nothing wasted; the shoe-as-hat
// image arrives before the ransom, so the joke is visual first.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 119;

const excuse =
  "Sorry I'm late: my toddler hid my left shoe, wore it as a hat, " +
  "and charged one banana and 23 minutes for its release.";
if (excuse.length > 119) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse.length, excuse);
