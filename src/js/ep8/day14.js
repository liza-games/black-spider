
/* ---- День 14. Снежный пинг-понг: чёрный паук внизу, Фиолетовый наверху, отбивают ёлочный шарик дощечками-санками.
   Двигай свою дощечку пальцем. До 5 очков; если первым наберёт Фиолетовый — реванш ---- */
SCENES.adv14=function(alive){
  room.className='room advpong';
  room.innerHTML=`<div class="mid14"></div><b class="sc14 him" id="r-s2">0</b><b class="sc14 me" id="r-s1">0</b>
    <div class="pad14 me" id="r-p1"></div><div class="pad14 him" id="r-p2"></div><div class="ball14" id="r-ball">${ball9('#e8483c')}</div>`;
  const s=rr(), W=s.width, H=s.height, PW=W*.28, PH=14, BR=Math.max(13,W*.045);
  const p1=$('r-p1'), p2el=$('r-p2'), ballEl=$('r-ball'); p1.style.width=p2el.style.width=PW+'px'; ballEl.style.width=BR*2+'px';
  const Y1=H*.93, Y2=H*.14;
  S2=makeMain('small'); wearAll(S2,['santa']); S2.wrap.style.transition='none';
  const P=makeWalker('purple small',{pitch:1.7,rate:1.15,who:'purple',voice:1,label:'Фиолетовый паук'}); wearAll(P,['santa']); P.wrap.style.transition='none';
  // реплики — маленьким облачком рядом с пауком
  const chips={};
  function chip(t,txt,ms=1400,col='#222'){ chips[t.who||'me']?.remove(); const c=document.createElement('div'); c.className='chip9'; c.style.setProperty('--wc',col); c.innerHTML=bold(txt);
    const x=parseFloat(t.wrap.style.left), y=parseFloat(t.wrap.style.top); c.style.top=(t===S2?y-62:y+38)+'px'; if(x<W/2) c.style.left=(x+30)+'px'; else c.style.right=(W-x+30)+'px';
    room.appendChild(c); chips[t.who||'me']=c; speak(txt,t.pitch,t.rate,t.who,t.voice); setTimeout(()=>c.remove(),ms) }
  let x1=W/2, x2=W/2, bx=W/2, by=H/2, vx=0, vy=0, sp=H*.5, me=0, him=0, live=false, last=performance.now(), aiErr=0;
  const draw=()=>{ p1.style.transform=`translate(${x1-PW/2}px,${Y1}px)`; p2el.style.transform=`translate(${x2-PW/2}px,${Y2-PH}px)`;
    ballEl.style.transform=`translate(${bx-BR}px,${by-BR}px)`; put(S2,{x:x1,y:Y1-S2.wrap.offsetHeight*.32}); put(P,{x:x2,y:Y2-PH-P.wrap.offsetHeight*.32}) };
  // счёт как в настоящем Pong — крупные цифры в центре поля: сверху Фиолетовый, снизу ты
  const score=()=>{ $('r-s1').textContent=me; $('r-s2').textContent=him };
  window._pong={setMe:n=>{ me=n; p2=n; render2() }, serve:(t,x)=>{ if(x!=null) x2=x; serve(t) }, st:()=>({vy,by,him})};
  // ИИ: обычно дотягивается, а примерно каждый четвёртый раз промахивается
  const newErr=()=>{ aiErr=Math.random()<.25?(Math.random()<.5?-1:1)*PW*(.62+Math.random()*.25):(Math.random()-.5)*PW*.5 };
  // подача: Фиолетовому — без ошибки и примерно туда, где он стоит, чтобы он не пропускал первый же мяч
  function serve(toMe){ live=false; aiErr=toMe?0:(Math.random()-.5)*PW*.3; bx=W/2; by=H/2; vx=vy=0; sp=H*.5; draw();
    setTimeout(()=>{ if(!alive()) return; let a=(Math.random()-.5)*.9;
      if(!toMe){ const dy=H/2-Y2, want=x2+(Math.random()-.5)*PW*.4; a=Math.max(-.45,Math.min(.45,Math.atan2(want-W/2,dy))) }
      vx=Math.sin(a)*sp; vy=Math.cos(a)*sp*(toMe?1:-1); live=true; sfx.pop() },1100) }
  handlers2={ down(e,p){ x1=Math.max(PW/2,Math.min(W-PW/2,p.x)) }, move(e,p){ x1=Math.max(PW/2,Math.min(W-PW/2,p.x)) } };
  setHint('Води пальцем влево-вправо — отбивай шарик своей дощечкой!');
  talk2(S2,'Сыграем в снежный пинг-понг! До пяти очков!',2200);
  setTimeout(()=>alive()&&chip(P,'Я тебя обыграю!',1600,'#8a3fe0'),1600);
  setTimeout(()=>alive()&&serve(true),3200);
  (function tick(){
    if(!alive()) return; const now=performance.now(), dt=Math.min(.033,(now-last)/1000); last=now;
    // Фиолетовый: тянется за шариком, но не идеально и не слишком быстро
    const target=vy<0?bx+aiErr:W/2, aiSp=W*(.55+Math.min(.35,(me+him)*.04));
    x2+=Math.max(-aiSp*dt,Math.min(aiSp*dt,target-x2)); x2=Math.max(PW/2,Math.min(W-PW/2,x2));
    if(live){
      bx+=vx*dt; by+=vy*dt;
      if(bx<BR){ bx=BR; vx=Math.abs(vx); tone(500,.04,'sine',0,.03) } if(bx>W-BR){ bx=W-BR; vx=-Math.abs(vx); tone(500,.04,'sine',0,.03) }
      // отбили?
      const hit=(px,py,dir)=>{ const off=(bx-px)/(PW/2); if(Math.abs(off)>1.15) return false;
        sp=Math.min(H*1.1,sp*1.06); const a=off*1.0; vx=Math.sin(a)*sp; vy=Math.cos(a)*sp*dir; return true };
      const YH=Y1-S2.wrap.offsetHeight*.55; if(vy>0&&by+BR>=YH&&by+BR<=YH+PH+24){ if(hit(x1,YH,-1)){ by=YH-BR; restart(S2.btn,'squish'); tone(660,.06,'square',0,.03); newErr() } }
      if(vy<0&&by-BR<=Y2&&by-BR>=Y2-PH-20){ if(hit(x2,Y2,1)){ by=Y2+BR; tone(520,.06,'square',0,.03) } }
      if(by>H+BR){ live=false; him++; score(); chip(P,pick(['Ха-ха! Моё очко!','Хи-хи! Не поймал!','Ха-ха-ха!']),1300,'#8a3fe0'); restart(S2.btn,'shake');
        if(him>=5){ setTimeout(()=>{ if(!alive()) return; chip(P,'Я выиграл! Давай реванш!',1800,'#8a3fe0'); me=0; him=0; p2=0; render2(); score(); serve(true) },1400) } else serve(true) }
      if(by<-BR){ live=false; me++; score(); burst(s.left+bx,s.top+12,20,5,['#fff','#ffe27a','#e8483c']); tone(880,.1,'sine',0,.05); tone(1175,.12,'sine',.1,.05);
        chip(P,pick(['Ой! Пропустил!','Эх!','Ну ничего, отыграюсь!']),1300,'#8a3fe0'); restart(P.btn,'shake'); if(me>=5){ live=false; add2(1) } else { add2(1,false); serve(false) } }
    }
    draw(); requestAnimationFrame(tick);
  })();
};
