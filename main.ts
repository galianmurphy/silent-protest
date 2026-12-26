// Entry: a houseplant's one-sentence excuse for dying while its
// owner was on holiday. The joke needs three beats in one breath:
// the denial, the neglect it endured, and the cat. Writing it as
// a "silent protest" gives the plant agency instead of making it
// a passive victim, which is where the laugh lives.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const denial = 'I did not die on your holiday';
const protest = 'I staged a silent protest after two weeks of ' +
  '"the rain will handle it"';
const cat = 'and your cat treating me as an all-you-can-eat salad bar';

const line = `${denial}; ${protest} ${cat}.`;

if (line.includes('\n')) throw new Error('must be one sentence, one line');
if ([...line].length > 200) throw new Error('over the 200 character gate');
if ((line.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error('exactly one sentence');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
