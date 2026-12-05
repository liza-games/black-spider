
/* ---- День 10. Прятки: ёжик прячется в сугробе — найди его по примете (колючки, следы, пар, яблочко).
   Тыкать наугад невыгодно: после двух промахов ёжик пугается и перебегает в другой сугроб. А в чужих сугробах сидят другие звери ---- */
SCENES.adv10=function(alive){
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="drifts" id="r-drifts"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.5,y:s.height*.2});
  { const th=document.createElement('div'); th.className='thread'; th.style.left=s.width*.5+'px'; th.style.height=s.height*.2+'px'; room.prepend(th) }
  // примета ёжика и обманки: ёлочные иголки, сухая травка, следы зайца и птички
  const CLUES=[['needle','Ищи колючки ёжика! Только не перепутай с кем-нибудь колючим…',['fir','porc']],
    ['track','Ищи следы ёжика! Но тут гуляли и другие звери…',['hare','bird']],
    ['steam','Ёжик дышит тихонько: пых… пауза… пых. Маленький парок, а не облако!',['kettle','smoke']],
    ['apple','Ёжик утащил яблочко — оно торчит из сугроба!',['obj','obj']],
    ['needle','Последний раз! Снова колючки — смотри внимательно!',['fir','grass','porc']]];
  const TR={hog:'<svg viewBox="0 0 10 10"><ellipse cx="5" cy="6.6" rx="2.6" ry="2.2"/><circle cx="1.7" cy="3.1" r="1"/><circle cx="3.9" cy="1.7" r="1"/><circle cx="6.1" cy="1.7" r="1"/><circle cx="8.3" cy="3.1" r="1"/></svg>',
    hare:'<svg viewBox="0 0 10 14"><ellipse cx="2.8" cy="4" rx="1.7" ry="3.6"/><ellipse cx="7.2" cy="4" rx="1.7" ry="3.6"/><circle cx="5" cy="10" r="1.5"/><circle cx="5" cy="13" r="1.3"/></svg>',
    bird:'<svg viewBox="0 0 10 10"><path d="M5 10 V3.5 M5 5.5 L1.2 1 M5 5.5 L8.8 1 M5 5.5 V0.5" fill="none" stroke-width="1.3" stroke-linecap="round"/></svg>'};
  const steps=t=>`<b class="clue c-track"><u>${t}</u><u>${t}</u><u>${t}</u></b>`;
  const DECOY=['🥕','🧤','🍂','🌰'], PORC='🦔\u200b';
  // у каждой обманки свой житель: под ёлочными иголками — ёлочка, под длинными чёрно-белыми иглами — дикобраз, под заячьими следами — заяц…
  const DOCC={fir:'🌲',grass:'🌾',porc:PORC,hare:'🐇',bird:'🐦',kettle:'☕',smoke:'🚂'};
  const OCC=[['🐇','Эй! Это мой сугроб!'],['🦉','Угу! Не мешай спать!'],['⛄','Привет! Я маленький снеговик!'],['🐻','Хррр… Тише, я сплю!'],['🦊','Ёжика ищешь? Он не тут!'],['🐦','Чик-чирик! Улетаю!'],['🧦','Ой, чей-то носок!'],['🐁','Пи-пи! Напугал!'],['☕','Ой-ой! Это горячий чай пыхтит!'],['🚂','Чух-чух! Это паровозик дымит!'],
    ['🌲','Ай! Это ёлочка — она колется!'],['🌾','Это просто сухая травка!'],[PORC,'Я не ёжик, я дикобраз! У меня иглы длинные!'],
    ['🥕','Это морковка — нос снеговика!'],['🧤','Чья-то варежка!'],['🍂','Просто листик!'],['🌰','Жёлудь! Белка спрятала!']];
  const ANIM=OCC.slice(0,8);
  const box=$('r-drifts'); let round=0, lock=false, hog=0, miss=0, clue=null, pulseT=0;
  setHint('Ищи примету — где прячется ёжик? Не тыкай наугад: спугнёшь!');
  talk2(S2,'Ёжик спрятался в сугробе! Найдёшь его по примете?',2400);
  const clueHTML=t=>t==='track'?steps(TR.hog):t==='apple'?'<b class="clue c-apple">🍎</b>':`<b class="clue c-${t}"></b>`;
  const decoyHTML=t=>t==='hare'||t==='bird'?steps(TR[t]).replace('clue c-track','clue c-decoy c-track'):t.length<3?`<b class="clue c-decoy c-obj">${t}</b>`:t==='kettle'||t==='smoke'?`<b class="clue c-decoy c-${t}"><s></s><s></s><s></s></b>`:`<b class="clue c-decoy c-${t}"></b>`;
  function putClue(){ box.querySelectorAll('.clue:not(.c-decoy)').forEach(c=>c.remove()); box.querySelector(`.drift[data-k="${hog}"]`).insertAdjacentHTML('beforeend',clueHTML(clue[0])) }
  function start(){
    round++; miss=0; const n=Math.min(6,2+round); hog=Math.floor(Math.random()*n); clue=CLUES[round-1];
    const occ=[...ANIM].sort(()=>Math.random()-.5);
    // обманки раскладываем по другим сугробам
    const others=[...Array(n).keys()].filter(k=>k!==hog).sort(()=>Math.random()-.5), dec={}; clue[2].forEach((t,i)=>{ if(i<others.length) dec[others[i]]=t==='obj'?pick(DECOY.filter(x=>!Object.values(dec).includes(x))):t });
    box.innerHTML=Array.from({length:n},(_,k)=>`<button class="drift" data-k="${k}" aria-label="Сугроб"><span class="in${dec[k]==='porc'?' porc':''}">${k===hog?'🦔':DOCC[dec[k]]||(dec[k]&&dec[k].length<3?dec[k]:occ[k][0])}</span><i></i>${dec[k]?decoyHTML(dec[k]):''}</button>`).join('');
    box.style.setProperty('--n',n); putClue(); lock=false; talk2(S2,clue[1],3200);
    // если совсем долго не находим — примета становится заметнее
    clearTimeout(pulseT); pulseT=setTimeout(()=>{ if(alive()&&!lock) box.classList.add('help10') },14000); box.classList.remove('help10');
  }
  box.addEventListener('click',async e=>{
    const d=e.target.closest('.drift'); if(!d||lock||d.classList.contains('dug')) return;
    d.classList.add('dug'); noise(.2,1800,600,.06); const r=d.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height*.4,14,4,['#fff','#e6f6ff']);
    const what=d.querySelector('.in').textContent;
    if(what==='🦔'){ lock=true; clearTimeout(pulseT); tone(880,.1,'sine',.1,.05); tone(1175,.15,'sine',.22,.05);
      say(S2,'<b>Ку-ку!</b> Нашёлся!',1100); add2(1,false); await wait(1600); if(!alive()) return; if(round<5) start(); else add2(0); return }
    // в сугробе другой житель — выскакивает и что-то говорит
    const o=OCC.find(x=>x[0]===what), q=document.createElement('span'); q.className='q10'; q.textContent=o?o[1]:'Не тут!'; d.appendChild(q);
    d.querySelector('.in').classList.add('jump10'); speak(q.textContent,1.5,1.15,'B',1);
    ({'🐇':sfx.boing,'🦉':()=>[0,.3].forEach(t=>tone(420,.25,'sine',t,.05,380)),'🐻':sfx.snore,'🐦':()=>[0,.12,.24].forEach(t=>tone(2600,.06,'sine',t,.04)),'🐁':()=>tone(2200,.15,'sine',0,.04,2800)}[what]||sfx.boing)();
    setTimeout(()=>q.remove(),1800);
    if(++miss>=2){ lock=true; await wait(1300); if(!alive()) return;
      const free=[...box.querySelectorAll('.drift:not(.dug)')].map(x=>+x.dataset.k).filter(k=>k!==hog);
      if(free.length){ const to=pick(free), a=box.querySelector(`.drift[data-k="${hog}"] .in`), b=box.querySelector(`.drift[data-k="${to}"] .in`);
        [a.textContent,b.textContent]=[b.textContent,a.textContent]; hog=to; putClue(); restart(box.querySelector(`.drift[data-k="${to}"]`),'wiggle'); noise(.4,3000,1200,.04,0,'bandpass',2);
        talk2(S2,'Ой! Ёжик испугался шума и перебежал! Ищи примету снова!',2400) }
      miss=0; lock=false }
  });
  setTimeout(()=>alive()&&start(),1200);
};
