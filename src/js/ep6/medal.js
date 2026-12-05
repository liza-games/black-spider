/* 5. Награждение */
SCENES.medal=function(alive){
  stars6=lsGet('spider-ep6-stars-run',0)||stars6;
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="podium" id="r-pod"><div style="height:44px">2</div><div style="height:72px;background:#e0b04a">1</div><div style="height:30px">3</div></div>
    <button class="medalbtn" id="r-medal" aria-label="Медаль"><svg viewBox="0 0 60 80"><path d="M18 0 L30 34 L42 0" stroke="#3d6fe0" stroke-width="8" fill="none"/><circle cx="30" cy="52" r="22" fill="#f5c03a" stroke="#c98f12" stroke-width="4"/><path d="M30 38 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1z" fill="#fff8"/></svg></button>`;
  const s=rr(), pod=$('r-pod'); const C=coachAt(s.width*.18,s.height*.45);
  S2=makeMain(); wearAll(S2,['cap','goggles']);
  const top1=anchor(pod.children[1],.5,0); put(S2,{x:top1.x,y:top1.y-S2.wrap.offsetWidth*.38});
  const P=makeWalker('purple small',{pitch:1.7,rate:1.15,who:'purple',voice:1,label:'Фиолетовый паук'}); P.wrap.classList.add('w-cap','w-goggles');
  const top2=anchor(pod.children[0],.5,0); put(P,{x:top2.x,y:top2.y-P.wrap.offsetWidth*.32});
  const Rd=makeWalker('red small',{pitch:1.05,rate:1.15,who:'red',voice:0,label:'Красный паук'}); Rd.wrap.classList.add('w-cap','w-goggles');
  const top3=anchor(pod.children[2],.5,0); put(Rd,{x:top3.x,y:top3.y-Rd.wrap.offsetWidth*.32});
  const m=$('r-medal'); m.style.left=(s.width*.78)+'px'; m.style.top=(s.height*.3)+'px'; m.style.translate='-50% -50%'; tapme(m,true);
  setHint('Нажми на медаль, и тренер наградит паука');
  later(()=>alive()&&talk2(C,'Ква! Награждается чемпион заплыва… чёрный паук!',3200),400);
  later(()=>alive()&&!m.disabled&&talk2(P,'Ты был быстрее меня! Поздравляю!',2600),3900);
  m.onclick=async()=>{
    if(m.disabled) return; m.disabled=true; tapme(m,false);
    const sp=S2.wrap.getBoundingClientRect(), rm=rr(); m.style.left=(sp.left-rm.left+sp.width/2)+'px'; m.style.top=(sp.top-rm.top+sp.height*.62)+'px'; m.style.scale='.4'; sfx.whoosh();
    await wait(950); if(!alive())return;
    m.remove(); S2.wrap.classList.add('w-medal'); restart(S2.btn,'jump'); sfx.fanfare(); banner('Чемпион!'); add2(1,false);
    for(let k=0;k<4;k++) later(()=>burst(rand(.15,.85)*innerWidth,rand(.25,.5)*innerHeight,55,10),k*300);
    talk2(S2,`Ура! Я научился плавать! И собрал ${stars6} ${plural(stars6,'звёздочку','звёздочки','звёздочек')}!`,3200);
    later(()=>{ if(!alive())return; P.wrap.classList.add('w-medal','silver'); restart(P.btn,'jump'); sfx.magic();
      speak('Ура, серебро!',P.pitch,P.rate,P.who,P.voice); burst(rr().left+P.wrap.offsetLeft,rr().top+P.wrap.offsetTop,16,5) },3500);
    later(()=>{ if(!alive())return; Rd.wrap.classList.add('w-medal','bronze'); restart(Rd.btn,'jump'); sfx.magic(); speak('Бронза — тоже медаль!',Rd.pitch,Rd.rate,Rd.who,Rd.voice); burst(rr().left+Rd.wrap.offsetLeft,rr().top+Rd.wrap.offsetTop,16,5) },5600);   // коротко, чтобы облачко не закрывало чемпиона
    try{ if(stars6>lsGet('spider-ep6-stars',-1)) lsSet('spider-ep6-stars',stars6) }catch(e){}
    EPS.fin=['Паук научился плавать!',`Медаль и ${stars6} ⭐`];
    l2=EPX.length; lsSet(EPS.store,l2); render2();
  };
};
