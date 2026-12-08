
/* ---- День 9. Кормушка вместе с друзьями. Корм — в мешочках у друзей: нажми на того, у кого корм для этой птички,
   и он насыплет его в кормушку. Первые три птички показывают, что любят, дальше — по памяти.
   Друзья иногда меняются мешочками у тебя на глазах — следи! Между птичками Фиолетовый подкрадывается
   и таскает корм — прогони его (нажми). В конце птички садятся друзьям на головы ---- */
const BIRDS={
  snegir:{name:'Снегирь',belly:'#e8483c',back:'#5a6270',cap:'#1d1d1b',food:'berry',say:'Снегирь любит ягоды рябины!'},
  sinica:{name:'Синичка',belly:'#ffd23a',back:'#6e8f5a',cap:'#1d1d1b',food:'seed',say:'Синичка любит семечки!'},
  vorob:{name:'Воробей',belly:'#d9c4a0',back:'#8a6a48',cap:'#6b4c30',food:'bread',say:'Воробей любит хлебные крошки!'}
};
const FOOD={berry:'🍒',seed:'🌻',bread:'🍞'};
const SPLAT9='<svg viewBox="0 0 44 22"><path d="M8 13 Q4 9 9 8 Q11 3 17 6 Q21 1 26 5 Q33 2 34 8 Q41 9 37 13 Q40 18 33 17 Q29 21 23 18 Q17 21 13 17 Q5 19 8 13Z" fill="#f6f5ee" stroke="#9a988a" stroke-width="1.2"/><circle cx="3" cy="15" r="1.8" fill="#f6f5ee" stroke="#9a988a" stroke-width=".8"/><circle cx="41" cy="6" r="1.5" fill="#f6f5ee" stroke="#9a988a" stroke-width=".8"/><path d="M18 10 Q22 7 26 10 Q28 14 23 14 Q17 15 18 10Z" fill="#6b6440"/></svg>';
const birdSVG=b=>`<svg viewBox="0 0 80 64" aria-hidden="true"><path d="M8 34 L0 26 L4 40 Z" fill="${b.back}"/><ellipse cx="34" cy="36" rx="26" ry="20" fill="${b.back}"/>
  <ellipse cx="38" cy="42" rx="18" ry="14" fill="${b.belly}"/><circle cx="54" cy="24" r="14" fill="${b.back}"/><path d="M44 16 Q54 8 66 18 Q58 14 48 20Z" fill="${b.cap}"/>
  <circle cx="58" cy="23" r="3" fill="#111"/><circle cx="59" cy="22" r="1" fill="#fff"/><path d="M66 26 L76 28 L66 31 Z" fill="#e0a52a"/>
  <path d="M22 34 Q32 28 44 36 Q32 40 22 34Z" fill="#0002"/><path d="M30 55 v7 M40 55 v7" stroke="#c8812a" stroke-width="2.5" stroke-linecap="round"/></svg>`;
