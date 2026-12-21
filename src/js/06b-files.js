/* files: read PDFs, Word files and text files into sections that lessons look up by topic */
const SRC={};let srcLoading=null;
const LIBS={pdf:['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'],docx:['https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js']};
function loadJs(u){return new Promise((ok,no)=>{const fail=()=>no({message:'Could not load the file reader. Check your connection and try again.'});if(document.querySelector(`script[src="${u}"][data-ok]`))return ok();const s=document.createElement('script');s.src=u;const t=setTimeout(fail,30000);s.onload=()=>{clearTimeout(t);s.dataset.ok='1';ok()};s.onerror=()=>{clearTimeout(t);fail()};document.head.appendChild(s)})}
async function libs(k){if(k==='pdf'&&window.pdfjsLib||k==='docx'&&window.mammoth)return;for(const u of LIBS[k])await loadJs(u)}
const isVideo=f=>/^video\//.test(f.type)||/\.(mp4|mov|m4v|webm|avi|mkv)$/i.test(f.name);
const fileKind=f=>/\.pdf$/i.test(f.name)||f.type==='application/pdf'?'pdf':/\.docx$/i.test(f.name)?'docx':/\.(txt|md|markdown)$/i.test(f.name)||/^text\//.test(f.type)?'text':'';

/* PDF: text per page, then sections from the PDF's bookmarks, or groups of pages if it has none */
async function readPdf(buf,prog){
  await libs('pdf');
  const pdf=await window.pdfjsLib.getDocument({data:buf}).promise,pages=[];
  for(let i=1;i<=pdf.numPages;i++){
    const tc=await(await pdf.getPage(i)).getTextContent();let t='',y=null;
    for(const it of tc.items){if(y!==null&&Math.abs(it.transform[5]-y)>2)t+='\n';else if(t&&!t.endsWith(' '))t+=' ';t+=it.str;y=it.transform[5]}
    pages.push(t.replace(/[ \t]+/g,' ').trim());if(prog&&i%5===0)prog(`page ${i} of ${pdf.numPages}`);
  }
  const marks=[];
  try{const walk=async(items,depth)=>{for(const o of items||[]){let p=null;try{const d=typeof o.dest==='string'?await pdf.getDestination(o.dest):o.dest;if(d)p=await pdf.getPageIndex(d[0])+1}catch(e){}if(p&&depth<=1)marks.push({title:String(o.title||'').trim(),page:p});await walk(o.items,depth+1)}};await walk(await pdf.getOutline(),0)}catch(e){}
  return{pages,marks};
}
function pdfSections(pages,marks){
  let m=(marks||[]).filter(x=>x.title&&x.page>=1&&x.page<=pages.length).sort((a,b)=>a.page-b.page);
  const d=[];for(const x of m)if(!d.length||d[d.length-1].page!==x.page)d.push(x);else d[d.length-1].title+=' / '+x.title;
  if(d.length<3){d.length=0;for(let i=0;i<pages.length;i+=4){const f=(pages[i].split('\n').find(l=>/[A-Za-z]{3}/.test(l))||'').trim().slice(0,70);d.push({title:f||`Pages ${i+1} to ${Math.min(i+4,pages.length)}`,page:i+1})}}
  if(d[0].page>1)d.unshift({title:'Opening pages',page:1});
  const out=[];
  d.forEach((x,i)=>{const e=i+1<d.length?Math.max(x.page,d[i+1].page-1):pages.length;let f=x.page,part=[],k=0;
    const flush=to=>{if(part.length)out.push({t:x.title+(k++?' (cont.)':''),f,e:to,x:part.join('\n\n')});part=[]};
    for(let p=x.page;p<=e;p++){const t=`[p.${p}]\n${pages[p-1]}`;if(part.length&&part.join('').length+t.length>12000){flush(p-1);f=p}part.push(t)}flush(e)});
  return out.filter(s=>s.x.replace(/\[p\.\d+\]/g,'').trim().length>30);
}
/* Word and text: sections from headings, or even parts if there are none */
function textSections(blocks){
  const out=[];let cur=null;
  for(const b of blocks){if(b.h||!cur||cur.x.length>10000){cur={t:b.h?b.text.slice(0,80):(cur?cur.t.replace(/ \(cont\.\)$/,'')+' (cont.)':'Start'),f:0,e:0,x:''};out.push(cur);if(b.h)continue}cur.x+=(cur.x?'\n\n':'')+b.text}
  return out.filter(s=>s.x.trim().length>30);
}
async function readDocx(buf){
  await libs('docx');
  const r=await window.mammoth.convertToHtml({arrayBuffer:buf});
  const doc=new DOMParser().parseFromString(r.value,'text/html');
  return textSections([...doc.body.children].map(el=>({h:/^H[1-3]$/.test(el.tagName),text:el.textContent.replace(/\s+/g,' ').trim()})).filter(b=>b.text));
}
const readText=s=>textSections(String(s).split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).flatMap(p=>{const m=/^(#{1,3})\s+(.+?)\s*$/m.exec(p);if(m&&p.startsWith(m[0]))return[{h:true,text:m[2]},...(p.slice(m[0].length).trim()?[{h:false,text:p.slice(m[0].length).trim()}]:[])];return[{h:false,text:p}]}));
async function readFile(file,prog){
  const k=fileKind(file);if(!k)throw{message:'Apprentice can read PDF, Word (.docx) and text files. For a Google Doc, choose File, then Download, then PDF or Microsoft Word, and upload that.'};
  if(file.size>60e6)throw{message:'That file is over 60 MB. Try a smaller copy of it.'};
  let secs,pages=0;
  if(k==='pdf'){const r=await readPdf(await file.arrayBuffer(),prog);pages=r.pages.length;secs=pdfSections(r.pages,r.marks);
    if(r.pages.join('').length<pages*40)throw{message:'This PDF has almost no text in it. It may be scanned pages, which Apprentice can\'t read yet.'}}
  else if(k==='docx')secs=await readDocx(await file.arrayBuffer());
  else secs=readText(await file.text());
  if(!secs.length)throw{message:'No text found in that file.'};
  return{kind:k,pages,chars:secs.reduce((a,s)=>a+s.x.length,0),secs};
}

/* storage: section text lives in its own documents, so the project stays small */
function packDocs(secs){const docs=[];let cur=[],n=0;for(const s of secs){if(n+s.x.length>40000&&cur.length){docs.push(cur);cur=[];n=0}cur.push(s);n+=s.x.length}if(cur.length)docs.push(cur);return docs}
async function saveSrc(id,secs){
  SRC[id]=secs;const docs=packDocs(secs);
  if(store.mode==='db'&&store.col){for(let i=0;i<docs.length;i++)await store.col.doc('src-'+id+'-'+i).set({s:docs[i]})}
  else{try{localStorage.setItem('lp.src.'+id,JSON.stringify(secs))}catch(e){note('This file is too big to keep on this device. It works until you close the page. Open Apprentice from Claude while signed in to keep it.')}}
  return docs.length;
}
const docVal=r=>{let x=r;if(x&&typeof x.data==='function')x=x.data();return x&&(x.s||(x.data&&x.data.s)||(x.value&&x.value.s))||null};
async function loadSrc(){
  for(const m of P.materials||[]){if(!m.file||SRC[m.id])continue;
    try{if(store.mode==='db'&&store.col){let all=[];for(let i=0;i<(m.file.docs||1);i++){const s=docVal(await store.col.doc('src-'+m.id+'-'+i).get());if(s)all=all.concat(s)}if(all.length)SRC[m.id]=all}
      else{const s=JSON.parse(localStorage.getItem('lp.src.'+m.id)||'null');if(s)SRC[m.id]=s}}catch(e){}}
}
function ensureSrc(){return srcLoading||(srcLoading=loadSrc().finally(()=>{srcLoading=null}))}
const matAll=m=>(m.text||'')+' '+(SRC[m.id]||[]).map(s=>s.x).join(' ');

/* picking: split every material into pieces, score them against what this prompt is about, send the best */
const STOP=new Set('the and for you your with that this from into what when then them they are can will how have has its use using each about after before more most only also not but all any one two can\'t don\'t learner session sessions lesson lessons'.split(' '));
const terms=s=>[...new Set((String(s).toLowerCase().match(/[a-z0-9][a-z0-9+/-]{2,}/g)||[]).filter(w=>!STOP.has(w)))].slice(0,80);
function pieces(text,max){
  const units=String(text).split(/\n(?=\[p\.\d+\])/).flatMap(u=>u.length<=max?[u]:u.split(/\n\s*\n/)).flatMap(u=>u.length<=max?[u]:u.match(new RegExp(`[\\s\\S]{1,${max}}`,'g')));
  const out=[];let cur='';for(const u of units){if(cur&&cur.length+u.length+2>max){out.push(cur);cur=''}cur+=(cur?'\n\n':'')+u}if(cur.trim())out.push(cur);return out;
}
/* sections that list things but teach nothing: kept in contents, left out of excerpts */
const NOISE=/^(opening pages|table of contents|contents|index)( \(cont\.\))?$/i;
function chunksOf(m){
  const out=[];
  for(const s of SRC[m.id]||[]){if(NOISE.test(s.t))continue;let last=s.f;
    for(let t of pieces(s.x,3500)){if(s.f&&!/^\[p\.\d+\]/.test(t))t=`[p.${last}]\n`+t;const pg=[...t.matchAll(/\[p\.(\d+)\]/g)].map(x=>+x[1]);if(pg.length)last=pg[pg.length-1];
      if((t.match(/\.{6,}/g)||[]).length>8)continue;out.push({where:s.t+(pg.length?(pg[0]!==last?`, pp. ${pg[0]}-${last}`:`, p. ${pg[0]}`):''),text:t})}}
  if(m.text)pieces(m.text,3500).forEach((t,i,a)=>out.push({where:a.length>1?`pasted text, part ${i+1}`:'pasted text',text:t}));
  return out;
}
function scorePiece(c,ts){const tl=(c.mt+' '+c.where).toLowerCase(),tx=c.text.toLowerCase();let sc=0;for(const w of ts){if(tl.includes(w))sc+=4;let k=0,i=-1;while(k<5&&(i=tx.indexOf(w,i+1))>=0)k++;sc+=k}return sc/Math.sqrt(1+c.text.length/1500)}
function matText(limit,focus){
  const ts=terms(focus||''),pool=[];
  (P.materials||[]).forEach((m,mi)=>chunksOf(m).forEach((c,ci)=>pool.push({...c,mi,ci,mt:m.title})));
  let order,cap=Infinity;
  if(ts.length){order=pool.map(c=>({...c,sc:scorePiece(c,ts)})).filter(c=>c.sc>0).sort((a,b)=>b.sc-a.sc||a.mi-b.mi||a.ci-b.ci);if(!order.length)order=pool}
  else{order=pool;cap=8000}
  let left=limit;const got=new Map(),per={};
  for(const c of order){if(left<300)break;if((per[c.mi]||0)>=cap)continue;const t=c.text.slice(0,Math.min(left,cap-(per[c.mi]||0)));left-=t.length;per[c.mi]=(per[c.mi]||0)+t.length;if(!got.has(c.mi))got.set(c.mi,[]);got.get(c.mi).push({ci:c.ci,where:c.where,text:t})}
  return JSON.stringify((P.materials||[]).map((m,mi)=>{const o={title:m.title,slot:m.slot,note:m.note};if(link(m.url))o.url=m.url;
    if(m.file)o.contents=(m.file.secs||[]).slice(0,80).map(s=>s.f?`${s.t} (pp. ${s.f}-${s.e})`:s.t);
    const g=got.get(mi);if(g)o.excerpts=g.sort((a,b)=>a.ci-b.ci).map(x=>({where:x.where,text:x.text}));return o}));
}
