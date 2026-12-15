// Runs the lesson checks on every case in evals/cases/ (and evals/local/, if you made one).
// A case is a project exported from Apprentice: Plan > Export plan > Download data (.json).
//
// Usage:
//   node evals/run.mjs                 all cases
//   node evals/run.mjs path/to/x.json  one file
// Exit code is 1 if any "must" check fails, so you can run it before publishing a prompt change.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECKS, checkProject } from './checks.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const dirs = [join(here, 'cases'), join(here, 'local')].filter(existsSync);
const files = process.argv[2] ? [process.argv[2]] : dirs.flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.json')).map((f) => join(d, f)));

let mustFails = 0;
for (const f of files) {
  const raw = JSON.parse(readFileSync(f, 'utf8'));
  const project = raw.project || raw.p || raw;
  if (!project.plan) { console.log(`\n${basename(f)}: no plan in this file, skipped`); continue; }
  const rows = checkProject(project);
  const lessons = new Set(rows.map((r) => r.session)).size;
  const fails = rows.filter((r) => !r.ok);
  const expect = raw.expectFailures || null; // a case can list the failures it is built to trigger
  console.log(`\n${basename(f)}: ${lessons} written lessons, ${rows.length - fails.length} of ${rows.length} checks pass`);
  for (const c of CHECKS) {
    const bad = fails.filter((r) => r.check === c.id);
    const mark = bad.length ? (c.severity === 'must' ? 'FAIL' : 'warn') : ' ok ';
    console.log(`  ${mark}  ${c.id.padEnd(24)} ${bad.length ? 'sessions ' + bad.map((r) => r.session + (r.detail ? ` (${r.detail})` : '')).join(', ') : ''}`);
  }
  if (expect) {
    const got = [...new Set(fails.map((r) => r.check))].sort().join(',');
    const want = [...expect].sort().join(',');
    console.log(got === want ? '  expected failures: matched' : `  expected failures: MISMATCH\n    want ${want}\n    got  ${got}`);
    if (got !== want) mustFails++;
  } else {
    mustFails += fails.filter((r) => r.severity === 'must').length;
  }
}
console.log(mustFails ? `\n${mustFails} must-pass problem(s).` : '\nAll must-pass checks hold.');
process.exit(mustFails ? 1 : 0);
