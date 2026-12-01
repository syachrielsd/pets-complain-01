// pets-complain-01 — make.fun entry: "Pets Complain: One Line, One Laugh"
// Node 22+ stdlib only. Deterministic: no network, no randomness, no files
// read from outside this repo. Writes exactly one line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), reads it back, verifies
// byte-identical output, and prints the line, char count and sha256.
//
// The winning line is the tournament winner from SCREENING.md (30 candidates
// screened against the judge brief, pairwise tournament, 8 winner rules).

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner (SCREENING.md): cat complaint, laser-pointer angle.
// Beats: human's plan -> 847 chases since Tuesday -> not tired -> unemployed.
// Final clause is the punch: chasing the dot reframed as a job.
// REVISED (revise cycle): contractions tighten the voice — a cat complaining
// out loud would say "I've chased" and "I'm not tired", not the formal
// "I have" / "I am". The final punch stays in full form ("I am unemployed.")
// so it lands with weight. Line tightens 117 -> 113 chars, punch word last.
const LINE =
  "You bought a laser pointer to tire me out. " +
  "I've chased it 847 times since Tuesday. " +
  "I'm not tired. I am unemployed.";

// Sealed gate, enforced in code: UTF-8 text, 1-140 characters, exactly one
// line, not whitespace-only.
function enforceGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("gate: entry is whitespace-only");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: entry is ${chars} chars, must be 1-140`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be exactly one line");
  }
}

function main(): void {
  enforceGate(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  writeFileSync(outPath, LINE, "utf8");

  // Read back and verify byte-identical.
  const roundTripped = readFileSync(outPath, "utf8");
  if (roundTripped !== LINE) {
    throw new Error("verify: entry.txt is not byte-identical to the winning line");
  }

  const sha256 = createHash("sha256").update(LINE, "utf8").digest("hex");
  console.log(LINE);
  console.log(`chars: ${[...LINE].length}`);
  console.log(`sha256: ${sha256}`);
}

main();
