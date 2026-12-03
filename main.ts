// Fastest Top-10 Most Frequent Lines for make.fun (Node 22, standard library only).
//
// Reads the whole text from stdin as raw bytes and prints the 10 most frequent
// lines with their counts, one per line: `count line`. Lines split on byte \n
// (LF). A trailing \n creates no extra empty line; empty input has no lines.
// Empty lines are ignored and do not count. Lines compare byte-for-byte
// (case-sensitive, whitespace significant, \r is part of the line). Output is
// sorted by count descending, ties by line in byte order ascending.
//
// Speed: one latin1 decode (one char per byte, so every byte round-trips
// exactly), one native split, one Map pass, one sort. No per-line regex, no
// per-line Buffer allocation: the latin1 string is the map key and is written
// back as latin1, which reproduces the original bytes exactly.
import { readFileSync } from "node:fs";

const buf = readFileSync(0);
const str = buf.toString("latin1");
const parts = str.split("\n");
// A trailing \n means no extra empty line after it; drop that phantom part.
// (Any other empty part is an ignored empty line and is skipped below anyway.)
if (str.length > 0 && str.charCodeAt(str.length - 1) === 10) parts.pop();

const counts = new Map<string, number>();
for (const line of parts) {
  if (line.length === 0) continue;
  counts.set(line, (counts.get(line) ?? 0) + 1);
}

// latin1 chars are code units 0-255, so JS string order is byte order.
const top = [...counts.entries()]
  .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  .slice(0, 10);

process.stdout.write(
  Buffer.from(top.map(([line, c]) => `${c} ${line}\n`).join(""), "latin1"),
);
