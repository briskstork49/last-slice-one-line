import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I have spent three hours under this lid, lit only by the fridge light, rehearsing my farewell speech to an audience of leftover salad.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
