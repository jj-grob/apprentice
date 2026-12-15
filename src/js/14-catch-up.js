/* catch-up: move remaining sessions onto the learner's practice days */
function practiceDays(){const S=P.plan.sessions.filter(s=>pd(s.date));const set=new Set(S.map(s=>pd(s.date).getDay()));return set.size?set:new Set([0,1,2,3,4,5,6])}
function moveProposal(){
  const S=P.plan.sessions,left=S.filter(s=>!P.done[s.n]);if(!left.length)return null;
  const days=practiceDays(),t=today(),doneToday=Object.values(P.done).some(x=>x&&x.on===t);
  const d=pd(t);if(doneToday||!days.has(d.getDay()))d.setDate(d.getDate()+1);
  const out={};for(const s of left){let g=0;while(!days.has(d.getDay())&&g++<8)d.setDate(d.getDate()+1);out[s.n]=ymd(d);d.setDate(d.getDate()+1)}
  return out;
}
function behindHTML(cur){
  if(EX||!cur||!pd(cur.date)||pd(cur.date)>=pd(today()))return'';
  const m=moveProposal();if(!m)return'';const ns=Object.keys(m),first=m[ns[0]],last=m[ns[ns.length-1]],dl=P.plan.deadline;
  const late=dl&&pd(last)>pd(dl);
  return`<div class="behind"><p><b>You're behind the plan.</b> Session ${cur.n} was planned for ${esc(fmt(cur.date))}. You can move your remaining ${ns.length} session${ns.length>1?'s':''} onto your practice days, one a day, starting ${esc(fmt(first))}. The last one would land on ${esc(fmt(last))}${late?`, after your ${esc(fmt(dl))} deadline`:dl?`, before your ${esc(fmt(dl))} deadline`:''}.</p><button class="btn" data-move>Move my plan forward</button></div>`;
}
function movePlan(){const m=moveProposal();if(!m)return;for(const s of P.plan.sessions)if(m[s.n])s.date=m[s.n];save();render();note('Plan moved. Your remaining sessions are on your practice days.')}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-fin]')){e.preventDefault();openFinish();return}
  if(e.target.closest('[data-close]')){const g=$('#findlg');if(g)g.close();return}
  const u=e.target.closest('[data-undo]');if(u){undoFinish(+u.dataset.undo);return}
  if(e.target.closest('[data-move]')){movePlan();return}
  const nd=e.target.closest('[data-notdone]');if(nd){undoFinish(+nd.dataset.notdone);return}
});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-fin-form]');if(!f)return;e.preventDefault();
  const lv=f.querySelector('input[name=lvl]:checked');if(!lv)return;finishSession(+f.dataset.finForm,lv.value,f.querySelector('input[name=note]').value.trim())});
