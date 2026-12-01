// The Funniest Gym Excuse — make.fun entry
// Writes a single one-line excuse for skipping the gym today to
// /output/entry.txt. The line is fixed text: the entry is the joke
// itself, so the program's job is to deliver it byte-exact, one line,
// valid UTF-8, within the gate's 1-200 character window.
//
// The excuse is assembled from its two beats — the packed bag, then
// the towel check that becomes the workout — so each half stays
// readable on its own and the payoff lands on the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SETUP = "My gym bag's been packed since Monday.";
const PAYOFF =
  "I open it, check the towel's still there, and call that my warm-up.";

const EXCUSE = `${SETUP} ${PAYOFF}`;

const OUT_PATH = "/output/entry.txt";

function validateExcuse(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`excuse is ${chars} chars, gate needs 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not carry leading or trailing space");
  }
}

function deliver(line: string, outPath: string): void {
  validateExcuse(line);
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the gate counts characters, and the file
  // must hold exactly the one line.
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${outPath}`);
}

deliver(EXCUSE, OUT_PATH);
