// Smoke tests: run the real page in a simulated browser with a stand-in for Claude,
// and check the flows that matter end to end. Run before every release.
//
//   npm i --no-save jsdom@24 pdfjs-dist@3.11.174
//   node tests/smoke.mjs                      test index.html
//   node tests/smoke.mjs --html old.html      test another build (for example main) to compare
//   node tests/smoke.mjs --pdf manual.pdf     also test reading a real PDF manual
//
// The stand-in for Claude streams its answer slowly, or stalls, so time limits are tested too.
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const htmlPath = arg('--html') || join(root, 'index.html');
const pdfPath = arg('--pdf');
const HTML = readFileSync(htmlPath, 'utf8');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let pdfjs = null;
if (pdfPath) pdfjs = (await import('pdfjs-dist/legacy/build/pdf.js')).default;

const answers = { learn: 'Korg EMX-1 groovebox', why: 'make demos', ability: 'compose songs with a microKorg over MIDI', deadline: '2027-02-19', examples: 'The Postal Service', floor: 'sequence songs', great: 'play ideas from my head', prior: 'basics', time: '3 hours a week', weeklyMinutes: 180, schedule: 'Tuesday and Friday evenings', materials: 'manual', sticks: 'last' };
const seed = (materials) => ({ status: 'materials', current: 9, answers, chat: [], materials, gaps: [], plan: null, done: {}, stuck: [], talk: [] });

/* stand-in for Claude: answers by prompt type, streaming for `dur` ms; `hang` never answers */
function fakeClaude(o) {
  const prompts = [];
  const reply = (p) => {
    if (p.includes('running a short intake')) return { reply: 'Next question.', answers: {}, current: 5, complete: false };
    if (p.includes("You sort a learner's materials")) {
      const m = /Items already listed: (\[.*?\])\n/.exec(p); const items = m ? JSON.parse(m[1]) : [];
      const n = /New item to add: (\{.*?\})\n/.exec(p); if (n) items.push(JSON.parse(n[1]));
      return { items: items.map((i) => ({ ...i, slot: i.slot || 'reference' })), gaps: [] };
    }
    if (p.includes('You plan a learning project')) return { title: 'EMX-1 songs', goal: 'Compose songs by Feb 19', deadline: '2027-02-19', skills: [{ id: 's1', name: 'Patterns', area: 'foundation', note: '', after: [] }, { id: 's2', name: 'MIDI sync', area: 'core', note: '', after: ['s1'] }],
      sessions: [{ n: 1, date: '2026-12-22', minutes: 25, title: 'Play and pick patterns', objective: 'You can choose a pattern and set the tempo', skills: ['s1'] }, { n: 2, date: '2026-12-25', minutes: 25, title: 'Mute and solo parts', objective: 'You can mute and solo parts', skills: ['s1'] }, { n: 3, date: '2026-12-29', minutes: 30, title: 'MIDI clock sync with the microKorg', objective: 'You can sync the EMX-1 as MIDI clock master to an external synth', skills: ['s2'] }] };
    const ns = /sessions ([\d, ]+)\. These principles/.exec(p);
    if (p.includes('Write the full lessons')) return { sessions: ns[1].split(',').map((x) => +x.trim()).map(lesson) };
    if (p.includes('You are a review panel')) { const l = /Lessons: (\[.*\])\nThe learner/.exec(p); return { sessions: l ? JSON.parse(l[1]) : [], changes: ['none'] }; }
    return { reply: 'ok' };
  };
  const lesson = (n) => ({ n, detail: { ...(n === 1 ? { try: { minutes: 4, task: 'Try it' } } : { recall: { minutes: 4, questions: ['What did you do last time?'] } }), lesson: { minutes: 8, title: 'Lesson ' + n, points: ['Point one', 'Point two', 'Point three'], example: { title: 'Example', steps: ['Step one', 'Step two'] }, notice: '', general: true, source: '' }, practice: { minutes: 10, task: 'Practice', steps: ['Do it'], doneWhen: 'It plays' }, check: { minutes: 3, against: 'The Postal Service', questions: ['Does it groove?'] }, deeper: [], why: { principle: '', text: 'Because.', research: '' } } });
  const sample = (prompt, opts = {}) => {
    prompts.push(prompt);
    if (o.hang) return new Promise((_, rej) => opts.signal && opts.signal.addEventListener('abort', () => rej({ message: 'aborted' })));
    return new Promise((res, rej) => {
      let t = 0; const iv = setInterval(() => { t += o.tick; if (opts.onText) opts.onText({ text: '...', delta: '.' }); if (t >= o.dur) { clearInterval(iv); res({ text: JSON.stringify(reply(prompt)) }); } }, o.tick);
      if (opts.signal) opts.signal.addEventListener('abort', () => { clearInterval(iv); rej({ message: 'aborted' }); });
    });
  };
  return { prompts, sample };
}

