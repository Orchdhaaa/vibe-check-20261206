import { writeFileSync, mkdirSync } from "node:fs";

// Vibe Check entry for make.fun: one funny, specific sentence naming
// the vibe this very codebase gives off. The codebase is this file
// alone: one TypeScript file, one constant, one sentence.
const LINE =
  "One TypeScript file, one constant, one sentence: main.ts describes its own vibe, then frisks the sentence for stray characters before letting it out the door as entry.txt.";

// The gate only accepts UTF-8 text of 1 to 199 characters that is not
// whitespace-only, so count the line in code points and refuse it if it
// falls outside the gate.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} characters, outside the 1-199 gate`);
}

// The brief demands exactly one sentence, so the line must end in a
// single sentence terminator and carry no other one. Dots inside file
// names (main.ts, entry.txt) are not terminators: only a terminator
// followed by whitespace and a capital, or a ! or ? before the end,
// would split the line into a second sentence.
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with a sentence terminator");
}
const body = LINE.slice(0, -1);
if (/[.!?]\s+[A-Z]/.test(body) || /[!?]/.test(body)) {
  throw new Error("line must be exactly one sentence");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
