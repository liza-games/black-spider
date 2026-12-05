/* ---- эпизод 3: картинки ---- */
const EP3=[
  {key:'boat',   title:'На лодке',             goal:1, unit:'',       done:''},
  {key:'stones1',title:'Сложение: лови муху с ответом', goal:5, unit:'камней', done:'Я умею складывать!'},
  {key:'stones2',title:'Вычитание: наперегонки с карпом', goal:5, unit:'камней', done:'Я быстрее карпа!'},
  {key:'stones3',title:'Умножение: наперегонки с Золотинкой', goal:5, unit:'камней', done:'Я умею умножать!'},
  {key:'stones5',title:'Наперегонки со щукой', goal:5, unit:'камней', done:'Я обогнал даже щуку!'},
  {key:'stones4',title:'Не упади в воду',      goal:5, unit:'камней', done:'Берег! Я допрыгал!'},
  {key:'shore',  title:'На берегу',            goal:4, unit:'',       done:''}
];
STORIES[3]={n:3,levels:EP3,store:'spider-ep3',fin:['Друзья!','Паук вернулся на лодку и считает волны']};
// море: насколько мы уже близко к берегу (0 — лодка, 1 — берег) по всем этапам с камнями
const SEA_STAGES=['stones1','stones2','stones3','stones5','stones4'];
function seaK(){ const i=SEA_STAGES.indexOf(EPX[l2]&&EPX[l2].key); if(i<0) return EPX[l2]&&EPX[l2].key==='shore'?1:0;
  return Math.min(1,(i+Math.min(p2,EPX[l2].goal)/EPX[l2].goal)/SEA_STAGES.length) }
const ISLE=`<svg viewBox="0 -6 200 118" overflow="visible" aria-hidden="true"><ellipse cx="100" cy="88" rx="98" ry="22" fill="#e9d29a"/><path d="M20 80 Q70 30 120 52 Q160 40 185 80 Z" fill="#6fb05a"/>
  <rect x="128" y="40" width="22" height="18" fill="#f3e3c6"/><path d="M124 42 L139 28 L154 42 Z" fill="#d9663f"/><rect x="136" y="48" width="6" height="10" fill="#8a5a32"/>
  <path d="M70 52 Q66 30 72 12" stroke="#8a5a32" stroke-width="4" fill="none"/><g fill="#3f8f45"><path d="M72 12 Q56 6 46 18 Q60 12 72 14Z"/><path d="M72 12 Q90 2 100 16 Q86 10 72 14Z"/><path d="M72 12 Q70 -2 84 -4 Q74 4 72 14Z"/></g></svg>`;
function seaMap(){
  return `<div class="isle" id="r-isle">${ISLE}</div>`;
}
function seaMapUpd(){
  const isle=$('r-isle'); if(isle) isle.style.setProperty('--k',seaK());
}
const SEA_BG=`<div class="surf"></div><div class="ripple" style="top:48%"></div><div class="ripple" style="top:62%;animation-duration:4s"></div><div class="sun"></div>`;
const PEOPLE=`<rect x="88" y="92" width="44" height="40" rx="10" fill="#3d6fb5"/><circle cx="110" cy="72" r="20" fill="#f0c39a"/><path d="M90 70 a20 20 0 0 1 40 0 q-20 -12 -40 0Z" fill="#4a3424"/>
  <circle cx="103" cy="74" r="2.4" fill="#222"/><circle cx="117" cy="74" r="2.4" fill="#222"/><path d="M103 83 q7 5 14 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>
  <rect x="153" y="94" width="44" height="38" rx="10" fill="#e0683c"/><circle cx="175" cy="74" r="24" fill="#8a4b2a"/><rect x="151" y="74" width="48" height="26" rx="8" fill="#8a4b2a"/><circle cx="175" cy="76" r="18" fill="#f0c39a"/>
  <circle cx="168" cy="76" r="2.4" fill="#222"/><circle cx="182" cy="76" r="2.4" fill="#222"/><path d="M168 85 q7 5 14 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>
  <rect x="219" y="102" width="34" height="30" rx="9" fill="#e86b9a"/><circle cx="218" cy="78" r="7" fill="#7a4a2a"/><circle cx="254" cy="78" r="7" fill="#7a4a2a"/><circle cx="236" cy="84" r="17" fill="#7a4a2a"/><circle cx="236" cy="88" r="14" fill="#f4c9a0"/>
  <circle cx="231" cy="87" r="2.2" fill="#222"/><circle cx="241" cy="87" r="2.2" fill="#222"/><path d="M231 94 q5 4 10 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>`;
