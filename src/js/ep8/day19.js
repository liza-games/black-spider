
/* ---- День 19. Снежная крепость: блок ездит туда-сюда, нажми — он ляжет на башню ---- */
SCENES.adv19=function(alive){
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="fort19" id="r-fort"></div><div class="blk19 mv" id="r-mv"></div>`;
  const s=advSpider(.12,.84,false), fort=$('r-fort'), mv=$('r-mv');
  const BW=s.width*.3, BH=Math.min(s.height*.075,40), base=s.height*.84; let top=[s.width*.5], n=0, x=0, dir=1, drop=false, t0=performance.now();
  mv.style.width=BW+'px'; mv.style.height=BH+'px';
  setHint('Нажимай, когда снежный кирпич над башней');
  talk2(S2,'Построим снежную крепость! Нажимай вовремя!',2200);
  handlers2={down(){ if(drop||busy2) return; drop=true; place() }};
  (function tick(){ if(!alive()) return; if(!drop){ const sp=.45+n*.06; x=s.width/2+Math.sin((performance.now()-t0)/1000*sp*Math.PI)*s.width*.32; mv.style.left=x+'px'; mv.style.top=(base-BH*(n+1)-BH*2.2)+'px' } requestAnimationFrame(tick) })();
  async function place(){
    const cx=top[top.length-1], y=base-BH*(n+1);
    mv.style.transition='top .25s ease-in'; mv.style.top=y+'px'; await wait(260); if(!alive()) return; mv.style.transition='';
    if(Math.abs(x-cx)<BW*.6){ const b=document.createElement('i'); b.className='blk19'; b.style.cssText=`left:${x}px;top:${y}px;width:${BW}px;height:${BH}px`; fort.appendChild(b);
      top.push(n===0?x:x); n++; noise(.15,900,300,.08,0,'lowpass',.8); tone(300+n*40,.08,'sine',0,.04); add2(1,false);
      if(n===8){ mv.remove(); const f=document.createElement('i'); f.className='flag19'; f.textContent='🚩'; f.style.left=x+'px'; f.style.top=(y-BH*1.4)+'px'; fort.appendChild(f); talk2(S2,'Ура! Крепость готова!',1600); add2(0); return }
      if(n%3===0) talk2(S2,pick(['Выше!','Крепкая!','Ещё кирпичик!']),1000) }
    else { const b=document.createElement('i'); b.className='blk19 fall'; b.style.cssText=`left:${x}px;top:${y}px;width:${BW}px;height:${BH}px`; fort.appendChild(b); sfx.boing(); talk2(S2,'Ой, упал! Ещё раз!',1200); setTimeout(()=>b.remove(),900) }
    t0=performance.now()-Math.random()*2000; drop=false;
  }
};
