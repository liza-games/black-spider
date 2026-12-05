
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

/* ---- День 13. Санки: паук мчится с горки, нажимай — подпрыгивает над пеньками и снеговиками ---- */
SCENES.adv13=function(alive){
  room.className='room advday sled13';
  room.innerHTML=`<div class="hills13"></div><div class="snowground"></div><div class="obs13" id="r-obs"></div><div class="sled13e" id="r-sled"><svg viewBox="0 0 100 52"><g fill="none" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"><path d="M6 44 H80 Q96 44 95 30 Q94 24 88 25"/><path d="M22 44 V32 M60 44 V32"/></g><rect x="10" y="22" width="66" height="11" rx="4" fill="#d9442f"/><rect x="10" y="22" width="66" height="4" rx="2" fill="#f06a52"/><path d="M76 27 Q84 26 88 25" stroke="#d9442f" stroke-width="5" fill="none" stroke-linecap="round"/></svg></div>`;
  const s=advSpider(.24,.74,false), sled=$('r-sled'), obsBox=$('r-obs');
  sled.style.left=s.width*.24+'px'; sled.style.top=s.height*.8+'px';
  setHint('Нажимай, чтобы паук перепрыгнул пенёк');
  talk2(S2,'Поехали с горки! Нажимай — я буду прыгать!',2200);
  let y=0, vy=0, obs=[], last=performance.now(), next=performance.now()+2600, speed=s.width*.42, hurt=0;
  const KINDS=['🪵','⛄','🪵','🌲'];
  handlers2={down(){ if(y===0&&!hurt){ vy=s.height*1.25; sfx.jump() } }};
  (function tick(){
    if(!alive()) return; const now=performance.now(), dt=Math.min(.05,(now-last)/1000); last=now;
    if(y>0||vy>0){ vy-=s.height*3.2*dt; y=Math.max(0,y+vy*dt); if(y===0) vy=0 }
    S2.wrap.style.transform=`translateY(${-y}px)`; sled.style.transform=`translateY(${-y}px)`;
    if(now>next&&!busy2){ const k=pick(KINDS), o=document.createElement('i'); o.textContent=k; obsBox.appendChild(o); obs.push({el:o,x:s.width+30,done:false}); next=now+rand(1500,2600)-Math.min(600,p2*50) }
    for(const o of obs){ o.x-=speed*(1+p2*.04)*dt; o.el.style.transform=`translateX(${o.x}px)`;
      const dx=Math.abs(o.x-s.width*.24);
      if(!o.done&&dx<s.width*.07&&y<s.height*.07&&!hurt){ o.done=true; hurt=now+900; restart(S2.btn,'laugh'); sfx.boing(); noise(.3,1200,300,.06);
        talk2(S2,pick(['Ой! Бух в сугроб!','Ай! Не успел!','Ух! Снег за шиворот!']),1400) }
      if(!o.done&&o.x<s.width*.24-s.width*.08){ o.done=true; add2(1); tone(880,.08,'sine',0,.04) }
    }
    obs=obs.filter(o=>{ if(o.x<-40){ o.el.remove(); return false } return true });
    if(hurt&&now>hurt) hurt=0;
    requestAnimationFrame(tick);
  })();
};
