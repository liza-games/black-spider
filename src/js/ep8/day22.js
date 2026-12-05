
/* ---- День 22. Печенье для Санты: найди пары — переворачивай карточки ---- */
SCENES.adv22=function(alive){
  // Мемори по очереди с Фиолетовым: нашёл пару — ходишь ещё раз, не нашёл — ход Фиолетового.
  // Фиолетовый запоминает открытые карточки, но не всегда (иногда забывает) — его можно обыграть
  room.className='room advkitchen';
  const E=['🍪','🥛','⭐','🎄','⛄','🔔'], cards=[...E,...E].sort(()=>Math.random()-.5);
  room.innerHTML=`<div class="score23 score22" id="r-score"></div><div class="mem22">${cards.map((c,k)=>`<button class="c22" data-k="${k}" data-e="${c}" aria-label="Карточка"><span>${c}</span></button>`).join('')}</div>`;
  const s=advSpider(.14,.9,false);
  const P=makeWalker('purple small',{pitch:1.7,rate:1.15,who:'purple',voice:1,label:''}); wearAll(P,['santa']); put(P,{x:s.width*.86,y:s.height*.9});
  const B=[...room.querySelectorAll('.c22')], seen=new Map();
  let open=[], lock=true, turn='me', mine=0, his=0;
  const score=()=>{ $('r-score').innerHTML=`<span class="${turn==='me'?'on':''}">🕷️ ${mine}</span><span class="${turn==='him'?'on':''}" style="color:#8a3fe0">${his} 🟣</span>` };
  const left=()=>B.filter(b=>!b.classList.contains('ok'));
  // Фиолетовый запоминает карточку с вероятностью .45
  const remember=b=>{ if(Math.random()<.45) seen.set(b.dataset.k,b.dataset.e) };
  async function flip(b){ b.classList.add('up'); sfx.page(); remember(b); open.push(b) }
  async function check(){
    const [a,c]=open; open=[];
    if(a.dataset.e===c.dataset.e){ await wait(350); if(!alive()) return false; a.classList.add('ok','by-'+turn); c.classList.add('ok','by-'+turn); sfx.magic(); seen.delete(a.dataset.k); seen.delete(c.dataset.k);
      turn==='me'?mine++:his++; p2=mine+his; render2(); score();
      if(turn==='me') { if(mine===1) talk2(S2,'Ура, пара! Ходи ещё!',1100) } else advChip(P,pick(['Ха! Моя пара!','Я запомнил!','Ещё одна!']),1200,'#8a3fe0');
      return true }
    await wait(900); if(!alive()) return false; a.classList.remove('up'); c.classList.remove('up'); return false
  }
  async function end(){ lock=true; await wait(600); if(!alive()) return;
    talk2(S2,mine>his?`Я победил! Счёт ${mine}:${his}!`:mine===his?'Ничья! Поровну угощения для Санты!':`Фиолетовый нашёл больше… Зато Санте всё досталось!`,2600);
    if(mine<his) advChip(P,'Хи-хи! Я лучше всех запоминаю!',1800,'#8a3fe0'); await wait(2200); if(alive()) add2(0) }
  async function himTurn(){
    turn='him'; score(); setHint('Ходит Фиолетовый — смотри и запоминай!'); await wait(900);
    let chain=0;
    while(alive()){
      const L=left(); if(!L.length) return end();
      const known=L.filter(b=>seen.has(b.dataset.k));
      // знает пару целиком?
      let pair=null; for(const x of known) { const y=known.find(z=>z!==x&&z.dataset.e===x.dataset.e); if(y){ pair=[x,y]; break } }
      let a,c;
      if(pair){ [a,c]=pair } else { const unk=L.filter(b=>!seen.has(b.dataset.k)); a=pick(unk.length?unk:L) }
      restart(P.btn,'jump'); await flip(a); await wait(700); if(!alive()) return;
      if(!c){ const m=L.find(b=>b!==a&&seen.has(b.dataset.k)&&seen.get(b.dataset.k)===a.dataset.e);
        const unk=L.filter(b=>b!==a&&!seen.has(b.dataset.k)); c=m||pick(unk.length?unk:L.filter(b=>b!==a)) }
      await flip(c); await wait(500); if(!alive()) return;
      const ok=await check(); if(!left().length) return end();
      if(!ok){ advChip(P,pick(['Ой, не то!','Хм…','Эх!']),1000,'#8a3fe0'); break }
      // больше двух пар подряд он не находит — «устаёт»
      if(++chain>=2){ await wait(500); advChip(P,'Уф, твой ход!',1000,'#8a3fe0'); break }
      await wait(600);
    }
    if(!alive()) return; turn='me'; score(); setHint('Твой ход! Открой две карточки'); lock=false;
  }
  room.querySelector('.mem22').addEventListener('click',async e=>{
    const b=e.target.closest('.c22'); if(!b||lock||turn!=='me'||b.classList.contains('up')) return;
    await flip(b); if(open.length<2) return;
    lock=true; const ok=await check(); if(!alive()) return;
    if(!left().length) return end();
    if(ok){ lock=false; return }
    himTurn();
  });
  score(); setHint('Открывай две карточки. Нашёл пару — ходи ещё, нет — ход Фиолетового');
  talk2(S2,'Соберём угощение для Санты! Играем с Фиолетовым — кто найдёт больше пар?',2800);
  setTimeout(()=>alive()&&advChip(P,'Я всё-всё запомню!',1500,'#8a3fe0'),2400);
  setTimeout(()=>{ if(alive()){ lock=false; setHint('Твой ход! Открой две карточки') } },3200);
};