SVG.boat=`<svg viewBox="0 0 300 190">${PEOPLE}<path d="M14 120 H286 L256 176 Q150 188 44 176Z" fill="var(--wood2)"/><path d="M30 146 Q150 158 270 146" stroke="rgb(0 0 0/.18)" stroke-width="3" fill="none"/>
  <rect x="8" y="112" width="284" height="14" rx="7" fill="var(--wood)"/></svg>`;
SVG.basket=`<svg viewBox="0 0 60 50"><path d="M6 20 H54 L48 48 H12Z" fill="#c9a25a"/><path d="M10 30 H50 M12 40 H48 M20 20 V48 M30 20 V48 M40 20 V48" stroke="#9c7a3a" stroke-width="2"/><rect x="2" y="14" width="56" height="9" rx="4" fill="#b38a45"/><path d="M18 14 Q30 -4 42 14" stroke="#9c7a3a" stroke-width="4" fill="none"/></svg>`;
SVG.palm=`<svg viewBox="0 0 170 220"><path d="M78 220 Q70 140 92 70 L104 74 Q88 140 98 220Z" fill="#a8794f"/>
  <g fill="#3fa652"><path d="M96 72 Q40 40 6 70 Q50 60 96 80Z"/><path d="M96 72 Q60 10 20 14 Q66 30 92 78Z"/><path d="M96 72 Q110 10 156 8 Q122 30 102 78Z"/><path d="M96 72 Q150 44 168 78 Q132 62 98 82Z"/><path d="M96 72 Q120 100 110 130 Q104 100 90 80Z"/></g>
  <circle cx="92" cy="78" r="8" fill="#7a4a2a"/><circle cx="104" cy="82" r="7" fill="#8a5a36"/></svg>`;

function splash2(p){const c=document.createElement('div');c.className='cloud';c.style.left=p.x+'px';c.style.top=p.y+'px';c.style.transform='scale(.6)';room.appendChild(c);setTimeout(()=>c.remove(),1500)}
function onStone(el){const p=anchor(el,.5,.2);p.y-=S2.wrap.offsetWidth*.32;return p}
function wetDrops(x,y,n=22){for(let i=0;i<n;i++){const a=rand(0,TAU),v=rand(3,8);
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,r:0,vr:0,w:rand(5,8),h:rand(8,12),c:pick(['#4ea3e6','#8cc8f5','#3d8fd1']),life:rand(30,50)})}}

/* 1. Лодка */
SCENES.boat=function(alive){
  room.className='room sea';
  room.innerHTML=SEA_BG+seaMap()+`<div class="boat" id="r-boat">${SVG.boat}<button class="basket" id="r-basket" aria-label="Корзинка">${SVG.basket}</button>
    <div class="pa" id="pa-dad" style="left:36.7%;top:30%"><div class="bubble"></div></div>
    <div class="pa" id="pa-mom" style="left:58.3%;top:30%"><div class="bubble"></div></div>
    <div class="pa" id="pa-girl" style="left:78.6%;top:38%"><div class="bubble"></div></div></div>
    <div class="stone" id="r-st0" style="left:16%;top:80%"></div>`;
  const basket=$('r-basket');
  const DAD=talkerFor($('pa-dad'),{pitch:.15,rate:.75,who:'dad',voice:'male'}), MOM=talkerFor($('pa-mom'),{pitch:1.5,rate:1,who:'mom',voice:1}),
        GIRL=talkerFor($('pa-girl'),{pitch:1.9,rate:1.1,who:'girl',voice:1});
  S2=makeMain('small vanish'); put(S2,anchor(basket,.5,.2));
  setHint('Кто это шуршит в корзинке? Нажми на неё'); tapme(basket,true);
  setTimeout(()=>alive()&&talk2(MOM,'Какая хорошая погода!'),400);
  let used=false;
  basket.onclick=async()=>{
    if(used) return; used=true; tapme(basket,false); setHint('Ой-ой…'); sfx.click();
    S2.wrap.classList.remove('vanish'); await walk(S2,anchor($('r-boat'),.2,.5),700); if(!alive())return;
    restart(S2.btn,'jump'); sfx.jump(); talk2(S2,'Привет! Я чёрный паук!');
    await wait(1900); if(!alive())return;
    talk2(GIRL,'А-а-а! Паук!'); sfx.yuck();
    await wait(1600); if(!alive())return;
    talk2(MOM,'Ой! Паук на лодке!');
    await wait(1700); if(!alive())return;
    talk2(DAD,'За борт его!');
    await wait(1500); if(!alive())return;
    restart(S2.wrap,'fly'); put(S2,onStone($('r-st0'))); sfx.whoosh(); talk2(S2,'А-а-а-а!',1100);
    await wait(1250); if(!alive())return;
    splash2(anchor($('r-st0'),.5,.5)); sfx.water(); restart(S2.btn,'shake');
    talk2(S2,'Бултых! Ой, я не умею плавать!',2400); add2(1,false);
    await wait(2500); if(!alive())return;
    // к камню подплывает бабушка Черепаха, коротко объясняет про волшебные камни и уплывает
    const s=rr(), st=anchor($('r-st0'),.5,.5), tu=document.createElement('div'); tu.className='turtle'; tu.innerHTML=`<div class="bubble"></div>${SVG.turtle}`;
    tu.style.left=(-s.width*.25)+'px'; tu.style.top=(st.y+s.width*.06)+'px'; room.appendChild(tu);
    const TU=talkerFor(tu,{pitch:1.05,rate:.85,who:'turtle',voice:1});
    await wait(60); tu.style.left=(st.x+s.width*.2)+'px'; sfx.water();
    await wait(1300); if(!alive())return;
    talk2(TU,'Не бойся! Камни волшебные: прыгай с мухой, у которой правильный ответ!',3600);
    await wait(3700); if(!alive())return;
    restart(S2.btn,'jump'); talk2(S2,'Я умею считать!',1600);
    await wait(1200); if(!alive())return;
    tu.style.transition='left 1.6s ease-in'; tu.style.left=(-s.width*.3)+'px'; sfx.water();
    await wait(1500); if(!alive())return;
    enter2(l2+1);
  };
};

