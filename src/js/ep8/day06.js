
/* ---- День 6. Гирлянда: лампочки мигают по очереди — повтори так же. Три раунда: 2, 3 и 4 лампочки ---- */
SCENES.adv6=function(alive){
  musicQuiet(true);
  room.className='room adv';
  const COLS=['#ff4d4d','#ffd23a','#4dd06a','#4da3ff','#c77dff'], NOTES=[523,659,784,880,1047];
  room.innerHTML=`<div class="snowfall">${Array.from({length:14},()=>`<i style="left:${rand(0,100).toFixed(1)}%;animation-delay:${rand(-8,0).toFixed(1)}s;animation-duration:${rand(6,11).toFixed(1)}s;--s:${rand(3,6).toFixed(1)}px"></i>`).join('')}</div>
    <svg class="garwire" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 8 Q25 34 50 14 Q75 -4 100 22" fill="none" stroke="#2b5d2f" stroke-width="1.2"/></svg>
    <div class="garland">${COLS.map((c,i)=>`<button class="bulb" data-i="${i}" style="--c:${c};left:${8+i*21}%;top:${[16,27,24,17,25][i]}%" aria-label="Лампочка"><i></i></button>`).join('')}</div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.5,y:s.height*.82});
  const bulbs=[...room.querySelectorAll('.bulb')];
  const flash=(i,ms=420)=>{ const b=bulbs[i]; b.classList.add('on'); tone(NOTES[i],ms/1000*.9,'triangle',0,.06); tone(NOTES[i]*2,ms/1000*.6,'sine',0,.02); setTimeout(()=>b.classList.remove('on'),ms) };
  let seq=[], pos=0, listening=false, round=0;
  window._adv6={get seq(){return seq},get listening(){return listening}};   // для автопроверки
  async function show(){
    listening=false; setHint('Смотри и слушай, как мигают лампочки…'); await wait(700); if(!alive()) return;
    const gap=Math.max(430,650-seq.length*25);   // длинные цепочки показываем чуть быстрее
    for(const i of seq){ flash(i,Math.min(420,gap-150)); await wait(gap); if(!alive()) return }
    listening=true; pos=0; setHint('Теперь ты! Нажимай лампочки в том же порядке');
  }
  async function next(){
    // как в «Саймоне»: цепочка каждый раз та же плюс одна новая лампочка — от 2 до 8
    round++; if(!seq.length) seq=[Math.floor(Math.random()*5)]; while(seq.length<round+1){ const i=Math.floor(Math.random()*5); if(seq[seq.length-1]!==i) seq.push(i) }
    const n=seq.length;
    talk2(S2,round===1?'Гирлянда мигает! Повтори за ней!':n===8?'Последняя — целых восемь лампочек!':pick([`Молодец! Теперь ${n}!`,`Отлично! А теперь ${n} лампочек!`,`Ещё одна! Уже ${n}!`]),1800); await wait(1500); if(alive()) show();
  }
  room.querySelector('.garland').addEventListener('pointerdown',async e=>{
    const b=e.target.closest('.bulb'); if(!b||!listening) return; e.preventDefault(); const i=+b.dataset.i; flash(i,300);
    if(i!==seq[pos]){ listening=false; restart(b,'shake'); tone(220,.25,'sawtooth',0,.03,160); talk2(S2,'Ой, не та! Давай посмотрим ещё раз!',1800); await wait(1500); if(alive()) show(); return }
    if(++pos===seq.length){ listening=false; add2(1,false); await wait(400); if(!alive()) return;
      bulbs.forEach((x,j)=>setTimeout(()=>flash(j,250),j*90));
      if(round>=7){ await wait(700); if(!alive()) return; room.classList.add('twinkle'); add2(0); return }
      await wait(700); if(alive()) next() }
  });
  setTimeout(()=>alive()&&next(),500);
};
