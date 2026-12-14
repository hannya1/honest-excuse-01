// The Honest Excuse — make.fun entry, one line of 1-280 characters.
// The confession is productive-looking avoidance: three days spent
// colour-coding a to-do list instead of starting the one feared task.
// The twist lands at the end — the list is finished, the work is not,
// which is exactly the small, specific admission a boss might accept.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry it's late — I spent three days colour-coding my to-do list to avoid the one task I was scared to start; the list is finished, the work isn't.";

// Count by code point so the em dash counts once, matching the scorer.
const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (!line.trim() || line.includes("\n")) {
  throw new Error("entry must be one non-empty line");
}

// Exactly one trailing newline, no extra whitespace for the scorer to trim.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