SCENES.adv9=function(alive){
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="branch9"></div><i class="rope9"></i><div class="feeder"><i class="roof"></i><i class="tray"></i></div><div class="bird9" id="r-bird"></div><div class="want9" id="r-want"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.12,y:s.height*.86});
  // друзья с мешочками; hold[i] — какой корм сейчас у i-го друга
  const X=[.36,.6,.84], GY=s.height*.86, hold=['berry','seed','bread'];
  const FR=[['purple',1.7,'#8a3fe0'],['red',1.05,'#d62a1e'],['green',1.4,'#2f9e44']].map(([cls,pitch,col],i)=>{ const w=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(w,['santa']); w.col=col; w.bag=i; w.i=i; put(w,{x:s.width*X[i],y:GY}); return w });
  // мешочек: холщовый мешок с завязкой, корм нарисован на нём; на мешочек тоже можно нажать
  const SACK9='<svg viewBox="0 0 60 64" aria-hidden="true"><path d="M18 14 Q14 22 8 34 Q2 50 10 58 Q30 66 50 58 Q58 50 52 34 Q46 22 42 14 Z" fill="#c9a06a" stroke="#8a6a3e" stroke-width="2"/><path d="M14 40 Q30 46 46 40" stroke="#a98450" stroke-width="2" fill="none"/><path d="M16 6 Q22 12 30 10 Q38 12 44 6 L42 14 H18 Z" fill="#d8b47e" stroke="#8a6a3e" stroke-width="2"/><path d="M17 15 Q30 19 43 15" stroke="#7a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 16 q6 2 4 8" stroke="#7a4a2a" stroke-width="2" fill="none"/></svg>';
  const bags=FR.map((w,i)=>{ const b=document.createElement('button'); b.className='bag9'; b.setAttribute('aria-label','Мешочек с кормом'); b.innerHTML=SACK9+`<span>${FOOD[hold[i]]}</span>`; room.appendChild(b);
    b.addEventListener('click',()=>{ const o=FR.find(x=>x.bag===i); if(o) give(o.i) }); return b });
  // мешочек висит над своим другом (едет вместе с ним)
  // мешочки висят над друзьями на их местах; к кормушке мешочек едет только с тем, кто насыпает корм (carrier)
  const placeBags=(carrier)=>FR.forEach((w,k)=>{ const b=bags[w.bag], away=w===carrier;
    b.style.left=(away?parseFloat(w.wrap.style.left):s.width*X[k])+'px'; b.style.top=((away?parseFloat(w.wrap.style.top):GY)-s.height*.14)+'px' });
  // горка корма в кормушке — то, что осталось после птички; её и таскает Фиолетовый
  const pile=document.createElement('div'); pile.className='pile9'; room.appendChild(pile);
  const setPile=f=>{ pile.innerHTML=f?`<i>${FOOD[f]}</i><i>${FOOD[f]}</i><i>${FOOD[f]}</i>`:''; if(f) restart(pile,'pop') };
  placeBags();
  const fchip=(w,t,ms=1600)=>advChip(w,t,ms,w.col);
  setHint('Нажми на мешочек с кормом для этой птички');
  talk2(S2,'Повесим кормушку! У друзей мешочки с кормом. Запоминай, кто что любит!',3000);
  const order=['snegir','sinica','vorob', ...['snegir','sinica','vorob','vorob','snegir'].sort(()=>Math.random()-.5)];
  let i=0, cur=null, lock=true, miss=0, thief=null;
  const bird=$('r-bird'), want=$('r-want');
  const showWant=()=>{ want.innerHTML=`<span>${FOOD[BIRDS[cur].food]}</span>`; want.className='want9 show' };
  // друзья меняются мешочками у тебя на глазах
  async function swap(){
    const a=Math.floor(Math.random()*3), b=(a+1+Math.floor(Math.random()*2))%3, wa=FR[a], wb=FR[b];
    fchip(wa,pick(['Давай поменяемся!','Меняемся мешочками!','А давай меняться?']),1500); restart(wa.btn,'jump'); restart(wb.btn,'jump'); await wait(900); if(!alive()) return;
    [hold[a],hold[b]]=[hold[b],hold[a]]; [wa.bag,wb.bag]=[wb.bag,wa.bag]; placeBags(); tone(600,.08,'sine',0,.03,900); tone(900,.08,'sine',.12,.03,600);
    setHint('Друзья поменялись мешочками — смотри, у кого теперь что!'); await wait(1300) }
  // Фиолетовый-воришка: подкрадывается к кормушке; нажмёшь — убегает, не успел — всё съел
  async function sneak(){
    const w=FR[0]; thief={caught:false}; put(w,{x:s.width*.3,y:s.height*.42});
    fchip(w,'Ням-ням, в кормушке ещё есть! Никто не видит…',2200); setHint('Фиолетовый таскает корм! Нажми на него — прогони!');
    for(let t=0;t<32&&!thief.caught;t++){ await wait(100); if(!alive()) return }
    if(!thief.caught){ sfx.chomp(1.2); setPile(null); fchip(w,'Хрум! Всё съел! Ой…',1600); talk2(S2,'Эх, всё птичкино съел!',1400); await wait(1200); if(!alive()) return }
    put(w,{x:s.width*X[0],y:GY}); thief=null; await wait(1000) }
  FR[0].btn.addEventListener('pointerdown',e=>{ if(!thief||thief.caught) return; e.stopPropagation(); thief.caught=true; restart(FR[0].btn,'shake'); tone(500,.1,'triangle',0,.04,300);
    fchip(FR[0],pick(['Ой! Я только понюхал!','Ай! Поймали!','Хи-хи, ухожу-ухожу!']),1500); say(S2,'<b>Кыш! Это птичкам!</b>',1200) },true);
  async function arrive(){
    if(!alive()) return;
    // перед некоторыми птичками — воришка или обмен мешочками
    if(i===2||i===5) { await sneak(); if(!alive()) return }
    if(i===3||i===6) { await swap(); if(!alive()) return }
    cur=order[i]; miss=0; const b=BIRDS[cur];
    bird.innerHTML=birdSVG(b); bird.className='bird9 in'; want.innerHTML=''; want.className='want9'; tone(2200,.06,'sine',0,.03); tone(2600,.06,'sine',.1,.03);
    await wait(900); if(!alive()) return;
    if(i<3){ showWant(); talk2(S2,b.say,1900); setHint('Нажми на мешочек с кормом для этой птички') }
    else { if(i===3) talk2(S2,'А теперь без подсказок! Помнишь, кто что любит?',2200); else talk2(S2,pick(['Кто прилетел?','Чем угостим?','Помнишь, что он любит?']),1200);
      setHint('Вспомни, что любит птичка, и нажми на мешочек с этим кормом') }
    lock=false;
  }
  FR.forEach((w,k)=>w.btn.addEventListener('click',()=>give(k)));
  async function give(k){
    const w=FR[k]; if(lock||thief) return; const b=BIRDS[cur], food=hold[k];
    if(food!==b.food){ restart(w.btn,'shake'); restart(bird,'shake'); tone(260,.15,'triangle',0,.04,200); miss++;
      // невкусно — птичка обкакалась: капля падает вниз и шлёпается кляксой
      { const r=bird.getBoundingClientRect(), R=room.getBoundingClientRect(), d=document.createElement('i'); d.className='poop9';
        d.style.left=(r.left-R.left+r.width*.3)+'px'; d.style.top=(r.top-R.top+r.height*.75)+'px'; d.style.setProperty('--fall',(R.bottom-r.bottom-R.height*.1)+'px'); room.appendChild(d);
        tone(900,.12,'sine',.25,.03,300); later(()=>{ noise(.12,600,200,.12,0,'lowpass',.8); d.classList.add('splat'); d.innerHTML=SPLAT9 },650); later(()=>d.remove(),3500) }
      // друзья реагируют на кляксу: тот, кто дал не тот корм, смущается, другой хохочет или морщится
      fchip(w,pick(['Ой… не тот корм!','Упс! Не понравилось…','Ой-ой…']),1300);
      later(()=>{ const o=FR[(k+1+Math.floor(Math.random()*2))%3]; restart(o.btn,Math.random()<.5?'dance7':'shake');
        fchip(o,pick(['Фу-у-у!','Хи-хи-хи! Какашка!','Ой, чуть на меня не попало!','Бе-е! Фу!','Ха-ха! Прямо в снег!']),1500) },800);
      if(i<3) say(S2,'<b>Не то!</b> Посмотри в облачко',1000);
      else if(miss<2) say(S2,`<b>Не то!</b> Что же любит ${b.name.toLowerCase()}?`,1400);
      else { showWant(); say(S2,'Подскажу! Вот что он хочет',1400) }
      return }
    // друг подбегает к кормушке и насыпает корм
    lock=true; want.className='want9'; put(w,{x:s.width*.66,y:s.height*.5}); placeBags(w); await wait(900); if(!alive()) return;
    fchip(w,pick(['Держи, птичка!','Угощайся!','Вот тебе!']),1000);
    const f=document.createElement('i'); f.className='crumb9'; f.textContent=FOOD[b.food]; room.appendChild(f);
    await wait(500); if(!alive()) return; f.remove(); bird.classList.add('peck'); [2400,2900,2600].forEach((h,q)=>tone(h,.07,'sine',q*.12,.035)); await wait(900); if(!alive()) return;
    say(S2,i>=3&&miss===0?pick(['<b>Запомнил!</b>','<b>Точно!</b>','<b>Молодец!</b>']):pick(['<b>Чик-чирик!</b>','<b>Спасибо!</b>','<b>Ням!</b>']),800); bird.className='bird9 out'; add2(1,false); i++;
    put(w,{x:s.width*X[k],y:GY}); placeBags(); setPile(b.food);
    await wait(1000); if(!alive()) return; if(i<order.length) arrive(); else finale();
  }
  // финал: птички садятся друзьям на головы, пауки хихикают
  async function finale(){
    setHint(''); talk2(S2,'Все птички сыты! Смотри, они прилетели в гости!',2200); bags.forEach(b=>b.remove());
    for(let k=0;k<3;k++){ const w=FR[k], bd=document.createElement('div'); bd.className='perch9'; bd.innerHTML=birdSVG(BIRDS[['snegir','sinica','vorob'][k]]);
      bd.style.left=parseFloat(w.wrap.style.left)+'px'; bd.style.top=(parseFloat(w.wrap.style.top)-s.height*.13)+'px'; room.appendChild(bd);
      await wait(500); if(!alive()) return; restart(w.btn,'dance7'); tone(2400,.06,'sine',0,.03); tone(2800,.06,'sine',.1,.03);
      fchip(w,pick(['Хи-хи, щекотно!','Ой, птичка на голове!','Чик-чирик! Хи-хи!']),1500); await wait(700) }
    await wait(1400); if(alive()) add2(0) }
  later(arrive,3200);
};
