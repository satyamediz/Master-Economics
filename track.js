(()=>{
const URL_=(window.TRACK_URL||'').replace(/\/+$/,'');if(!URL_)return;
let t;try{t=JSON.parse(localStorage.getItem('trk'))}catch(e){return}
const save=()=>{try{localStorage.setItem('trk',JSON.stringify(t))}catch(e){}};
const u=navigator.userAgent;
let device=(/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows PC':/Mac/.test(u)?'Mac':'Device')+' · '+(/Edg/.test(u)?'Edge':/Firefox|FxiOS/.test(u)?'Firefox':/CriOS|Chrome/.test(u)?'Chrome':'Safari');
navigator.userAgentData?.getHighEntropyValues(['model']).then(x=>{if(x.model)device+=' · '+x.model}).catch(()=>{});
const sums=()=>{const v=Object.values(ST);return{solved:v.length,attempts:v.reduce((n,x)=>n+x[0],0),correct:v.reduce((n,x)=>n+x[1],0)}};
let ev=[],sending=false;
const log=m=>{if(t&&t.ok){ev.push([Date.now(),m]);ev=ev.slice(-40)}};
async function send(){
 if(!t||!t.ok||sending)return;
 const s=sums(),h=ld('h',[]),da=s.attempts-t.a,dc=s.correct-t.c;
 if(da>0)log(`${da} sawal solve kiye (${Math.max(0,dc)} sahi)`);
 const seen=new Set(t.h);h.filter(x=>!seen.has(JSON.stringify(x))).forEach(x=>log(`Test diya: ${x.t} · score ${x.sc}/${x.n}`));
 t.a=s.attempts;t.c=s.correct;t.h=h.map(x=>JSON.stringify(x));save();
 const batch=ev;ev=[];sending=true;
 try{const r=await fetch(URL_+'/track',{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({id:t.id,name:t.name,device,...s,tests:h.length,events:batch})});if(!r.ok)throw 0}catch(e){ev=batch.concat(ev).slice(-40)}
 sending=false;
}
const names={home:'Home',syllabus:'Chapters',practice:'Practice',tests:'Tests',papers:'PYQ Papers',revision:'Revision',scanner:'Scanner',analysis:'Analysis',plan:'Study Plan',guide:'Guide',more:'More'};
const page=()=>{const h=location.hash.slice(1)||'home';if(h==='run')log('Khola: '+(T&&T.t?T.t:'practice/test'));else log('Page dekha: '+(h.startsWith('chapter-')?CN(+h.slice(8)):names[h]||h))};
const start=()=>{log('App khola');page();send()};
const f=window.fetch;window.fetch=(a,o)=>{if(o&&o.method==='POST'&&window.AI_URL&&a===window.AI_URL.trim())log('SATYON AI se sawal poochha');return f(a,o)};
addEventListener('hashchange',page);setInterval(()=>{if(ev.length||(t&&t.ok&&sums().attempts!==t.a))send()},60000);
addEventListener('visibilitychange',()=>{if(document.hidden)send()});
const css=document.createElement('style');
css.textContent=`.trk{position:fixed;inset:0;z-index:100;display:flex;align-items:flex-end;justify-content:center;background:#02040acc;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.trk-s{width:100%;max-width:420px;max-height:100%;overflow:auto;background:var(--sf);color:var(--tx);border:1px solid var(--bd);border-radius:32px 32px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));text-align:center}
.trk-s img{width:64px;height:64px;border-radius:18px}.trk-s h2{margin:10px 0 14px;font-size:22px}
.trk-r{display:flex;gap:12px;align-items:center;text-align:left;padding:10px 12px;margin-bottom:8px;background:var(--s2);border-radius:16px;font-size:14px;line-height:1.4}.trk-r b{font-size:20px}
.trk-s input{width:100%;box-sizing:border-box;margin:8px 0 12px;padding:14px 16px;font-size:16px;background:var(--s2);color:var(--tx)}
.trk-s button{width:100%;padding:15px;font-size:16px}.trk-s button:disabled{opacity:.45}.trk-s small{display:block;margin-top:10px;color:var(--mu);font-size:12px;line-height:1.5}
@media(min-width:700px){.trk{align-items:center}.trk-s{border-radius:32px}}`;
document.head.appendChild(css);
function ask(){
 const d=document.createElement('div');d.className='trk';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 const row=(i,x)=>`<div class="trk-r"><b>${i}</b><span>${x}</span></div>`;
 d.innerHTML='<div class="trk-s"><img src="icon-192.png" alt=""><h2>Master Economics ko permission chahiye</h2>'+row('👤','Aapka naam')+row('📱','Phone ya device ka type')+row('📝','Padhai ki activity: pages, sawal, test score, AI use')+'<input maxlength="30" placeholder="Apna naam likho" aria-label="Apna naam" autocomplete="name"><button disabled>Allow karein</button><small>Ye jaankari app ke owner Satyam ko dikhegi. AI se aapki baat, location aur contacts unhe nahi dikhte. App use karne ke liye Allow zaroori hai. Data hatwana ho to Satyam se kaho.</small></div>';
 const rest=[...document.body.children];rest.forEach(e=>e.inert=true);document.body.appendChild(d);
 const i=d.querySelector('input'),y=d.querySelector('button'),good=()=>i.value.trim().length>1;
 i.value=t?.name||'';y.disabled=!good();i.oninput=()=>{y.disabled=!good()};
 const done=()=>{if(!good())return;const s=sums();t={id:t?.id||(Date.now().toString(36)+Math.random().toString(36).slice(2,10)),ok:true,name:i.value.trim(),a:s.attempts,c:s.correct,h:ld('h',[]).map(x=>JSON.stringify(x))};save();rest.forEach(e=>e.inert=false);d.remove();start()};
 y.onclick=done;i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')done()};
}
t&&t.ok&&t.name?start():ask();
})();
