import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Swap every adjacent pair of code points on each line; LF ends a
// line, an odd last character stays, empty lines stay empty.
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((n) => n.endsWith(".in"));
const text = readFileSync(join(inDir, name), "utf8");
const swapped = text.split("\n").map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const keep = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = keep;
  }
  return chars.join("");
}).join("\n");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), swapped, "utf8");
// Revision 2026-12-27: re-ran on kit examples, output verified.
