/* render */
function chatHTML(a,wait){return a.map(m=>`<div class="msg ${m.r==='me'?'me':'mentor'}">${esc(m.t)}</div>`).join('')+(wait?'<div class="msg mentor wait">Thinking...</div>':'')}
function renderIntake(wait){
  const cur=P.status==='intake'?P.current:9;
  $('#qlist').innerHTML=QS.map((q,i)=>{const n=i+1;const c=n<cur?'done':n===cur?'now':'';return`<li class="${c}"><i>${n<cur?'<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 12.5l4 4L18.5 7.5"/></svg>':n}</i><span>${esc(q.t)}</span></li>`}).join('');
  $('#prog').textContent=cur<=8?`Question ${cur} of 8`:'All eight answered';
  $('#ichat').innerHTML=chatHTML(P.chat,wait);
  $('#isend').disabled=busy;
  const last=$('#ichat').lastElementChild;if(last&&P.chat.length>1)last.scrollIntoView({block:'nearest'});
}
function renderMaterials(){
  P.materials.forEach(m=>{if(!m.id)m.id=newId()});
  $('#slots').innerHTML=SLOTS.map(s=>{
    const items=P.materials.filter(m=>m.slot===s.k);const gaps=s.auto?[]:P.gaps.filter(g=>g.slot===s.k);
    return`<div class="slot"><div><h3>${s.t}</h3><p class="what">${s.w}</p></div><div class="list">${items.map(m=>`<div class="item"><b>${link(m.url)?`<a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.title)}</a>`:esc(m.title)}</b>${m.note?`<div class="mute">${esc(m.note)}</div>`:''}${m.file?`<div class="mute small">${esc(m.file.name)}: ${m.file.kind==='pdf'?m.file.pages+' pages, ':''}${(m.file.secs||[]).length} sections</div>`:''}${m.text||m.file?`<span class="reads"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 12.5l4 4L18.5 7.5"/></svg>Apprentice can teach from this</span>`:''}<details><summary>${m.text?'Edit text':'Add transcript or text'}</summary><textarea data-id="${esc(m.id)}" aria-label="Text for ${esc(m.title)}">${esc(m.text||'')}</textarea><button class="btn savetext" data-id="${esc(m.id)}">Save text</button></details></div>`).join('')}${!items.length&&s.auto?`<div class="auto"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 12.5l4 4L18.5 7.5"/></svg>${s.auto}</div>`:''}${gaps.map(g=>`<div class="tip"><b>Consider: could improve your results</b>${esc(g.advice)}</div>`).join('')}${!items.length&&!gaps.length&&!s.auto?'<p class="none">Nothing yet. You can still build your plan.</p>':''}</div></div>`}).join('');
  $('#buildrow').hidden=P.status!=='materials';
}
function whyPrinciple(w){const p=PRINCIPLES.find(x=>x.t.toLowerCase()===String(w.principle||'').toLowerCase().replace(/\.$/,''));return p?p.t:''}
