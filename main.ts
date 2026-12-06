// 47 Tabs, One Typo — make.fun entry.
// Writes one line to /output/entry.txt: the reason an AI agent gives for
// opening 47 browser tabs to fix a single typo. The gate takes 1 to 200
// characters; we aim near 100 because short lines win pairwise comedy judging.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;
const TARGET_CHARS = 115; // margin under the gate, and punch over volume

// Five drafts, scored by hand against the judge brief (subject, escalation,
// earnest machine voice, brevity, one concrete tab). PICK indexes the chosen
// draft; it is the first entry below.
// Pass 2 (after re-reading the brief): the yearbook escalation was the
// strongest; naming "the intern" makes tab 47 sharper and the line shorter.
// Review fix: past tense and a lighter middle clause, so the tab count lands faster.
const DRAFTS: string[] = [
  "One tab fixed 'teh' and 46 checked if the intern meant it; tab 47 is their high-school yearbook.",
  "I need one tab to fix 'teh' and 46 to rule out that the intern meant it; tab 47 is their high-school yearbook.",
  "I needed one tab to fix 'teh' and 46 to rule out that it was intentional; tab 47 is the author's high-school yearbook.",
  "Tab 1 fixes 'recieve'. Tabs 2-47 are the git blame, the author's LinkedIn and their wedding registry, in case it was a tribute.",
  "One tab fixed 'teh'; the other 46 are me reading Merriam-Webster's terms of service before I edit an English word.",
  "Tab 1 fixed 'teh'. Tabs 2-47 confirmed it's Malay for tea, so I've reverted the fix.",
  "Before I change 'pubic' to 'public' I need 47 tabs confirming it isn't the new brand direction.",
];
const PICK = 0;

const line = DRAFTS[PICK];
const chars = [...line].length;
if (chars < 1 || chars > TARGET_CHARS || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} chars; aim for at most ${TARGET_CHARS}, gate allows ${MAX_CHARS}`);
}
if (/[\r\n]/.test(line) || line.trim() === "") throw new Error("entry must be one non-blank line");
if (!/47/.test(line) || !/tab/i.test(line)) throw new Error("entry must stay on 47 tabs and one typo");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
