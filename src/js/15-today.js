function renderToday(){
  const S=P.plan.sessions,cur=S.find(s=>!P.done[s.n]);
  const nxt=S.filter(s=>!P.done[s.n]&&s!==cur).slice(0,4),nd=Object.keys(P.done).length;
  const d=cur&&cur.detail&&cur.detail.v===2?cur.detail:null;
  TD=cur&&d?{s:cur,d}:null;
  if(cur&&TM.n&&TM.n!==cur.n){TM.n=0;TM.el=0;TM.run=false;clearInterval(TM.iv)}
  $('#sidebody').innerHTML=cur?`<p class="s-when">${esc(whenText(cur))} · Session ${cur.n} of ${S.length} · <span class="num">${d?total(d):cur.minutes}</span> min</p><h1 class="s-title">${esc(cur.title)}</h1>${cur.objective?`<p class="s-obj">${esc(cur.objective)}</p>`:''}${d?trackHTML(d):''}${sideFoot()}`
    :`<p class="s-when">${esc(P.plan.title)}</p><h1 class="s-title">All sessions done</h1>${sideFoot()}`;
  $('#v-today').innerHTML=`<div class="pane">${oldBanner()}${doneMsgHTML()}${DM?'':behindHTML(cur)}
  ${!cur?`<div class="empty"><h2>All sessions done</h2><p>Compare your latest work with your examples of good, then decide with your mentor whether to stop here or set a new goal.</p></div>`
   :d?lessonHTML(cur,d,true)+`<div class="donebox" id="donef">${finishHTML(cur,d,'finform')}</div>`
   :`<div class="empty"><p>This lesson isn't written yet. Lessons are written close to the day, so they can adjust to how your last sessions went.</p><div class="row"><button class="btn main" id="det">Write my next lessons</button><span class="small mute bmsg"></span></div></div>`}
  <div class="later"><section><h3>The whole plan</h3><p class="sub">${nd} of ${S.length} sessions done${P.plan.deadline?' · deadline '+esc(fmt(P.plan.deadline)):''}</p>
  <div class="arc">${S.map(s=>`<span class="${P.done[s.n]?'d':s===cur?'n':''}" title="${esc(fmt(s.date)+': '+s.title)}">${s.n}</span>`).join('')}</div>
  <div class="legend"><span><i style="border:1.5px solid var(--apricot)"></i>now</span><span><i style="background:var(--done)"></i>done</span></div></section>
  <section><h3>Up next</h3><ul class="next">${nxt.map(s=>`<li><time>${esc(fmt(s.date))}</time><span>${esc(s.title)}</span></li>`).join('')||'<li><span class="mute">Nothing after this one.</span></li>'}</ul></section></div></div>`;
  const b=$('#det');if(b)b.onclick=detailNext;
  syncTrack();
}
function renderSideGeneric(){
  const S=P.plan.sessions,cur=S.find(s=>!P.done[s.n]),d=cur&&cur.detail&&cur.detail.v===2?cur.detail:null;TD=null;
  $('#sidebody').innerHTML=`${P.plan.goal?`<p class="s-obj s-lead s-goal">${esc(P.plan.goal)}</p>`:''}
  ${cur?`<a class="snext" href="#today"><span class="w">${esc(whenText(cur))} · Session ${cur.n} of ${S.length} · ${d?total(d):cur.minutes} min</span><b>${esc(cur.title)}</b></a>`:''}${sideFoot()}`;
}
function oldBanner(){
  return P.plan&&P.plan.v!==2&&!EX?`<div class="old"><b>Apprentice's teaching method was rebuilt.</b> This plan was made with the old version. Rebuild it to get short sessions with real lessons, practice and self-checks. Your answers and materials are kept; session progress starts over.<div class="row"><button class="btn main buildbtn">Rebuild my plan</button><span class="small bmsg"></span></div></div>`:'';
}
let rbArmed=false;
