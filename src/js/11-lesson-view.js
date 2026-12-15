const QICON='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.6a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 2-2.2 3.3M12 16.6v.1"/></svg>';
function partList(d){return[d.try?{k:'try',t:'First try',m:d.try.minutes}:{k:'recall',t:'Recall',m:d.recall.minutes},{k:'lesson',t:'Lesson',m:d.lesson.minutes},{k:'practice',t:'Practice',m:d.practice.minutes},{k:'check',t:'Check your work',m:d.check.minutes}]}
function whenText(s){return s.date===today()?'Today':pd(s.date)<pd(today())?'Catch up: planned for '+fmt(s.date):'Next: '+fmt(s.date)}
function sideFoot(){const S=P.plan.sessions,nd=Object.keys(P.done).length;return`<div class="s-foot"><span><b class="num">${nd} of ${S.length}</b> sessions done</span>${P.plan.deadline?`<span>Deadline <b>${esc(fmt(P.plan.deadline))}</b></span>`:''}${(()=>{const l=S[S.length-1];return l&&P.plan.deadline&&pd(l.date)>pd(P.plan.deadline)?`<span>Last session <b>${esc(fmt(l.date))}</b></span>`:''})()}</div>`}
const withStuck=(src,sk)=>sk&&!sk.startsWith('<button')?`${src?`<p class="from">${src}</p>`:''}${sk}`:(sk||src)?`<div class="prow">${sk}${src?`<p class="from">${src}</p>`:''}</div>`:'';

function deeperHTML(d){
  if(!d.deeper.length)return'';
  return`<section class="part"><h2 class="pn">Want to go further?</h2><p class="from">Optional. From your own materials.</p><ul class="deeper">${d.deeper.map(x=>{const m=P.materials.find(q=>q.title.toLowerCase()===x.material.toLowerCase())||P.materials.find(q=>x.material.toLowerCase().includes(q.title.toLowerCase())||q.title.toLowerCase().includes(x.material.toLowerCase()));const u=link(x.url)||(m&&link(m.url));return`<li>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(x.material)}</a>`:`<b>${esc(x.material)}</b>`}${x.where?` · ${esc(x.where)}`:''}${x.adds?`<div class="small">${esc(x.adds)}</div>`:''}</li>`}).join('')}</ul></section>`;
}
function lessonHTML(s,d,full){
  const L=d.lesson,id=k=>full?` id="part-${k}" data-part="${k}"`:'',sk=p=>full?stuckHTML(s.n,p):'';
  const src=L.general?'Taught from general knowledge, not your materials.':L.source?'From your materials: '+esc(L.source):'';
  const P4=partList(d);
  return`${full?'':`<div class="mtrack" aria-hidden="true">${P4.map(p=>`<i style="flex:${p.m}"></i>`).join('')}</div><p class="mkey">${P4.map(p=>`<span><b>${p.t}</b> ${p.m} min</span>`).join('')}</p>`}
  ${d.try?`<section class="part"${id('try')}><h2 class="pn">First try</h2><p>${kx(d.try.task)}</p><p class="from">Rough is fine. Trying first helps you notice the answers in the lesson.</p></section>`
   :`<section class="part"${id('recall')}><h2 class="pn">Recall</h2><p>Answer from memory, no notes. Then check.</p>${olist(d.recall.questions)}${(d.recall.extra||[]).length?`<p class="from">Coming back from earlier sessions:</p>${olist(d.recall.extra)}`:''}${withStuck('',sk('recall'))}</section>`}
  <section class="part"${id('lesson')}><h2 class="pn">Lesson</h2><p class="ltitle">${esc(L.title)}</p>${olist(L.points,kx)}
   ${L.example&&L.example.steps.length?`<div class="ex"><h3>Worked example${L.example.title?`<span>: ${esc(L.example.title)}</span>`:''}</h3>${olist(L.example.steps,kx)}</div>`:''}
   ${L.notice?`<p class="watch"><strong>Watch for:</strong> ${kx(L.notice)}</p>`:''}
   ${(()=>{const u=full?unseenControls(d):[];return u.length?`<p class="from unseen">Not found in your materials: ${u.map(w=>`<b>${esc(w)}</b>`).join(', ')}. Check ${u.length>1?'these names':'this name'} in your manual before you rely on ${u.length>1?'them':'it'}.</p>`:''})()}
   ${withStuck(src,sk('lesson'))}</section>
  <section class="part"${id('practice')}><h2 class="pn">Practice</h2><p>${kx(d.practice.task)}</p>${d.practice.steps.length?olist(d.practice.steps,kx):''}${d.practice.doneWhen?`<p class="donewhen"><strong>Done when:</strong> ${kx(d.practice.doneWhen)}</p>`:''}${withStuck('',sk('practice'))}</section>
  <section class="part"${id('check')}><h2 class="pn">Check your work</h2>${d.check.against?`<p>Compare with: ${esc(d.check.against)}</p>`:''}${olist(d.check.questions)}</section>
  ${deeperHTML(d)}
  ${d.why.text?`<section class="part why"><h2 class="pn">Why this works</h2><p>${whyPrinciple(d.why)?`<span class="principle">${esc(whyPrinciple(d.why))}.</span> `:''}${esc(d.why.text)}</p>${d.why.research?`<p class="research"><b>The research:</b> ${esc(d.why.research)}</p>`:''}<a href="#method">See all the principles</a></section>`:''}`;
}

