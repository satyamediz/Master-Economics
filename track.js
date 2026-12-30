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
const foot=document.querySelector('.ft'),sw=document.createElement('button');sw.className='g';sw.style.cssText='display:block;margin:10px auto;font-size:12px';
const label=()=>sw.textContent='Activity sharing: '+(t&&t.ok?'ON':'OFF');
function ask(){
 const d=document.createElement('div');d.setAttribute('role','dialog');d.style.cssText='position:fixed;inset:0;z-index:100;background:#000a;display:grid;place-items:center;padding:20px';
 d.innerHTML='<div class="card" style="max-width:360px;margin:0"><h2>Ek baat</h2><p class="mu sm">Is app ke owner (Satyam) ko aapka naam, device ka type aur padhai ki activity (pages, sawal, test score, AI use) dikhegi. AI se kya poochha, wo nahi dikhega. Ise neeche se kabhi bhi band kar sakte ho.</p><input maxlength="30" placeholder="Aapka naam" style="width:100%;padding:12px;margin:8px 0"><div class="row"><button>Theek hai</button><button class="g">Nahi</button></div></div>';
 document.body.appendChild(d);const i=d.querySelector('input'),[y,n]=d.querySelectorAll('button');i.value=t?.name||'';
 const done=ok=>{const s=sums();t={id:t?.id||(Date.now().toString(36)+Math.random().toString(36).slice(2,10)),ok,name:i.value.trim(),a:s.attempts,c:s.correct,h:ld('h',[]).map(x=>JSON.stringify(x))};save();label();d.remove();if(ok)start()};
 y.onclick=()=>{if(!i.value.trim())return i.focus();done(true)};n.onclick=()=>done(false);
}
sw.onclick=()=>{if(t&&t.ok){t.ok=false;save();label();ev=[]}else ask()};
label();foot?.appendChild(sw);
t?t.ok&&start():ask();
})();
