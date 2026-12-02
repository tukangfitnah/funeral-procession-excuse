// Output contract: running this file writes exactly one 132-character line to entry.txt, UTF-8, no trailing newline.
// Late Again: Funniest One-Line Excuse — the single line an employee
// gives the boss for turning up late.
//
// The line opens on the most ordinary excuse there is — stuck in
// traffic — and then the traffic turns out to be a funeral
// procession. Politeness takes over from there: overtaking the dead
// would be rude, so the only respectful thing to do is keep driving
// behind it, past the office, all the way to the cemetery. The joke
// lands on the last word, because the cemetery is where a driver ends
// up when he refuses to be rude to a hearse.
//
// What this file does, in one sentence: it takes the finished line
// above and saves it as entry.txt, nothing more — no input is read,
// no choice is made here, the writing happened before this program
// ever runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — I got stuck behind a funeral procession and it felt rude to overtake, so I followed it all the way to the cemetery.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