/* 2–4. Камни с примерами */
/* Примеры: три действия, у каждого пять уровней сложности (0–4).
   Уровень подбирается сам: быстрый правильный ответ его поднимает, ошибка или съеденная рыбой муха опускает. */
const OPS={add:{sym:'+',word:'плюс',start:2},sub:{sym:'−',word:'минус',start:2},mul:{sym:'×',word:'умножить на',start:1}};
const skill={}; for(const k in OPS) skill[k]=Math.max(0,Math.min(4.9,lsGet('spider-skill-'+k,OPS[k].start)));
function tierOf(op){return Math.max(0,Math.min(4,Math.floor(skill[op])))}
function adjustSkill(op,d){skill[op]=Math.max(0,Math.min(4.9,skill[op]+d));lsSet('spider-skill-'+op,skill[op].toFixed(2))}
function makeExample(op,tier,prev){
  const R=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
  for(let k=0;k<60;k++){
    let a,b,ans;
    if(op==='add'){
      if(tier<=0){a=R(1,4);b=R(1,5-a)}                                   // до 5
      else if(tier===1){a=R(2,8);b=R(2,10-a);if(a+b<6)continue}           // до 10
      else if(tier===2){a=R(4,9);b=R(3,9);if(a+b<11)continue}             // до 20 через десяток
      else if(tier===3){a=R(12,49);b=R(3,9);if(a%10+b<10)continue}        // двузначное + однозначное через десяток
      else{a=R(12,59);b=R(12,39)}                                         // двузначные, до 100
      ans=a+b;
    }else if(op==='sub'){
      if(tier<=0){a=R(2,5);b=R(1,a-1)}
      else if(tier===1){a=R(5,10);b=R(1,a-1)}
      else if(tier===2){a=R(11,18);b=R(3,9);if(a-b>9)continue}
      else if(tier===3){a=R(21,60);b=R(3,9);if(a%10>=b)continue}
      else{a=R(31,99);b=R(12,a-10)}
      ans=a-b;
    }else{
      if(tier<=0){a=pick([1,2,10]);b=R(1,5)}
      else if(tier===1){a=pick([2,3,5,10]);b=R(2,6)}
      else if(tier===2){a=R(2,5);b=R(2,10)}
      else if(tier===3){a=R(3,9);b=R(3,10)}
      else{a=R(6,12);b=R(6,12)}                                           // таблица до 12 × 12
      if(Math.random()<.5)[a,b]=[b,a];
      ans=a*b;
    }
    if(prev&&prev.a===a&&prev.b===b&&prev.op===op) continue;
    const steps=op==='mul'?[a,-a,b,-b,1,-1,2,-2,10,-10]:ans>20?[1,-1,2,-2,10,-10]:[1,-1,2,-2];
    const opts=new Set([ans]); let guard=0;
    while(opts.size<3&&guard++<200){const d=ans+pick(steps);if(d>=0)opts.add(d)}
    if(opts.size<3) continue;
    return{a,b,op,tier,ans,sym:OPS[op].sym,word:OPS[op].word,opts:[...opts].sort(()=>Math.random()-.5)};
  }
}
const FLY_COLORS=['#ffd166','#8fe3cf','#f9a8c9','#b9e87a','#9fc9ff'];
const FLY_SVG=`<svg viewBox="0 0 60 60"><ellipse class="flap flapL" cx="15" cy="24" rx="15" ry="9" fill="var(--wing)" stroke="rgb(255 255 255/.8)" stroke-width="1.5"/><ellipse class="flap flapR" cx="45" cy="24" rx="15" ry="9" fill="var(--wing)" stroke="rgb(255 255 255/.8)" stroke-width="1.5"/>
  <path d="M25 6 Q22 0 18 1 M35 6 Q38 0 42 1" stroke="#5a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="30" cy="39" r="19" fill="var(--fc)" stroke="rgb(0 0 0/.12)" stroke-width="1.5"/><circle cx="30" cy="15" r="11" fill="var(--fc)" stroke="rgb(0 0 0/.12)" stroke-width="1.5"/>
  <circle cx="26" cy="13" r="4" fill="#fff"/><circle cx="34" cy="13" r="4" fill="#fff"/><circle cx="26.6" cy="13.6" r="2" fill="#2a2620"/><circle cx="34.6" cy="13.6" r="2" fill="#2a2620"/>
  <path d="M26 19.5 Q30 23 34 19.5" stroke="#2a2620" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`;
