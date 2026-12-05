// «Спокойной ночи»: общая последняя сцена эпизодов 2 и 4 (выключаем свет, считаем овечек; в эпизоде 4 — ещё созвездие, STORIES[4].onSleep)
/* 8. Спать */
SCENES.sleep=function(alive){
  room.className='room bedroom';
  room.innerHTML=BED_ROOM+`<div class="bed" id="r-bed">${SVG.bed}</div>
    <button class="lamp" id="r-lamp" aria-label="Лампа">${SVG.lamp}</button>
    <div class="cover" id="r-cover"><div class="bubble"></div>${SVG.blanket(true)}</div>`;
  const bed=$('r-bed'), lamp=$('r-lamp'), cover=$('r-cover');
  S2=makeMain('inbed'); put(S2,anchor(bed,.26,.3)); placeEl(cover,anchor(bed,.55,.46),true);
  const CV=talkerFor(cover,{pitch:1.35,rate:.9,who:'blanket',voice:1});
  setHint('Выключи свет — нажми на лампу'); tapme(lamp,true);
  later(()=>alive()&&talk2(S2,'Как хорошо в кроватке…'),300);
  let off=false;
  // не спится — считаем овечек: нажатие, и овечка прыгает через заборчик
  function countSheep(){ return new Promise(res=>{
    restart(S2.btn,'shake'); talk2(S2,'Ой… Не спится… Давай посчитаем овечек!',2600);
    const fence=document.createElement('div'); fence.className='fence'; later(()=>alive()&&room.appendChild(fence),2700);   // после того как паук договорит
    const big=document.createElement('div'); big.className='sheepnum';
    const NUM=['Одна овечка…','Две овечки…','Три овечки…','Четыре овечки…','Пять овечек…'];
    let n=0;
    const next=()=>{ if(!alive()) return;
      const sh=document.createElement('button'); sh.className='sheep'; sh.setAttribute('aria-label','Овечка'); sh.innerHTML=SVG.sheep; room.appendChild(sh); tapme(sh,true);
      setHint(`Нажми на овечку — пусть прыгнет через заборчик (${n} из 5)`);
      sh.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(sh.dataset.j) return; sh.dataset.j=1; tapme(sh,false); sh.classList.add('jumpover');
        tone(420,.25,'triangle',0,.05,380); tone(400,.25,'triangle',.18,.04,360);   // «бе-е»
        later(()=>{ speak(NUM[n],S2.pitch,S2.rate,S2.who,S2.voice); n++; big.textContent=n; room.appendChild(big); restart(big,'numin'); sfx.pop() },500);
        later(()=>{ sh.remove(); if(n<5) next(); else { fence.remove(); big.remove(); setHint(''); S2.wrap.classList.add('yawn'); talk2(S2,'Ааа… Глазки слипаются…',2000); later(res,2100) } },1300) };
    };
    later(next,3000);
  }) }
  lamp.onclick=async()=>{
    if(off) return; off=true; tapme(lamp,false); lamp.classList.add('off'); room.classList.add('dark'); sfx.click();
    add2(1,false);
    await wait(700); if(!alive())return;
    if(EPS.n===2){ await countSheep(); if(!alive())return }
    talk2(S2,'Спокойной ночи…',2000);
    await wait(2100); if(!alive())return;
    S2.wrap.classList.add('asleep'); sfx.lullaby();
    talk2(CV,'Сладких снов, паучок…',2800);
    await wait(2400); if(!alive())return;
    banner('Спокойной ночи!');
    EPS.onSleep?.();   // эпизод 4: созвездие из найденных звёздочек
    const w=room.querySelector('.window').getBoundingClientRect();
    for(let k=0;k<3;k++) later(()=>hearts(w.left+w.width/2,w.top+w.height,10),k*400);
    l2=EPX.length; lsSet(EPS.store,l2); render2();
  };
};
