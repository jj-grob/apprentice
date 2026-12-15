function renderPlan(){
  const A=P.answers,S=P.plan.sessions,cur=S.find(s=>!P.done[s.n]);TD=null;
  const rows=[['Learning',A.learn],['Why',A.why],['Able to do',A.ability],['Worth it',A.floor],['Great result',A.great],['Time',A.time],['When and where',A.schedule]].filter(r=>r[1]);
  $('#sidebody').innerHTML=`<h1 class="s-title s-lead">Your plan</h1>${P.plan.goal?`<p class="s-obj">${esc(P.plan.goal)}</p>`:''}
  ${rows.length?`<dl class="sfacts">${rows.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>`:''}${sideFoot()}`;
  $('#v-plan').innerHTML=`<div class="pane">${oldBanner()}<div class="phead"><div><h2 style="font-size:38px;letter-spacing:-.03em">Sessions</h2><p>Open any lesson to preview it. Nothing here marks a session done; that only happens from Today, after you've done it. Marked one by mistake? Use Mark not done.</p></div></div>
  ${!EX?`<div style="margin-top:20px">${exportHTML()}</div>`:''}
  <ul class="sess">${S.map(s=>{const d=s.detail&&s.detail.v===2?s.detail:null;return`<li class="${P.done[s.n]?'is-done':s===cur?'is-now':''}"><div class="sh"><span class="n">${s.n}</span><time>${esc(fmt(s.date))}</time><span class="t">${esc(s.title)}${s.objective?`<span class="o">${esc(s.objective)}</span>`:''}</span><span class="min">${d?total(d):s.minutes} min${P.done[s.n]?' · '+(P.done[s.n].level==='partly'?'partly done':P.done[s.n].level==='notyet'?'not done yet':'done'):''}${P.done[s.n]&&!EX?`<button class="linkbtn undone" data-notdone="${s.n}">Mark not done</button>`:''}</span></div>
  ${d?`<details data-n="${s.n}" ${OPEN.has(s.n)?'open':''}><summary>Preview lesson</summary><div class="preview">${lessonHTML(s,d,false)}</div></details>`:''}
  ${P.done[s.n]&&P.done[s.n].note?`<p class="yournote">Your note: ${esc(P.done[s.n].note)}</p>`:''}</li>`}).join('')}</ul>
  ${P.plan.v===2&&!EX?`<div class="row"><button class="btn" id="rebuild">Rebuild plan from scratch</button><span class="small mute bmsg"></span></div>`:''}</div>`;
  wireExport();
  const r=$('#rebuild');if(r)r.onclick=()=>{if(!rbArmed){rbArmed=true;r.textContent='Click again: this resets your session progress';setTimeout(()=>{rbArmed=false;if(r.isConnected)r.textContent='Rebuild plan from scratch'},4000);return}rbArmed=false;buildPlan()};
}
function renderSkills(){
  const K=P.plan.skills;const nm=id=>(K.find(k=>k.id===id)||{}).name||'';
  $('#v-skills').innerHTML=`<h1>Skill map</h1><p class="goal mute">What you're building, in the order it depends on. Each later skill rests on the ones listed under it.</p>
  <div class="areas">${Object.entries(AREAS).map(([a,t])=>`<section class="area"><h2>${t}<span>${K.filter(k=>k.area===a).length}</span></h2>${K.filter(k=>k.area===a).map(k=>`<div class="skill"><h3>${esc(k.name)}</h3>${k.note?`<div class="small">${esc(k.note)}</div>`:''}${k.after.length?`<div class="after">Builds on: ${esc(k.after.map(nm).filter(Boolean).join(', '))}</div>`:''}</div>`).join('')||'<p class="small mute">None</p>'}</section>`).join('')}</div>`;
}
function renderTalk(wait){
  $('#tchat').innerHTML=P.talk.length||wait?chatHTML(P.talk,wait):'<p class="hint">Example: "My work sounds stiff next to my example. What should I practice?"</p>';
  $('#tsend').disabled=busy;
}
function render(){
  const act=P.status==='active'&&P.plan;
  $('#tabs').hidden=!act;$('#exbar').hidden=!EX;$('#reset').hidden=EX||P.status==='intake'&&P.chat.length<2;
  $('#ptitle').textContent=act?P.plan.title:'';
  const h=location.hash.slice(1);
  let v=h==='method'?'method':P.status==='intake'?(P.chat.length<2&&!started?'welcome':'intake'):P.status==='materials'?'materials':(h||'today');
  if(act&&!['today','plan','skills','materials','mentor','method'].includes(v))v='today';
  if(v!==lastView){lastView=v;scrollTo(0,0)}
  const spk=act?'':P.status==='materials'?'setup':P.status==='intake'&&P.chat.length<2&&!started?'welcome':'intake';
  $('#shell').classList.toggle('setup',!act);for(const k of['welcome','intake','setup'])$('#sp-'+k).hidden=k!==spk;$('#sidebody').hidden=!act;
  if(spk==='intake')renderIntake(busy);
  for(const id of['welcome','intake','materials','today','plan','skills','mentor','method'])$('#v-'+id).hidden=id!==v;
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false'));
  if(v==='intake')renderIntake(busy);
  if(v==='materials')renderMaterials();
  if(v==='method')$('#mback').hidden=!!act;
  if(act){if(v==='today')renderToday();else if(v==='plan')renderPlan();else renderSideGeneric();if(v==='skills')renderSkills();if(v==='mentor')renderTalk(busy)}
  document.querySelectorAll('.buildbtn').forEach(b=>{b.disabled=busy;b.onclick=buildPlan});
}
$('#rules').innerHTML=PRINCIPLES.map(p=>`<div class="rule"><h3>${esc(p.t)}</h3><div>${esc(p.r)}</div><p class="who">From the research of ${esc(p.who)}.</p></div>`).join('');

