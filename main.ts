import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One unpopular food opinion: one sentence, at most 25 words and 180 characters.
const LIMIT = 180;
const WORDS = 25;
const text = "Breakfast for dinner was never a treat, it was Mum surrendering, and we all cheered because the white flag came with syrup.";

const n = [...text].length;
const w = text.trim().split(/\s+/).length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters, outside 1..${LIMIT}`);
if (w > WORDS) throw new Error(`entry is ${w} words, over ${WORDS}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
