(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clear=matchMedia('(prefers-reduced-transparency:reduce)').matches;
// asli refraction sirf Android / desktop Chrome me chalta hai; iPhone par saada glass
const lensOK=/Chrome\//.test(navigator.userAgent)&&!/iP(hone|ad|od)/.test(navigator.userAgent)&&!clear;
const top=document.querySelector('.top'),nav=document.getElementById('bn');
if(top)top.firstElementChild.innerHTML='<span>Master Economics<small>CA Foundation · Paper 4</small></span>';
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.position='absolute';document.body.appendChild(svg);
function lens(el,id){
 const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),r=Math.min(h/2,30),depth=Math.min(h/2,22);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-(w/2-r),qy=Math.abs(py)-(h/2-r),ax=Math.max(qx,0),ay=Math.max(qy,0),len=Math.hypot(ax,ay);
  const d=r-len-Math.min(Math.max(qx,qy),0),s=Math.pow(1-Math.min(Math.max(d/depth,0),1),2);
  let nx=0,ny=0;if(len>0){nx=ax/len*Math.sign(px);ny=ay/len*Math.sign(py)}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
  const k=(j*w+i)*4;im.data[k]=128-nx*s*127;im.data[k+1]=128-ny*s*127;im.data[k+2]=128;im.data[k+3]=255}
 x.putImageData(im,0,0);
 let f=document.getElementById(id);if(!f){f=document.createElementNS(svg.namespaceURI,'filter');f.id=id;svg.appendChild(f)}
 for(const [a,v] of [['x',0],['y',0],['width',w],['height',h],['filterUnits','userSpaceOnUse'],['color-interpolation-filters','sRGB']])f.setAttribute(a,v);
 f.innerHTML=`<feImage href="${c.toDataURL()}" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="38" xChannelSelector="R" yChannelSelector="G"/>`;
 el.style.backdropFilter=`url(#${id}) blur(${id==='lq-nav'?9:5}px) saturate(1.9)`;
}
if(lensOK&&window.ResizeObserver)[[top,'lq-top'],[nav,'lq-nav'],[document.getElementById('aiB'),'lq-ai']].forEach(([el,id])=>el&&new ResizeObserver(()=>lens(el,id)).observe(el));
// boond: neeche ke bar me chalta tab
if(nav){
 const drop=document.createElement('i');drop.className='lqp';let last=null;
 const move=()=>{
  if(!drop.isConnected)nav.prepend(drop);
  const a=nav.querySelector('a.on');if(!a||!a.offsetWidth){drop.style.opacity=0;last=null;return}
  Object.assign(drop.style,{opacity:1,left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px'});
  if(last!==null&&last!==a.offsetLeft&&!calm&&drop.animate)drop.animate([{transform:'scale(1)'},{transform:'scale(1.35,.82)',offset:.4},{transform:'scale(.94,1.08)',offset:.75},{transform:'scale(1)'}],{duration:620,easing:'ease-out'});
  last=a.offsetLeft};
 new MutationObserver(move).observe(nav,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
 addEventListener('resize',move);move();
}
addEventListener('scroll',()=>top&&top.classList.toggle('s',scrollY>16),{passive:true});
})();
