// The Printer Excuse Open — @kiowayyy
// Writes one excuse line for the moment the printer dies on a deadline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "The printer heard the word \"urgent\", nodded solemnly, and immediately entered witness protection.";

function main(): void {
  const line = LINE.trim();
  // Gate contract: a single non-empty line of 1–160 characters.
  if (line.length < 1 || line.length > 160 || line.includes("\n")) {
    throw new Error(`excuse line violates the 1-160 char single-line gate: ${line.length}`);
  }
  const out = "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, line + "\n", "utf8");
}

main();
