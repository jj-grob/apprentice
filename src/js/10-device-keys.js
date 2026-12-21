/* device controls in lesson text, shown as keys (press) and knobs (turn) */
const KNOB=/^(ENCODER|DIAL|JOG|VOLUME|K\d{1,2}|Q\d{1,2})$/;
const NOTKEY=new Set(['BPM','MPC','USB','MIDI','DAW','AI','PDF','OK','TV','US','UK','EU','DJ','CD','SD','PC','LED','LCD','AM','PM','ID','URL','MP3','WAV','AIFF','HZ','KHZ','DB','ADSR','LFO','VST','AU','AKAI','NYC','FAQ','TBD','ASAP']);
['NOT','NO','DO','DON','ALL','ONLY','NEVER','ALWAYS','AND','OR','THE','IS','IT','YOU','NOTE','TIP','IMPORTANT','WARNING'].forEach(w=>NOTKEY.add(w));
const NUMKEY=/(^| )(PAD|PADS|BANK|TRACK|PART|CH|CHANNEL|SCENE|PATTERN|BUTTON|FADER|SLOT|STEP)$/;
const keys=h=>h.replace(/(^|[\s(\/])([A-Z][A-Z0-9-]*[A-Z0-9](?: [A-Z][A-Z0-9-]*[A-Z0-9])*(?: \/ [A-Z][A-Z0-9-]*[A-Z0-9](?: [A-Z][A-Z0-9-]*[A-Z0-9])*)*)(?: (\d{1,3}))?(?=$|[\s).,;:!?\/])/g,(m,a,w,num)=>{
  const tail=num&&!NUMKEY.test(w)?' '+num:'',lab=num&&!tail?w+' '+num:w;
  const parts=w.split(' / ');
  if(parts.some(p=>p.split(' ').some(x=>NOTKEY.has(x))))return m;
  return`${a}<span class="${KNOB.test(lab)?'knob':'key'}">${lab}</span>${tail}`});
/* control names a lesson uses, for the materials check */
const ctrlNames=t=>{const out=new Set();String(t||'').replace(/(^|[\s(\/])([A-Z][A-Z0-9-]*[A-Z0-9](?: [A-Z][A-Z0-9-]*[A-Z0-9])*)(?=$|[\s).,;:!?\/])/g,(m,a,w)=>{if(!w.split(' ').some(x=>NOTKEY.has(x))&&!/^[KBQF]\d{1,2}$/.test(w))out.add(w);return m});return[...out]};
function unseenControls(d){
  const txt=P.materials.map(m=>matAll(m)+' '+(m.note||'')+' '+m.title).join(' ').toUpperCase();
  if(P.materials.reduce((a,m)=>a+matAll(m).trim().length,0)<300)return[];
  const L=d.lesson,all=[...L.points,...(L.example?L.example.steps:[]),L.notice,d.practice.task,...d.practice.steps,d.practice.doneWhen,d.try?d.try.task:''].join(' \n ');
  return ctrlNames(all).filter(w=>!txt.includes(w)).slice(0,6);
}
const kx=x=>keys(esc(x));
const olist=(a,f=esc)=>`<ol class="pts">${a.map(x=>`<li>${f(x)}</li>`).join('')}</ol>`;
