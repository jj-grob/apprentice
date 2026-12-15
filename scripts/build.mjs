// Builds the single-file index.html that runs as a Claude artifact.
// The source lives in src/ as separate CSS and JS files. This script inlines them
// in order, so the published page is still one self-contained file with no outside requests.
// It also writes PROMPTS.md: every prompt Apprentice sends to the model, in one place.
//
// Usage:
//   node scripts/build.mjs          build index.html and PROMPTS.md
//   node scripts/build.mjs --check  exit 1 if index.html doesn't match src/
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const read = (p) => readFileSync(p, 'utf8');

const html = read(join(src, 'index.html')).replace(/<!--include:([\w./-]+)-->/g, (_, p) => read(join(src, p)));

if (process.argv.includes('--check')) {
  const same = read(join(root, 'index.html')) === html;
  console.log(same ? 'index.html matches src/' : 'index.html is out of date: run node scripts/build.mjs');
  process.exit(same ? 0 : 1);
}
writeFileSync(join(root, 'index.html'), html);

// PROMPTS.md
const js = html.slice(html.indexOf('<script>'), html.lastIndexOf('</script>'));
const fn = (start) => {
  const i = js.indexOf(start);
  return i < 0 ? null : js.slice(i, js.indexOf('\n}\n', i) + 2); // a top-level function ends at a line that is just "}"
};
const constant = (start) => {
  const i = js.indexOf(start);
  if (i < 0) return null;
  const tick = js.indexOf('`', i);
  const semi = js.indexOf(';\n', i);
  return tick >= 0 && tick < semi ? js.slice(i, js.indexOf('`;', tick + 1) + 2) : js.slice(i, semi + 1);
};
const blocks = [
  ['The learning-science rules every prompt includes (PANEL is built from this list)', () => { const i = js.indexOf('const PRINCIPLES='); return i < 0 ? null : js.slice(i, js.indexOf('];\n', i) + 2) + '\n' + js.slice(js.indexOf('const PANEL='), js.indexOf('\n', js.indexOf('const PANEL='))); }],
  ['House style for everything the mentor writes', () => constant('const STYLE=')],
  ['Intake: the eight questions', () => fn('function intakePrompt')],
  ["Sorting the learner's materials", () => fn('function sortPrompt')],
  ['Planning the sessions', () => fn('function outlinePrompt')],
  ['Writing the lessons', () => fn('function lessonPrompt')],
  ['The review panel pass', () => fn('function reviewPrompt')],
  ['Stuck? help ladder', () => fn('function stuckPrompt')],
  ['Mentor chat', () => fn('async function sendTalk')],
];
let md = '# Prompts\n\nEvery prompt Apprentice sends to the model, pulled from the source by `scripts/build.mjs`. Don\'t edit this file: edit `src/js/` and rebuild.\n';
for (const [title, get] of blocks) {
  const body = get();
  if (body) md += `\n## ${title}\n\n\`\`\`js\n${body.trim()}\n\`\`\`\n`;
}
writeFileSync(join(root, 'PROMPTS.md'), md);
console.log(`Built index.html (${Math.round(html.length / 1024)} KB) and PROMPTS.md`);
