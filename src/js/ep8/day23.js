
/* ---- День 23. Хлопушки: тянем хлопушку с Фиолетовым — часто-часто нажимай! Кто перетянет, тому и сюрприз ---- */
SCENES.adv23=function(alive){
  room.className='room advkitchen';
  room.innerHTML=`<div class="tug23" id="r-tug"><i></i><b></b><i></i></div><div class="score23" id="r-score"></div>
    <div class="meter23"><u class="me"></u><u class="him"></u><s id="r-fill"></s><em id="r-knob"></em></div>`;
  const s=rr(), tug=$('r-tug');
  S2=makeMain('small'); wearAll(S2,['santa']); S2.wrap.style.transition='none';
  const P=makeWalker('purple small',{pitch:1.7,rate:1.15,who:'purple',voice:1,label:''}); wearAll(P,['santa']); P.wrap.style.transition='none';
  const COL=['#e8483c','#3d8fe0','#4fae5a','#8a3fe0','#f5a03a'];
  const SURP=[['👑','Корона! Я король пауков!'],['🎈','Шарик! Ой, улетает…'],['🎺','Дудочка! Ду-ду-ду!'],['🦆','Уточка! Кря!'],['🍬','Конфетка! Ням!']];
  let n=0, m=0, ten=0, live=false, mine=0, his=0, last=performance.now(), t0=0, jerk=0;
  const Y=s.height*.46;
  // m>0 — перетягиваю я (всё едет ко мне, влево), m<0 — Фиолетовый (вправо).
  // ten — натяжение: чем дольше тянут, тем сильнее хлопушка растягивается и истончается посередине
  function place(){ const W=s.width, c=W*.5-m*W*.07, half=W*(.26+.05*ten), sh=ten>.6?(Math.random()-.5)*ten*3:0;
    tug.style.width=Math.max(40,2*half-W*.17)+'px'; tug.style.left=c+'px'; tug.style.transform=`translate(-50%,calc(-50% + ${sh}px))`; tug.style.setProperty('--t',ten);
    put(S2,{x:c-half,y:Y}); put(P,{x:c+half,y:Y});
    // шкала перетягивания: ползунок едет к тому, кто побеждает; цветная полоса — от центра до ползунка
    const k=$('r-knob'), f=$('r-fill'), x=50-m*46; k.style.left=x+'%'; k.classList.toggle('hot',Math.abs(m)>.7);
    f.style.left=Math.min(50,x)+'%'; f.style.width=Math.abs(m)*46+'%'; f.style.background=m>0?'#222':'#8a3fe0' }
  const score=()=>{ $('r-score').innerHTML=`<span>🕷️ ${mine}</span><span style="color:#8a3fe0">${his} 🟣</span>` };
  async function round(){
    m=0; ten=0; place(); tug.style.setProperty('--c',COL[n]); room.querySelector('.meter23').style.setProperty('--c',COL[n]); tug.className='tug23'; score();
    setHint('Часто-часто нажимай — тяни хлопушку на себя!');
    const cd=document.createElement('div'); cd.className='cd9'; room.appendChild(cd);
    for(const t of ['3','2','1','Тяни!']){ if(!alive()) return; cd.textContent=t; restart(cd,'pop'); tone(t.length>1?880:520,.15,'sine',0,.05); await wait(t.length>1?500:600) }
    cd.remove(); live=true; last=t0=performance.now(); jerk=now0()+rand(1500,3000); tick();
  }
  const now0=()=>performance.now();
  handlers2={down(){ if(!live) return; m=Math.min(1,m+.1);
    // приятный «щипок»: нота пентатоники, чем ближе к победе — тем выше
    { const sc=[60,62,64,67,69,72,74,76,79,81,84], f=440*2**((sc[Math.max(0,Math.min(10,Math.round((m+1)/2*10)))]-69)/12); tone(f,.12,'triangle',0,.06); tone(f*2,.06,'sine',.01,.02) } restart(S2.btn,'shake') }};
  function tick(){
    if(!alive()||!live) return; const now=performance.now(), dt=Math.min(.05,(now-last)/1000); last=now;
    // Фиолетовый тянет ровно и иногда делает рывок
    m-=(.2+n*.045+Math.min(.25,(now-t0)/1000*.02))*dt; ten=Math.min(1,(now-t0)/5000);
    if(now>jerk){ m-=.12+n*.02; restart(P.btn,'shake'); tone(180,.08,'sawtooth',0,.03,120); jerk=now+rand(1600,2800)-n*150 }
    place(); if(m>=.95) bang(true); else if(m<=-.95) bang(false); else requestAnimationFrame(tick);
  }
  async function bang(me){
    live=false; const [em,txt]=SURP[n], c=center(tug); tug.classList.add('bang');
    noise(.3,3000,200,.2,0,'lowpass',.6); tone(90,.25,'sine',0,.12,40); burst(c.cx,c.cy,50,8);
    const W=me?S2:P, sp=document.createElement('div'); sp.className='surp23'+(em==='🎈'?' fly':''); sp.textContent=em; room.appendChild(sp);
    sp.style.left=c.x+'px'; sp.style.top=c.y+'px'; requestAnimationFrame(()=>{ sp.style.left=parseFloat(W.wrap.style.left)+'px'; sp.style.top=(parseFloat(W.wrap.style.top)-48)+'px' });
    me?mine++:his++; score(); n++; add2(1,false);
    await wait(500); if(!alive()) return;
    if(me){ advChip(S2,txt,1800); if(em==='🎺') [523,659,784].forEach((f,i)=>tone(f,.18,'square',i*.2,.04)); if(em==='🦆') tone(500,.18,'sawtooth',0,.06,300); if(em==='🍬') sfx.chomp(1) }
    else { advChip(P,pick(['Ха-ха! Моё!','Хи-хи! Я сильнее!']),1600,'#8a3fe0'); sfx.laugh() }
    await wait(2000); if(!alive()) return; sp.remove();
    if(n<SURP.length) round();
    else { talk2(S2,mine>his?`Ура! У меня больше сюрпризов: ${mine} из 5!`:mine===his?'Ничья!':'Фиолетовый сильнее… В следующий раз перетяну!',2200); await wait(2300); if(alive()) add2(0) }
  }
  place(); score();
  talk2(S2,'Хлопушки! Тянем с Фиолетовым — кто перетянет, тому сюрприз!',2600);
  setTimeout(()=>alive()&&advChip(P,'Я тебя перетяну!',1500,'#8a3fe0'),2000);
  setTimeout(()=>alive()&&round(),3600);
};
