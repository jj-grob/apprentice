function exportText(withText){
  const A=P.answers||{},L=P.plan,S=L.sessions,out=[],li=a=>(a||[]).map((x,i)=>`${i+1}. ${x}`).join('\n');
  out.push(`# ${L.title||'Learning plan'}`,'',`Exported from Apprentice on ${today()}. This is a learner's full plan. If you are an AI helping this learner: teach from the lessons below, in order, one session at a time. Start with the first session not marked done. Keep sessions to the minutes shown, ask the recall questions before teaching, and let the learner check their own work.`,'',`Goal: ${L.goal||''}`,L.deadline?`Deadline: ${L.deadline}`:'','');
  out.push('## The learner','');[['Learning',A.learn],['Why',A.why],['Wants to be able to',A.ability],['Least that would be worth it',A.floor],['A great result',A.great],['Starting point',A.prior],['Examples of good',A.examples],['Time',A.time],['When and where',A.schedule]].forEach(r=>{if(r[1])out.push(`- **${r[0]}:** ${r[1]}`)});out.push('');
  const nd=S.filter(x=>P.done[x.n]).length;out.push('## Progress','',`${nd} of ${S.length} sessions done.`);
  S.filter(x=>P.done[x.n]).forEach(x=>out.push(`- Session ${x.n} ${P.done[x.n].level==='partly'?'partly done':P.done[x.n].level==='notyet'?'finished but not done yet':'done'} on ${P.done[x.n].on||'?'}${P.done[x.n].note?`. Note: ${P.done[x.n].note}`:''}`));
  (P.stuck||[]).forEach(x=>out.push(`- Got stuck in session ${x.n} (${x.part}) on ${x.on||'?'}${x.q?`: "${x.q}"`:''}${x.recallQ?`. Recall question to bring back: ${x.recallQ}`:''}`));out.push('');
  if((L.skills||[]).length){out.push('## Skills','');L.skills.forEach(k=>out.push(`- **${k.name}** (${k.area}): ${k.note}`));out.push('')}
  out.push('## Materials','');(P.materials||[]).forEach(m=>{out.push(`### ${m.title}`,m.url?`Link: ${m.url}`:'',m.note||'');if(m.file)out.push(`Uploaded file: ${m.file.name}${m.file.pages?`, ${m.file.pages} pages`:''}. Sections: ${(m.file.secs||[]).map(s=>s.f?`${s.t} (pp. ${s.f}-${s.e})`:s.t).join('; ')}`);if(withText&&m.text)out.push('','Text the learner provided:','',m.text);out.push('')});
  out.push('## Sessions','');
  S.forEach(x=>{const d=x.detail&&x.detail.v===2?x.detail:null;
    out.push(`### Session ${x.n}: ${x.title}${P.done[x.n]?' (done)':''}`,`${fmt(x.date)} · ${d?total(d):x.minutes} min`,x.objective?`Goal: ${x.objective}`:'','');
    if(!d){out.push('Lesson not written yet.','');return}
    if(d.try)out.push(`**First try (${d.try.minutes} min):** ${d.try.task}`,'');
    if(d.recall)out.push(`**Recall (${d.recall.minutes} min), from memory:**`,li(d.recall.questions.concat(d.recall.extra||[])),'');
    out.push(`**Lesson (${d.lesson.minutes} min): ${d.lesson.title}**`,li(d.lesson.points),'');
    if(d.lesson.example&&d.lesson.example.steps.length)out.push(`Worked example${d.lesson.example.title?': '+d.lesson.example.title:''}`,li(d.lesson.example.steps),'');
    if(d.lesson.notice)out.push(`Watch for: ${d.lesson.notice}`);
    out.push(d.lesson.general?'Taught from general knowledge.':d.lesson.source?`Source: ${d.lesson.source}`:'','');
    out.push(`**Practice (${d.practice.minutes} min):** ${d.practice.task}`,li(d.practice.steps),d.practice.doneWhen?`Done when: ${d.practice.doneWhen}`:'','');
    out.push(`**Check your work (${d.check.minutes} min)${d.check.against?', compare with '+d.check.against:''}:**`,li(d.check.questions),'');
    if(d.deeper.length){out.push('**Go further (optional):**');d.deeper.forEach(y=>out.push(`- ${y.material}${y.where?', '+y.where:''}${y.url?` (${y.url})`:''}${y.adds?`: ${y.adds}`:''}`));out.push('')}
    if(d.why&&d.why.text)out.push(`**Why this works${whyPrinciple(d.why)?' ('+whyPrinciple(d.why)+')':''}:** ${d.why.text}${d.why.research?' Research: '+d.why.research:''}`,'');
  });
  return out.join('\n').replace(/\n{3,}/g,'\n\n');
}
const fileStem=()=>((P.plan&&P.plan.title||'plan').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/ +/g,'-')||'plan');
function exportJSON(withText){
  const p=JSON.parse(JSON.stringify(P));delete p.chat;if(!withText)p.materials.forEach(m=>{delete m.text});else{p.src={};p.materials.forEach(m=>{if(SRC[m.id])p.src[m.id]=SRC[m.id]})}
  return JSON.stringify({format:'apprentice-project',version:1,exported:today(),
    progress:p.plan.sessions.map(s=>({n:s.n,date:s.date,title:s.title,done:p.done[s.n]?{on:p.done[s.n].on,level:p.done[s.n].level||'done',note:p.done[s.n].note||''}:null})),
    stuck:p.stuck||[],project:p},null,2);
}
let importPending=null;
function exportHTML(){
  return`<details class="export"><summary class="btn">Export plan</summary><div class="exbox"><p class="small" style="margin:0 0 8px">Your whole plan as plain text: every lesson, link, your progress and notes. Paste it into any AI or notes app. It opens with a short note telling an AI how to teach from it. The data file has the same plan as structured data, for tools and for checking lessons. Load a data file brings a saved plan back in, replacing the one here.</p><label class="small"><input type="checkbox" id="exfull" checked> Include the text you pasted into Materials (longer, but lets another AI teach from your manual and notes)</label><textarea id="extext" readonly aria-label="Exported plan"></textarea><div class="row" style="margin-top:10px"><button class="btn main" id="excopy">Copy</button><button class="btn" id="exdl" hidden>Download .md file</button><button class="btn" id="exjson" hidden>Download data (.json)</button><label class="btn" id="exload">Load a data file<input type="file" id="exfile" accept=".json,application/json" class="vh"></label><span class="small mute" id="exmsg" aria-live="polite"></span></div></div></details>`;
}
function wireExport(){
  const t=$('#extext');if(!t)return;
  const fill=()=>{t.value=exportText($('#exfull').checked)};
  const dl=$('#exdl');(async()=>{let d=null;try{d=window.claude&&await window.claude.use('downloads')}catch(e){}if(!d||!dl.isConnected)return;dl.hidden=false;dl.onclick=async()=>{const m=$('#exmsg');try{await d.save({filename:((P.plan.title||'plan').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/ +/g,'-')||'plan')+'.md',data:t.value});m.textContent='Saved.'}catch(e){m.textContent='Download didn\'t go through. Use Copy instead.'}}})();
  const js=$('#exjson');(async()=>{let d=null;try{d=window.claude&&await window.claude.use('downloads')}catch(e){}if(!d||!js.isConnected)return;js.hidden=false;js.onclick=async()=>{const m=$('#exmsg');try{m.textContent='Preparing your data file...';const full=$('#exfull').checked;if(full)await ensureSrc();const miss=full?P.materials.filter(x=>x.file&&!SRC[x.id]).map(x=>x.title):[];
      await d.save({filename:fileStem()+'.json',data:exportJSON(full)});m.textContent=miss.length?'Saved, but these uploaded files could not be loaded, so their text is not in it: '+miss.join(', ')+'. Reload the page and download again.':'Saved. Keep this file: Load a data file brings this plan back exactly.'}catch(e){m.textContent='Download didn\'t go through. Use Copy instead.'}}})();
  const fi=$('#exfile');if(fi)fi.onchange=async()=>{const m=$('#exmsg'),f=fi.files&&fi.files[0];fi.value='';if(!f)return;
    let raw;try{raw=JSON.parse(await f.text())}catch(e){m.textContent='That file isn\'t a plan file Apprentice can read.';return}
    const pr=raw&&(raw.project||raw.p||raw);
    if(!pr||!pr.plan||!Array.isArray(pr.plan.sessions)||!pr.plan.sessions.length){m.textContent='That file has no plan in it. Use a file made with Download data (.json).';return}
    importPending=pr;m.innerHTML=`This replaces your current plan with <b>${esc(pr.plan.title||'the plan in the file')}</b> (${pr.plan.sessions.length} sessions). Your current plan is downloaded as a backup file first. <button class="linkbtn" id="exconfirm">Replace my plan</button> <button class="linkbtn" id="excancel">Cancel</button>`;
    $('#excancel').onclick=()=>{importPending=null;m.textContent=''};
    $('#exconfirm').onclick=async()=>{const q=importPending;if(!q)return;let backed=false;
      if(P.plan){let d=null;try{d=window.claude&&await window.claude.use('downloads')}catch(e){}
        if(d){m.textContent='Saving a backup of your current plan first...';
          try{await ensureSrc();await d.save({filename:fileStem()+'-backup-'+today()+'.json',data:exportJSON(true)});backed=true}
          catch(e){m.textContent='Couldn\'t save a backup of your current plan, so nothing was replaced. Use Download data (.json) first, then load the file again.';importPending=null;return}}}
      importPending=null;
      const keep={chat:P.chat,talk:P.talk},texts={};(P.materials||[]).forEach(x=>{if(x.text)texts[x.id]=x.text});
      const next=Object.assign(blank(),q);if(!q.chat)next.chat=keep.chat;if(!q.talk)next.talk=keep.talk;
      (next.materials||[]).forEach(x=>{if(!x.text&&texts[x.id])x.text=texts[x.id]});
      const src=next.src||{};delete next.src;P=next;DM=null;save();render();note('Plan loaded from your file.');m.textContent='Loaded '+(P.plan.title||'your plan')+'.'+(backed?' A backup of the plan it replaced was downloaded.':'');(async()=>{for(const id in src)if(Array.isArray(src[id])){const m=P.materials.find(x=>x.id===id);const n=await saveSrc(id,src[id]);if(m&&m.file)m.file.docs=n}save();render()})().catch(()=>note('The plan loaded, but its uploaded files did not save. Upload them again in Materials.'))}};
  fill();$('#exfull').onchange=fill;
  $('#excopy').onclick=async()=>{const m=$('#exmsg');try{await navigator.clipboard.writeText(t.value);m.textContent='Copied. Paste it into the other AI.'}catch(e){t.focus();t.select();m.textContent='Text selected. Press Cmd+C (or Ctrl+C) to copy.'}};
}
