
/* ---- День 24. Звезда: соедини звёздочки по порядку — и засияет Рождественская звезда ---- */
// бубенчики саней: «Jingle Bells» (ми-ми-ми, ми-ми-ми, ми-соль-до-ре-ми)
function jingleBells(){ [76,76,76,0,76,76,76,0,76,79,72,74,76].forEach((m,i)=>{ if(m) { const f=440*2**((m-69)/12); tone(f,.16,'triangle',i*.16,.035); tone(f*2,.08,'sine',i*.16+.01,.015) } }) }
// санки Санты (своя картинка) — нос вправо; для полёта справа налево отражаем
const SLED24=`<svg viewBox="0 0 100 52"><g fill="none" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"><path d="M6 44 H80 Q96 44 95 30 Q94 24 88 25"/><path d="M22 44 V32 M60 44 V32"/></g><rect x="10" y="22" width="66" height="11" rx="4" fill="#d9442f"/><rect x="10" y="22" width="66" height="4" rx="2" fill="#f06a52"/><path d="M76 27 Q84 26 88 25" stroke="#d9442f" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
SCENES.adv24=function(alive){
  // Последний день — три части: 1) зажечь Рождественскую звезду по точкам; 2) поймать подарки, которые роняют сани;
  // 3) праздничный салют, на который прилетают все пауки. Всего 10 + 6 + 8 = 24 шага — по числу дней
  room.className='room advnight';
  const P=Array.from({length:10},(_,k)=>{ const a=-Math.PI/2+k*Math.PI/5, r=k%2?15:36; return [50+Math.cos(a)*r,48+Math.sin(a)*r] });
  room.innerHTML=`<div class="stars24"></div><svg class="star24" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"><polygon id="r-fill" points="${P.map(p=>p.join(',')).join(' ')}"/><polyline id="r-line" points=""/>
    ${P.map(([x,y],k)=>`<g class="pt24" data-k="${k}"><circle cx="${x}" cy="${y}" r="5.5"/><text x="${x}" y="${y+1.6}">${k+1}</text></g>`).join('')}</svg>
    <div class="snowground"></div><div class="pile24" id="r-pile"><span class="tree24">🎄</span></div>`;
  // мерцающие звёздочки на небе
  { const st=room.querySelector('.stars24'); for(let k=0;k<26;k++){ const i=document.createElement('i'); i.style.left=rand(2,98)+'%'; i.style.top=rand(2,62)+'%'; i.style.animationDelay=(-Math.random()*3)+'s'; i.style.scale=rand(.5,1.3); st.appendChild(i) } }
  const s=advSpider(.1,.88,false);
  setHint('Соединяй звёздочки по порядку: 1, 2, 3…');
  talk2(S2,'Сегодня особенная ночь! Зажжём главную звезду!',2400);
  let k=0; const line=$('r-line'), svg=room.querySelector('.star24');
  svg.addEventListener('pointerdown',async e=>{
    const g=e.target.closest('.pt24'); if(!g||k>=10) return;
    if(+g.dataset.k!==k){ if(!g.classList.contains('on')){ restart(g,'shake'); say(S2,`Сначала <b>${k+1}</b>!`,900) } return }
    g.classList.add('on'); jingle9(k); k++; line.setAttribute('points',P.slice(0,k).map(p=>p.join(',')).join(' ')+(k===10?' '+P[0].join(','):'')); add2(1,false);
    if(k===10){ room.classList.add('shine24'); sfx.magic(); talk2(S2,'Звезда зажглась! Ой, слышишь? Колокольчики…',2400);
      await wait(2600); if(!alive()) return; room.classList.add('up24'); await wait(900); if(alive()) gifts() }
  });

  // 2) Сани летят по небу и роняют подарки — лови их, пока не упали
  function gifts(){
    setHint('Лови подарки — нажимай на них, пока они падают!');
    talk2(S2,'Это сани Санты! Они роняют подарки — лови!',2400);
    let caught=0, flying=false;
    const COLS=['🎁','🎁','🎁','🧸','🍬','🎀'];
    function pass(){
      if(!alive()||caught>=6) return; flying=true;
      const sl=document.createElement('div'); sl.className='sleigh24'; sl.innerHTML=`<span>🦌</span><span>🦌</span><b>${SLED24}</b>`; room.appendChild(sl);
      const t0=performance.now(), T=5200, y0=s.height*.2; jingleBells();
      let nextDrop=t0+600;
      (function fly(){ if(!alive()) return; const now=performance.now(), kk=(now-t0)/T, x=s.width*(1.15-kk*1.4);
        sl.style.transform=`translate(${x}px,${y0+Math.sin(kk*9)*8}px)`;
        if(now>nextDrop&&x>s.width*.08&&x<s.width*.92&&caught<6){ nextDrop=now+rand(650,1000); drop(x+30,y0+30) }
        if(kk<1) requestAnimationFrame(fly); else { sl.remove(); flying=false; if(caught<6) setTimeout(pass,600) } })();
    }
    function drop(x,y){
      const g=document.createElement('div'); g.className='gift24'; g.textContent=pick(COLS); room.appendChild(g);
      let vy=s.height*.12, gx=x, gy=y, done=false; const t0=performance.now(), ph=Math.random()*6;
      g.addEventListener('pointerdown',e=>{ e.stopPropagation(); if(done) return; done=true; caught++;
        const r=g.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,16,4,['#ffe27a','#fff','#ff9ab8']); [1046,1318].forEach((f,i)=>tone(f,.12,'sine',i*.07,.05));
        g.classList.add('got'); const pile=$('r-pile'); setTimeout(()=>{ g.remove(); pile.insertAdjacentHTML('beforeend',`<i>${g.textContent}</i>`) },350);
        add2(1,false); if(caught===3) talk2(S2,'Ещё! Ещё!',900);
        if(caught===6){ setTimeout(()=>{ if(!alive()) return; talk2(S2,'Все подарки собрали! А теперь — праздничный салют!',2400); setTimeout(()=>alive()&&fireworks(),2600) },700) } });
      (function fall(){ if(!alive()||done) return; const dt=1/60; vy=Math.min(s.height*.32,vy+s.height*.1*dt); gy+=vy*dt;
        g.style.transform=`translate(${gx+Math.sin((performance.now()-t0)/400+ph)*14}px,${gy}px) rotate(${Math.sin((performance.now()-t0)/300+ph)*15}deg)`;
        if(gy>s.height*.86){ done=true; g.classList.add('miss'); setTimeout(()=>g.remove(),500); return } requestAnimationFrame(fall) })();
    }
    setTimeout(pass,1200);
  }

  // 3) Салют: нажимай на небо — туда летит ракета и рассыпается огнями. После 8 залпов прилетают все пауки
  function fireworks(){
    setHint('Нажимай на небо — запускай салют!');
    let shots=0, fin=false;
    const COL=[['#ff4d4d','#ffd84a'],['#4fc3ff','#ffffff'],['#7dff7a','#ffe27a'],['#ff7ae0','#b07aff'],['#ffd84a','#ff9a2e']];
    handlers2={down(e,p){
      if(fin||p.y>s.height*.7) return; shots++;
      const rk=document.createElement('i'); rk.className='rocket24'; rk.style.left=p.x+'px'; rk.style.top=s.height*.86+'px'; room.appendChild(rk);
      tone(300,.5,'sawtooth',0,.02,1200); noise(.5,2000,800,.03);
      requestAnimationFrame(()=>{ rk.style.top=p.y+'px' });
      setTimeout(()=>{ if(!alive()) return; rk.remove(); const c=pick(COL);
        burst(s.left+p.x,s.top+p.y,46,7,[c[0],c[1],'#fff']); burst(s.left+p.x,s.top+p.y,20,4,[c[1]]);
        noise(.7,1200,100,.16,0,'lowpass',.7); tone(80,.3,'sine',0,.1,40); [0,.15,.3,.45].forEach(t=>noise(.05,6000,3000,.03,t+.2,'highpass',.8));
        const fl=document.createElement('i'); fl.className='flash24'; fl.style.left=p.x+'px'; fl.style.top=p.y+'px'; fl.style.setProperty('--c',c[0]); room.appendChild(fl); setTimeout(()=>fl.remove(),900);
      },600);
      add2(1,false);
      if(shots===4) talk2(S2,'Ух ты, как красиво!',1200);
      if(shots===8){ fin=true; handlers2={}; setTimeout(()=>alive()&&party(),1400) }
    }};
  }

  // финал: прилетают все пауки, большой «С Рождеством!»
  async function party(){
    const W=s.width, H=s.height, guests=[['purple',.3],['red',.5],['blue',.7],['gold',.88]];
    for(const [cls,x] of guests){ if(!alive()) return;
      const P2=makeWalker(cls+' small',{pitch:1.4,rate:1.1,who:cls,voice:1,label:''}); wearAll(P2,['santa']); put(P2,{x:W*x,y:-60});
      setTimeout(()=>{ P2.wrap.style.transition='top .9s cubic-bezier(.3,1.3,.5,1)'; put(P2,{x:W*x,y:H*.88}) },50);
      tone(700+x*400,.15,'sine',0,.04); await wait(350) }
    await wait(700); if(!alive()) return;
    const big=document.createElement('div'); big.className='ny24'; big.innerHTML='С Рождеством!'; room.appendChild(big); restart(big,'pop'); taDa();
    for(let k=0;k<6;k++) setTimeout(()=>{ if(alive()) burst(s.left+rand(.1,.9)*W,s.top+rand(.1,.5)*H,30,6) },k*300);
    talk2(S2,'С Рождеством, друзья! Спасибо, что открывал окошки со мной!',3200);
    room.querySelectorAll('.sw').forEach((w,i)=>setTimeout(()=>restart(w.querySelector('button')||w,'jump'),i*150));
    await wait(4200); if(alive()) add2(0);
  }
};

