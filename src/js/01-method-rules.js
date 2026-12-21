/* The panel, distilled into rules every plan and lesson follows */
const PRINCIPLES=[
 {t:'Know where you are going',who:'Edwin Locke and Gary Latham, who spent decades researching goal setting, and K. Anders Ericsson, who studied how experts are made',r:'A specific goal that is hard but reachable, and a clear picture of what good looks like.'},
 {t:'Start from what you know',who:'John Sweller, who researches how much the mind can take in at once, and educational psychologist David Ausubel',r:'Beginners get small steps and a full worked example before trying alone. Support fades as skill grows.'},
 {t:'One idea at a time',who:'Richard Mayer, who researches how people learn from lessons, and Barbara Oakley, creator of the course Learning How to Learn',r:'Each lesson teaches one main idea in small chunks. What matters is made obvious and extras are cut.'},
 {t:'Pull it from memory',who:'Henry Roediger and Mark McDaniel, memory researchers and authors of Make It Stick',r:'Every session after the first opens with recall questions answered without notes. Recall beats rereading.'},
 {t:"Try before you're taught",who:'Robert and Elizabeth Bjork, memory researchers at UCLA, and Nate Kornell, who researches how people learn',r:'A short first attempt before the lesson, even a rough one, makes you notice the answers and remember them better.'},
 {t:'Space it out, then mix it up',who:'Robert and Elizabeth Bjork, memory researchers at UCLA',r:'Skills come back after growing gaps. Once the basics hold, older skills are mixed into new practice.'},
 {t:'Hard is good',who:'Robert and Elizabeth Bjork, memory researchers at UCLA',r:'Practice that feels harder often sticks better. Apprentice tells you when that is happening so you keep going.'},
 {t:'Do the real thing early',who:'Scott Young, author of Ultralearning, and Gary Klein, who studies how experts make decisions on the job',r:'Every session includes practice on the real skill, in varied situations, not only drills.'},
 {t:'Practice at your edge',who:'K. Anders Ericsson, who studied how experts are made',r:'Practice targets what you cannot do yet, one weak spot at a time, with a clear finish line.'},
 {t:'Check your own work',who:'K. Anders Ericsson, who studied how experts are made',r:'You compare your work to examples of good on a few named points. That builds the eye experts have.'},
 {t:'Short, focused sessions',who:'K. Anders Ericsson and Barbara Oakley',r:'Focused practice tires the brain, and rest helps it settle. Sessions stay short, so more time means more sessions, not longer ones.'},
 {t:'Close gaps as you go',who:'Benjamin Bloom, who developed mastery learning, and Manu Kapur, who researches productive struggle',r:'When you get stuck, you get the smallest help that gets you moving, after a moment to try on your own. Whatever stopped you comes back in your next session, so the gap closes instead of growing.'},
 {t:'Decide when and where',who:'Peter Gollwitzer, who researches how plans turn into action',r:'Sessions sit on the days and times you chose, which makes you far more likely to do them.'},
 {t:'Keep your reason in view',who:'Edward Deci and Richard Ryan, who research motivation',r:'Your own reason for learning keeps you going, so lessons tie back to it.'}];
const PANEL=PRINCIPLES.map((p,i)=>`${i+1}. ${p.t} (${p.who}): ${p.r}`).join('\n');

const QS=[
 {k:'learn',t:'What are you trying to learn?'},
 {k:'why',t:'Why do you want to learn it?'},
 {k:'ability',t:"What will you be able to do, and by when?"},
 {k:'examples',t:'Examples of what good looks like'},
 {k:'great',t:'The least that would feel worth it, and a great result'},
 {k:'prior',t:"What you already know, and what happened when you tried"},
 {k:'time',t:'Time each week, and when and where'},
 {k:'materials',t:'What you have to learn from'}];
const SLOTS=[
 {k:'reference',t:'Reference',w:'The manual or core text you look things up in'},
 {k:'demo',t:'Demonstrations',w:'Someone doing it well, step by step'},
 {k:'practice',t:'Practice',w:'Apprentice builds exercises and drills into your sessions. Add your own if you have them.',auto:'Built into your sessions'},
 {k:'examples',t:'Examples of good',w:'What you are aiming for'},
 {k:'feedback',t:'Feedback',w:'You check your own work against your examples of good. A teacher or friend is a bonus, not a must.',auto:'You check your own work in each session'}];
const AREAS={foundation:'Foundations',core:'Core skills',applied:'Putting it together'};

const opener={r:'mentor',t:"Hi. I'll ask eight short questions to set up your learning project, one at a time. Short answers are fine, and I'll ask a follow-up if I need more.\n\nFirst: what are you trying to learn?"};
const blank=()=>({status:'intake',chat:[opener],answers:{},current:1,materials:[],gaps:[],plan:null,done:{},talk:[],stuck:[]});
const ST={},OPEN=new Set();
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName==='DETAILS'&&d.dataset.n){d.open?OPEN.add(+d.dataset.n):OPEN.delete(+d.dataset.n)}},true);
/* wait for the current job to finish (up to 2 minutes) instead of silently ignoring a click */
const idle=async()=>{for(let i=0;busy&&i<1200;i++)await new Promise(r=>setTimeout(r,100))};
let P=blank(),MINE=null,EX=false,busy=false,store={mode:'local'},lastView='',started=false,backTo='';

function note(t){$('#note').textContent=t||''}
function say(t){document.querySelectorAll('.bmsg').forEach(e=>{e.textContent=t||'';e.classList.toggle('working',!!t&&busy)})}

