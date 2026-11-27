// main.ts — the program the harness runs: `node /bot/main.ts` (node22).
// It writes one text to /output/entry.txt: a one-line review of Monday,
// under 200 characters, a single line, no title, no explanation.
// Outside a container MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The review, revised: cut the clock-times from the meeting joke — they
// added words without adding laugh — and tightened the printer clause,
// so the turn lands sooner. Same three concrete details, same ending.
const ENTRY =
  'Monday: 4,000 unread emails, a meeting to plan the next meeting, and a printer that jams only when the deadline is real. One star, would not relive.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
