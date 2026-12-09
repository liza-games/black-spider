

/* ---- День 13. Санки: паук мчится с горки, нажимай — подпрыгивает над пеньками и снеговиками.
   На трассе ждут друзья и машут: их не перепрыгивай — подберёшь, и они прицепятся сзади на своих санках паровозиком
   (паровозик прыгает вместе с пауком, волной). Перепрыгнул друга — он обижается и появится позже.
   Пройти 10 препятствий и собрать всех троих, в конце — общий спуск «Уииии!» ---- */
SCENES.adv13=function(alive){
  room.className='room advday sled13';
  room.innerHTML=`<div class="hills13"></div><div class="snowground"></div><div class="obs13" id="r-obs"></div><div class="sled13e" id="r-sled"><svg viewBox="0 0 100 52"><g fill="none" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"><path d="M6 44 H80 Q96 44 95 30 Q94 24 88 25"/><path d="M22 44 V32 M60 44 V32"/></g><rect x="10" y="22" width="66" height="11" rx="4" fill="#d9442f"/><rect x="10" y="22" width="66" height="4" rx="2" fill="#f06a52"/><path d="M76 27 Q84 26 88 25" stroke="#d9442f" stroke-width="5" fill="none" stroke-linecap="round"/></svg></div>`;
  const s=advSpider(.58,.74,false), sled=$('r-sled'), obsBox=$('r-obs');
  sled.style.left=s.width*.58+'px'; sled.style.top=s.height*.8+'px';
  setHint('Нажимай — перепрыгивай пеньки. А друзей не перепрыгивай — подбери!');
  talk2(S2,'Поехали с горки! Нажимай — я буду прыгать!',2200);
  let y=0, vy=0, obs=[], last=performance.now(), next=performance.now()+2600, speed=s.width*.36, hurt=0, passed=0, done=false, boost=1;
  // друзья на трассе: кого ещё не подобрали; паровозик — подобранные, у каждого свои санки
  const FRS=[['purple',1.7,'#8a3fe0'],['red',1.05,'#d62a1e'],['green',1.4,'#2f9e44']].map(([cls,pitch,col])=>({cls,pitch,col}));
  const waiting=[...FRS], cars=[], ys=[]; let friendDue=performance.now()+5500;
  const SLED=sled.innerHTML, GY=s.height*.74, X0=s.width*.58;
  // свои координаты задаём через transform, поэтому left/top обнуляем
  const zero=w=>w.wrap.classList.add('free');
  // облачко-реплика над другом: позицию берём по-настоящему, потому что друзья двигаются через transform
  function chip(w,txt){ advChip(w,txt,1500,w.col); const c=w._chip; if(!c) return; const r=w.wrap.getBoundingClientRect(), st=rr();
    c.style.right=''; c.style.left=Math.max(4,Math.min(st.width-c.offsetWidth-4,r.left-st.left+r.width/2-c.offsetWidth/2))+'px'; c.style.top=Math.max(4,r.top-st.top-c.offsetHeight-2)+'px' }
  function spawnFriend(){
    const f=waiting.shift(), w=makeWalker(f.cls+' small',{pitch:f.pitch,rate:1.15,who:f.cls,voice:1,label:''}); wearAll(w,['santa']);
    zero(w); w.col=f.col;
    obs.push({f,w,x:s.width+40,done:false}) }
  function pickUp(o){
    o.w.wrap.remove(); const k=cars.length, el=document.createElement('div'); el.className='car13';
    el.innerHTML=`<div class="sled13e">${SLED}</div>`; room.appendChild(el);
    const w=makeWalker(o.f.cls+' small',{pitch:o.f.pitch,rate:1.15,who:o.f.cls,voice:1,label:''}); wearAll(w,['santa']); zero(w); w.col=o.f.col;
    cars.push({el,w,x:X0-(k+1)*s.width*.16}); [1046,1318,1568].forEach((h,q)=>tone(h,.1,'sine',q*.07,.04)); add2(1,false);
    later(()=>alive()&&chip(w,pick(['Ура! Поехали!','Уиии! Я в паровозике!','Хи-хи! Держись!'])),300) }
  const KINDS=['🪵','⛄','🪵','🌲'];
  handlers2={down(){ if(y===0&&!hurt){ vy=s.height*1.55; sfx.jump() } }};
  // силуэт: санки и паук в колпаке (в координатах заката, примерно 8×6)
  const SIL=`<g><path d="M-4 1.2 H3.6 Q5 1.2 5 -.2" fill="none" stroke="#2a1630" stroke-width=".7" stroke-linecap="round"/>
    <g fill="none" stroke="#2a1630" stroke-width=".45" stroke-linecap="round" stroke-linejoin="round"><path d="M-1 -2 L-3.4 -3.6 L-4.4 -1.2 M-1 -1.6 L-3.6 -1 L-4 .8 M1 -2 L3.4 -3.6 L4.4 -1.2 M1 -1.6 L3.6 -1 L4 .8"/></g>
    <ellipse cx="0" cy="-1.6" rx="2" ry="1.7" fill="#2a1630"/><path d="M-1.4 -3 L.4 -6 L1.6 -2.8 Z" fill="#2a1630"/><circle cx=".5" cy="-6" r=".55" fill="#2a1630"/></g>`;
  // финал: камера отъезжает, вдали огромная горка на закате, и силуэт паровозика мчится вниз
  async function finale(){
    talk2(S2,'Все в сборе! А теперь — с самой высокой горки!',2200); await wait(2000); if(!alive()) return;
    const f=document.createElement('div'); f.className='fin13';
    const n=cars.length+1, path='M10 41 C30 52 46 86 70 101 S96 116 112 118';
    f.innerHTML=`<svg viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="sky13" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3a8f"/><stop offset=".45" stop-color="#ff7d8c"/><stop offset=".75" stop-color="#ffc36e"/></linearGradient></defs>
      <rect width="100" height="150" fill="url(#sky13)"/><circle cx="72" cy="104" r="15" fill="#ffe49a"/>
      <path d="M-5 150 V112 Q25 100 50 112 T105 106 V150 Z" fill="#c4708f" opacity=".7"/>
      <path d="M-5 150 V40 Q3 33 12 39 C32 52 46 87 70 102 S95 117 105 118 V150 Z" fill="#3a2048"/>
      ${Array.from({length:n},(_,k)=>`<g opacity="0"><g transform="scale(1.6) translate(0 -.6)">${SIL}</g><animateMotion begin="indefinite" dur="3.6s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".5 0 .8 1" path="${path}"/><set attributeName="opacity" to="1" begin="indefinite"/></g>`).join('')}
    </svg><b class="wee13">Уииии!</b>`;
    room.appendChild(f); noise(1.6,3000,700,.05,0,'bandpass',.6);
    await wait(1400); if(!alive()) return;
    // сначала паук, за ним друзья — паровозиком
    [...f.querySelectorAll('svg > g')].forEach((g,k)=>later(()=>{ g.querySelector('set').beginElement(); g.querySelector('animateMotion').beginElement() },k*300));
    noise(3.4,2400,500,.05,0,'bandpass',.5);
    [S2,...cars.map(c=>c.w)].forEach((w,k)=>later(()=>speak('Уииии!',w.pitch,w.rate,w.who,w.voice),300+k*260));
    later(()=>f.classList.add('wee'),500);
    await wait(4200); if(!alive()) return; talk2(S2,'Вот это паровозик! Ещё разок?',1800); await wait(1600); if(alive()) add2(0) }
  (function tick(){
    if(!alive()) return; const now=performance.now(), dt=Math.min(.05,(now-last)/1000); last=now;
    if(y>0||vy>0){ vy-=s.height*3.1*dt; y=Math.max(0,y+vy*dt); if(y===0) vy=0 }
    S2.wrap.style.transform=`translateY(${-y}px)`; sled.style.transform=`translateY(${-y}px)`;
    // паровозик повторяет прыжок паука с задержкой — получается волна
    ys.unshift(y); if(ys.length>60) ys.pop();
    cars.forEach((c,k)=>{ const cy=ys[Math.min(ys.length-1,(k+1)*7)]||0; c.el.style.transform=`translate(${c.x}px,${(GY+s.height*.06-cy).toFixed(1)}px)`; c.w.wrap.style.transform=`translate(${(c.x-c.w.wrap.offsetWidth/2).toFixed(1)}px,${(GY-c.w.wrap.offsetHeight*.55-cy).toFixed(1)}px)` });
    if(waiting.length&&now>friendDue&&!done&&!obs.some(o=>o.x>s.width*.6)){ spawnFriend(); friendDue=now+rand(5000,7000); next=Math.max(next,now+900) }
    if(now>next&&!busy2&&!done&&passed<10){ const k=pick(KINDS), o=document.createElement('i'); o.textContent=k; obsBox.appendChild(o); obs.push({el:o,x:s.width+30,done:false}); next=now+rand(1500,2600)-Math.min(600,p2*50) }
    for(const o of obs){ o.x-=speed*(1+passed*.04)*boost*dt;
      if(o.f){ o.w.wrap.style.transform=`translate(${(o.x-o.w.wrap.offsetWidth/2).toFixed(1)}px,${(GY-o.w.wrap.offsetHeight*.5).toFixed(1)}px)`;
        if(!o.called&&o.x<s.width*.8){ o.called=true; chip(o.w,pick(['Эй! Возьми меня!','Подвези!','Я с тобой!'])) }
        if(!o.done&&Math.abs(o.x-X0)<s.width*.07){ if(y<s.height*.07){ o.done=true; o.gone=true; pickUp(o) } }
        if(!o.done&&o.x<X0-s.width*.08){ o.done=true; chip(o.w,pick(['Эй! А меня?!','Ну вот, проехал…','Я тоже хочу!'])); waiting.push(o.f); friendDue=now+3500 }
        continue }
      o.el.style.transform=`translateX(${o.x}px)`;
      const dx=Math.abs(o.x-X0);
      if(!o.done&&dx<s.width*.07&&y<s.height*.07&&!hurt){ o.done=true; hurt=now+900; restart(S2.btn,'laugh'); sfx.boing(); noise(.3,1200,300,.06);
        talk2(S2,pick(['Ой! Бух в сугроб!','Ай! Не успел!','Ух! Снег за шиворот!']),1400) }
      if(!o.done&&o.x<X0-s.width*.08){ o.done=true; if(passed<10){ passed++; add2(1,false) } tone(880,.08,'sine',0,.04) }
    }
    obs=obs.filter(o=>{ if(o.gone){ return false } if(o.x<-60){ (o.el||o.w.wrap).remove(); return false } return true });
    // всё пройдено и все в паровозике — финальный спуск
    if(!done&&passed>=10&&!waiting.length&&cars.length===FRS.length&&!obs.some(o=>o.f)){ done=true; finale() }
    if(hurt&&now>hurt) hurt=0;
    requestAnimationFrame(tick);
  })();
};
