// Pass/fail checks for Apprentice lessons.
// Each check looks at one written lesson and answers yes or no. None of them use AI:
// they are rules code can test, so a prompt change that breaks one shows up right away.
// Read the failures before you change a prompt. Most problems show up in a handful of lessons.

// Device and software control names, the way the app finds them to show as keys.
// Keep in step with src/js/10-device-keys.js.
const NOTKEY = new Set(['BPM', 'MPC', 'USB', 'MIDI', 'DAW', 'AI', 'PDF', 'OK', 'TV', 'US', 'UK', 'EU', 'DJ', 'CD', 'SD', 'PC', 'LED', 'LCD', 'AM', 'PM', 'ID', 'URL', 'MP3', 'WAV', 'AIFF', 'HZ', 'KHZ', 'DB', 'ADSR', 'LFO', 'VST', 'AU', 'AKAI', 'NYC', 'FAQ', 'TBD', 'ASAP',
  'NOT', 'NO', 'DO', 'DON', 'ALL', 'ONLY', 'NEVER', 'ALWAYS', 'AND', 'OR', 'THE', 'IS', 'IT', 'YOU', 'NOTE', 'TIP', 'IMPORTANT', 'WARNING']);
export function controlNames(text) {
  const out = new Set();
  String(text || '').replace(/(^|[\s(/])([A-Z][A-Z0-9-]*[A-Z0-9](?: [A-Z][A-Z0-9-]*[A-Z0-9])*)(?=$|[\s).,;:!?/])/g, (m, a, w) => {
    if (!w.split(' ').some((x) => NOTKEY.has(x)) && !/^[KBQF]\d{1,2}$/.test(w)) out.add(w);
    return m;
  });
  return [...out];
}

const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;
// text of an uploaded file, carried in an exported plan as p.src[materialId]
const srcText = (p, m) => ((p.src || {})[m.id] || []).map((x) => x.x || '').join(' ');
const lessonText = (d) => [
  ...(d.lesson.points || []), ...((d.lesson.example && d.lesson.example.steps) || []), d.lesson.notice,
  d.practice.task, ...(d.practice.steps || []), d.practice.doneWhen, d.try ? d.try.task : '',
].join(' \n ');

// Each check: id, what it means, and test(session, detail, project) -> true when it passes.
// "severity" is how much a failure matters to the learner: "must" or "should".
export const CHECKS = [
  { id: 'opens-right', severity: 'must', rule: 'Session 1 opens with a first try; every later session opens with 2 to 4 recall questions.',
    test: (s, d) => s.n === 1 ? !!(d.try && words(d.try.task) >= 6) : !!(d.recall && d.recall.questions.length >= 2 && d.recall.questions.length <= 4) },
  { id: 'recall-are-questions', severity: 'should', rule: 'Recall items are real questions or tasks, not statements.',
    test: (s, d) => !d.recall || d.recall.questions.map((q) => q.replace(/\s*\([^)]*\)\s*$/, '')).every((q) => /\?["'”’)\]]*\s*$|^(say|play|set|name|write|show|build|record|without|try|tap|turn|count|describe|explain|list|demonstrate|sketch|draw|hum|sing)\b/i.test(q.trim())) },
  { id: 'teaches-3-to-5-points', severity: 'must', rule: 'The lesson teaches 3 to 5 key points.',
    test: (s, d) => d.lesson.points.length >= 3 && d.lesson.points.length <= 5 },
  { id: 'points-are-specific', severity: 'should', rule: 'Each key point is at least 8 words, so it carries a specific, not a slogan.',
    test: (s, d) => d.lesson.points.every((p) => words(p) >= 8) },
  { id: 'teaches-not-sends', severity: 'must', rule: 'The lesson teaches on the page; no point just sends the learner to a video or book.',
    test: (s, d) => !d.lesson.points.some((p) => /^(watch|read|go to|see|open|check)\b[^.]{0,60}\b(video|tutorial|chapter|book|manual|guide|page|playlist|course|lesson)/i.test(p.trim())) },
  { id: 'worked-example', severity: 'must', rule: 'There is a worked example with at least 3 steps.',
    test: (s, d) => !!(d.lesson.example && d.lesson.example.steps.length >= 3) },
  { id: 'first-session-light', severity: 'should', rule: 'Session 1 has at most 3 key points and at most 5 example steps.',
    test: (s, d) => s.n !== 1 || (d.lesson.points.length <= 3 && (!d.lesson.example || d.lesson.example.steps.length <= 5)) },
  { id: 'practice-has-finish-line', severity: 'must', rule: 'Practice has a task, at least 2 steps and a "done when".',
    test: (s, d) => words(d.practice.task) >= 4 && d.practice.steps.length >= 2 && words(d.practice.doneWhen) >= 4 },
  { id: 'self-check', severity: 'must', rule: 'Check your work has at least 2 questions.',
    test: (s, d) => d.check.questions.length >= 2 },
  { id: 'fits-the-time', severity: 'must', rule: 'The parts add up to between 15 and 60 minutes.',
    test: (s, d) => { const t = [d.try || d.recall, d.lesson, d.practice, d.check].reduce((a, p) => a + (p ? +p.minutes || 0 : 0), 0); return t >= 15 && t <= 60; } },
  { id: 'why-has-research', severity: 'should', rule: '"Why this works" names a principle and a research finding.',
    test: (s, d) => !!(d.why && d.why.principle && words(d.why.research) >= 8) },
  { id: 'links-are-safe', severity: 'must', rule: 'Every "go further" link is https.',
    test: (s, d) => (d.deeper || []).every((x) => !x.url || /^https:\/\//.test(x.url)) },
  { id: 'says-its-source', severity: 'should', rule: 'The lesson says where it came from: a source in the materials, or general knowledge.',
    test: (s, d) => !!(d.lesson.general || words(d.lesson.source) >= 2) },
  { id: 'controls-in-materials', severity: 'should', rule: 'Every control name the lesson uses appears in the learner\'s materials (when they pasted text or uploaded a file).',
    test: (s, d, p) => {
      const pasted = (p.materials || []).reduce((a, m) => a + (m.text || '').length + srcText(p, m).length, 0);
      if (pasted < 300) return true;
      const txt = (p.materials || []).map((m) => `${m.text || ''} ${srcText(p, m)} ${m.note || ''} ${m.title}`).join(' ').toUpperCase();
      return controlNames(lessonText(d)).every((w) => txt.includes(w));
    },
    detail: (s, d, p) => { const txt = (p.materials || []).map((m) => `${m.text || ''} ${srcText(p, m)} ${m.note || ''} ${m.title}`).join(' ').toUpperCase(); return controlNames(lessonText(d)).filter((w) => !txt.includes(w)).join(', '); } },
];

export function checkProject(project) {
  const rows = [];
  for (const s of project.plan.sessions) {
    const d = s.detail;
    if (!d || d.v !== 2) continue;
    for (const c of CHECKS) {
      let ok = false;
      try { ok = !!c.test(s, d, project); } catch { ok = false; }
      rows.push({ session: s.n, title: s.title, check: c.id, severity: c.severity, ok, detail: !ok && c.detail ? c.detail(s, d, project) : '' });
    }
  }
  return rows;
}
