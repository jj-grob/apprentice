/* events */
$('#iform').onsubmit=e=>{e.preventDefault();const t=$('#iin').value.trim();if(!t||busy)return;$('#iin').value='';sendIntake(t)};
$('#tform').onsubmit=e=>{e.preventDefault();const t=$('#tin').value.trim();if(!t||busy)return;$('#tin').value='';sendTalk(t)};
for(const[i,f]of[['#iin','#iform'],['#tin','#tform']])$(i).addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$(f).requestSubmit()}});
/* add many: files and videos, each becomes its own material */
let QF=[];const VR=[];
function renderQueue(){
  $('#fqueue').innerHTML=QF.map((f,i)=>`<li><span>${esc(f.name)} <span class="mute">${f.size>1e6?(f.size/1e6).toFixed(1)+' MB':Math.max(1,Math.round(f.size/1e3))+' KB'}</span></span><button type="button" class="linkbtn" data-qi="${i}" aria-label="Remove ${esc(f.name)}">Remove</button></li>`).join('');
  $('#fadd').hidden=!QF.length;$('#fadd').textContent=QF.length>1?`Add these ${QF.length} files`:'Add this file';
}
function queueFiles(list){const bad=[];for(const f of list){if(isVideo(f)){VR.push({title:f.name.replace(/\.[^.]+$/,''),url:'',text:''});continue}if(!fileKind(f)){bad.push(f.name);continue}if(!QF.some(q=>q.name===f.name&&q.size===f.size))QF.push(f)}
  renderQueue();renderVideos();$('#fmsg').textContent=bad.length?'Apprentice can\'t read '+bad.join(', ')+'. It reads PDF, Word (.docx) and text files.':''}
