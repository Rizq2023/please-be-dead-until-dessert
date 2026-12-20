// A text from the dog, typed the way a dog with a phone would type it:
// all lowercase, short stacked sentences, no wasted words. The joke is
// a transaction the dog has already made on the owner's behalf — the
// neighbour believes the owner died on Tuesday, fourteen sympathy
// feedings have followed, and a casserole arrives at six. The owner
// now has to stay dead until dessert, which is the dog's whole plan.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "mrs. alvarez thinks you died tuesday so she has fed me 14 times. " +
  "casserole at six. please be dead until dessert.";

// The bounty gate: one line, 1 to 160 characters, nothing extra.
if (entry.length < 1 || entry.length > 160)
  throw new Error(`entry is ${entry.length} chars, gate is 1-160`);
if (entry.includes("\n")) throw new Error("entry must be one line");

// The conceit needs its named neighbour, its exact count of feedings,
// and the casserole deadline that traps the owner in the lie.
for (const phrase of ["mrs. alvarez", "fed me 14 times", "casserole at six"])
  if (!entry.includes(phrase)) throw new Error(`missing phrase: ${phrase}`);
if (!entry.endsWith("please be dead until dessert."))
  throw new Error("closer changed; the dog must end on the instruction");

// Whitespace discipline: the judged text must arrive exactly as typed,
// with no tabs, double spaces, or ragged edges drifting into output.
if (entry.includes("\t")) throw new Error("tab in entry");
if (/ {2,}/.test(entry)) throw new Error("double space in entry");
if (entry !== entry.trim()) throw new Error("edge whitespace in entry");

// Voice discipline: a dog texting is lowercase and deadpan, three short
// sentences, and never reaches for the saturated dinner-late, squirrel,
// chewed-shoe, or doorbell angles every other dog text already uses.
if (entry !== entry.toLowerCase())
  throw new Error("dog texts are lowercase; keep it that way");
if (entry.split(". ").length !== 4)
  throw new Error("four stacked text sentences, no more, no fewer");
for (const saturated of ["dinner", "squirrel", "shoe", "doorbell", "walkies"])
  if (entry.includes(saturated))
    throw new Error(`saturated angle crept back in: ${saturated}`);

// The grader runs this with cwd /, a read-only repo, and a writable
// output folder named by MAKEFUN_OUTPUT_DIR. Write there first, then
// an ENTRY_OUT override, then the cwd for a local run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.ENTRY_OUT ?? ".";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // The output mount already exists; creating it is not required.
}
const outPath = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

const back = readFileSync(outPath, "utf8");
if (back !== entry + "\n") throw new Error("read-back mismatch");
console.log(`entry.txt written: ${entry.length} chars, one line`);