async function page(o) {
  const fc = fakeClaude(o);
  const dom = new JSDOM(HTML, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://apprentice.test/', beforeParse(w) {
    w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {}; w.HTMLElement.prototype.focus = () => {};
    w.APPRENTICE_STALL_MS = o.stall || 0;
    w.claude = { use: async (n) => (n === 'sample' ? fc.sample : n === 'downloads' && o.downloads ? { save: async (f) => { o.downloads.push(f); } } : null) };
    if (o.state) w.localStorage.setItem('lp.project', JSON.stringify(o.state));
    if (pdfjs) w.pdfjsLib = pdfjs;
    w.File.prototype.text = function () { return new Promise((r) => { const f = new w.FileReader(); f.onload = () => r(f.result); f.readAsText(this); }); };
    w.File.prototype.arrayBuffer = function () { return new Promise((r) => { const f = new w.FileReader(); f.onload = () => r(Uint8Array.from(new w.Uint8Array(f.result)).buffer); f.readAsArrayBuffer(this); }); };
    w.addEventListener('error', (e) => errors.push(String(e.message)));
  } });
  const errors = []; const w = dom.window;
  await wait(400);
  return { w, $: (s) => w.document.querySelector(s), fc, errors, saved: () => JSON.parse(w.localStorage.getItem('lp.project') || 'null') };
}

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok }); console.log(`${ok ? '  ok  ' : '  FAIL'} ${name}${detail ? '  (' + detail + ')' : ''}`); };
const until = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await wait(50); } return false; };

console.log(`\nSmoke tests on ${htmlPath}\n`);

// 1. A long plan build that keeps streaming must finish, even though it runs longer than the stall limit.
{
  const pg = await page({ state: seed([]), dur: 1500, tick: 100, stall: 500 });
  pg.$('#build').click();
  const done = await until(() => pg.saved() && pg.saved().status === 'active', 20000);
  check('long plan build that keeps streaming finishes', done, done ? `${pg.fc.prompts.length} calls` : 'status ' + (pg.saved() || {}).status);
}

// 2. A call that stalls must end with a clear message and leave the page usable.
{
  const pg = await page({ state: seed([]), hang: true, stall: 800 });
  pg.$('#build').click();
  const told = await until(() => [...pg.w.document.querySelectorAll('.bmsg')].some((e) => /stopped responding/i.test(e.textContent)), 4000);
  check('stalled build shows "stopped responding"', told);
  await wait(200); check('build button usable again after a stall', !pg.$('#build').disabled);
}

// 3. Intake: a failed send says why, right under the chat.
{
  const st = { status: 'intake', current: 4, answers: {}, chat: [{ r: 'mentor', t: 'Q4?' }], materials: [], gaps: [], plan: null, done: {}, stuck: [], talk: [] };
  const pg = await page({ state: st, hang: true, stall: 600 });
  pg.$('#start') && pg.$('#start').click(); await wait(100);
  pg.$('#iin').value = 'Handsome Furs'; pg.$('#iform').dispatchEvent(new pg.w.Event('submit', { cancelable: true }));
  const shown = await until(() => /Not sent:/.test(pg.$('#ichat').textContent), 3000);
  check('failed intake send shows "Not sent" with the reason', shown);
  check('failed intake send puts the text back in the box', pg.$('#iin').value === 'Handsome Furs');
}