function renderVideos(){
  $('#vrows').innerHTML=VR.map((v,i)=>`<div class="vrow"><label>Name<input data-vi="${i}" data-k="title" value="${esc(v.title)}" placeholder="EMX-1 step sequencing tutorial"></label><label>Link<input data-vi="${i}" data-k="url" value="${esc(v.url)}" placeholder="https://"></label><label class="wide">Transcript (optional now, paste it later if you need to)<textarea data-vi="${i}" data-k="text" placeholder="Paste the transcript here">${esc(v.text)}</textarea></label><button type="button" class="linkbtn" data-vx="${i}">Remove</button></div>`).join('');
  $('#vadd').hidden=!VR.length;$('#vadd').textContent=VR.length>1?`Add these ${VR.length} videos`:'Add this video';
}
async function commitItems(added,msg){
  if(!added.length){$('#fmsg').textContent=msg;return}$('#fmsg').textContent='Sorting what you added...';
  if(EX){added.forEach(it=>P.materials.push({...it,slot:'reference'}));render();$('#fmsg').textContent=msg;return}
  if(added.length===1){await sortMaterials(added[0]);$('#fmsg').textContent=msg;return}
  added.forEach(it=>P.materials.push({...it,slot:'reference'}));save();await sortMaterials();
  for(const it of added)if(!P.materials.some(m=>m.id===it.id))P.materials.push({...it,slot:'reference'});save();render();$('#fmsg').textContent=msg;
}
async function addFiles(){
  if(!QF.length)return;if(busy){$('#fmsg').textContent='Finishing the last batch first...';await idle()}const fls=QF.slice(),fm=$('#fmsg'),added=[],failed=[];busy=true;$('#fadd').disabled=true;
  for(let k=0;k<fls.length;k++){const fl=fls[k],tag=fls.length>1?` (${k+1} of ${fls.length})`:'',it={id:newId(),title:fl.name.replace(/\.[^.]+$/,''),url:'',note:'',text:''};
    fm.textContent='Reading '+fl.name+tag+'...';
    try{const r=await readFile(fl,s=>{fm.textContent='Reading '+fl.name+tag+': '+s});fm.textContent='Saving '+fl.name+tag+'...';
      const docs=EX?0:await saveSrc(it.id,r.secs);if(EX)SRC[it.id]=r.secs;
      it.file={name:fl.name,kind:r.kind,pages:r.pages,chars:r.chars,docs,secs:r.secs.map(s=>({t:s.t,f:s.f,e:s.e}))};added.push(it)}
    catch(err){failed.push(fl.name+': '+errText(err))}}
  QF=QF.filter(f=>!fls.includes(f));busy=false;$('#fadd').disabled=false;renderQueue();
  await commitItems(added,[added.length?`Added ${added.length} file${added.length>1?'s':''}. Lessons will look up the parts they need.`:'',failed.length?'Not added: '+failed.join(' · '):''].filter(Boolean).join(' '));
}
async function addVideos(){
  if(!VR.length)return;if(busy){$('#fmsg').textContent='Finishing the last batch first...';await idle()}
  const added=VR.filter(v=>v.title.trim()||v.url.trim()).map(v=>({id:newId(),title:v.title.trim()||v.url.trim(),url:link(v.url.trim()),note:v.text.trim()?'Video, with its transcript':'Video. Apprentice can\'t watch it: open "Add transcript or text" on this item and paste its transcript.',text:v.text.trim().slice(0,20000)}));
  VR.length=0;renderVideos();const nt=added.filter(a=>!a.text).length;
  await commitItems(added,`Added ${added.length} video${added.length>1?'s':''}.${nt?` ${nt} still need${nt>1?'':'s'} a transcript: paste it on the item so lessons can use it.`:''}`);
}
$('#fpick').onclick=()=>$('#mfile').click();
$('#mfile').addEventListener('change',()=>{queueFiles([...$('#mfile').files]);$('#mfile').value=''});
$('#fqueue').addEventListener('click',e=>{const b=e.target.closest('[data-qi]');if(b){QF.splice(+b.dataset.qi,1);renderQueue()}});
$('#fadd').onclick=addFiles;
$('#vplus').onclick=()=>{VR.push({title:'',url:'',text:''});renderVideos();const ins=$('#vrows').querySelectorAll('input[data-k="title"]');ins[ins.length-1].focus()};
$('#vrows').addEventListener('input',e=>{const t=e.target;if(t.dataset.vi!=null)VR[+t.dataset.vi][t.dataset.k]=t.value});
$('#vrows').addEventListener('click',e=>{const b=e.target.closest('[data-vx]');if(b){VR.splice(+b.dataset.vx,1);renderVideos()}});
$('#vadd').onclick=addVideos;
$('#addf').onsubmit=async e=>{e.preventDefault();if(busy)return;const fm=$('#fmsg');
  const it={id:newId(),title:$('#mt').value.trim(),url:link($('#mu').value.trim()),note:$('#mn').value.trim(),text:$('#mx').value.trim().slice(0,20000)};
  if(!it.title){fm.textContent='Give it a name.';return}fm.textContent='';
  $('#addf').reset();if(EX){P.materials.push({...it,slot:'reference'});render();return}sortMaterials(it)};
{const d=$('#mdrop');['dragenter','dragover'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(t=>d.addEventListener(t,()=>d.classList.remove('over')));
 d.addEventListener('drop',e=>{e.preventDefault();const fls=[...(e.dataTransfer&&e.dataTransfer.files||[])];if(fls.length)queueFiles(fls)})}
$('#slots').addEventListener('click',e=>{const b=e.target.closest('.savetext');if(!b)return;const id=b.dataset.id;const ta=[...document.querySelectorAll('#slots textarea')].find(t=>t.dataset.id===id);const m=P.materials.find(x=>x.id===id);if(!m||!ta)return;m.text=ta.value.trim().slice(0,20000);save();render();note(m.text?'Saved. Apprentice will teach from it in your next lessons.':'Text removed.')});
$('#build').onclick=buildPlan;
$('#wgrid').innerHTML=Array.from({length:24},(_,i)=>`<span class="${i<9?'d':i===9?'n':''}"></span>`).join('');
$('#start').onclick=()=>{started=true;if(location.hash)location.hash='';render();$('#iin').focus()};
$('#tryex2').onclick=()=>$('#tryex').click();
$('#tryex').onclick=()=>{MINE=P;EX=true;P=example();location.hash='#today';render()};
$('#exit').onclick=()=>{EX=false;P=MINE||blank();MINE=null;started=false;location.hash='';render()};
$('#mback').onclick=()=>{location.hash='';render()};
let armed=false;
$('#reset').onclick=()=>{if(!armed){armed=true;$('#reset').textContent='Click again to erase your project';setTimeout(()=>{armed=false;$('#reset').textContent='Start over'},4000);return}armed=false;$('#reset').textContent='Start over';P=blank();save();location.hash='';render()};
addEventListener('hashchange',render);

render();
initStore().then(p=>{if(p&&p.status){const mine=Object.assign(blank(),p);if(EX)MINE=mine;else{P=mine;ensureSrc().then(()=>{if(!busy)render()})}}if(location.hash==='#example'&&!EX){$('#tryex').click();return}if(!EX)render()});
}
