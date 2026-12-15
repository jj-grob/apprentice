/* the timer track: four parts sized by their minutes. It follows your reading, or the optional timer once started. */
const TM={n:0,el:0,run:false,t0:0,iv:0};
const tmSave=()=>{if(EX)return;try{localStorage.setItem('lp.timer',JSON.stringify({n:TM.n,el:TM.el,run:TM.run,t0:TM.t0}))}catch(e){}};
try{const v=JSON.parse(localStorage.getItem('lp.timer')||'null');if(v&&v.n){TM.n=v.n;TM.el=+v.el||0;TM.run=!!v.run;TM.t0=+v.t0||0;if(TM.run)TM.iv=setInterval(()=>syncTrack(),500)}}catch(e){}let TD=null,scrollQ=false;
function tmState(d){const P4=partList(d),tot=P4.reduce((a,p)=>a+p.m*60,0);let el=Math.min(TM.el+(TM.run?(Date.now()-TM.t0)/1000:0),tot),acc=0,i=0;
  for(;i<P4.length;i++){if(el<acc+P4[i].m*60)break;acc+=P4[i].m*60}
  return{P4,tot,el,i,left:i<P4.length?acc+P4[i].m*60-el:0,within:i<P4.length?(el-acc)/(P4[i].m*60):1}}
const mmss=t=>{t=Math.ceil(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function trackHTML(d){const P4=partList(d),tot=P4.reduce((a,p)=>a+p.m,0),ticks=[];for(let m=0;m<=tot;m+=5)ticks.push(m);if(ticks[ticks.length-1]!==tot)ticks.push(tot);
  return`<div class="clock idle" id="clock" role="timer" aria-live="off"><div><div class="t" id="ct"></div><div class="l" id="cl"></div></div><div class="acts" id="ca"></div></div>
  ${`<button class="sbtn fin" id="finbtn" data-fin><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Finish session</button>`}<div class="ptrack" id="ptrack" aria-hidden="true">${P4.map(p=>`<span style="flex-grow:${p.m}"><b></b></span>`).join('')}</div>
  <div class="track" id="track"><div class="ruler" aria-hidden="true">${ticks.map(m=>`<span style="top:${m/tot*100}%">${m}</span>`).join('')}</div>
  <div class="rail" aria-hidden="true">${P4.map(p=>`<div class="seg" style="flex:${p.m} 1 0"><i></i></div>`).join('')}</div>
  <div class="labels">${P4.map(p=>`<button class="lab" style="flex:${p.m} 1 0" data-go="${p.k}"><span>${p.t}</span><span class="m">${p.m} min</span></button>`).join('')}</div></div>`}
function readingIdx(){const ps=[...document.querySelectorAll('#v-today section[data-part]')];if(!ps.length)return 0;
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4&&scrollY>0)return ps.length-1;
  let i=0;ps.forEach((p,j)=>{if(p.getBoundingClientRect().top<innerHeight*.42)i=j});return i}
function syncTrack(){
  const tr=$('#track');if(!tr||!TD||$('#v-today').hidden)return;
  const{s,d}=TD,st=tmState(d),started=TM.n===s.n&&(TM.run||TM.el>0);
  if(TM.run&&st.el>=st.tot){TM.el=st.tot;TM.run=false;clearInterval(TM.iv)}
  const now=started?st.i:readingIdx(),over=started&&st.i>=st.P4.length;
  tr.querySelectorAll('.seg').forEach((g,j)=>{g.classList.toggle('now',j===now&&!over);g.firstChild.style.height=(started?(j<st.i?1:j===st.i?st.within:0):(j<=now?1:0))*100+'%'});
  tr.querySelectorAll('.lab').forEach((b,j)=>{b.classList.toggle('now',j===now&&!over);b.classList.toggle('passed',j<now||over);b.setAttribute('aria-current',j===now&&!over?'step':'false');b.setAttribute('aria-label',`${st.P4[j].t}, ${st.P4[j].m} minutes. Go to this part.`)});
  document.querySelectorAll('#ptrack span').forEach((g,j)=>{g.classList.toggle('now',j===now&&!over);g.firstChild.style.width=(started?(j<st.i?1:j===st.i?st.within:0):(j<=now?1:0))*100+'%'});
  $('#clock').classList.toggle('idle',!started);{const fb=$('#finbtn');if(fb)fb.classList.toggle('hot',!!over)}
  $('#ct').textContent=started?mmss(over?0:st.left):st.tot/60+':00';
  $('#cl').innerHTML=!started?'Optional timer':over?"Time's up. Finish when you're ready.":`left in <b>${st.P4[st.i].t}</b>`;
  const acts=!started?[['start','Start timer']]:TM.run?[['pause','Pause']]:over?[['reset','Reset']]:[['resume','Resume'],['reset','Reset']];
  const key=acts.map(a=>a[0]).join();if($('#ca').dataset.k!==key){$('#ca').dataset.k=key;$('#ca').innerHTML=acts.map(([a,t],i)=>`<button class="sbtn${i?' quiet':''}" data-tm="${a}">${a==='pause'?'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>':a==='start'||a==='resume'?'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.7L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>':''}${t}</button>`).join('')}
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-tm]'),g=e.target.closest('[data-go]');
  if(t&&TD){const a=t.dataset.tm;
    if(a==='start'||a==='resume'){if(TM.n!==TD.s.n){TM.n=TD.s.n;TM.el=0}TM.run=true;TM.t0=Date.now();clearInterval(TM.iv);TM.iv=setInterval(syncTrack,500)}
    else if(a==='pause'){TM.el+=(Date.now()-TM.t0)/1000;TM.run=false;clearInterval(TM.iv)}
    else if(a==='reset'){TM.el=0;TM.run=false;clearInterval(TM.iv)}
    tmSave();syncTrack()}
  if(g){const p=document.getElementById('part-'+g.dataset.go);if(p)p.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
});
addEventListener('scroll',()=>{if(scrollQ)return;scrollQ=true;requestAnimationFrame(()=>{scrollQ=false;syncTrack()})},{passive:true});
addEventListener('resize',()=>syncTrack());

