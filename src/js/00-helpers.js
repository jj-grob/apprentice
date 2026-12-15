
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const pd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const fmt=s=>{const d=pd(s);return d?d.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}):''};
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const link=u=>/^https:\/\//.test(u||'')?u:'';
const arr=a=>Array.isArray(a)?a.map(x=>String(x??'')).filter(Boolean):[];
const num=(v,d)=>{const n=Math.round(+v);return n>0?n:d};

