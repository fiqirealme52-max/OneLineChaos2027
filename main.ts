import { mkdirSync, writeFileSync } from "node:fs";

// The 2027 Chaos Forecast Open entry: one line forecasting how chaotic the
// 2027 economic crisis will be — a concrete scene, a number, a thing a
// person would say out loud when it happens. The program writes exactly
// this line to /output/entry.txt (1-140 chars, UTF-8).
const TEXT =
  "By March 2027 the checkout line wraps around the store, eggs cost $12 a dozen, and a man in a suit asks if they take IOUs.";

// The gate requires 1-140 characters of non-whitespace UTF-8 text on a
// single line (no newline inside the entry).
if (TEXT.length < 1 || TEXT.length > 140 || !TEXT.trim() || TEXT.includes("\n")) {
  throw new Error("entry must be 1-140 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
