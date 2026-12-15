/* events */
$('#iform').onsubmit=e=>{e.preventDefault();const t=$('#iin').value.trim();if(!t||busy)return;$('#iin').value='';sendIntake(t)};
$('#tform').onsubmit=e=>{e.preventDefault();const t=$('#tin').value.trim();if(!t||busy)return;$('#tin').value='';sendTalk(t)};
for(const[i,f]of[['#iin','#iform'],['#tin','#tform']])$(i).addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$(f).requestSubmit()}});
$('#addf').onsubmit=e=>{e.preventDefault();const it={id:newId(),title:$('#mt').value.trim(),url:link($('#mu').value.trim()),note:$('#mn').value.trim(),text:$('#mx').value.trim().slice(0,20000)};if(!it.title)return;$('#addf').reset();if(EX){P.materials.push({...it,slot:'reference'});render();return}sortMaterials(it)};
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
initStore().then(p=>{if(p&&p.status){const mine=Object.assign(blank(),p);if(EX)MINE=mine;else P=mine}if(location.hash==='#example'&&!EX){$('#tryex').click();return}if(!EX)render()});
}
