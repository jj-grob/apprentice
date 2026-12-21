// Every check, in one command. Nothing ships until this passes.
//
//   npm i --no-save jsdom@24 pdfjs-dist@3.11.174
//   node scripts/verify.mjs                      build check, lesson checks, smoke tests
//   node scripts/verify.mjs --pdf manual.pdf     also read a real PDF manual end to end
//   node scripts/verify.mjs --compare old.html   also run the smoke tests on another build
//                                                (for example main) to see what changed
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const run = (label, args) => {
  console.log(`\n== ${label}`);
  const r = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
  return r.status === 0;
};
const pdf = arg('--pdf'), cmp = arg('--compare');
const steps = [
  ['index.html is built from src/', ['scripts/build.mjs', '--check']],
  ['lesson checks', ['evals/run.mjs']],
  ['smoke tests on this build', ['tests/smoke.mjs', ...(pdf ? ['--pdf', pdf] : [])]],
];
const results = steps.map(([label, args]) => [label, run(label, args)]);
if (cmp) { console.log('\n(for comparison only, not counted)'); run('smoke tests on ' + cmp, ['tests/smoke.mjs', '--html', cmp]); }
console.log('\n== summary');
for (const [label, ok] of results) console.log(`${ok ? '  ok  ' : '  FAIL'} ${label}`);
process.exit(results.every(([, ok]) => ok) ? 0 : 1);
