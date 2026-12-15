/* session sizing comes from the rules, not from dividing the week */
function weekly(){
  const n=+P.answers.weeklyMinutes;if(n>0)return n;const s=String(P.answers.time||'');
  const h=/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h)\b/i.exec(s);if(h)return Math.round(parseFloat(h[1])*60);
  const m=/(\d+)\s*min/i.exec(s);return m?+m[1]:120;
}
function sizing(){const W=weekly();return{W,per:Math.max(1,Math.min(10,Math.round(W/30))),early:[20,30],later:[25,45],max:45}}
const capFor=n=>n<=4?30:45;

