SCENES.cal=function(alive){
  const done=advDone(), today=advToday(), magic=advMagic();
  room.className='room adv';
  room.innerHTML=`<div class="snowfall">${Array.from({length:22},()=>`<i style="left:${rand(0,100).toFixed(1)}%;animation-delay:${rand(-8,0).toFixed(1)}s;animation-duration:${rand(6,11).toFixed(1)}s;--s:${rand(3,7).toFixed(1)}px"></i>`).join('')}</div>
    <button class="advmoon" id="r-moon" aria-label="Луна"></button>
    <div class="advtree" id="r-tree">${TREE_SVG}<span class="advstar" id="r-star">${STAR_SVG}</span>
      ${ORN_POS.map((p,i)=>`<span class="orn${done.has(i+1)&&i+1!==advJust?' on':''}" id="r-orn${i+1}" style="left:${p.x.toFixed(1)}%;top:${p.y.toFixed(1)}%">${ADV[i+1].o}</span>`).join('')}</div>
    ${magic?`<div class="advmagic"><span>🪄</span><button id="r-fm" aria-label="Раньше">−</button><b id="r-fd"></b><button id="r-fp" aria-label="Позже">+</button></div>`:''}
    <div class="advgrid" id="r-grid"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']);
  const s=rr(); put(S2,{x:s.width*.14,y:s.height*.3});
  const grid=$('r-grid');
  function draw(){
    const t=advToday();
    grid.innerHTML=ADV_LAYOUT.map(([d,r,c,h,w],k)=>{const isDone=done.has(d), open=d<=t, soon=ADV[d].soon;
      const cls=isDone?'done':!open?'locked':soon?'soon':d===t?'today':'open';
      return `<button class="advw ${cls} th${k%5}${h*w>1?' big':''}" data-d="${d}" aria-label="${d} декабря" style="grid-area:${r}/${c}/span ${h}/span ${w}">
        <span class="advin"><i>${ADV[d].o}</i><em>${d}</em></span>
        <span class="advdoor"><b>${d}</b>${!open?'<u>🔒</u>':soon?'<u>🚧</u>':''}</span></button>`}).join('');
    if(magic) $('r-fd').textContent=lsGet('spider-adv-fake',-1)<0?'все':`${t} дек`;
    if(done.has(24)) $('r-star').classList.add('lit');
  }
  draw();
  // окошко: открыть / сказать, когда откроется
  grid.addEventListener('click',async e=>{
    const b=e.target.closest('.advw'); if(!b||busy2) return; const d=+b.dataset.d, t=advToday();
    if(d>t){ restart(b,'shake'); tone(300,.12,'triangle',0,.04,200);
      if(t===0) talk2(S2,`Окошки откроются первого декабря! Ещё ${advDaysLeft()} ${plural(advDaysLeft(),'денёк','денька','деньков')}!`,2600);
      else talk2(S2,`Это окошко откроется ${d} декабря. Ещё ${d-t} ${plural(d-t,'денёк','денька','деньков')}!`,2400); return }
    if(ADV[d].soon){ restart(b,'shake'); talk2(S2,'Этот сюрприз ещё готовится!',1800); return }
    busy2=true; b.classList.add('opening'); sfx.door(); tone(660,.25,'sine',.15,.04,990); stardust(.8,.02);
    const r=b.getBoundingClientRect(); setTimeout(()=>burst(r.left+r.width/2,r.top+r.height/2,22,5,['#ffe27a','#fff','#ffd0a0']),350);
    await wait(1100); if(!alive()) return; busy2=false; enter2(d);
  });
  // секрет: по очереди луна, звезда, луна, звезда… — 8 нажатий без ошибок и без долгих пауз
  let seqN=0, seqT=0;
  const secret=(which,el)=>e=>{ e.stopPropagation(); const now=performance.now(); if(now-seqT>1500) seqN=0; seqT=now;
    if(which!==(seqN%2?'star':'moon')){ seqN=which==='moon'?1:0; return }
    seqN++; if(seqN>1) tone(1100+seqN*90,.05,'sine',0,.015);
    if(seqN>=8){ seqN=0; lsSet('spider-adv-magic',magic?0:1); lsSet('spider-adv-fake',-1); try{localStorage.removeItem('spider-adv-done-test')}catch(e){} sfx.magic(); enter2(0) } };
  $('r-moon').addEventListener('pointerdown',secret('moon'));
  $('r-star').addEventListener('pointerdown',secret('star'));
  if(magic){ const step=k=>{ let f=lsGet('spider-adv-fake',-1); f=f<0?(k<0?24:0):f+k; if(f>24) f=-1; if(f<0&&k<0) f=-1; lsSet('spider-adv-fake',Math.max(-1,Math.min(24,f))); draw() };
    $('r-fm').onclick=()=>step(-1); $('r-fp').onclick=()=>step(1) }
  setHint(today===0?'Окошки откроются 1 декабря':'Нажми на окошко с сегодняшним числом');
  // вернулись из дня — игрушка летит на ёлку
  (async()=>{
    await wait(500); if(!alive()) return;
    if(advJust){ const d=advJust; advJust=0; const o=$('r-orn'+d), tr=$('r-tree').getBoundingClientRect(), st=rr();
      // игрушка вылетает из окошка этого дня (до прилёта на ёлке её нет)
      const wb=room.querySelector(`.advw[data-d="${d}"]`)?.getBoundingClientRect(), fx=wb?wb.left+wb.width/2:st.left+st.width/2, fy=wb?wb.top+wb.height/2:st.top+st.height*.75;
      $('r-tree').style.zIndex=6; setTimeout(()=>{ const t=$('r-tree'); if(t) t.style.zIndex='' },1200); o.classList.add('fly'); o.style.setProperty('--fx',`${fx-tr.left-tr.width*parseFloat(o.style.left)/100}px`); o.style.setProperty('--fy',`${fy-tr.top-tr.height*parseFloat(o.style.top)/100}px`);
      o.classList.add('on'); [1046.5,1318.5,1568].forEach((f,i)=>tone(f,.3,'sine',.6+i*.08,.04));
      await wait(1100); if(!alive()) return; const r=o.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,30,6,['#ffe27a','#fff','#ff9ab8']);
      if(d===24&&!$('r-star').classList.contains('lit')){ await wait(400); $('r-star').classList.add('lit'); taDa(); const sr=$('r-star').getBoundingClientRect();
        for(let k=0;k<4;k++) setTimeout(()=>burst(rand(.15,.85)*innerWidth,rand(.15,.4)*innerHeight,50,9),k*300); burst(sr.left+sr.width/2,sr.top+sr.height/2,80,10,['#ffe27a','#fff6c0']);
        talk2(S2,'Ёлка наряжена! Звезда горит! С праздником!',3200); return }
      talk2(S2,done.size>=24?'Ёлка наряжена!':pick(['Новая игрушка на ёлке!','Красота! Ёлка наряжается!','Ещё одна игрушка! Завтра будет новое окошко!']),2400); return }
    if(today===0) talk2(S2,`Скоро декабрь! Окошки откроются через ${advDaysLeft()} ${plural(advDaysLeft(),'день','дня','дней')}.`,2800);
    else if(today<=24&&!done.has(today)&&!ADV[today].soon){ talk2(S2,`Сегодня ${today} декабря! Найди окошко с этим числом!`,2600); }
    else talk2(S2,pick(['Какая красивая ёлка!','Хо-хо-хо! Я паук-Санта!','Скоро праздник!']),2000);
  })();
};
