// SPDX-License-Identifier: MIT
// The Dev Productivity One-Liner Contest — entry program.
// Writes a single original one-liner about developer productivity to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We renamed the daily standup to a quick sync, which is how a 15-minute meeting learned to run an hour.";

function main(): void {
  const line = LINE;

  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\n\r\t]/.test(line)) {
    throw new Error("entry must be a single line with no newline or tab");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
