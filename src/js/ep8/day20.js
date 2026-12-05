
/* ---- День 20. Олени: выглядывают из-за ёлок — поймай всех для упряжки Санты ---- */
SCENES.adv20=function(alive){
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="trees20">${Array.from({length:5},(_,k)=>`<div class="t20" data-k="${k}"><span class="deer20">🦌</span><b>🌲</b></div>`).join('')}</div><div class="team20" id="r-team">🛷</div>`;
  advSpider(.86,.14,true);
  setHint('Лови только оленей! Других зверей не трогай');
  talk2(S2,'Олени разбежались! Соберём упряжку Санте!',2400);
  const T=room.querySelectorAll('.t20'); let cur=null, hideT=0, n=0;
  // из-за ёлок выглядывают и другие звери — их ловить не надо, а то олень в упряжке испугается и убежит
  const DEC=[['🐇','Я заяц, а не олень!'],['🦊','Я лиса! Какой я тебе олень?'],['🦉','Угу! Я сова!'],['🐿️','Я белка! Мне некогда!']];
  function peek(){ if(!alive()||n>=8) return; const k=Math.floor(Math.random()*T.length); cur=T[k];
    const dec=n>=1&&n<7&&Math.random()<.35?pick(DEC):null; cur.dataset.dec=dec?dec[1]:''; cur.querySelector('.deer20').textContent=dec?dec[0]:'🦌';
    cur.classList.add('up'); if(n===7) cur.classList.add('rudy');
    hideT=setTimeout(()=>{ if(!alive()) return; cur?.classList.remove('up'); cur=null; setTimeout(peek,rand(300,700)) },Math.max(900,1600-n*80)) }
  room.querySelector('.trees20').addEventListener('pointerdown',async e=>{
    const t=e.target.closest('.t20'); if(!t||t!==cur) return; clearTimeout(hideT); cur=null; t.classList.remove('up');
    if(t.dataset.dec){ const q=document.createElement('span'); q.className='q10'; q.textContent=t.dataset.dec; t.appendChild(q); setTimeout(()=>q.remove(),1600); speak(t.dataset.dec,1.5,1.15,'B',1); sfx.boing();
      const runner=$('r-team').querySelector('span:not(.rudy)'); if(runner){ runner.classList.add('run20'); setTimeout(()=>runner.remove(),700); n--; p2=n; render2(); talk2(S2,'Ой! Олень испугался и убежал!',1500) }
      setTimeout(peek,900); return }
    const rudy=t.classList.contains('rudy'); t.classList.remove('rudy');
    n++; $('r-team').insertAdjacentHTML('afterbegin',`<span${rudy?' class="rudy"':''}>🦌</span>`); [880,1175,1318].forEach((f,i)=>tone(f,.1,'sine',i*.07,.04));
    if(rudy) talk2(S2,'А это Рудольф с красным носом! Он ведёт упряжку!',2200); else if(n%3===0) talk2(S2,pick(['Попался!','Ещё один!','Скорее в упряжку!']),1100);
    p2=n; render2(); if(n>=8) add2(0); else setTimeout(peek,500);
  });
  setTimeout(peek,2000);
};
