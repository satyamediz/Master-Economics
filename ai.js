(()=>{
const MODELS=['gemini-3.8-flash','gemini-3.5-flash-lite'];
const key=()=>{try{return localStorage.getItem('gk')||''}catch(e){return ''}};
const inExam=()=>location.hash==='#run'&&T&&T.mode==='e'&&!T.done;
let hist=[],busy=false;
const PROXY=(window.AI_URL||'').trim();
const css=document.createElement('style');
css.textContent=`#aiB{position:fixed;right:14px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:60;border:0;border-radius:28px;padding:14px 18px;background:var(--pr);color:#fff;font:600 15px var(--f);box-shadow:0 6px 20px #0004;cursor:pointer}body.exam #aiB{display:none}
#aiP{position:fixed;inset:0;z-index:70;background:var(--bg);color:var(--tx);display:none;flex-direction:column;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);font:15.5px/1.65 var(--f)}
#aiP button{border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.aw{width:100%;max-width:760px;margin:0 auto;padding:0 16px;box-sizing:border-box}
#aiH{display:flex;align-items:center;gap:6px;padding-top:10px;padding-bottom:10px}#aiH b{flex:1;font-size:17px}#aiH button{padding:8px 10px;color:var(--mu)}
#aiS{flex:1;overflow:auto}#aiW h2{font-size:30px;line-height:1.25;margin:9vh 0 6px;color:var(--pr)}#aiW p{color:var(--mu);margin:0 0 22px}
#aiG{display:grid;grid-template-columns:1fr 1fr;gap:10px}#aiP #aiG button{background:var(--sf);border-radius:18px;padding:14px;text-align:left;min-height:86px}#aiG small{display:block;color:var(--mu);line-height:1.4}
.am{margin:18px 0;white-space:pre-wrap;overflow-wrap:anywhere}.am.me{background:var(--s2);border-radius:20px 20px 4px 20px;padding:10px 16px;width:fit-content;max-width:85%;margin-left:auto}
.am.ai::before{content:"✦ AI Teacher";display:block;color:var(--pr);font-weight:600;margin-bottom:4px}#aiP .am button{display:block;color:var(--mu);font-size:13px;padding:6px 0}
.dots{animation:aip 1s infinite alternate;color:var(--mu)}@keyframes aip{to{opacity:.3}}@media(prefers-reduced-motion:reduce){.dots{animation:none}}
#aiC{display:none;gap:8px;overflow-x:auto;padding-bottom:8px}#aiP.chat #aiC{display:flex}#aiP #aiC button{background:var(--sf);border-radius:16px;padding:6px 12px;white-space:nowrap;font-size:14px}
#aiF{display:flex;align-items:flex-end;gap:8px;background:var(--sf);border:1px solid var(--s2);border-radius:28px;padding:6px 6px 6px 18px}
#aiI{flex:1;min-width:0;border:0;outline:0;resize:none;background:none;color:var(--tx);font:16px/1.4 var(--f);padding:10px 0;max-height:120px}
#aiP #aiGo{width:44px;height:44px;border-radius:50%;background:var(--pr);color:#fff;font-size:20px}#aiN{text-align:center;color:var(--mu);font-size:12px;padding:6px 0 8px}`;
document.head.appendChild(css);
const card=(a,t,d)=>`<button data-a="${a}">${t}<small>${d}</small></button>`;
document.body.insertAdjacentHTML('beforeend',`<button id="aiB">✦ AI Teacher</button><div id="aiP" role="dialog" aria-label="AI Teacher"><div class="aw" id="aiH"><b>✦ AI Teacher</b>${PROXY?'':'<button data-a="key">Setup</button>'}<button data-a="new">Nayi chat</button><button data-a="x" aria-label="Band karo">✕</button></div><div id="aiS"><div class="aw"><div id="aiW"><h2>Namaste, aaj kya padhna hai?</h2><p>CA Foundation Economics ka koi bhi doubt poochho.</p><div id="aiG">${card('q','Question samjhao','Jo practice me khula hai')}${card('weak','Meri weakness','Baar baar ki galtiyan')}${card('drill','Galat questions','Unki dobara practice')}${card('plan','Aaj ka plan','2 ghante ki padhai')}</div></div><div id="aiL" aria-live="polite"></div></div></div><div class="aw"><div id="aiC"><button data-a="q">Samjhao</button><button data-a="weak">Weakness</button><button data-a="drill">Galat questions</button><button data-a="plan">Plan</button></div><div id="aiF"><textarea id="aiI" rows="1" placeholder="Apna doubt likho" aria-label="Apna doubt likho"></textarea><button id="aiGo" data-a="send" aria-label="Bhejo">↑</button></div><div id="aiN">AI galti kar sakta hai. Zaroori baat ICAI material se match karo.</div></div></div>`);
const P=document.getElementById('aiP'),L=document.getElementById('aiL'),I=document.getElementById('aiI'),S=document.getElementById('aiS'),GO=document.getElementById('aiGo'),W=document.getElementById('aiW');
let log=ld('aichat',[]),ctl=null;
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^#{1,4} (.*)$/gm,'<b>$1</b>').replace(/^(\s*)[*-] /gm,'$1• ');
const say=(t,me)=>{W.style.display='none';document.getElementById('aiP').classList.add('chat');const d=document.createElement('div');d.className='am '+(me?'me':'ai');d.innerHTML=md(t);L.appendChild(d);S.scrollTop=S.scrollHeight;return d};
const copyBtn=(d,t)=>{const b=document.createElement('button');b.textContent='Copy';b.onclick=()=>navigator.clipboard?.writeText(t).then(()=>b.textContent='Copied');d.appendChild(b)};
log.forEach(m=>{const d=say(m.t,m.me);if(!m.me)copyBtn(d,m.t);hist.push({role:m.me?'user':'model',parts:[{text:m.p||m.t}]})});hist=hist.slice(-8);
const wrong=()=>UQ.filter(q=>ST[q.k]&&(ST[q.k][0]>ST[q.k][1])).sort((a,b)=>(ST[a.k][2]-ST[b.k][2])||((ST[b.k][0]-ST[b.k][1])-(ST[a.k][0]-ST[a.k][1])));
function report(){
 const m={};UQ.forEach(q=>{const s=ST[q.k];if(!s)return;const k=CN(q.c)+' > '+q.t,x=m[k]||(m[k]=[0,0]);x[0]+=s[0];x[1]+=s[0]-s[1]});
 const top=Object.entries(m).filter(e=>e[1][1]).sort((a,b)=>b[1][1]-a[1][1]).slice(0,8).map(e=>`${e[0]}: ${e[1][1]} galat / ${e[1][0]} attempts`);
 const ex=wrong().slice(0,6).map(q=>`Q: ${q.q} | Sahi: ${q.o[q.a]} | ${ST[q.k][0]-ST[q.k][1]} baar galat`);
 const tests=ld('h',[]).slice(-5).map(h=>`${h.d} ${h.t}: score ${h.sc}`);
 return top.length?`Weak topics:\n${top.join('\n')}\nGalat questions:\n${ex.join('\n')}\nRecent tests:\n${tests.join('\n')}`:'Abhi koi galat attempt record nahi hai.';
}
function current(){
 if(location.hash!=='#run'||!T||T.done||T.mode!=='p')return null;
 const q=T.qs[T.i],a=T.a[T.i];
 return {a,text:`Question: ${q.q}\nOptions: ${q.o.map((o,i)=>'ABCD'[i]+') '+o).join('; ')}\nApp ki answer key: ${'ABCD'[q.a]}\nApp ka reason: ${q.e||'nahi diya'}\nStudent ka answer: ${a===undefined?'abhi nahi diya':'ABCD'[a]}`};
}
const sys=()=>`Tum CA Foundation Paper 4 Business Economics (Jan 2027) ke teacher ho. Simple Hinglish me, chhote steps aur example se samjhao. Sirf ICAI Foundation Economics syllabus: ${CHS.map(c=>CN(c)).join('; ')}. Bahar ka sawal ho to politely mana karo. Koi fact, page number ya ICAI quote banao mat; sure na ho to bolo "ICAI study material se check karo". App ki answer key galat lage to saaf batao. Agar student ne abhi answer nahi diya to sirf hint do, answer mat batao.`;
async function call(){
 let err='';
 for(const m of MODELS){
  ctl=new AbortController();let late=false;const c=ctl,t=setTimeout(()=>{late=true;c.abort()},60000);
  const payload={systemInstruction:{parts:[{text:sys()}]},contents:hist,generationConfig:{maxOutputTokens:4000}};
  try{
   const r=await fetch(PROXY||`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',signal:c.signal,headers:PROXY?{'Content-Type':'application/json'}:{'Content-Type':'application/json','x-goog-api-key':key()},body:JSON.stringify(PROXY?{model:m,payload}:payload)});
   const j=await r.json();
   if(r.ok){const x=(j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(x)return x;err='Khali jawab aaya, dobara poochho.';continue}
   err=r.status===429?'Aaj ya is minute ki free limit khatam. Thodi der baad try karo.':'AI abhi connect nahi hua (error '+r.status+'). '+(j.error?.message||'');
   if([400,401,403].includes(r.status))break;
  }catch(e){if(e.name==='AbortError'&&!late)throw new Error('Jawab rok diya.');err='Internet ya server se connection nahi hua. Dobara try karo.'}finally{clearTimeout(t)}
 }
 throw new Error(err);
}
async function ask(shown,prompt){
 if(busy)return;
 if(!PROXY&&!key())return void say('AI abhi setup nahi hua. App ke owner ko ek baar "Setup" karna hai.');
 busy=true;GO.textContent='■';GO.setAttribute('aria-label','Roko');say(shown,true);
 const d=say('');d.innerHTML='<span class="dots">Soch raha hoon...</span>';
 const turn={role:'user',parts:[{text:prompt}]};hist.push(turn);
 try{const x=await call();d.innerHTML=md(x);copyBtn(d,x);hist.push({role:'model',parts:[{text:x}]});hist=hist.slice(-8);log.push({me:1,t:shown,p:prompt},{t:x});log=log.slice(-20);sv('aichat',log)}
 catch(e){d.textContent=e.message;hist=hist.filter(h=>h!==turn)}
 busy=false;GO.textContent='↑';GO.setAttribute('aria-label','Bhejo');
}
const open=()=>{if(inExam())return alert('Test chal raha hai. Submit ke baad AI khulega.');P.style.display='flex'};
const explain=()=>{const c=current();if(!c)return say('Pehle Practice me koi question kholo, ya apna question neeche likho.');ask('Ye question samjhao',c.text+(c.a===undefined?'\nHint do.':'\nSahi option kyun sahi hai, baaki kyun galat, concept aur yaad rakhne ki trick batao.'))};
const act={
 x:()=>P.style.display='none',
 new:()=>{if(busy)return;hist=[];log=[];sv('aichat',log);L.textContent='';W.style.display='';P.classList.remove('chat')},
 key:()=>{const k=prompt('Gemini API key paste karo (hatane ke liye khali chhodo). Ye sirf is phone me save hogi.',key());if(k===null)return;try{k.trim()?localStorage.setItem('gk',k.trim()):localStorage.removeItem('gk');say(k.trim()?'Key save ho gayi.':'Key hata di.')}catch(e){say('Browser key save nahi kar pa raha.')}},
 q:explain,
 weak:()=>ask('Meri weakness batao','Mera data:\n'+report()+'\nBatao main kya baar baar galat kar raha hoon, har weak concept samjhao, aur 3 check-questions pucho. Sirf is data par bolo.'),
 plan:()=>ask('Aaj ka plan','Aaj '+new Date().toDateString()+' hai, exam January 2027 me. Mera data:\n'+report()+'\nAaj ka 2 ghante ka Economics plan do.'),
 drill:()=>{const w=wrong().slice(0,20);if(!w.length)return say('Abhi koi galat question nahi hai. Pehle thoda practice karo.');T={t:'AI drill: galat questions',qs:w,a:{},r:{},i:0,done:false,mode:'p'};P.style.display='none';location.hash='run';route()},
 send:()=>{if(busy)return ctl?.abort();const v=I.value.trim();if(!v)return;if(!PROXY&&!key())return void say('Pehle "Setup" karo.');I.value='';I.style.height='';const c=current();ask(v,(c?c.text+'\n\n':'')+v)}
};
document.getElementById('aiB').onclick=open;
P.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a)act[a]()};
I.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(!busy)act.send()}};
I.oninput=()=>{I.style.height='';I.style.height=I.scrollHeight+'px'};
document.getElementById('sb')?.insertAdjacentHTML('beforeend','<a id="aiNav">✦ AI Teacher</a>');
document.getElementById('aiNav')?.addEventListener('click',open);
addEventListener('hashchange',()=>{P.style.display='none'});
const oldP=runP;
runP=q=>{oldP(q);const b=document.createElement('button');b.className='opt';b.textContent=T.a[T.i]===undefined?'AI se hint lo':'AI se samjho';b.onclick=()=>{open();explain()};document.querySelector('#m .card')?.appendChild(b)};
if(location.hash==='#run'&&T&&T.mode==='p')run();
})();