// 4. Several files and videos at once, then a plan build that teaches from the right pages.
{
  const pg = await page({ state: seed([]), dur: 50, tick: 10, stall: 2000 });
  pg.w.location.hash = '#materials'; await wait(100);
  const files = [new pg.w.File(['# Notes\nTap tempo with the TAP key, pressed twice in time.\n\n# Muting\nHold PART MUTE and press a part key.'], 'my notes.md', { type: 'text/markdown' }),
    new pg.w.File(['Week 1: patterns and tempo. Week 2: muting. Week 3: MIDI clock sync with the microKorg.'], 'old plan.txt', { type: 'text/plain' })];
  if (pdfjs) files.push(new pg.w.File([pg.w.Uint8Array.from(readFileSync(pdfPath))], 'manual.pdf', { type: 'application/pdf' }));
  Object.defineProperty(pg.$('#mfile'), 'files', { value: files, configurable: true }); pg.$('#mfile').dispatchEvent(new pg.w.Event('change'));
  check('file list shows every chosen file', pg.w.document.querySelectorAll('#fqueue li').length === files.length, `${pg.w.document.querySelectorAll('#fqueue li').length} listed`);
  pg.$('#fadd').click();
  const added = await until(() => /Added \d+ files?/.test(pg.$('#fmsg').textContent), 30000);
  // add videos right away, while nothing else is pending, and also once while busy below
  check(`all ${files.length} files added`, added && (pg.saved().materials || []).filter((m) => m.file).length === files.length, pg.$('#fmsg').textContent.slice(0, 120));
  pg.$('#vplus').click(); pg.$('#vplus').click();
  const ins = pg.w.document.querySelectorAll('#vrows input');
  ins[0].value = 'Sequencing tutorial'; ins[0].dispatchEvent(new pg.w.Event('input', { bubbles: true }));
  ins[2].value = 'FX tutorial'; ins[2].dispatchEvent(new pg.w.Event('input', { bubbles: true }));
  pg.$('#vadd').click();
  const vids = await until(() => (pg.saved().materials || []).filter((m) => /tutorial/.test(m.title)).length === 2, 5000);
  check('two videos added in one go', vids, pg.$('#fmsg').textContent.slice(0,100) + ' | ' + (pg.saved().materials||[]).map((m) => m.title).join(', '));
  pg.fc.prompts.length = 0; pg.$('#build').click();
  const built = await until(() => pg.saved() && pg.saved().status === 'active', 20000);
  check('plan builds with uploaded files', built);
  const lessonP = pg.fc.prompts.find((p) => p.includes('Write the full lessons')) || '';
  check('lesson prompt includes text from uploaded notes', lessonP.includes('PART MUTE') || lessonP.includes('TAP key'));
  if (pdfjs) {
    check('lesson prompt includes MIDI pages for the MIDI session', /\[p\.(79|8[0-4])\]/.test(lessonP), (lessonP.match(/\[p\.\d+\]/g) || []).slice(0, 12).join(' '));
    const outlineP = pg.fc.prompts.find((p) => p.includes('You plan a learning project')) || '';
    check('plan prompt lists the manual\'s sections', /Synchronizing playback with an external MIDI device/.test(outlineP));
  }
  check('no page errors', !pg.errors.length, pg.errors.join(' | '));
}

// 5. Switching plans: export with uploaded files, load another plan (backs up the current one first),
//    then load the first plan back on a fresh device and get the uploaded file text back.
{
  const saves = [];
  const pg = await page({ state: seed([]), dur: 30, tick: 10, stall: 2000, downloads: saves });
  pg.w.location.hash = '#materials'; await wait(100);
  Object.defineProperty(pg.$('#mfile'), 'files', { value: [new pg.w.File(['# Muting\nHold PART MUTE and press a part key to mute it on the EMX-1.'], 'my notes.md', { type: 'text/markdown' })], configurable: true });
  pg.$('#mfile').dispatchEvent(new pg.w.Event('change')); pg.$('#fadd').click();
  await until(() => /Added 1 file/.test(pg.$('#fmsg').textContent), 5000);
  pg.$('#build').click(); await until(() => pg.saved() && pg.saved().status === 'active', 10000);
  pg.w.location.hash = '#plan'; await wait(300);
  const shown = await until(() => pg.$('#exjson') && !pg.$('#exjson').hidden, 3000);
  pg.$('#exjson').click(); await until(() => saves.length === 1, 3000);
  const A = saves[0] ? JSON.parse(saves[0].data) : null;
  const noteId = A && A.project.materials.find((m) => m.file).id;
  check('export includes uploaded file text', shown && !!A && JSON.stringify(A.project.src[noteId] || '').includes('PART MUTE'));
  const B = JSON.parse(JSON.stringify(A)); B.project.plan.title = 'MPC Sample plan'; B.project.materials = [{ id: 'mpc1', title: 'MPC manual', slot: 'reference', note: '', text: 'MPC pads' }]; delete B.project.src;
  const load = async (obj) => {
    Object.defineProperty(pg.$('#exfile'), 'files', { value: [new pg.w.File([JSON.stringify(obj)], 'plan.json', { type: 'application/json' })], configurable: true });
    pg.$('#exfile').dispatchEvent(new pg.w.Event('change')); await until(() => pg.$('#exconfirm'), 3000); pg.$('#exconfirm').click(); await wait(600);
  };
  await load(B);
  check('loading another plan downloads a backup of the current one first', saves.some((f) => /-backup-/.test(f.filename) && f.data.includes('PART MUTE')), saves.map((f) => f.filename).join(', '));
  check('the other plan is now loaded', (pg.saved().plan || {}).title === 'MPC Sample plan');
  for (const k of Object.keys(pg.w.localStorage)) if (k.startsWith('lp.src.')) pg.w.localStorage.removeItem(k); // fresh device: no file text stored
  pg.w.location.hash = '#plan'; await wait(300);
  await load(A);
  check('switching back restores the plan', (pg.saved().plan || {}).title === A.project.plan.title);
  check('switching back restores uploaded file text', (pg.w.localStorage.getItem('lp.src.' + noteId) || '').includes('PART MUTE'));
}

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed} of ${results.length} passed.`);
process.exit(failed ? 1 : 0);
