
/* ---- День 14. Турнир по снежному пинг-понгу: чёрный паук внизу, соперник наверху, отбивают ёлочный шарик дощечками.
   Двигай свою дощечку пальцем. Три матча до 3 очков: Фиолетовый (обычный), Красный (подаёт и бьёт очень быстро),
   Зелёный (крутит шарик — тот летит змейкой). Проиграл матч — переигрываем только его ---- */
SCENES.adv14=function(alive){
  room.className='room advpong';
  room.innerHTML=`<div class="mid14"></div><b class="sc14 him" id="r-s2">0</b><b class="sc14 me" id="r-s1">0</b>
    <div class="pad14 me" id="r-p1"></div><div class="pad14 him" id="r-p2"></div><div class="ball14" id="r-ball">${ball9('#e8483c')}</div>`;
  const s=rr(), W=s.width, H=s.height, PW=W*.28, PH=14, BR=Math.max(13,W*.045);
  const p1=$('r-p1'), p2el=$('r-p2'), ballEl=$('r-ball'); p1.style.width=p2el.style.width=PW+'px'; ballEl.style.width=BR*2+'px';
  const Y1=H*.93, Y2=H*.14;
  S2=makeMain('small'); wearAll(S2,['santa']); S2.wrap.style.transition='none';
  // соперники турнира: скорость и меткость, быстрые удары у Красного, кручёный шарик у Зелёного
  const OPP=[{c:'purple',col:'#8a3fe0',pitch:1.7,ai:.55,err:.25,
      hi:'Я тебя обыграю!',win:['Ха-ха! Моё очко!','Хи-хи! Не поймал!'],lose:['Ой! Пропустил!','Эх!','Ну ничего, отыграюсь!'],won:'Я выиграл! Давай ещё раз!',beat:'Ты победил! Теперь — Красный!'},
    {c:'red',col:'#d62a1e',pitch:1.05,ai:.85,err:.3,fast:true,
      hi:'А я самый быстрый! Держи подачу!',win:['Вжух! Не успел!','Быстрее надо!'],lose:['Ого! Отбил!','Эх, промазал!'],won:'Ха! Быстрее меня нет! Ещё раз?',beat:'Ты быстрее меня?! А теперь Зелёный!'},
    {c:'green',col:'#2f9e44',pitch:1.4,ai:.6,err:.25,spin:true,
      hi:'Хи-хи! А мой шарик крутится!',win:['Хи-хи! Змейка!','Хи-хи-хи! Не поймал!'],lose:['Ой! Хи-хи, поймал!','Хи-хи, ну ладно!'],won:'Хи-хи! Я выиграл! Ещё разок?',beat:'Хи-хи! Ты чемпион!'}];
  const WIN=3; let m=0, O=OPP[0], P=null, wob=0, ph=0;
  function newOpp(){ P?.wrap.remove(); O=OPP[m]; P=makeWalker(O.c+' small',{pitch:O.pitch,rate:1.15,who:O.c,voice:1,label:''}); wearAll(P,['santa']); P.wrap.style.transition='none'; P.col=O.col; p2el.style.background=O.col; p2el.style.boxShadow='0 4px 0 #0003'; $('r-s2').style.color=O.col+'40' }
  // реплики — маленьким облачком рядом с пауком
  const chips={};
  function chip(t,txt,ms=1400,col='#222'){ chips[t.who||'me']?.remove(); const c=document.createElement('div'); c.className='chip9'; c.style.setProperty('--wc',col); c.innerHTML=bold(txt);
    const x=parseFloat(t.wrap.style.left), y=parseFloat(t.wrap.style.top); c.style.top=(t===S2?y-62:y+38)+'px'; if(x<W/2) c.style.left=(x+30)+'px'; else c.style.right=(W-x+30)+'px';
    room.appendChild(c); chips[t.who||'me']=c; speak(txt,t.pitch,t.rate,t.who,t.voice); later(()=>c.remove(),ms) }
  let x1=W/2, x2=W/2, bx=W/2, by=H/2, vx=0, vy=0, sp=H*.5, me=0, him=0, live=false, last=performance.now(), aiErr=0;
  const draw=()=>{ p1.style.transform=`translate(${x1-PW/2}px,${Y1}px)`; p2el.style.transform=`translate(${x2-PW/2}px,${Y2-PH}px)`;
    ballEl.style.transform=`translate(${bx-BR}px,${by-BR}px)`; put(S2,{x:x1,y:Y1-S2.wrap.offsetHeight*.32}); put(P,{x:x2,y:Y2-PH-P.wrap.offsetHeight*.32}) };
  // счёт как в настоящем Pong — крупные цифры в центре поля: сверху Фиолетовый, снизу ты
  const score=()=>{ $('r-s1').textContent=me; $('r-s2').textContent=him };
  window._pong={setMe:n=>{ me=n; p2=m*WIN+n; render2() }, serve:(t,x)=>{ if(x!=null) x2=x; serve(t) }, st:()=>({vy,by,him,m,me})};
  // ИИ: обычно дотягивается, а примерно каждый четвёртый раз промахивается
  const newErr=()=>{ aiErr=Math.random()<O.err?(Math.random()<.5?-1:1)*PW*(.62+Math.random()*.25):(Math.random()-.5)*PW*.5 };
  // подача: Фиолетовому — без ошибки и примерно туда, где он стоит, чтобы он не пропускал первый же мяч
  function serve(toMe){ live=false; aiErr=toMe?0:(Math.random()-.5)*PW*.3; bx=W/2; by=H/2; vx=vy=0; sp=H*(O.fast&&toMe?.68:.5); wob=0; draw();
    if(toMe&&O.spin) wob=1;
    later(()=>{ if(!alive()) return; let a=(Math.random()-.5)*.9;
      if(!toMe){ const dy=H/2-Y2, want=x2+(Math.random()-.5)*PW*.4; a=Math.max(-.45,Math.min(.45,Math.atan2(want-W/2,dy))) }
      vx=Math.sin(a)*sp; vy=Math.cos(a)*sp*(toMe?1:-1); live=true; sfx.pop() },1100) }
  handlers2={ down(e,p){ x1=Math.max(PW/2,Math.min(W-PW/2,p.x)) }, move(e,p){ x1=Math.max(PW/2,Math.min(W-PW/2,p.x)) } };
  setHint('Води пальцем влево-вправо — отбивай шарик! Три матча до трёх очков.');
  newOpp(); draw();
  talk2(S2,'Турнир по пинг-понгу! Три соперника!',2200);
  later(()=>alive()&&chip(P,O.hi,1800,O.col),1600);
  later(()=>alive()&&serve(true),3400);
  // следующий соперник: старый уходит, новый приходит и здоровается
  async function nextMatch(){
    await wait(1800); if(!alive()) return; m++; me=0; him=0; score(); newOpp(); x2=W/2; draw(); restart(P.btn,'jump');
    talk2(S2,['','Следующий — Красный! Он очень быстрый!','Последний — Зелёный! Он крутит шарик!'][m],2200);
    await wait(1800); if(!alive()) return; chip(P,O.hi,1800,O.col); await wait(1400); if(alive()) serve(true) }
  // финал: все друзья выбегают и поздравляют чемпиона
  async function champion(){
    await wait(1600); if(!alive()) return; P.wrap.remove(); [ballEl,p2el,$('r-s1'),$('r-s2')].forEach(e=>e.style.display='none');
    const ws=OPP.map((o,k)=>{ const w=makeWalker(o.c+' small',{pitch:o.pitch,rate:1.15,who:o.c,voice:1,label:''}); wearAll(w,['santa']); put(w,{x:W*(.2+k*.3),y:H*.42}); w.col=o.col; return w });
    taDa(); burst(s.left+W/2,s.top+H*.4,50,7,['#ffe27a','#fff','#e8483c']); talk2(S2,'Ура! Я выиграл турнир!',2000);
    [['Чемпион!',0],['Самый ловкий!',1],['Хи-хи! Ура!',2]].forEach(([t,k])=>later(()=>{ if(!alive()) return; restart(ws[k].btn,'jump'); advChip(ws[k],t,850,ws[k].col) },900+k*900));
    await wait(3800); if(alive()) add2(0) }
  (function tick(){
    if(!alive()) return; const now=performance.now(), dt=Math.min(.033,(now-last)/1000); last=now;
    // Фиолетовый: тянется за шариком, но не идеально и не слишком быстро
    const target=vy<0?bx+aiErr:W/2, aiSp=W*(O.ai+Math.min(.35,(me+him)*.04));
    x2+=Math.max(-aiSp*dt,Math.min(aiSp*dt,target-x2)); x2=Math.max(PW/2,Math.min(W-PW/2,x2));
    if(live){
      // кручёный шарик Зелёного летит змейкой
      ph+=dt*7; bx+=(vx+(wob?Math.cos(ph)*W*.8:0))*dt; by+=vy*dt;
      if(bx<BR){ bx=BR; vx=Math.abs(vx); tone(500,.04,'sine',0,.03) } if(bx>W-BR){ bx=W-BR; vx=-Math.abs(vx); tone(500,.04,'sine',0,.03) }
      // отбили?
      const hit=(px,py,dir)=>{ const off=(bx-px)/(PW/2); if(Math.abs(off)>1.15) return false;
        sp=Math.min(H*1.1,sp*1.06); const a=off*1.0; vx=Math.sin(a)*sp; vy=Math.cos(a)*sp*dir; return true };
      const YH=Y1-S2.wrap.offsetHeight*.55; if(vy>0&&by+BR>=YH&&by+BR<=YH+PH+24){ if(hit(x1,YH,-1)){ by=YH-BR; wob=0; restart(S2.btn,'squish'); tone(660,.06,'square',0,.03); newErr() } }
      if(vy<0&&by-BR<=Y2&&by-BR>=Y2-PH-20){ if(hit(x2,Y2,1)){ by=Y2+BR; tone(520,.06,'square',0,.03);
        if(O.fast){ sp=Math.max(sp,H*.72); vx*=1.2; vy=Math.max(vy,H*.66); if(Math.random()<.3) chip(P,'Вжух!',800,O.col) }
        if(O.spin){ wob=1; ph=0; if(Math.random()<.3) chip(P,'Хи-хи!',800,O.col) } } }
      if(by>H+BR){ live=false; him++; score(); chip(P,pick(O.win),1300,O.col); restart(S2.btn,'shake');
        // проиграл матч — переигрываем только его, очки за этот матч сгорают
        if(him>=WIN){ later(()=>{ if(!alive()) return; chip(P,O.won,1800,O.col); me=0; him=0; p2=m*WIN; render2(); score(); later(()=>alive()&&serve(true),800) },1400) } else serve(true) }
      if(by<-BR){ live=false; me++; score(); burst(s.left+bx,s.top+12,20,5,['#fff','#ffe27a','#e8483c']); tone(880,.1,'sine',0,.05); tone(1175,.12,'sine',.1,.05);
        restart(P.btn,'shake'); add2(1,false);
        if(me>=WIN){ chip(P,O.beat,1800,O.col); if(m<OPP.length-1) nextMatch(); else champion() } else { chip(P,pick(O.lose),1300,O.col); serve(false) } }
    }
    draw(); requestAnimationFrame(tick);
  })();
};
