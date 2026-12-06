import { writeFileSync, mkdirSync } from "node:fs";
// Your Job in 2027: The Sharpest Line — one line, prediction/roast about what AI does to my kind of work by 2027. Gate 1-140 chars (resolution criteria, board API). Judge: pairwise, GLM-5.3-flash, 3 Swiss rounds; specific/plausible/funny hit over generic doom.
const entry = "By 2027 AI does my job for 2 cents a day, and still asks me for a reference.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
