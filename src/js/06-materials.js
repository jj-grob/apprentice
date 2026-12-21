/* materials */
const newId=()=>'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function sortPrompt(extra){
  return `You sort a learner's materials for a learning project into five slots: reference (manual or core text), demo (someone doing it well, step by step), practice (things to drill or recreate), examples (what good looks like), feedback (a checklist, rubric or person).
Project: ${JSON.stringify({learn:P.answers.learn,ability:P.answers.ability,examples:P.answers.examples})}
What the learner said they have: ${JSON.stringify(P.answers.materials||'')}
Items already listed: ${JSON.stringify(P.materials.map(m=>({id:m.id,title:m.title,url:m.url,note:m.note,slot:m.slot})))}
${extra?'New item to add: '+JSON.stringify({id:extra.id,title:extra.title,url:extra.url,note:extra.note}):''}
Rules: keep every item already listed with its id (you may re-slot it). Split the learner's description into separate items with "id":"". Add their examples of good (from the project) to the examples slot. Only include a url the learner gave; never invent links. A note says in a few words what it's good for in this project. Then, only where it would clearly make the lessons better over time, add at most two optional suggestions, for the reference, demo or examples slots only. Never suggest practice material (the tool creates it) or a feedback source (the learner checks their own work). Each suggestion is one or two short sentences, framed as something that could help later, never as something missing or required. ${STYLE}
Return JSON only: {"items":[{"id":"","title":"","url":"","note":"","slot":"reference|demo|practice|examples|feedback"}],"gaps":[{"slot":"","advice":""}]}`;
}
async function sortMaterials(extra){
  if(busy)return;busy=true;say('Sorting your materials...');renderMaterials();
  P.materials.forEach(m=>{if(!m.id)m.id=newId()});
  const texts={},files={};for(const m of[...P.materials,...(extra?[extra]:[])]){if(m.text)texts[m.id]=m.text;if(m.file)files[m.id]=m.file}
  try{
    const out=pj(await ai(sortPrompt(extra)));
    P.materials=(out.items||[]).filter(i=>i&&i.title).map(i=>{const id=String(i.id||'')||newId();return{id,title:String(i.title),url:link(i.url),note:String(i.note||''),slot:SLOTS.some(s=>s.k===i.slot)?i.slot:'reference',text:texts[id]||'',...(files[id]?{file:files[id]}:{})}});
    if(extra&&!P.materials.some(m=>m.id===extra.id))P.materials.push({...extra,slot:'reference'});
    P.gaps=(out.gaps||[]).filter(g=>g&&g.advice).map(g=>({slot:String(g.slot),advice:String(g.advice)}));
    save();say('');
  }catch(e){
    if(extra)P.materials.push({...extra,slot:'reference'});
    say(errText(e));note(errText(e));
  }
  busy=false;render();
}

