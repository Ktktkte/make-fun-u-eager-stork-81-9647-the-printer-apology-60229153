import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Printer Apology — one-line apology from an office printer, 118 chars.
// Output contract: write entry.txt ONLY to $MAKEFUN_OUTPUT_DIR.
// The grader runs with /bot read-only, so this program never writes
// into its own directory — only into the output directory.
//
// Joke shape: genuine apology up front, then the printer's real grievances
// (jam on the penultimate page, tissue-thin paper, a stray staple, daily
// shouting), and the punch lands last — the printer is the one owed an
// apology. Short enough (118/120) that the tie-break on bytes stays tight.
const ENTRY =
  "Sorry I jammed on page 47 of 48. Fed tissue paper, a stray staple, shouted at daily — honestly, I deserve the apology.";

// Gate mirror: the sealed scorer accepts UTF-8 text of 1-120 characters,
// not only white space. Fail loudly here instead of shipping an invalid file.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
