/* AI */
async function ai(prompt,tier){
  const C=window.claude;const s=C&&C.use?await C.use('sample'):null;
  if(!s)throw{message:'The mentor is not available in this view. Open the page from Claude to use it.'};
  const r=await s(prompt,{modelTier:tier||'default',cache:false});
  return r&&r.text||'';
}
function pj(t){t=String(t).replace(/```(json)?/g,'');const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw{message:'The mentor sent back something I could not read. Try again.'};return JSON.parse(t.slice(a,b+1))}
function errText(e){if(e&&e.code==='not_granted')return'Allow this page to use Claude, then try again.';if(e&&e.code==='rate_limited')return'The mentor is busy. Wait a minute and try again.';return(e&&e.message)||'Something went wrong. Try again.'}
const STYLE='Sound like an exceptionally good teacher who respects the learner\'s intelligence, understands how people learn and makes complex things manageable. Five rules: intelligent, never academic; encouraging, never cheerleading; evidence-informed, never preachy; practical, never overwhelming; confident, never exaggerated. Use plain words at about a 7th grade reading level and short sentences. No em dashes, no hype, no praise like "great answer", no lecturing, and never claim results are proven or guaranteed.';
const tx=a=>a.slice(-40).map(m=>(m.r==='me'?'Learner: ':'Mentor: ')+m.t).join('\n');
function matText(limit){
  let left=limit;
  return JSON.stringify(P.materials.map(m=>{const t=(m.text||'').slice(0,Math.max(0,Math.min(8000,left)));left-=t.length;return{title:m.title,slot:m.slot,note:m.note,text:t}}));
}

