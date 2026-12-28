(()=>{
const N=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const ok=q=>q.v!=='D'&&q.v!=='U';
const YS=Object.keys(SES).filter(y=>/202[56]$/.test(y)).sort((a,b)=>ordS(b)-ordS(a));
const uniq=a=>[...new Map(a.map(q=>[q.k,q])).values()];
const RECENT=uniq(YS.flatMap(y=>SES[y])),RK=new Set(RECENT.map(q=>q.k));
// repeated: same sawal + same sahi jawab 2 ya zyada exams me, ya app ke chapter repeat list me
const G=new Map();Q.filter(q=>ok(q)&&q.y!=='Practice').forEach(q=>{const k=N(q.q)+'|'+N(q.o[q.a]);const g=G.get(k)||{q,s:new Set()};g.s.add(q.y);G.set(k,g)});
const REP={};CHS.forEach(c=>{const list=(AN[c].reps||[]).map(r=>N(r[0]));
 REP[c]=[...G.values()].filter(g=>g.q.c===c&&(g.s.size>1||list.some(t=>t.length>15&&N(g.q.q).startsWith(t)))).sort((a,b)=>b.s.size-a.s.size).map(g=>g.q)});
const rank=q=>RK.has(q.k)?0:q.y==='Practice'?2:1;
startP=(c,t)=>startQuiz(CN(c)+(t?' · '+t:''),shuf(pool(c).filter(q=>t===null||q.t===t),Date.now()%1000).sort((a,b)=>rank(a)-rank(b)));
const btn=(box,label,title,qs,cls)=>{if(!qs.length)return;const b=document.createElement('button');b.textContent=`${label} (${qs.length})`;if(cls)b.className=cls;b.onclick=()=>startQuiz(title,qs);box.appendChild(b)};
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html||'';return e};
const row=(card,name,c)=>{const r=el('div','row sp',`<span>${name}</span>`),a=el('span','row');r.style.cssText='padding:10px 0;border-bottom:1px solid var(--bd)';r.appendChild(a);card.appendChild(r);
 btn(a,'Repeated',CN(c)+' · Repeated PYQs',REP[c]);btn(a,'Recent 2025-26',CN(c)+' · Recent PYQs',RECENT.filter(q=>q.c===c),'g')};
const oPr=practice;
practice=()=>{oPr();const m=document.getElementById('m');
 const a=el('div','card','<h2>Recent PYQs</h2><p class="mu sm">2025 aur 2026 ke asli exam questions.</p>'),w=el('div','row');w.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px';a.appendChild(w);
 btn(w,'Saare recent','Recent PYQs 2025-26',RECENT);YS.forEach(y=>btn(w,y,'PYQ · '+y,SES[y],'g'));w.firstChild.style.gridColumn='1/-1';
 const b=el('div','card','<h2>Repeated questions</h2><p class="mu sm">Jo sawal exam me baar baar aaye hain, chapter wise.</p>');CHS.forEach(c=>row(b,CN(c),c));
 m.querySelector('.v').after(a,b);b.after(el('h2','','Topic wise practice'))};
const oCh=chapter;
chapter=(...x)=>{oCh(...x);const m=document.getElementById('m'),c=+x[0],card=el('div','card');row(card,'<b>Exam ke important sawal</b>',c);card.firstChild.style.border='0';const t=m.querySelector('.tabs');t?t.before(card):m.prepend(card)};
if(/^#(practice|chapter-)/.test(location.hash))route();
})();
