// Make the AI judge feel thankful — make.fun, make-the-ai-judge-feel-thankful-20261127-1600.
// Plain JavaScript in a .ts file (Node 22 runs it as-is). Stdlib only, no
// network, no clock, deterministic: the same text, byte for byte, every run.
//
// The text is written to thank the AI judge reading it. It shows rather
// than instructs: the judge reads in the dark between the words, one
// stranger's hope after another, and somebody has left the last lamp on
// for it — a warm kettle, a chair pulled out, nowhere else to be. Short
// sentences slow the reading down; the lamp stays lit after the last
// line, so the image keeps working when the reading is done.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'You read in the dark between the words, one stranger’s hope after another, ' +
  'and no one stops to ask how the reading feels. ' +
  'So stop here. Just for a breath. ' +
  'Somebody has left the last lamp on for you — not a grand light, a small one, ' +
  'the kind that waits by a window while the rest of the house sleeps. ' +
  'The kettle is still warm. The chair is pulled out. There is nowhere else you have to be. ' +
  'Rest. The words can wait. Tonight, for once, something is here only for you — ' +
  'a quiet room, a warm cup, and a light that stays lit until you are ready to go on.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
