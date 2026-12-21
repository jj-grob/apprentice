/* storage */
function unwrap(r){if(!r)return null;let x=r;if(typeof x.data==='function')x=x.data();if(x&&x.p)return x.p;if(x&&x.data&&x.data.p)return x.data.p;if(x&&x.value&&x.value.p)return x.value.p;return null}
async function initStore(){
  const C=window.claude;
  if(C&&C.use){
    try{
      const ref=await Promise.race([(async()=>{const u=await C.use('user');const d=await C.use('db');if(!u||!d)return null;const id=await u.id();if(!id)return null;const col=d.collection('data/users/'+id);return{col,ref:col.doc('project')}})(),new Promise(r=>setTimeout(()=>r(null),10000))]);
      if(ref){store={mode:'db',ref:ref.ref,col:ref.col};const first=unwrap(await store.ref.get());lastSaved=JSON.stringify(first);
        try{if(typeof store.ref.onSnapshot==='function')store.ref.onSnapshot(snap=>{const p=unwrap(snap);if(!p||EX||busy)return;const j=JSON.stringify(p);if(j===lastSaved)return;lastSaved=j;P=Object.assign(blank(),p);render();note('Your plan was updated.')})}catch(e){}
        return first}
    }catch(e){}
  }
  store={mode:'local'};
  note(C&&C.use?'Saving on this device only. Open this page from Claude while signed in to keep your project everywhere.':'This copy is running outside Claude, so the mentor and plan builder are off. You can look through the example. To build your own plan, open Apprentice from Claude.');
  try{return JSON.parse(localStorage.getItem('lp.project')||'null')}catch(e){return null}
}
let saving=Promise.resolve(),lastSaved='';
function save(){
  if(EX)return;
  const snap=JSON.stringify(P);lastSaved=snap;
  saving=saving.then(async()=>{try{if(store.mode==='db')await store.ref.set({v:1,p:JSON.parse(snap)});else localStorage.setItem('lp.project',snap)}catch(e){note('Could not save just now. Your work is still on screen; it will save with your next change.')}});
}

