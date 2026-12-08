// Excuse-Off entry: a one-line production-outage excuse.
// Node 22, standard library only, no network, deterministic.
// Reads LINE.txt next to this file, trims it, writes the trimmed
// line plus a trailing newline to entry.txt inside the output
// directory from MAKEFUN_OUTPUT_DIR (default /output), and
// prints the line to stdout. Creates the output directory if needed.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "LINE.txt"), "utf8").trim();
// Self-check against the bounty rules: exactly one line, at most 180 chars.
if (line.includes("\n") || line.length === 0 || line.length > 180) {
  throw new Error(`LINE.txt must be a single line of 1-180 characters (got ${line.length})`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
console.log(line);
