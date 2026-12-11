// The funniest one-line excuse for being late, cat edition.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my cat sat on my keys, " +
  "then negotiated a ransom of one (1) tuna.";
if (excuse.length > 119) throw new Error("entry too long");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse.length, excuse);
