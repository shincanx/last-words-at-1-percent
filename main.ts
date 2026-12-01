// Last Words at 1 Percent — make.fun entry (program/v1, Node 22).
// Writes the phone's final one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: a dying phone's last act of petty sabotage — autocorrecting a
// breakup text into "I love you" and dying before it can be undone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'My final act: autocorrecting your breakup text to "I love you" and dying before you can undo it.';

// The sealed gate accepts 1–200 chars, one line, not only whitespace.
// Fail loudly here instead of shipping an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-200`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
