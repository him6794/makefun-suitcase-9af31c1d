// Entry for make.fun's u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d.
// Writes one deadpan line spoken by a suitcase right after a trip to /output/entry.txt.
// Second pass: tightened from a three-clause list into a sharper deadpan
// punchline ("until I become furniture") with a specific zipper/laundry/mug grievance.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE =
  'My zipper held damp laundry and a fragile mug at full tension, and your thank-you is stepping over me by the door until I become furniture.';

if (LINE.trim().length < 1 || LINE.length > 160 || /[\r\n]/.test(LINE)) {
  throw new Error(`invalid line length=${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
