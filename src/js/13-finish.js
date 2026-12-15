/* finishing a session: check against "done when", confirm, undo */
let DM=null;
const LVL={done:'Done it',partly:'Partly',notyet:'Not yet'};
function finishHTML(s,d,id){
  return`<form class="finform" data-fin-form="${s.n}" id="${id}"><h2>Finish this session</h2>
  ${d.practice.doneWhen?`<p class="dw"><strong>Done when:</strong> ${kx(d.practice.doneWhen)}</p>`:''}
  <fieldset><legend>Did you get there?</legend><div class="opts">${Object.entries(LVL).map(([k,t])=>`<label><input type="radio" name="lvl" value="${k}" required>${t}</label>`).join('')}</div></fieldset>
  <div class="f"><input name="note" placeholder="One line: what was hard, or what's still missing?" aria-label="Session note"><button class="btn main">Finish session</button></div>
  <p class="from">Partly or Not yet still moves you on. Tonight's goal comes back in your next recall, so it isn't lost.</p></form>`;
}
function openFinish(){
  if(!TD)return;let g=$('#findlg');
  if(!g){g=document.createElement('dialog');g.id='findlg';g.className='findlg';g.setAttribute('aria-label','Finish this session');document.body.appendChild(g)}
  g.innerHTML=`<button class="sbtn quiet x" type="button" data-close style="color:var(--mute)" aria-label="Close">Close</button>`+finishHTML(TD.s,TD.d,'findlgf');
  g.showModal();
}
function finishSession(n,lvl,txt){
  const s=P.plan.sessions.find(x=>x.n===n);if(!s||P.done[n])return;
  const d=s.detail,t=today(),before=Object.values(P.done).filter(x=>x&&x.on===t).length;
  P.done[n]={on:t,note:txt||'',level:lvl};
  let added=null;
  if(lvl!=='done'&&d&&d.practice&&d.practice.doneWhen){
    const nx=P.plan.sessions.find(x=>x.n>n&&x.detail&&x.detail.v===2&&x.detail.recall&&!P.done[x.n]);
    if(nx){const q=`From session ${n}, not finished yet: ${d.practice.doneWhen} Can you do that now, without notes?`;const r=nx.detail.recall;r.extra=(r.extra||[]).concat(q).slice(-3);added={n:nx.n,q}}
  }
  TM.n=0;TM.el=0;TM.run=false;clearInterval(TM.iv);tmSave();
  const nxt=P.plan.sessions.find(x=>!P.done[x.n]);
  DM={n,added,second:before>=1,next:nxt?nxt.title:'',at:Date.now()};
  const g=$('#findlg');if(g&&g.open)g.close();
  save();if(location.hash&&location.hash!=='#today')location.hash='#today';render();scrollTo(0,0);
  const me=DM;setTimeout(()=>{if(DM===me){DM=null;if(!$('#v-today').hidden)render()}},20000);
}
function undoFinish(n){
  const r=P.done[n];if(!r)return;delete P.done[n];
  if(DM&&DM.n===n&&DM.added){const x=P.plan.sessions.find(q=>q.n===DM.added.n);const rc=x&&x.detail&&x.detail.recall;if(rc&&rc.extra)rc.extra=rc.extra.filter(q=>q!==DM.added.q)}
  if(DM&&DM.n===n)DM=null;save();render();
}
function doneMsgHTML(){
  if(!DM)return'';const lv=P.done[DM.n]&&P.done[DM.n].level;
  return`<div class="donemsg" role="status"><p><b>Session ${DM.n} ${lv==='done'||!lv?'done':'finished'}.</b> ${DM.next?'Next: '+esc(DM.next)+'.':'That was the last one.'}${DM.added?' Its goal comes back in your next recall.':''}
  ${DM.second?'<span class="sp2">Two sessions in one day is fine. Recall works better after a night\'s sleep, so leave a gap before the next one if you can.</span>':''}</p><button class="btn" data-undo="${DM.n}">Undo</button></div>`;
}