SVG.fish=`<svg viewBox="0 0 90 56"><path d="M4 8 L26 28 L4 48Z" fill="#d9702a"/><ellipse cx="50" cy="28" rx="34" ry="21" fill="#f08a3c"/><path d="M44 10 Q54 -2 64 12Z" fill="#d9702a"/>
  <path d="M40 30 q8 10 16 2" stroke="#d9702a" stroke-width="3" fill="none"/><circle cx="68" cy="22" r="6" fill="#fff"/><circle cx="70" cy="22" r="3" fill="#222"/><path d="M76 34 q5 2 8 -1" stroke="#7a3a12" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
/* Ответы летают мухами. opt.fish — рыба съедает муху, если паук долго думает;
   opt.strict — за неправильную муху паук падает в воду и начинает сначала, а рыба ускоряется. */
function stonesScene(alive,ops,opt={}){
  room.className='room sea';
  const N=EPX[l2].goal, xs=[9,24,39,54,69,85], ys=[47,57,47,57,47,55];
  room.innerHTML=SEA_BG+seaMap()+`<div class="boat far">${SVG.boat}</div>`+xs.map((x,i)=>
    `<div class="stone${i===N?(opt.last?' land':' flag'):''}" id="r-st${i}" style="left:${x}%;top:${ys[i]}%"></div>`).join('')+
    (opt.fish?`<div class="fish" id="r-fish"><div class="bubble"></div>${SVG.fish}</div>`:'')+
    `<div class="quiz"><div class="lvl" id="r-lvl" aria-hidden="true"></div><div class="ex" id="r-ex" aria-live="polite"></div></div>`;
  S2=makeMain('small'); put(S2,onStone($('r-st0')));
  // карта пути и остров: сначала там, где закончился прошлый этап, потом плавно подтягиваются
  { const k0=seaK(); onRender2=seaMapUpd; seaMapUpd();
    const isle=$('r-isle'); isle.classList.add('noanim'); requestAnimationFrame(()=>isle.classList.remove('noanim'));
    if(SEA_STAGES.indexOf(EPX[l2].key)>0) setTimeout(()=>{ if(alive()){ restart(isle,'wave'); } },600) }
  setHint(opt.strict?'Не ошибись! Упадёшь в воду и начнёшь сначала, а рыба поплывёт быстрее'
         :opt.fish?'Успей съесть муху с ответом, пока рыба не доплыла. За ошибку на камень назад'
         :'Нажми на муху с правильным ответом. За ошибку паук отлетает на камень назад');
  const fishEl=$('r-fish'), FISH=fishEl&&talkerFor(fishEl,{pitch:1.7,rate:1.15,who:'fish',voice:1});
  let fishK=null, ex=null, lock=true, flies=[], speedK=1, fishBusy=false, last=performance.now(), tAsk=0, miss=0, colorShift=0;
  let pos=0, dir=1, rate=0, taunted=false; // рыба плавает туда-сюда и не возвращается в начало при новом примере
  const fishX=w=>w*(.07+.86*pos);
  const FISH_Y=.68;
  const dur=d=>{S2.wrap.style.transitionDuration=d};
  let leaving=[];
  // старые мухи улетают за край экрана, новые прилетают сверху
  function clearFlies(){
    flies.forEach(f=>{f.el.classList.add('bye');f.a=-Math.PI/2+(f.x<rr().width/2?-1:1)*rand(.35,1.1);leaving.push(f)});
    flies=[];
  }
  function ask(){
    clearFlies(); const op=pick(ops), s=rr(); ex=makeExample(op,tierOf(op),ex);
    miss=0; colorShift++;
    // круг рыбы от края до края; на новый пример у паука всегда есть хотя бы 5 секунд
    // каждый пример — одна из трёх рыб; самая быстрая (щука) доплывает до ответа за 6 секунд
    // одна рыба на весь этап; плывёт к дальнему краю, чтобы весь путь было видно (щука — 6 секунд)
    if(fishEl&&!fishBusy){ dir=pos<.5?1:-1; fishEl.classList.toggle('left',dir<0) }
    const FK=FISHES[fishK]||FISHES.gold, T=Math.max(6000,(FK.base+(FK.base>6000?ex.tier*1000:0))*speedK), rem=dir>0?1-pos:pos; rate=rem/T; taunted=false;
    restart($('r-ex'),'pop');
    $('r-ex').textContent=`${ex.a} ${ex.sym} ${ex.b} = ?`;
    $('r-lvl').innerHTML=Array.from({length:5},(_,i)=>`<i class="${i<=ex.tier?'on':''}"></i>`).join('');
    ex.opts.forEach((v,i)=>{
      const el=document.createElement('button'); el.className='afly'; el.setAttribute('aria-label','Муха с числом '+v);
      el.style.setProperty('--fc',FLY_COLORS[(colorShift+i)%FLY_COLORS.length]);
      el.innerHTML=`<span class="in">${FLY_SVG}<b class="${v>99?'l3':''}">${v}</b></span>`;
      const tx=s.width*(.22+.28*i), ty=s.height*rand(.1,.28);
      const f={el,v,tx,ty,x:tx+rand(-90,90),y:-50-i*30,enter:true,a:rand(0,TAU),sp:rand(.8,1.2),held:false};
      el.addEventListener('pointerdown',e=>{e.preventDefault();grab(f)});
      el.addEventListener('click',e=>{if(e.detail===0)grab(f)});
      el.style.transform=`translate(${f.x}px,${f.y}px)`; room.appendChild(el); flies.push(f);
    });
    speak(`Сколько будет ${ex.a} ${ex.word} ${ex.b}?`,S2.pitch,S2.rate,S2.who,S2.voice); // без облачка: пример и так написан внизу
    lock=false; tAsk=performance.now();
  }
  async function grab(f){
    if(lock||busy2||f.held) return; lock=true; f.held=true;
    const cur=$('r-st'+p2), w=S2.wrap.offsetWidth;
    dur('.3s'); sfx.jump(); put(S2,{x:f.x,y:f.y+w*.2});
    await wait(320); if(!alive())return;
    f.el.remove(); flies=flies.filter(q=>q!==f); sfx.chomp(); restart(S2.btn,'chomp'); dur('.45s');
    if(f.v===ex.ans){
      $('r-ex').textContent=`${ex.a} ${ex.sym} ${ex.b} = ${ex.ans}`;
      const sec=(performance.now()-tAsk)/1000;
      if(!miss) adjustSkill(ex.op,sec<5?.6:sec<9?.35:sec<14?.1:0);   // быстро и без ошибок: сложнее
      put(S2,onStone($('r-st'+(p2+1)))); talk2(S2,`${ex.ans}! Правильно!`); add2(1,false);
      await wait(900); if(!alive())return; dur('');
      if(p2>=N){clearFlies();celebrate2();return}
      await wait(400); if(!alive())return; ask();
    } else if(!opt.strict){
      miss++; adjustSkill(ex.op,-.7);
      if(p2>0){p2--;render2()}   // за ошибку паук отлетает на камень назад
      put(S2,onStone($('r-st'+p2))); talk2(S2,pick(['Тьфу! Не та муха! Назад…','Бе! Не тот ответ!','Ой! Отлетел назад. Посчитай ещё раз.']));
      await wait(480); if(!alive())return;
      restart(S2.btn,'shake'); sfx.yuck(); jolt(); dur(''); lock=false;
    } else {
      const c=anchor(cur,.5,.5), dy=rr().height*.1;
      put(S2,{x:c.x+w*.5,y:c.y+dy}); S2.wrap.classList.add('vanish');
      await wait(450); if(!alive())return;
      splash2({x:c.x+w*.5,y:c.y+dy}); sfx.splash(); jolt(); clearFlies();
      adjustSkill(ex.op,-.7); speedK=Math.max(.45,speedK*.8); if(FISH) talk2(FISH,pick(['Ха-ха! Теперь я быстрее!','Буль! Плыву быстрее!']));
      await wait(1300); if(!alive())return;
      p2=0; render2();
      // выныривает и плывёт обратно к первому камню, без скачка
      dur('1.1s'); S2.wrap.classList.remove('vanish'); S2.btn.classList.add('crawl'); put(S2,onStone($('r-st0')));
      talk2(S2,'Бултых! Не та муха… Начинаю сначала!',2400);
      await wait(1200); if(!alive())return; S2.btn.classList.remove('crawl'); dur('');
      await wait(1200); if(!alive())return; ask();
    }
  }
  // в начале этапа рыба выпрыгивает, представляется, а паук ей отвечает — и только потом первый пример
  async function meetFish(){
    const F=FISHES[fishK]; fishEl.classList.add('k-'+(F.cls||fishK));
    // на последних этапах паук замечает, что остров уже близко
    const isl={stones3:'Ой, вдали что-то виднеется… Это остров?',stones5:'Я уже вижу остров! Там домик и пальма!',stones4:'Остров совсем близко! Последний рывок!'}[EPX[l2].key];
    if(isl){ await wait(700); if(!alive())return; restart(S2.btn,'jump'); talk2(S2,isl,2400); await wait(2600); if(!alive())return }
    await wait(300); if(!alive())return; restart(fishEl,'hop'); splash2({x:fishX(rr().width),y:rr().height*FISH_Y}); sfx.splash();
    await wait(350); if(!alive())return; talk2(FISH,F.hi,2600);
    await wait(2700); if(!alive())return; talk2(S2,F.reply,2400);
    await wait(2500); if(alive()) ask();
  }
  async function fishEats(){
    fishBusy=true; lock=true; const s=rr(), f=flies.find(q=>q.v===ex.ans)||flies[0]; f.held=true;
    fishEl.classList.add('leap'); fishEl.style.left=f.x+'px'; fishEl.style.top=f.y+'px'; sfx.whoosh();
    await wait(380); if(!alive())return;
    adjustSkill(ex.op,-.5);
    f.el.remove(); flies=flies.filter(q=>q!==f); sfx.chomp(); talk2(FISH,pick(['Я умная рыба!','Научилась считать!','Ам! Это был ответ!','Рыбы тоже ходят в школу!','А я посчитала быстрее!','Буль-буль! Пять с плюсом!','Я знаю ответ! Ам!',ex.op==='mul'?'Я выучила таблицу умножения!':'Считаю лучше всех в море!']),2200);
    await wait(1300); if(!alive())return;
    dir=-dir; fishEl.classList.toggle('left',dir<0);
    fishEl.style.left=fishX(s.width)+'px'; fishEl.style.top=s.height*FISH_Y+'px'; setTimeout(()=>{if(alive()){splash2({x:fishX(s.width),y:s.height*FISH_Y});sfx.water()}},300);
    await wait(600); if(!alive())return;
    talk2(S2,pick(['Эй! Это была моя муха!','Ну вот, не успел!','Ах ты, рыба!']));
    await wait(1500); if(!alive())return;
    clearFlies(); fishEl.classList.remove('leap'); fishBusy=false; ask();
  }
  (function tick(){
    if(!alive()) return;
    const now=performance.now(), dt=Math.min(50,now-last), s=rr(); last=now;
    const x0=34, x1=s.width-34, y0=s.height*.07, y1=s.height*.33;
    for(const f of flies){
      if(f.held) continue;
      if(f.enter){ // влетает на своё место
        const dx=f.tx-f.x, dy=f.ty-f.y, d=Math.hypot(dx,dy), st=Math.min(d,6.5*dt/16);
        if(d<3) f.enter=false; else{f.x+=dx/d*st; f.y+=dy/d*st}
        f.el.style.transform=`translate(${f.x}px,${f.y}px)`; continue;
      }
      f.a+=(Math.random()-.5)*.25; f.x+=Math.cos(f.a)*f.sp*dt/16; f.y+=Math.sin(f.a)*f.sp*dt/16;
      if(f.x<x0){f.x=x0;f.a=Math.PI-f.a} if(f.x>x1){f.x=x1;f.a=Math.PI-f.a}
      if(f.y<y0){f.y=y0;f.a=-f.a} if(f.y>y1){f.y=y1;f.a=-f.a}
      f.el.style.transform=`translate(${f.x}px,${f.y}px)`;
    }
    if(fishEl&&!fishBusy){
      if(!lock&&!busy2&&flies.length) pos=Math.max(0,Math.min(1,pos+dir*rate*dt));
      fishEl.style.left=fishX(s.width)+'px'; fishEl.style.top=s.height*FISH_Y+Math.sin(now/260)*4+'px';
      const rem=dir>0?1-pos:pos;
      // насколько рыба близко к ответу: виляет хвостом всё быстрее, пускает пузыри, у самого ответа светится
      { const near=lock?0:Math.max(0,Math.min(1,1-rem)), fx=fishX(s.width);
        // первую половину пути плывёт спокойно, потом волнение нарастает постепенно
        const ag=Math.pow(Math.max(0,(near-.5)/.5),2);
        const sv=fishEl.querySelector('svg'); sv.style.rotate=(Math.sin(now/(420-280*ag))*(1.5+9*ag)).toFixed(1)+'deg';
        fishEl.classList.toggle('near',near>.82&&!lock);
        if(!lock&&Math.random()<dt/1000*(.25+6*ag)){ const b=document.createElement('i'); b.className='fbub'; b.style.left=fx+(dir>0?1:-1)*fishEl.offsetWidth*.4+'px'; b.style.top=s.height*FISH_Y+'px'; room.appendChild(b); setTimeout(()=>b.remove(),1400) } }
      if(rem<.3&&rem>.05&&!taunted&&!lock){taunted=true;restart(fishEl,'hop');sfx.water();
        talk2(FISH,pick(['Думай быстрее!','Я уже близко!','Плыву-плыву!','Буль! Я почти посчитала!','Сейчас я съем ответ!']),1500)}
      if(rem<=0&&!lock) fishEats();
    }
    for(const f of leaving){
      f.x+=Math.cos(f.a)*8*dt/16; f.y+=Math.sin(f.a)*8*dt/16;
      f.el.style.transform=`translate(${f.x}px,${f.y}px)`;
      if(f.y<-70||f.x<-70||f.x>s.width+70){f.el.remove();f.gone=true}
    }
    leaving=leaving.filter(f=>!f.gone);
    requestAnimationFrame(tick);
  })();
  if(fishEl){ fishK=opt.fish; meetFish() } else setTimeout(()=>alive()&&ask(),500);
}
SCENES.stones1=alive=>stonesScene(alive,['add']);
const FISHES={
  slow:{base:10500,hi:'Привет! Я карп Толстячок. Я тоже люблю мух, но я не тороплюсь…',reply:'Ой, какая большая рыба! Посмотрим, кто быстрее!'},
  gold:{base:9500,hi:'А я рыбка Золотинка! Я считаю быстрее карпа!',reply:'Ещё одна рыба! Золотая! Ну держись!'},
  fast:{base:6000,hi:'Я щука Молния! Я самая быстрая в море!',reply:'Ой-ой, щука! Надо считать очень быстро!'},
  fast2:{base:6000,cls:'fast',hi:'Снова я, щука Молния! А теперь ошибаться нельзя!',reply:'Опять щука! Ну, держись, я уже умею быстро!'}};
SCENES.stones2=alive=>stonesScene(alive,['sub'],{fish:'slow'});
SCENES.stones3=alive=>stonesScene(alive,['mul'],{fish:'gold'});
SCENES.stones5=alive=>stonesScene(alive,['add','sub'],{fish:'fast'});
SCENES.stones4=alive=>stonesScene(alive,['add','sub','mul'],{fish:'fast2',strict:true,last:true});   // в конце снова щука — самое трудное

/* 5. Берег */
SCENES.shore=function(alive){
  room.className='room sea';
  room.innerHTML=SEA_BG+`<div class="boat back" id="r-boat">${SVG.boat}<button class="hit" id="r-hit" aria-label="Лодка" disabled></button>
    <div class="pa" id="pa-dad" style="left:36.7%;top:30%"><div class="bubble"></div></div>
    <div class="pa" id="pa-mom" style="left:58.3%;top:30%"><div class="bubble"></div></div>
    <div class="pa" id="pa-girl" style="left:78.6%;top:38%"><div class="bubble"></div></div></div>
    <div class="beach"></div><div class="palm">${SVG.palm}</div>`;
  const boat=$('r-boat'), hit=$('r-hit');
  const DAD=talkerFor($('pa-dad'),{pitch:.15,rate:.75,who:'dad',voice:'male'}), MOM=talkerFor($('pa-mom'),{pitch:1.5,rate:1,who:'mom',voice:1}),
        GIRL=talkerFor($('pa-girl'),{pitch:1.9,rate:1.1,who:'girl',voice:1});
  S2=makeMain(); const s=rr(); put(S2,{x:s.width*.4,y:s.height*.7});
  setHint('Паук весь мокрый! Нажимай на него, пусть отряхнётся');
  handlers2={move(){}}; // свой обработчик нажатий вместо обычного прыжка
  tapme(S2.btn,true);
  setTimeout(()=>alive()&&talk2(S2,'Брр! Я весь мокрый!'),300);
  let step=0;
  const shakeOff=()=>{
    if(step!==0) return;
    const r=S2.wrap.getBoundingClientRect(); wetDrops(r.left+r.width/2,r.top+r.height/2);
    restart(S2.btn,'shake'); sfx.water(); add2(1,false);
    if(p2<3){talk2(S2,pick(['Бр-р-р!','Ещё разок!','Брызги летят!']));return}
    step=1; tapme(S2.btn,false); peopleCome();
  };
  S2.btn.addEventListener('pointerdown',e=>{e.preventDefault();shakeOff()});
  S2.btn.addEventListener('click',e=>{if(e.detail===0)shakeOff()});
  // люди с лодки приплывают и зовут паука обратно
  async function peopleCome(){
    talk2(S2,'Фух! Обсох!'); setHint('Ой, кто это плывёт?');
    await wait(900); if(!alive())return;
    boat.classList.add('arrive'); sfx.whoosh();
    await wait(2700); if(!alive())return;
    talk2(GIRL,'Паучок! Прости нас!',2200);
    await wait(2300); if(!alive())return;
    talk2(MOM,'Мы видели, как ты считал!',2400);
    await wait(2500); if(!alive())return;
    talk2(DAD,'Ты так классно умеешь считать! Вернись к нам!',3200);
    await wait(3200); if(!alive())return;
    restart(S2.btn,'jump'); talk2(S2,'Хм… А в море больше не бросите?',2400);
    await wait(2500); if(!alive())return;
    talk2(GIRL,'Никогда! Честное слово!',2000);
    step=2; hit.disabled=false; tapme(boat,true); boat.classList.add('glow'); setHint('Нажми на лодку, и паук вернётся к друзьям');
    // лодка светится; нажать можно и на лодку, и на паука, и просто на воду
    handlers2={move(){},down(){ hit.onclick() }};
  }
  hit.onclick=async()=>{
    if(step!==2) return; step=3; tapme(boat,false); hit.disabled=true; boat.classList.remove('glow'); handlers2={move(){}};
    talk2(S2,'Ладно! Плыву с вами!'); sfx.jump();
    S2.wrap.classList.add('small'); restart(S2.wrap,'fly'); put(S2,anchor(boat,.2,.5));
    await wait(1300); if(!alive())return;
    add2(1,false); talk2(GIRL,'Ура! Паук с нами!',2200); sfx.love();
    const r=boat.getBoundingClientRect(); hearts(r.left+r.width/2,r.top+r.height*.3,16);
    await wait(1800); if(!alive())return;
    restart(S2.btn,'jump'); sfx.fanfare(); banner('Друзья!');
    talk2(S2,'Я чёрный паук! Я умею считать!',2800);
    for(let k=0;k<4;k++) setTimeout(()=>burst(rand(.15,.85)*innerWidth,rand(.25,.5)*innerHeight,55,10),k*300);
    l2=EPX.length; lsSet(EPS.store,l2); render2();
  };
};
