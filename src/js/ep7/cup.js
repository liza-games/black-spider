SCENES.cup7=function(alive){
  const bank=lsGet('spider-ep7-bank',0), own=items7();
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="podium" id="r-pod"><div style="height:44px">2</div><div style="height:72px;background:#e0b04a">1</div><div style="height:30px">3</div></div>
    <button class="cupbtn" id="r-cup" aria-label="Кубок">${CUP7}</button>`;
  const s=rr(), pod=$('r-pod');
  S2=makeMain(); wearAll(S2,own.filter(k=>LOOK7.includes(k)));
  const top1=anchor(pod.children[1],.5,0); put(S2,{x:top1.x,y:top1.y-S2.wrap.offsetWidth*.38});
  const Sv=makeWalker('small',{pitch:1.1,rate:1.1,who:'r7',voice:1,label:'Серебристый паук'}); Sv.wrap.style.setProperty('--spider','#9fb3c8');
  const top2=anchor(pod.children[0],.5,0); put(Sv,{x:top2.x,y:top2.y-Sv.wrap.offsetWidth*.32});
  const R2=makeWalker('red small',{pitch:1.05,rate:1.15,who:'red',voice:0,label:'Красный паук'});
  const top3=anchor(pod.children[2],.5,0); put(R2,{x:top3.x,y:top3.y-R2.wrap.offsetWidth*.32});
  const c=$('r-cup'); c.style.left=(s.width*.8)+'px'; c.style.top=(s.height*.28)+'px'; tapme(c,true);
  setHint('Нажми на кубок, и паук получит его');
  setTimeout(()=>alive()&&talk2(S2,'Это мой кубок?!',1800),400);
  setTimeout(()=>alive()&&!c.disabled&&say(Sv,'<b>Ты быстрее молнии!</b>',2200),2400);
  c.onclick=async()=>{
    if(c.disabled) return; c.disabled=true; tapme(c,false);
    const sp=S2.wrap.getBoundingClientRect(), rm=rr(); c.style.left=(sp.left-rm.left+sp.width*.92)+'px'; c.style.top=(sp.top-rm.top+sp.height*.3)+'px'; c.style.scale='.6';   // держит кубок лапкой сбоку, облачко не закрывает sfx.whoosh();
    await wait(950); if(!alive())return;
    restart(S2.btn,'jump'); sfx.fanfare(); banner('Чемпион!'); add2(1,false);
    for(let k=0;k<5;k++) setTimeout(()=>burst(rand(.15,.85)*innerWidth,rand(.2,.5)*innerHeight,55,10),k*300);
    talk2(S2,'Ура! Кубок мой! Я чемпион паучьей олимпиады!',3200);
    setTimeout(()=>{ if(alive()){ restart(Sv.btn,'jump'); restart(R2.btn,'jump'); sfx.magic() } },3300);
    EPS.fin=['Чёрный паук — чемпион! 🏆',`В копилке ${bank} £. Можно бежать ещё, копить и покупать!`];
    l2=EPX.length; lsSet(EPS.store,l2); render2();
  };
};
