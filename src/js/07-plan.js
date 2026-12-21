/* plan: outline, then lessons, then panel review */
function outlinePrompt(){
  const S=sizing();
  return `You plan a learning project. Today is ${today()}. These principles come from leading learning researchers and practitioners. Treat them as hard rules:
${PANEL}
Learner: ${JSON.stringify(P.answers)}
Materials (titles, and the sections of any uploaded file): ${JSON.stringify(P.materials.map(m=>({title:m.title,slot:m.slot,note:m.note,...(m.file?{contents:(m.file.secs||[]).slice(0,80).map(s=>s.f?`${s.t} (pp. ${s.f}-${s.e})`:s.t)}:{})})))}
When a file's contents are listed, cover the parts of it the learner's goal needs, in a sensible order.
Time: about ${S.W} minutes a week, so about ${S.per} sessions a week. Sessions 1 to 4 are ${S.early[0]} to ${S.early[1]} minutes. Later sessions are ${S.later[0]} to ${S.later[1]} minutes. Never longer than ${S.max}. More time means more sessions, not longer ones, but only on the days and times the learner named: one session per practice day, and two on the same day only if the learner named two times at least 3 hours apart. If their weekly time is more than fits, do not add sessions; the extra time is optional free play.
Build:
1. A skill map: 5 to 10 skills in areas foundation, core and applied, each with the ids it depends on. Start from what the learner already knows.
2. Every session from today to the deadline (6 weeks if none), at most 40, on the days and times they named. Each session has one clear objective starting with "You can", and the skill ids it works on. Bring skills back after growing gaps, and mix skills once the basics are in place. Move from beginner to their floor first, then toward their great result.
${STYLE}
Return JSON only: {"title":"2 to 4 words","goal":"one sentence: ability and date","deadline":"YYYY-MM-DD","skills":[{"id":"s1","name":"","area":"foundation|core|applied","note":"","after":[]}],"sessions":[{"n":1,"date":"YYYY-MM-DD","minutes":25,"title":"","objective":"You can ...","skills":["s1"]}]}`;
}
const SHAPE=`{"sessions":[{"n":1,"detail":{"try":{"minutes":4,"task":""},"recall":{"minutes":4,"questions":[""]},"lesson":{"minutes":8,"title":"","points":[""],"example":{"title":"","steps":[""]},"notice":"","general":true,"source":""},"practice":{"minutes":10,"task":"","steps":[""],"doneWhen":""},"check":{"minutes":4,"against":"","questions":[""]},"deeper":[{"material":"","where":"","url":"","adds":""}],"why":{"principle":"","text":"","research":""}}}]}`;
function lessonPrompt(ns){
  const pl=P.plan;
  return `You are Apprentice, a mentor who teaches. Write the full lessons for sessions ${ns.join(', ')}. These principles come from leading learning researchers and practitioners. Treat them as hard rules:
${PANEL}
Learner: ${JSON.stringify(P.answers)}
Plan: ${JSON.stringify({goal:pl.goal,skills:pl.skills,sessions:pl.sessions.map(s=>({n:s.n,title:s.title,objective:s.objective,minutes:s.minutes,skills:s.skills}))})}
Sessions done, with the learner's notes on what was hard: ${JSON.stringify(P.done)}
Things the learner got stuck on: ${JSON.stringify((P.stuck||[]).slice(-10).map(x=>({session:x.n,part:x.part,said:x.q,recall:x.recallQ})))}. Bring each one back as a recall question in the next session you write, and slow down on it in practice.
Materials. "excerpts" are the parts of the learner's pasted text and uploaded files that best match these sessions. In uploaded PDFs each page starts with a tag like [p.83]. "contents" lists every section of an uploaded file: ${matText(24000,ns.map(n=>{const s=pl.sessions.find(x=>x.n===n);return s?[s.title,s.objective,...(s.skills||[]).map(id=>(pl.skills.find(k=>k.id===id)||{}).name||'')].join(' '):''}).join(' '))}
How to write each lesson:
- Teach it yourself. The lesson holds the real content: 3 to 5 key points, each one or two sentences with specifics (names of controls, steps, numbers, terms), and a worked example done step by step. Never make "watch this video" or "read this chapter" the lesson.
- When the excerpts cover the topic, teach from them and say where in "source" (material title plus page, section or timestamp). For a PDF, use the page numbers from its [p.N] tags. Only cite pages you were given. When it doesn't, teach from general knowledge and set "general": true. Never invent quotes, page numbers or timestamps.
- Never guess the names of buttons, menus or screens on a specific device or program. Use a name only if it appears in the learner's pasted text or you are certain of it for that exact model. Otherwise describe the control by what it does and tell the learner which word to search for in their manual.
- One main idea per lesson. Beginners get smaller steps and a full worked example. Later lessons give less hand-holding.
- Session 1 is the learner's first contact with the subject, so keep it light: at most 3 key points and a worked example of at most 5 steps.
- Session 1 opens with "try": a 3 to 5 minute small first attempt at the real thing before any teaching. Every later session opens with "recall": 2 to 4 real questions about earlier lessons, answered without notes.
- Practice: you write the exercise. Give the task, the steps, and "doneWhen" so the learner knows they finished. It works on the real skill at the edge of what they can do. Mix in older skills once the basics are in place.
- Check: the learner checks their own work against one of their examples of good, using 2 or 3 specific questions.
- The learner gave these materials on purpose, so use them. Across the lessons, every material should show up where it fits, and when the pasted text lists specific videos, pages or sections, point to those, not the collection.
- Deeper is optional: up to 3 pointers to the exact part of their materials that reinforces this lesson: the specific chapter, page, tab, section, video or timestamp, using the material's exact title. Say what it adds to tonight's lesson. Include "url" only if it appears in their materials. When a video's pasted text lists chapter times (like 10:59 Sample trimming), link straight to that chapter by adding the start time in seconds to the video's own link (youtu.be/ID?t=659, or &t=659 if the link already has a ?). Never point to a whole manual or playlist when a specific part exists, and never guess a part you can't see.
- Why: "principle" is the exact title of the one rule above this session leans on most. "text" is one or two plain sentences on what tonight's design does and why, specific to this session's activities. "research" is one or two plain sentences on the actual finding behind it: who found what, roughly when, and what they compared. Use only real, well-established findings, described accurately. Include a number only if you are certain of it. Never invent a study.
- Minutes: try or recall 3 to 5, lesson 5 to 12, practice is the biggest part, check 3 to 5. The total equals the session's minutes.
${STYLE}
Use "try" only in session 1 and "recall" in every other session. Return JSON only: ${SHAPE}`;
}
function unusedMaterials(extra){
  const used=new Set();
  const all=[...P.plan.sessions.map(s=>s.detail).filter(Boolean),...(extra||[]).map(x=>x&&x.detail).filter(Boolean)];
  for(const d of all)for(const x of (d.deeper||[]))used.add(String(x.material||'').toLowerCase());
  return P.materials.filter(m=>m.slot!=='examples'&&![...used].some(u=>u.includes(m.title.toLowerCase())||m.title.toLowerCase().includes(u))).map(m=>m.title);
}
function reviewPrompt(lessons){
  const unused=unusedMaterials(lessons);
  return `You are a review panel of learning researchers and practitioners: Robert and Elizabeth Bjork, Henry Roediger, Mark McDaniel, K. Anders Ericsson, John Sweller, Richard Mayer, Scott Young, Gary Klein and Barbara Oakley. Review these lessons against the principles below and fix every problem directly in the lessons. Look hard for: lessons that send the learner off to a video or book instead of teaching; vague key points; a missing or thin worked example; recall questions that aren't real questions; practice without clear steps or a finish line; a session too long or covering more than one main idea; anything not pitched at this learner's level; claims about the learner's materials that their pasted text doesn't support; a "why" that only restates the principle, or a "research" line that is vague, inaccurate or invented; button, menu or screen names for a specific device that aren't in the learner's text (replace them with a description and a word to search in the manual).
${PANEL}
Learner: ${JSON.stringify({learn:P.answers.learn,prior:P.answers.prior,floor:P.answers.floor,great:P.answers.great,examples:P.answers.examples})}
Lessons: ${JSON.stringify(lessons)}
The learner's materials (excerpts are the parts that best match these lessons; PDF pages start with [p.N]): ${matText(16000,JSON.stringify(lessons).slice(0,6000))}
${unused.length?`These materials the learner gave have not been used in any lesson yet: ${JSON.stringify(unused)}. Wherever one fits a lesson below, add it to that lesson's "deeper" list, pointing to the specific part that fits.`:''}
Every "deeper" item must point to a specific part (a page, section, tab, single video or timestamp), never a whole manual or playlist, unless the learner's materials give nothing more specific.
${STYLE}
Return JSON only, the same shape with every session you were given, plus "changes": a short note for each fix. ${SHAPE.slice(0,-1)},"changes":[""]}`;
}
function cleanDetail(d,s){
  if(!d||!d.lesson)return null;
  const L=d.lesson||{},X=d.practice||{},C=d.check||{};
  const out={v:2,
    lesson:{minutes:num(L.minutes,8),title:String(L.title||s.title),points:arr(L.points),example:L.example?{title:String(L.example.title||''),steps:arr(L.example.steps)}:null,notice:String(L.notice||''),general:!!L.general,source:String(L.source||'')},
    practice:{minutes:num(X.minutes,12),task:String(X.task||''),steps:arr(X.steps),doneWhen:String(X.doneWhen||'')},
    check:{minutes:num(C.minutes,4),against:String(C.against||''),questions:arr(C.questions)},
    deeper:(Array.isArray(d.deeper)?d.deeper:[]).slice(0,3).map(x=>({material:String(x&&x.material||''),where:String(x&&x.where||''),url:link(x&&x.url),adds:String(x&&x.adds||'')})).filter(x=>x.material),
    why:{principle:String(d.why&&d.why.principle||''),text:String(d.why&&d.why.text||''),research:String(d.why&&d.why.research||''),expert:String(d.why&&d.why.expert||'')}};
  if(s.n===1)out.try={minutes:num(d.try&&d.try.minutes,4),task:String(d.try&&d.try.task||'Before any lesson, try a small version of this on your own: '+s.objective)};
  else out.recall={minutes:num(d.recall&&d.recall.minutes,4),questions:arr(d.recall&&d.recall.questions).slice(0,4)};
  if(out.recall&&!out.recall.questions.length)out.recall.questions=['Without notes, write down the main points from your last session. Then check them.'];
  /* enforce the length rule in code */
  const cap=capFor(s.n),parts=[out.try||out.recall,out.lesson,out.practice,out.check];
  let tot=parts.reduce((a,p)=>a+p.minutes,0);
  if(tot>cap){const k=cap/tot;parts.forEach(p=>p.minutes=Math.max(2,Math.round(p.minutes*k)));tot=parts.reduce((a,p)=>a+p.minutes,0);out.practice.minutes+=cap-tot}
  return out;
}
const total=d=>[d.try||d.recall,d.lesson,d.practice,d.check].reduce((a,p)=>a+(p?p.minutes:0),0);
async function writeLessons(ns,stage){
  await ensureSrc();say(stage[0]);
  const raw=pj(await ai(lessonPrompt(ns),'complex'));
  let ses=(raw.sessions||[]).filter(x=>x&&ns.includes(+x.n));
  say(stage[1]);
  try{const rev=pj(await ai(reviewPrompt(ses),'complex'));if(Array.isArray(rev.sessions)&&rev.sessions.length)ses=rev.sessions.filter(x=>x&&ns.includes(+x.n));}
  catch(e){note('The review pass did not finish, so these lessons are unreviewed. You can rewrite them later.')}
  for(const x of ses){const s=P.plan.sessions.find(q=>q.n===+x.n);if(s){s.detail=cleanDetail(x.detail,s);if(s.detail)s.minutes=total(s.detail)}}
}
async function buildPlan(){
  if(busy){say('Finishing what you just added, then building...');await idle();if(busy)return}busy=true;document.querySelectorAll('.buildbtn,#build').forEach(b=>b.disabled=true);
  try{
    say('Step 1 of 3: planning your sessions...');
    const out=pj(await ai(outlinePrompt(),'complex'));
    if(!Array.isArray(out.sessions)||!out.sessions.length)throw{message:'The plan came back empty. Try again.'};
    /* rule check in code: one session per day */
    const seen={};out.sessions=out.sessions.filter(s=>{const d=String(s&&s.date||'');seen[d]=(seen[d]||0)+1;return seen[d]<=1});
    const plan={v:2,title:String(out.title||'My project'),goal:String(out.goal||''),deadline:String(out.deadline||''),
      skills:(out.skills||[]).map((s,i)=>({id:String(s.id||'s'+i),name:String(s.name||''),area:AREAS[s.area]?s.area:'core',note:String(s.note||''),after:arr(s.after)})),
      sessions:out.sessions.slice(0,40).map((s,i)=>({n:i+1,date:String(s.date||''),minutes:Math.min(capFor(i+1),Math.max(15,num(s.minutes,25))),title:String(s.title||'Session '+(i+1)),objective:String(s.objective||''),skills:arr(s.skills),detail:null}))};
    const keep=P.plan;P.plan=plan;
    try{await writeLessons([1,2,3].filter(n=>n<=plan.sessions.length),['Step 2 of 3: writing your first lessons...','Step 3 of 3: the panel is reviewing your lessons...'])}
    catch(e){P.plan=keep;throw e}
    P.done={};P.status='active';save();say('');location.hash='#today';
  }catch(e){say(errText(e));note(errText(e))}
  busy=false;document.querySelectorAll('.buildbtn,#build').forEach(b=>b.disabled=false);render();
}
async function detailNext(){
  if(busy)return;busy=true;
  const ns=P.plan.sessions.filter(s=>!P.done[s.n]&&!(s.detail&&s.detail.v===2)).slice(0,3).map(s=>s.n);
  if(!ns.length){busy=false;return}
  try{await writeLessons(ns,['Writing your next lessons...','The panel is reviewing them...']);save();say('')}
  catch(e){say(errText(e))}
  busy=false;render();
}
