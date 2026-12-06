import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I have spent three hours under this lid, lit only by the fridge light, rehearsing my farewell speech to an audience of leftover salad.";

if (SENTENCE.length === 0 || SENTENCE.length > 140) {
  throw new Error(
    `Sentence must be 1-140 characters, got ${SENTENCE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
