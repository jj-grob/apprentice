/* Stuck? A help ladder: nudge, then where to look, then the fix */
function stuckPrompt(s,part,q){
  const d=s.detail;
  return `You are Apprentice, a mentor helping a learner who is stuck in the middle of a session. Follow these principles from learning research:
${PANEL}
Give the smallest help first. Write three levels of help. The learner sees one at a time and only opens the next if still stuck.
- "nudge": one short question or pointer that helps them find the answer themselves. Do not give the answer.
- "hint": point to the exact place in tonight's lesson or their materials that covers this, and give the key line. Quote only from the lesson or the pasted text below.
- "source": where that is, like "Tonight's lesson, point 3" or a material title and section.
- "answer": the fix as 2 to 6 short steps.
- "recallQ": one recall question about this, to ask at the start of their next session.
Never guess button, menu or screen names that aren't in the lesson or the pasted text. Describe what the control does and which word to search for in the manual.
${STYLE}
Learning: ${JSON.stringify(P.answers.learn||'')}
Session: ${JSON.stringify({title:s.title,objective:s.objective})}
The part they're stuck on: ${part}
Tonight's lesson: ${JSON.stringify(d)}
What they said: ${JSON.stringify(q||'(they did not say)')}
Materials (excerpts are the parts that best match tonight's lesson; PDF pages start with [p.N]): ${matText(12000,[s.title,s.objective,part,q,d&&d.lesson&&d.lesson.title,...(d&&d.lesson&&d.lesson.points||[])].join(' '))}
Return JSON only: {"nudge":"","hint":"","source":"","answer":[""],"recallQ":""}`;
}
async function askStuck(n,part){
  const k=n+':'+part,st=ST[k],s=P.plan.sessions.find(x=>x.n===n);if(!st||!s||busy)return;
  busy=true;st.step='loading';render();
  try{await ensureSrc();const r=pj(await ai(stuckPrompt(s,part,st.q)));st.res={nudge:String(r.nudge||''),hint:String(r.hint||''),source:String(r.source||''),answer:arr(r.answer),recallQ:String(r.recallQ||'')};st.step='nudge'}
  catch(e){st.step='ask';st.err=errText(e)}
  busy=false;render();
}
function closeStuck(n,part){
  const k=n+':'+part,st=ST[k];if(!st)return;
  if(st.res){
    P.stuck=P.stuck||[];P.stuck.push({n,part,q:st.q||'',level:st.step,recallQ:st.res.recallQ,on:today()});
    const nx=P.plan.sessions.find(x=>x.n>n&&x.detail&&x.detail.v===2&&x.detail.recall&&!P.done[x.n]);
    if(nx&&st.res.recallQ){const r=nx.detail.recall;r.extra=(r.extra||[]).concat(st.res.recallQ).slice(-3)}
    save();
  }
  ST[k]={step:'logged'};render();
}
function stuckHTML(n,part){
  const st=ST[n+':'+part];
  if(!st)return`<button class="stuckbtn" data-n="${n}" data-part="${part}" data-act="open">${QICON}Stuck?</button>`;
  if(st.step==='logged')return`<p class="from">Logged. This comes back in your next session's recall, so the gap closes.</p>`;
  if(st.step==='ask'||st.step==='loading')return`<div class="stuckbox"><p style="margin:0">Give it a minute on your own first. Then tell me: what did you expect, and what happened instead? <span class="mute">(Optional, but it helps.)</span></p><textarea data-n="${n}" data-part="${part}" aria-label="What you expected and what happened">${esc(st.q||'')}</textarea>${st.err?`<p class="from">${esc(st.err)}</p>`:''}<div class="row" style="margin-top:8px"><button class="btn main" data-n="${n}" data-part="${part}" data-act="nudge" ${st.step==='loading'?'disabled':''}>${st.step==='loading'?'Thinking...':'Give me a nudge'}</button><button class="btn" data-n="${n}" data-part="${part}" data-act="cancel">Never mind</button></div></div>`;
  const r=st.res,lv=['nudge','hint','answer'].indexOf(st.step);
  return`<div class="stuckbox"><p style="margin:0"><b>Nudge:</b> ${esc(r.nudge)}</p>
  ${lv>=1?`<p><b>Where to look:</b> ${esc(r.hint)}${r.source?` <span class="mute">(${esc(r.source)})</span>`:''}</p>`:''}
  ${lv>=2?`<p style="margin-bottom:0"><b>The fix:</b></p><ol>${r.answer.map(a=>`<li>${esc(a)}</li>`).join('')}</ol>`:''}
  <div class="row" style="margin-top:10px"><button class="btn main" data-n="${n}" data-part="${part}" data-act="done">Got it now</button>${lv<2?`<button class="btn" data-n="${n}" data-part="${part}" data-act="more">${lv===0?'Still stuck: show me where to look':'Still stuck: walk me through it'}</button>`:''}</div></div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||!b.closest('#v-today,#v-plan'))return;
  const n=+b.dataset.n,part=b.dataset.part,k=n+':'+part,act=b.dataset.act;
  if(act==='open'){ST[k]={step:'ask',q:''};render()}
  else if(act==='cancel'){delete ST[k];render()}
  else if(act==='nudge'){const t=[...document.querySelectorAll(`textarea[data-n="${n}"][data-part="${part}"]`)].find(x=>x.offsetParent);ST[k].q=t?t.value.trim():'';ST[k].err='';askStuck(n,part)}
  else if(act==='more'){ST[k].step=ST[k].step==='nudge'?'hint':'answer';render()}
  else if(act==='done')closeStuck(n,part);
});
async function sendTalk(text){
  if(busy)return;busy=true;P.talk.push({r:'me',t:text});renderTalk(true);
  try{
    await ensureSrc();
    const reply=await ai(`You are the learner's mentor, the link between them and their learning materials. You follow these principles from leading learning researchers:
${PANEL}
${STYLE} Under 170 words.
When they name what is lacking or what they're stuck on: teach the fix yourself in a few concrete steps, map it to a skill in their plan, give one specific drill for the next session with a clear finish line, and point to the part of their materials that goes deeper (by title, with where only if their pasted text shows it). If their materials don't cover it, say so and label your answer as general knowledge. Push them to judge their own work against their examples of good. Plain text only.
Project: ${JSON.stringify({answers:P.answers,plan:P.plan&&{goal:P.plan.goal,skills:P.plan.skills},done:P.done})}
Materials (excerpts are the parts that best match this conversation; PDF pages start with [p.N]): ${matText(12000,P.talk.filter(m=>m.r==='me').slice(-3).map(m=>m.t).join(' '))}
Conversation:
${tx(P.talk)}`);
    P.talk.push({r:'mentor',t:reply.trim()});save();
  }catch(e){P.talk.pop();$('#tin').value=text;note(errText(e))}
  busy=false;renderTalk();
}

