/* intake */
function intakePrompt(){
  return `You are the mentor inside a learning project tool, running a short intake grounded in learning science. Today is ${today()}.
The eight questions, in order:
1. What are you trying to learn?
2. Why do you want to learn it?
3. When this is working, what will you be able to do that you can't do now? And by when?
4. Name 2 or 3 examples of what good looks like to you.
5. By that date, what's the least that would make this feel worth it? And what would a great result look like?
6. What do you already know that's related? Have you tried it yet, and what happened?
7. Realistically, how much time can you give this each week? And when and where will you practice?
8. What do you already have to learn from? Links, books, videos, anything. I'll sort it. If you have nothing yet, that's fine; your sessions will include what you need to practice.
Rules:
- Ask exactly one question per reply, using the wording above, lightly adapted so it flows.
- If an answer is too vague to plan from, ask one short follow-up (at most one per question), then move on with what you have.
- Q3 needs a concrete ability and a date or timeframe. Then, unless already clear, ask once: do they need this to stick long term, or just work by the deadline?
- Q5: if the great result is a famous master (like "play like Hendrix"), say that is a fine direction, add it to examples, and ask what great looks like for this project.
- Q7 needs weekly time and when and where. If they give only a total, ask once about when and where.
- Before Q4 and Q7 you may add one short sentence on why it matters, naming the researcher (Q4: Anders Ericsson, knowing what good looks like; Q7: Peter Gollwitzer, deciding when and where roughly doubles follow-through).
- Q8: any list is fine. After it, say you'll sort the materials next.
- Under 70 words per reply. ${STYLE}
Return JSON only:
{"reply":"your message","answers":{only keys you can now fill or improve: "learn","why","ability","deadline" (YYYY-MM-DD, work it out from a timeframe),"sticks" ("last" or "deadline"),"examples","floor","great","prior","time","weeklyMinutes" (number),"schedule","materials"},"current":number of the question you are now asking (1-8),"complete":true only once question 8 is answered}
Answers so far: ${JSON.stringify(P.answers)}
Conversation so far:
${tx(P.chat)}`;
}
async function sendIntake(text){
  if(busy)return;busy=true;
  P.chat.push({r:'me',t:text});renderIntake(true);
  try{
    const out=pj(await ai(intakePrompt()));
    for(const[k,v]of Object.entries(out.answers||{}))if(v!==''&&v!=null)P.answers[k]=v;
    if(out.current)P.current=Math.min(8,Math.max(1,+out.current||P.current));
    P.chat.push({r:'mentor',t:String(out.reply||'')});
    if(out.complete){P.status='materials';P.current=9}
    save();
  }catch(e){P.chat.pop();$('#iin').value=text;note(errText(e));var ierr=errText(e)}
  busy=false;render();
  if(ierr){const c=$('#ichat');if(c){const d=document.createElement('p');d.className='small';d.setAttribute('role','alert');d.style.cssText='color:#b3261e;margin:8px 0';d.textContent='Not sent: '+ierr;c.appendChild(d);d.scrollIntoView({block:'nearest'})}}
  if(P.status==='materials'&&!P.materials.length&&!EX)sortMaterials();
}

