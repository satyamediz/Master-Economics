(()=>{
const MODELS=['gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite'];
const key=()=>{try{return localStorage.getItem('gk')||''}catch(e){return ''}};
const PROXY=(window.AI_URL||'').trim();
const inExam=()=>location.hash==='#run'&&T&&T.mode==='e'&&!T.done;
let busy=false,ctl=null,chats=ld('aichats',null),cur=null;
if(!chats){const old=ld('aichat',[]);chats=old.length?[{id:1,n:'Purani chat',m:old}]:[]}
const dk='--bg:#262624;--side:#1f1e1d;--box:#30302e;--bub:#171716;--line:#3f3e3a;--tx:#f0eee6;--mu:#a6a39a;--pr:#d97757';
const css=document.createElement('style');
css.textContent=`#aiB{position:fixed;right:14px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:60;padding:13px 18px;background:#c15f3c;color:#fff;box-shadow:0 8px 24px #0003}body.exam #aiB{display:none}
#aiP{--bg:#faf9f5;--side:#f0eee6;--box:#fff;--bub:#f0eee6;--line:#e3e0d5;--tx:#262624;--mu:#73716a;--pr:#c15f3c;--ui:'Plus Jakarta Sans',system-ui,sans-serif;--se:'Source Serif 4',Georgia,serif;position:fixed;inset:0;z-index:70;display:none;background:var(--bg);color:var(--tx);font:15px/1.55 var(--ui);padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
:root[data-theme=dark] #aiP{${dk}}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) #aiP{${dk}}}
#aiP *{box-sizing:border-box}#aiP button{background:none;color:inherit;font:500 14px var(--ui);border-radius:10px;padding:8px 10px}#aiP button:focus-visible{outline:2px solid var(--pr)}
.z-side{width:272px;flex:none;background:var(--side);display:flex;flex-direction:column;padding:12px;gap:6px}
.z-list{flex:1;overflow:auto}.z-row{display:flex;border-radius:10px}.z-row.on,.z-row:hover{background:var(--line)}#aiP .z-row button:first-child{flex:1;text-align:left;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.z-main{flex:1;min-width:0;display:flex;flex-direction:column}.z-top{display:flex;align-items:center;gap:8px;padding:8px 10px}.z-top span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:600}
.z-sc{flex:1;overflow:auto}.z-w{max-width:740px;margin:0 auto;padding:0 18px;width:100%}
.z-hi{font:400 32px/1.25 var(--se);text-align:center;margin:10vh 0 26px}.z-hi i{color:var(--pr);font-style:normal}
.z-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}#aiP .z-g button{border:1px solid var(--line);background:var(--box);border-radius:16px;text-align:left;padding:14px;min-height:80px}.z-g small{display:block;color:var(--mu);font-weight:400}
.z-u{margin:18px 0 18px auto;width:fit-content;max-width:85%;background:var(--bub);border-radius:18px;padding:10px 16px;white-space:pre-wrap;overflow-wrap:anywhere}
.z-a{margin:18px 0 24px;background:transparent}.z-t{font:400 17.5px/1.7 var(--se);white-space:pre-wrap;overflow-wrap:anywhere}.z-t b{font-weight:600}.z-t code{font-size:.85em;background:var(--bub);padding:1px 5px;border-radius:5px}
#aiP .z-act button{color:var(--mu);font-size:13px;padding:6px 8px 6px 0}.z-th,.z-td{display:flex;gap:10px;align-items:center;color:var(--mu);font-size:14px;margin-bottom:8px}
.z-orb{width:15px;height:15px;background:var(--pr);animation:zo 1.6s ease-in-out infinite}.z-sh{animation:zs 1.2s ease-in-out infinite alternate}
.z-box{border:1px solid var(--line);background:var(--box);border-radius:22px;padding:10px 10px 8px 16px;box-shadow:0 6px 28px #0000000d}.z-box:focus-within{border-color:var(--mu)}
#aiI{width:100%;border:0;outline:0;resize:none;background:none;color:var(--tx);font:16px/1.45 var(--ui);max-height:140px;padding:2px 0}
.z-bar{display:flex;align-items:center;gap:4px;overflow-x:auto}.z-bar button{white-space:nowrap;color:var(--mu)!important}#aiP #aiGo{margin-left:auto;background:var(--pr);color:#fff!important;width:38px;height:38px;flex:none;font-size:19px}
.z-note{text-align:center;color:var(--mu);font-size:12px;padding:6px 0}.z-shade{display:none}
@keyframes zo{50%{border-radius:50%;transform:rotate(135deg) scale(.65)}}@keyframes zs{to{opacity:.35}}
@media(max-width:799px){.z-side{position:absolute;z-index:2;top:0;bottom:0;left:0;transform:translateX(-101%);visibility:hidden;transition:.25s}#aiP.side .z-side{transform:none;visibility:visible}#aiP.side .z-shade{display:block;position:absolute;inset:0;background:#0006;z-index:1}}
@media(min-width:800px){.z-menu{visibility:hidden}}@media(prefers-reduced-motion:reduce){#aiP *{animation:none!important;transition:none!important}}`;
const grain="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E\")";
const glow=a=>`${grain},radial-gradient(75% 42% at 0% 6%,rgba(232,118,62,${a}),transparent 70%),radial-gradient(60% 34% at 16% 0%,rgba(176,134,12,${a}),transparent 72%),radial-gradient(70% 40% at 104% 2%,rgba(134,62,238,${a}),transparent 72%),radial-gradient(55% 26% at 58% -3%,rgba(178,142,224,${a}),transparent 72%),radial-gradient(32% 48% at 108% 40%,rgba(180,135,150,${a*.8}),transparent 70%)`;
css.textContent+=`#aiP#aiP{--bg:#0e0c2b;--side:#0b0922;--box:rgba(255,255,255,.06);--bub:rgba(139,104,232,.24);--line:rgba(167,139,250,.22);--tx:#fff;--mu:#b9b5d6;--pr:#7650d6;--ui:'Jost',system-ui,sans-serif;--se:'Jost',system-ui,sans-serif;--hd:'League Spartan','Jost',system-ui,sans-serif;color-scheme:dark}
#aiP .z-main{background:${glow(.92)},#0e0c2b}#aiP.chat .z-main{background:${glow(.3)},#0e0c2b}
#aiP .z-hi{margin:5vh 0 0;font-family:var(--hd)}.z-eye{display:inline-block;border:solid #7650d6;border-width:0 2px;padding:6px 18px;font:400 14px var(--ui);letter-spacing:.06em}
.z-hi h1{margin:14px 0 6px;color:#fff;font:800 clamp(42px,13vw,76px)/1 var(--hd);letter-spacing:.01em}
.z-sub{display:flex;justify-content:center;align-items:center;gap:16px;text-align:left;font:700 clamp(22px,6.5vw,34px)/1.15 var(--hd)}.z-sub i{width:52px;height:52px;background:#7650d6;clip-path:polygon(16% 0,74% 58%,100% 32%,100% 100%,32% 100%,58% 74%,0 16%)}
.z-arc{height:74px;margin-top:18px;overflow:hidden;position:relative}.z-arc::before{content:"";position:absolute;left:-12%;right:-12%;top:22px;height:420px;border-radius:50%;border-top:3px solid #a78bfa;box-shadow:0 -4px 22px 2px rgba(139,104,246,.75),inset 0 8px 20px -6px rgba(139,104,246,.8)}
#aiP .z-g button,.z-box{backdrop-filter:blur(14px)}#aiP .z-g button{font:600 16px var(--ui);transition:transform .2s,border-color .2s}#aiP .z-g button:hover{transform:translateY(-2px);border-color:#a78bfa}.z-g small{font-size:13px}
.z-t{font-size:17px;font-weight:400}.z-t b{color:#cbb8ff;font-weight:600}.z-box:focus-within{border-color:#a78bfa;box-shadow:0 0 24px rgba(139,104,246,.35)}
#aiP .z-side{background:#0b0922}#aiB#aiB{background:linear-gradient(135deg,#8b5cf6,#5b3fc4)}`;
document.head.appendChild(css);
const font=document.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&family=League+Spartan:wght@400;700;800&display=swap';document.head.appendChild(font);
const card=(a,t,d)=>`<button data-a="${a}">${t}<small>${d}</small></button>`;
document.body.insertAdjacentHTML('beforeend',`<button id="aiB">✦ SATYON AI</button><div id="aiP" role="dialog" aria-label="SATYON AI"><div class="z-shade" data-a="side"></div><nav class="z-side"><button data-a="new">＋ Nayi chat</button><div class="z-list" id="aiH"></div>${PROXY?'':'<button data-a="key">Setup (API key)</button>'}</nav><div class="z-main"><div class="z-top"><button class="z-menu" data-a="side" aria-label="Chat history">☰</button><span id="aiN"></span><button data-a="x" aria-label="Band karo">✕</button></div><div class="z-sc" id="aiS"><div class="z-w"><div id="aiW"><div class="z-hi"><div class="z-eye">PADHO. SAMJHO. JEETO.</div><h1>ECONOMICS</h1><div class="z-sub"><i aria-hidden="true"></i><span>DOUBT PUCHHO<br>KHUL KE.</span></div></div><div class="z-arc" aria-hidden="true"></div><div class="z-g">${card('q','Question samjhao','Practice me khula question')}${card('weak','Meri weakness','Baar baar ki galtiyan')}${card('drill','Galat questions','Dobara practice')}${card('plan','Aaj ka plan','2 ghante ki padhai')}</div></div><div id="aiL" aria-live="polite"></div></div></div><div class="z-w"><div class="z-box"><textarea id="aiI" rows="1" placeholder="Economics ka doubt likho" aria-label="Doubt likho"></textarea><div class="z-bar"><button data-a="q">Samjhao</button><button data-a="weak">Weakness</button><button data-a="plan">Plan</button><button data-a="drill">Drill</button><button id="aiGo" data-a="send" aria-label="Bhejo">↑</button></div></div><div class="z-note">AI galti kar sakta hai. Zaroori baat ICAI material se match karo.</div></div></div></div>`);
const el=i=>document.getElementById(i),P=el('aiP'),L=el('aiL'),I=el('aiI'),S=el('aiS'),GO=el('aiGo');
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/^#{1,4} (.*)$/gm,'<b>$1</b>').replace(/^(\s*)[*-] /gm,'$1• ');
const node=(c,h)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h||'';L.appendChild(d);return d};
const btn=(box,t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>f(b);box.appendChild(b)};
const save=()=>{chats=chats.slice(0,30);sv('aichats',chats)};
const down=()=>{S.scrollTop=S.scrollHeight};
const actions=(d,t)=>{const a=document.createElement('div');a.className='z-act';d.appendChild(a);btn(a,'Copy',b=>navigator.clipboard?.writeText(t).then(()=>b.textContent='Copied'))};
function note(t){P.classList.add('chat');el('aiW').style.display='none';node('z-a',`<div class="z-t">${esc(t)}</div>`);down()}
function render(){
 L.textContent='';el('aiW').style.display=cur?'none':'';P.classList.toggle('chat',!!cur);el('aiN').textContent=cur?cur.n:'SATYON AI';
 cur?.m.forEach(m=>{if(m.me)node('z-u').textContent=m.t;else actions(node('z-a',`<div class="z-t">${md(m.t)}</div>`),m.t)});
 if(cur&&cur.m.at(-1)?.me&&!busy){const c=cur,d=node('z-a z-act','<div class="z-t">Is sawal ka jawab abhi nahi aaya.</div>');btn(d,'Dobara try karo',()=>run(c))}
 const H=el('aiH');H.textContent='';
 chats.forEach(c=>{const r=document.createElement('div');r.className='z-row'+(c===cur?' on':'');H.appendChild(r);
  btn(r,c.n,()=>{cur=c;P.classList.remove('side');render()});
  btn(r,'✕',()=>{if(!confirm('Ye chat delete karein?'))return;chats=chats.filter(x=>x!==c);if(cur===c)cur=null;save();render()});r.lastChild.setAttribute('aria-label','Chat delete karo')});
 down();
}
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
const sys=()=>`Tumhara naam SATYON AI hai aur tum isi app ke andar ho. Har naye sawal ke saath app ka live data milta hai, isliye kabhi mat kaho ki app ya portal nahi dekh sakte. Jis cheez ka data nahi hai use saaf batao, banao mat. Tum CA Foundation Paper 4 Business Economics (Jan 2027) ke teacher ho. Simple Hinglish me, tables aur LaTeX ke bina, chhote heading aur points me, chhote steps aur example se samjhao. Sirf ICAI Foundation Economics syllabus: ${CHS.map(c=>CN(c)).join('; ')}. Bahar ka sawal ho to politely mana karo. Koi fact, page number ya ICAI quote banao mat; sure na ho to bolo "ICAI study material se check karo". App ki answer key galat lage to saaf batao. Agar student ne abhi answer nahi diya to sirf hint do, answer mat batao.`;
async function call(ctx){
 let err='',retry=true;const start=Date.now(),stopped=()=>new Error('Jawab rok diya.');
 for(let round=0;round<3&&retry&&Date.now()-start<90000;round++){
  if(round){const el=document.querySelector('#aiL .z-a:last-child .z-sh');if(el)el.textContent='Server busy hai, dobara koshish';ctl=new AbortController();await new Promise(r=>setTimeout(r,round*3000));if(ctl.signal.aborted)throw stopped()}
  retry=false;
  for(const m of MODELS){
   ctl=new AbortController();let late=false;const c=ctl,t=setTimeout(()=>{late=true;c.abort()},45000);
   const payload={systemInstruction:{parts:[{text:sys()}]},contents:ctx.map((m,i)=>i<ctx.length-1?m:{role:m.role,parts:[{text:appData()+'\n\nSTUDENT KA SAWAL:\n'+m.parts[0].text}]}),generationConfig:{maxOutputTokens:4000}};
   try{
    const r=await fetch(PROXY||`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',signal:c.signal,headers:PROXY?{'Content-Type':'application/json'}:{'Content-Type':'application/json','x-goog-api-key':key()},body:JSON.stringify(PROXY?{model:m,payload}:payload)});
    const j=await r.json(),msg=j.error?.message||'';
    if(r.ok){const x=(j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(x)return x;err='Khali jawab aaya, dobara poochho.';continue}
    if(msg==='Galat model')continue;
    if(r.status>=500){retry=true;err='AI server par abhi bahut bheed hai. 1-2 minute baad "Dobara try karo" dabao.';continue}
    if(r.status===429){err='Free limit abhi khatam hai. Thodi der baad try karo.';continue}
    err='AI connect nahi hua (error '+r.status+'). '+msg;
    if([400,401,403].includes(r.status))throw Object.assign(new Error(err),{fatal:true});
   }catch(e){if(e.fatal)throw e;if(e.name==='AbortError'&&!late)throw stopped();retry=true;err='Internet ya server se connection nahi hua. Dobara try karo.'}finally{clearTimeout(t)}
   if(Date.now()-start>90000)break;
  }
 }
 throw new Error(err);
}
function reveal(box,x){
 const w=x.split(/(\s+)/),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0;
 return new Promise(done=>{const step=()=>{i=still||ctl.signal.aborted||!box.isConnected?w.length:i+Math.max(2,Math.ceil(w.length/90));const end=S.scrollHeight-S.scrollTop-S.clientHeight<90;box.innerHTML=md(w.slice(0,i).join(''));if(end)down();i<w.length?setTimeout(step,28):done()};step()});
}
async function run(c){
 if(busy)return;
 busy=true;GO.textContent='■';GO.setAttribute('aria-label','Roko');render();
 const d=node('z-a','<div class="z-th" role="status"><i class="z-orb"></i><span class="z-sh">Soch raha hai</span><time>0s</time></div>'),t0=Date.now(),sec=()=>Math.round((Date.now()-t0)/1000);down();
 const tk=setInterval(()=>{d.querySelector('time')&&(d.querySelector('time').textContent=sec()+'s')},1000);
 let fail='';
 try{
  const x=await call(c.m.slice(-9).map(m=>({role:m.me?'user':'model',parts:[{text:m.p||m.t}]})));clearInterval(tk);
  c.m.push({t:x});save();
  d.innerHTML=`<div class="z-td">✦ ${Math.max(1,sec())} second socha</div><div class="z-t"></div>`;await reveal(d.lastChild,x);
 }catch(e){fail=e.message}
 clearInterval(tk);busy=false;GO.textContent='↑';GO.setAttribute('aria-label','Bhejo');
 if(cur===c){render();if(fail){const t=L.lastChild?.querySelector('.z-t');if(t)t.textContent=fail}}
}
function ask(shown,prompt){
 if(busy)return;
 if(!PROXY&&!key())return note('AI abhi setup nahi hua. History button ke andar "Setup" dabao.');
 if(!cur){cur={id:Date.now(),n:shown.slice(0,40),m:[]}}
 if(cur.m.at(-1)?.me)cur.m.pop();
 cur.m.push({me:1,t:shown,p:prompt});chats=[cur,...chats.filter(c=>c!==cur)];save();run(cur);
}
const open=()=>{if(inExam())return alert('Test chal raha hai. Submit ke baad AI khulega.');P.style.display='flex';render()};
const close=()=>{P.style.display='none';P.classList.remove('side')};
const explain=()=>{const c=current();if(!c)return note('Pehle Practice me koi question kholo, ya apna question neeche likho.');ask('Ye question samjhao',c.text+(c.a===undefined?'\nHint do.':'\nSahi option kyun sahi hai, baaki kyun galat, concept aur yaad rakhne ki trick batao.'))};
const act={
 x:close,side:()=>P.classList.toggle('side'),
 new:()=>{cur=null;P.classList.remove('side');render()},
 key:()=>{const k=prompt('Gemini API key paste karo (khali chhodo to hat jayegi)',key());if(k===null)return;try{k.trim()?localStorage.setItem('gk',k.trim()):localStorage.removeItem('gk')}catch(e){}P.classList.remove('side');note(k.trim()?'Key save ho gayi.':'Key hata di.')},
 q:explain,
 weak:()=>ask('Meri weakness batao','Mera data:\n'+report()+'\nBatao main kya baar baar galat kar raha hoon, har weak concept samjhao, aur 3 check-questions pucho. Sirf is data par bolo.'),
 plan:()=>ask('Aaj ka plan','Aaj '+new Date().toDateString()+' hai, exam January 2027 me. Mera data:\n'+report()+'\nAaj ka 2 ghante ka Economics plan do.'),
 drill:()=>{const w=wrong().slice(0,20);if(!w.length)return note('Abhi koi galat question nahi hai. Pehle thoda practice karo.');T={t:'AI drill: galat questions',qs:w,a:{},r:{},i:0,done:false,mode:'p'};close();location.hash='run';route()},
 send:()=>{if(busy)return ctl?.abort();const v=I.value.trim();if(!v)return;if(!PROXY&&!key())return act.key();I.value='';I.style.height='';const c=current();ask(v,(c?c.text+'\n\n':'')+v)}
};
el('aiB').onclick=open;
P.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a)act[a]()};
P.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')close()};
I.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!busy)act.send()}};
I.oninput=()=>{I.style.height='';I.style.height=I.scrollHeight+'px'};
el('sb')?.insertAdjacentHTML('beforeend','<a id="aiNav">✦ SATYON AI</a>');el('aiNav')?.addEventListener('click',open);
addEventListener('hashchange',close);
const oldP=runP;
function appData(){
 const v=Object.values(ST),sum=k=>v.reduce((n,x)=>n+x[k],0);
 const ch=CHS.map(c=>{const a=acc(c);return `${CN(c)}: ${a.a}/${a.n} kiye, accuracy ${a.ac===null?'-':a.ac+'%'}`});
 const h=ld('h',[]).slice(-10).map(x=>`${x.d} | ${x.t} | score ${x.sc}/${x.n} | accuracy ${x.ac}%`);
 return `APP KA LIVE DATA\nKul: ${v.length} questions, ${sum(0)} attempts, ${sum(1)} sahi.\nChapter-wise:\n${ch.join('\n')}\nPichle tests:\n${h.join('\n')||'abhi koi test nahi'}\n${report()}`;
}
const th=ld('satyq',{}),live={};let pend=null;
function box(host,id,ctx,chips,at){
 const d=document.createElement('div');d.className='s-box';
 d.innerHTML='<div class="s-h">✦ SATYON AI</div><div aria-live="polite"></div><div class="s-ch"></div><div class="s-in"><input placeholder="Yahin doubt poochho" aria-label="SATYON AI se doubt poochho"><button aria-label="Bhejo">↑</button></div>';
 at?host.prepend(d):host.appendChild(d);
 const [,out,cb,row]=d.children,inp=row.firstChild;
 if(id==='home')cb.insertAdjacentHTML('beforebegin','<p class="mu sm">Namaste! Main tumhara AI teacher hoon. Tumhare tests aur practice dekh kar weakness samjhata hoon aur yahin doubt solve karta hoon.</p>');
 const paint=()=>{out.textContent='';(th[id]||[]).forEach(m=>{const u=document.createElement('div');u.className='s-u';u.textContent=m.q;const a=document.createElement('div');a.className='s-a';a.innerHTML=md(m.a);out.append(u,a)});
  if(pend===id){const w=document.createElement('div');w.className='s-w';w.textContent='✦ SATYON AI soch raha hai…';out.appendChild(w)}};
 live[id]=paint;
 const send=async(shown,prompt)=>{
  if(busy||inExam())return;
  if(!PROXY&&!key()){open();return act.key()}
  busy=true;pend=id;paint();let sec=0;const tk=setInterval(()=>{const w=document.querySelector('.s-w');if(w)w.textContent=`✦ SATYON AI soch raha hai… ${++sec}s`},1000);
  const past=(th[id]||[]).slice(-3).flatMap(m=>[{role:'user',parts:[{text:m.q}]},{role:'model',parts:[{text:m.a}]}]);
  let fail='';
  try{const x=await call([...past,{role:'user',parts:[{text:ctx()+'\n\n'+prompt}]}]);th[id]=[...(th[id]||[]),{q:shown,a:x}].slice(-6);Object.keys(th).slice(0,-40).forEach(k=>delete th[k]);sv('satyq',th)}catch(e){fail=e.message}
  clearInterval(tk);busy=false;pend=null;live[id]();
  if(fail){const o=d.isConnected?out:null;if(o){const e=document.createElement('div');e.className='s-w';e.textContent=fail+' ';const r=document.createElement('button');r.textContent='Dobara try karo';r.onclick=()=>send(shown,prompt);e.appendChild(r);o.appendChild(e)}}
 };
 chips.forEach(([t,p])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>send(t,p);cb.appendChild(b)});
 const go=()=>{const v=inp.value.trim();if(!v||busy)return;inp.value='';send(v,v)};
 row.lastChild.onclick=go;inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing)go()};
 paint();
}
const qctx=(q,a)=>()=>`Question: ${q.q}\nOptions: ${q.o.map((o,i)=>'ABCD'[i]+') '+o).join('; ')}\nSahi answer (app key): ${'ABCD'[q.a]}\nReason: ${q.e||'-'}\nStudent ka answer: ${a===undefined?'abhi nahi diya, sirf hint do':'ABCD'[a]}`;
const main=()=>document.getElementById('m');
const weakChips=[['Meri weakness samjhao','Meri weakness chapter aur topic wise samjhao, har weak concept example se, phir 3 check-questions.'],['Aaj kya padhun?','Mere data se aaj ka 2 ghante ka plan do.']];
const baseRunP=oldP;
runP=q=>{baseRunP(q);const a=T.a[T.i];box(main().querySelector('.card'),'q:'+q.k,qctx(q,a),a===undefined?[['Hint do','Sirf hint do.']]:[['Samjhao','Sahi option kyun sahi aur baaki kyun galat, aasan example se.'],['Trick do','Yaad rakhne ki trick do.']])};
const oRes=showResult;
showResult=()=>{oRes();const tab=window.rt||'ov';
 if(tab==='rv')main().querySelectorAll('.card .qt').forEach(p=>{const c=p.closest('.card'),i=parseInt(c.textContent.slice(1))-1,q=T.qs[i];if(!q)return;const b=document.createElement('button');b.className='g';b.textContent='✦ SATYON AI se doubt';b.onclick=()=>{b.remove();box(c,'q:'+q.k,qctx(q,T.S[i].a),[['Samjhao','Ye question aasan bhasha me samjhao.']])};c.appendChild(b)});
 else box(main(),'test:'+ld('h',[]).length+T.t,()=>{const R=T.res,w=T.qs.map((q,i)=>({q,a:T.S[i].a})).filter(x=>x.a!==x.q.a).slice(0,10);return `Abhi ka test: ${T.t}, score ${R.sc}/${T.qs.length}, sahi ${R.c}, galat ${R.w}, chhode ${R.u}.\nGalat/chhode:\n${w.map(x=>`${CN(x.q.c)}: ${x.q.q} | sahi: ${x.q.o[x.q.a]}`).join('\n')}`},[['Is test ki report samjhao','Is test ka analysis karo: kahan marks gaye, kyun, aur aage kya karun.']])};
const wrap=(f,id,chips,top)=>(...x)=>{f(...x);box(main(),id+(x[0]??''),()=>x[0]!==undefined?`Student Chapter "${CN(x[0])}" ke page par hai.`:'',chips,top)};
home=wrap(home,'home',weakChips,true);analysis=wrap(analysis,'analysis',weakChips,true);revision=wrap(revision,'revision',weakChips);
chapter=wrap(chapter,'ch',[['Is chapter me meri performance','Is chapter me meri performance aur kya sudharna hai batao.'],['Chapter samjhao','Is chapter ke main concepts short me samjhao.']]);
const look=document.createElement('style');
const night='--bg:#0c0a24;--sf:#17143a;--s2:#231f4d;--tx:#f4f2ff;--mu:#a9a4cc;--pr:#f4f2ff;--ac:#8b5cf6;--bd:#2d2860;--gl:rgba(20,17,52,.78);--sh:none';
look.textContent=`html:root{--f:'Jost',system-ui,sans-serif;--bg:#f5f3fc;--sf:#fff;--s2:#eeeafb;--tx:#1a1635;--mu:#6d688c;--pr:#1a1635;--ac:#6d45d8;--bd:#e3def5;--gl:rgba(255,255,255,.78);--sh:0 8px 28px rgba(76,48,160,.09)}
@media(prefers-color-scheme:dark){html:root:not([data-theme=light]){${night}}}html:root[data-theme=dark]{${night}}
body{background:radial-gradient(60% 35% at 0 0,rgba(232,118,62,.16),transparent 70%),radial-gradient(65% 40% at 100% 0,rgba(134,62,238,.24),transparent 70%),var(--bg);background-attachment:fixed}
h1,h2,h3{font-family:'League Spartan',var(--f)}.card{border:1px solid var(--bd);border-radius:20px}
.s-box{margin:16px 0;padding:14px;border:1px solid var(--bd);border-radius:20px;background:linear-gradient(150deg,rgba(139,92,246,.16),transparent 65%),var(--sf);text-align:left}
.s-h{font:700 19px 'League Spartan',var(--f);color:var(--ac);margin-bottom:6px}.s-u{margin:10px 0 6px auto;width:fit-content;max-width:88%;background:var(--s2);padding:8px 13px;border-radius:14px}
.s-a{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.65}.s-w{color:var(--mu);margin:8px 0}.s-ch{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.s-box .s-ch button{background:var(--s2);color:var(--tx);font-size:14px;padding:8px 12px}.s-in{display:flex;gap:8px}.s-box .s-in input{flex:1;min-width:0;font-size:16px}`;
document.head.appendChild(look);
if(location.hash!=='#run')route();else if(T&&T.mode==='p')run();
})();
