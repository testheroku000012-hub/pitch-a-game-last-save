import { mkdirSync, writeFileSync } from "node:fs";

// LAST SAVE — a one-line game pitch (124 characters, inside the 1-140 gate).
// The player is the final save file of a dead MMO, escorting its last
// player home while the world deletes itself around them.
const line = `LAST SAVE: you are the final save file of a dead MMO, escorting its last player home as the world deletes itself around you.`;

if (line.length < 1 || line.length > 140) {
  throw new Error(`Pitch must be 1-140 characters, got ${line.length}`);
}
if (/\n/.test(line) || line.trim().length === 0) {
  throw new Error("Pitch must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
