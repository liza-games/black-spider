
/* ---- День 9. Кормушка: прилетает птичка и показывает, что хочет, — дай нужный корм ---- */
const BIRDS={
  snegir:{name:'Снегирь',belly:'#e8483c',back:'#5a6270',cap:'#1d1d1b',food:'berry',say:'Снегирь любит ягоды рябины!'},
  sinica:{name:'Синичка',belly:'#ffd23a',back:'#6e8f5a',cap:'#1d1d1b',food:'seed',say:'Синичка любит семечки!'},
  vorob:{name:'Воробей',belly:'#d9c4a0',back:'#8a6a48',cap:'#6b4c30',food:'bread',say:'Воробей любит хлебные крошки!'}
};
const FOOD={berry:'🍒',seed:'🌻',bread:'🍞'};
const birdSVG=b=>`<svg viewBox="0 0 80 64" aria-hidden="true"><path d="M8 34 L0 26 L4 40 Z" fill="${b.back}"/><ellipse cx="34" cy="36" rx="26" ry="20" fill="${b.back}"/>
  <ellipse cx="38" cy="42" rx="18" ry="14" fill="${b.belly}"/><circle cx="54" cy="24" r="14" fill="${b.back}"/><path d="M44 16 Q54 8 66 18 Q58 14 48 20Z" fill="${b.cap}"/>
  <circle cx="58" cy="23" r="3" fill="#111"/><circle cx="59" cy="22" r="1" fill="#fff"/><path d="M66 26 L76 28 L66 31 Z" fill="#e0a52a"/>
  <path d="M22 34 Q32 28 44 36 Q32 40 22 34Z" fill="#0002"/><path d="M30 55 v7 M40 55 v7" stroke="#c8812a" stroke-width="2.5" stroke-linecap="round"/></svg>`;
SCENES.adv9=function(alive){
  // Сначала три птички прилетают по очереди и показывают в облачке, что любят, — запоминаем.
  // Потом птички прилетают без облачка: надо вспомнить, кто что ест. Ошибёшься дважды — паук подскажет
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="branch9"></div><i class="rope9"></i><div class="feeder"><i class="roof"></i><i class="tray"></i></div><div class="bird9" id="r-bird"></div><div class="want9" id="r-want"></div>
    <div class="foods">${Object.entries(FOOD).map(([k,e])=>`<button data-f="${k}" aria-label="Корм">${e}</button>`).join('')}</div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.16,y:s.height*.86});
  setHint('Посмотри, что хочет птичка, и нажми на этот корм');
  talk2(S2,'Повесим кормушку! Птички прилетят — покормим их! Запоминай, кто что любит!',2800);
  const order=['snegir','sinica','vorob', ...['snegir','sinica','vorob','vorob','snegir'].sort(()=>Math.random()-.5)];
  let i=0, cur=null, lock=true, miss=0;
  const bird=$('r-bird'), want=$('r-want');
  const showWant=()=>{ want.innerHTML=`<span>${FOOD[BIRDS[cur].food]}</span>`; want.className='want9 show' };
  async function arrive(){
    if(!alive()) return; cur=order[i]; miss=0; const b=BIRDS[cur];
    bird.innerHTML=birdSVG(b); bird.className='bird9 in'; want.innerHTML=''; want.className='want9'; tone(2200,.06,'sine',0,.03); tone(2600,.06,'sine',.1,.03);
    await wait(900); if(!alive()) return;
    if(i<3){ showWant(); talk2(S2,b.say,1900) }
    else { if(i===3){ talk2(S2,'А теперь без подсказок! Помнишь, кто что любит?',2200); setHint('Вспомни, что любит эта птичка, и нажми на корм') }
      else talk2(S2,pick(['Кто прилетел?','Чем угостим?','Помнишь, что он любит?']),1200) }
    lock=false;
  }
  room.querySelector('.foods').addEventListener('click',async e=>{
    const btn=e.target.closest('button'); if(!btn||lock) return; const b=BIRDS[cur];
    if(btn.dataset.f!==b.food){ restart(btn,'shake'); restart(bird,'shake'); tone(260,.15,'triangle',0,.04,200); miss++;
      // невкусно — птичка обкакалась: капля падает вниз и шлёпается кляксой
      { const r=bird.getBoundingClientRect(), R=room.getBoundingClientRect(), d=document.createElement('i'); d.className='poop9';
        d.style.left=(r.left-R.left+r.width*.3)+'px'; d.style.top=(r.top-R.top+r.height*.75)+'px'; d.style.setProperty('--fall',(R.bottom-r.bottom-R.height*.1)+'px'); room.appendChild(d);
        tone(900,.12,'sine',.25,.03,300); setTimeout(()=>{ noise(.12,600,200,.12,0,'lowpass',.8); d.classList.add('splat'); d.innerHTML='<svg viewBox="0 0 44 22"><path d="M8 13 Q4 9 9 8 Q11 3 17 6 Q21 1 26 5 Q33 2 34 8 Q41 9 37 13 Q40 18 33 17 Q29 21 23 18 Q17 21 13 17 Q5 19 8 13Z" fill="#f6f5ee" stroke="#9a988a" stroke-width="1.2"/><circle cx="3" cy="15" r="1.8" fill="#f6f5ee" stroke="#9a988a" stroke-width=".8"/><circle cx="41" cy="6" r="1.5" fill="#f6f5ee" stroke="#9a988a" stroke-width=".8"/><path d="M18 10 Q22 7 26 10 Q28 14 23 14 Q17 15 18 10Z" fill="#6b6440"/></svg>' },650); setTimeout(()=>d.remove(),3500) }
      if(i<3) say(S2,'<b>Не то!</b> Посмотри в облачко',1000);
      else if(miss<2) say(S2,`<b>Не то!</b> Что же любит ${b.name.toLowerCase()}?`,1400);
      else { showWant(); say(S2,'Подскажу! Вот что он хочет',1400) }
      return }
    lock=true; want.className='want9'; const f=document.createElement('i'); f.className='crumb9'; f.textContent=FOOD[b.food]; room.appendChild(f);
    await wait(500); if(!alive()) return; f.remove(); bird.classList.add('peck'); [2400,2900,2600].forEach((h,k)=>tone(h,.07,'sine',k*.12,.035)); await wait(900); if(!alive()) return;
    say(S2,i>=3&&miss===0?pick(['<b>Запомнил!</b>','<b>Точно!</b>','<b>Молодец!</b>']):pick(['<b>Чик-чирик!</b>','<b>Спасибо!</b>','<b>Ням!</b>']),800); bird.className='bird9 out'; add2(1,false); i++;
    await wait(800); if(!alive()) return; if(i<order.length) arrive(); else add2(0);
  });
  setTimeout(arrive,2800);
};
