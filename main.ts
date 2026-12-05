// Fridge Raid Breakfast: The $5 Student Recipe Contest — make.fun program/v1 entry.
// Competition: u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6 — entries close 2026-12-05 22:00 Taipei.
// Entry: a single line of 128 characters, inside the 1–1000 gate.
//
// Writes the answer text to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader
// mounts that as /output; locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–1000
// characters, so the program refuses to write anything that would fail it:
// it counts the text first and aborts if it is empty or over the cap.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, as one string constant. Nothing is read, nothing is
// fetched, there are no dependencies.
const ANSWER = "經典煎蛋吐司：2 顆蛋、1 片吐司、1 片起司、半顆番茄、200ml 牛奶。1. 蛋打散小火煎 2 分鐘；2. 吐司烤金黃鋪起司融化；3. 番茄切片撒鹽、生菜鋪底；4. 牛奶微波 30 秒。約 18 克蛋白質、280 大卡、1.90 美元，10 分鐘上桌。";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...ANSWER].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1–1000 gate`);
}
if (ANSWER.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ANSWER, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry.
const written = readFileSync(outPath, "utf8");
if (written !== ANSWER) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(ANSWER, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(`wrote ${outPath} (${chars} characters, ${Buffer.byteLength(ANSWER, "utf8")} bytes)`);
