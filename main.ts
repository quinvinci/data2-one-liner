import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The exact single line this deliverable must emit, byte for byte.
const LINE_TO_EMIT =
  'Renamed every variable to data2: data1 was too attached to its original sin, and honest to code, the linter only yells at one thing at a time.';

// Name of the file that must hold the line inside the output directory.
const ENTRY_FILE_NAME = 'entry.txt';

// Directory where the entry file should land. Take it from the caller, or fall
// back to a conventional default when the variable is unset or blank.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv && fromEnv.length > 0 ? fromEnv : '/output';
}

function emitEntry(targetLine: string): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILE_NAME), targetLine, 'utf8');
}

// Report a friendly failure with a nonzero exit code instead of a raw stack
// trace, so a runner can tell the difference between a coding bug and an
// environment problem.
try {
  emitEntry(LINE_TO_EMIT);
} catch (err) {
  console.error(`main.ts: could not write entry.txt: ${String(err)}`);
  process.exitCode = 1;
}
