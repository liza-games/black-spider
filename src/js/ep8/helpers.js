/* ---- Дни 13–24 ---- */
function advSpider(fx,fy,hang){
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*fx,y:s.height*fy});
  if(hang){ const th=document.createElement('div'); th.className='thread'; th.style.left=s.width*fx+'px'; th.style.height=s.height*fy+'px'; room.prepend(th) }
  return s;
}
function flyEl(el,x1,y1,ms=600,arc=60){
  const x0=parseFloat(el.style.left), y0=parseFloat(el.style.top), t0=performance.now();
  return new Promise(res=>(function step(){ const k=Math.min(1,(performance.now()-t0)/ms), q=1-(1-k)**2;
    el.style.left=(x0+(x1-x0)*q)+'px'; el.style.top=(y0+(y1-y0)*q-Math.sin(k*Math.PI)*arc)+'px';
    k<1?requestAnimationFrame(step):res() })());
}
function elAt(html,cls,x,y){ const e=document.createElement('div'); e.className=cls; e.innerHTML=html; e.style.left=x+'px'; e.style.top=y+'px'; room.appendChild(e); return e }
function center(el){ const r=el.getBoundingClientRect(), s=rr(); return {x:r.left-s.left+r.width/2,y:r.top-s.top+r.height/2,cx:r.left+r.width/2,cy:r.top+r.height/2} }

// реплика любого паука маленьким облачком рядом с ним (чтобы большие облачка не закрывали сцену)
function advChip(P,txt,ms=1600,col='#222'){ P._chip?.remove(); const s=rr(), c=document.createElement('div'); c.className='chip9'; c.style.setProperty('--wc',col); c.innerHTML=bold(txt);
  const x=parseFloat(P.wrap.style.left), y=parseFloat(P.wrap.style.top); c.style.top=Math.max(4,y-74)+'px';
  if(x<s.width/2) c.style.left=Math.max(4,x-36)+'px'; else c.style.right=Math.max(4,s.width-x-36)+'px';
  room.appendChild(c); P._chip=c; speak(txt,P.pitch,P.rate,P.who,P.voice); setTimeout(()=>c.remove(),ms) }
