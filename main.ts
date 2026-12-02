import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 600;
const MIN_CHARS = 1;

const entry =
  "I've been guessing for the last forty minutes. I have no idea where we are either. You're on your own now.";

if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${entry.length}`,
  );
}

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch (err) {
    console.error("failed to write entry:", err);
    process.exit(1);
  }
}

writeEntry(entry);
