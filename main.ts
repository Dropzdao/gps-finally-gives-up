import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I've been guessing for the last forty minutes. I have no idea where we are either. You're on your own now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
