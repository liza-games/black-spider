
/* ---- День 12. Колокольчики: каждый друг просит сыграть свою любимую песенку — нажимать на тот колокольчик, что светится.
   Фиолетовый — «В лесу родилась ёлочка», Красный — «Jingle Bells» (мелодия народная, 1857), Зелёный — своя «щекоталочка» ---- */
SCENES.adv12=function(alive){
  musicQuiet(true);
  room.className='room adv';
  const NOTES={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99,A:880,B:932.33,c:1046.5}, ORDER=['C','D','E','F','G','A','B','c'];
  const NNAME=['до','ре','ми','фа','соль','ля','си♭','до'];
  const COLS=['#ff5a5a','#ff9a3a','#ffc23a','#ffe45a','#4dd06a','#4da3ff','#7a6bff','#c77dff'];
  // песенки по фразам; who — чья песенка (индекс друга)
  const SONG=[['C','A','A','G','A','F','C','C','C'],['C','A','A','B','G','c'],
              ['A','A','A','A','A','A','A','c','F','G','A'],['B','B','B','B','B','A','A','c','c','B','G','F'],
              ['F','A','c','A','F','A','c','c','B','A','G','F']];
  // слова — по строке на фразу, слоги через | (переводится вся строка целиком: слогов столько же, сколько нот)
  const WORDS=['В|ле|су|ро|ди|лась|ё|лоч|ка','В|ле|су|о|на|рос-ла',
               'Динь|динь|динь|динь|динь|динь|ле|тят|са|ни|к нам','Ве|се|лый|зим|ний|день|у|нас|динь|дон|дзинь|дон',
               'Ще|ко|чу|ще|ко|чу|всех|па|уч|ков|хи|хи'].map(w=>w.split('|'));
  const WHO=[0,0,1,1,2], FIRST=[0,2,4];
  room.innerHTML=`<div class="snowfall">${Array.from({length:14},()=>`<i style="left:${rand(0,100).toFixed(1)}%;animation-delay:${rand(-8,0).toFixed(1)}s;animation-duration:${rand(6,11).toFixed(1)}s;--s:${rand(3,6).toFixed(1)}px"></i>`).join('')}</div>
    <div class="bells stair12">${ORDER.map((n,i)=>`<button class="bell" data-n="${n}" style="--c:${COLS[i]};--i:${i}" aria-label="Колокольчик"><svg viewBox="0 0 60 70"><path d="M30 6 Q14 8 12 30 L8 52 H52 L48 30 Q46 8 30 6Z" fill="var(--c)" stroke="#0003" stroke-width="2"/><rect x="6" y="50" width="48" height="7" rx="3.5" fill="var(--c)" stroke="#0003" stroke-width="2"/><circle cx="30" cy="61" r="5" fill="#d9b54a"/><circle cx="30" cy="5" r="4" fill="none" stroke="#d9b54a" stroke-width="2"/><text x="30" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" stroke="#0004" stroke-width=".6">${NNAME[i]}</text></svg></button>`).join('')}</div>
    <div class="lyric" id="r-lyr"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.38,y:s.height*.84});
  const FR=[['purple',1.7,'#8a3fe0',.13],['red',1.05,'#d62a1e',.63],['green',1.4,'#2f9e44',.88]].map(([cls,pitch,col,x])=>{ const w=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(w,['santa']); w.col=col; put(w,{x:s.width*x,y:s.height*.86}); return w });
  const ASK=['Сыграй мою любимую — «В лесу родилась ёлочка»!','А мне — весёлую, про сани! Динь-динь!','А мне — щекоталочку! Хи-хи!'];
  const THANKS=['Ура! Как красиво!','Динь-динь! Здорово!','Хи-хи-хи! Моя песенка!'];
  const askFor=i=>{ const w=FR[i]; restart(w.btn,'jump'); advChip(w,ASK[i],2600,w.col) };
  FR.forEach((w,i)=>w.btn.addEventListener('click',()=>{ if(WHO[ph]===i) askFor(i) }));
  const ring=(n,ms=380)=>{ const f=NOTES[n]; tone(f,ms/1000*1.6,'sine',0,.07); tone(f*2,ms/1000,'sine',0,.025); tone(f*3.01,ms/1000*.5,'sine',0,.012) };
  let ph=0, k=0, lock=true;
  const bells=[...room.querySelectorAll('.bell')];
  function mark(){ bells.forEach(b=>b.classList.toggle('next',!lock&&b.dataset.n===SONG[ph][k]));
    $('r-lyr').innerHTML=WORDS[ph].map((w,i)=>`<span class="${i<k?'sung':i===k?'now':''}">${w}</span>`).join('<i>-</i><wbr>') }
  setHint('Нажимай на колокольчик, который светится — получится песенка друга');
  talk2(S2,'Устроим концерт! Каждый друг хочет свою песенку!',2400);
  later(()=>alive()&&askFor(0),2400);
  later(()=>{ if(!alive()) return; lock=false; mark() },4600);
  room.querySelector('.bells').addEventListener('pointerdown',async e=>{
    const b=e.target.closest('.bell'); if(!b) return; e.preventDefault(); ring(b.dataset.n); restart(b,'ding');
    if(lock||b.dataset.n!==SONG[ph][k]) return;
    k++; if(k<SONG[ph].length){ mark(); return }
    lock=true; mark(); add2(1,false); await wait(500); if(!alive()) return;
    const was=WHO[ph];
    if(++ph<SONG.length){ k=0;
      if(WHO[ph]!==was){ const w=FR[was]; restart(w.btn,'jump'); advChip(w,THANKS[was],1600,w.col); await wait(1800); if(!alive()) return; askFor(WHO[ph]); await wait(2200) }
      else { say(S2,pick(['<b>Красиво!</b>','<b>Дальше!</b>','<b>Ля-ля-ля!</b>']),900); await wait(700) }
      if(!alive()) return; lock=false; mark() }
    else { const w=FR[was]; advChip(w,THANKS[was],1600,w.col);
      bells.forEach((x,i)=>later(()=>{ ring(x.dataset.n,200); restart(x,'ding') },i*110)); FR.forEach((q,i)=>later(()=>restart(q.btn,'jump'),300+i*150));
      talk2(S2,'Вот это концерт! Всем понравилось!',1800); await wait(1700); if(alive()) add2(0) }
  });
};
