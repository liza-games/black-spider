/* =====================================================================
   ЭПИЗОД 9 — НАРЯЖАЕМ ЁЛКУ (придумала Лиза): нажимаешь на игрушку — она сама летит и вешается на ёлку
   ===================================================================== */
const TREE9=`<svg viewBox="0 0 200 240" class="tree9svg" aria-hidden="true">
  <rect x="88" y="200" width="24" height="34" rx="4" fill="#8a5a32"/>
  <path d="M100 104 L192 206 Q100 216 8 206 Z" fill="#2f8f4a"/>
  <path d="M100 52 L172 148 Q100 158 28 148 Z" fill="#37a356"/>
  <path d="M100 8 L152 88 Q100 97 48 88 Z" fill="#43b863"/>
  <g fill="#fff" opacity=".9"><path d="M8 206 Q30 196 52 205 Q76 196 100 207 Q124 196 148 205 Q170 196 192 206 Q100 216 8 206Z"/><path d="M28 148 Q46 140 64 147 Q82 139 100 148 Q118 139 136 147 Q154 140 172 148 Q100 158 28 148Z"/><path d="M48 88 Q61 81 74 87 Q87 80 100 88 Q113 80 126 87 Q139 81 152 88 Q100 97 48 88Z"/></g>
</svg>`;
// места для игрушек на ёлке (в единицах viewBox 200×240) — в таком порядке они и вешаются
const SPOTS9=[[100,50],[78,120],[124,116],[60,180],[100,168],[142,178],[82,78],[100,146],[34,198],[164,196],[118,78],[56,140],[146,138],[100,104],[80,196],[122,196]];
const TOYS9=[
  {c:'#e8483c',r:1},{c:'#3d8fe0',b:1},{c:'#9b4fe0',p:1},{c:'#f5c03a',y:1},{c:'#ff7ab0',k:1},{c:'#7a3cc9',p:1},{c:'#d62a1e',r:1},{c:'#4fae5a',g:1},
  {c:'#2f6fcf',b:1},{c:'#b07aff',p:1},{c:'#ffd84a',y:1},{c:'#ff5a4a',r:1},{c:'#3c9a4a',g:1},{c:'#6a2cb8',p:1},{c:'#ff9ac8',k:1},{c:'#e8483c',r:1}
];
function ball9(c){ return `<svg viewBox="0 0 40 48"><rect x="15" y="0" width="10" height="7" rx="2" fill="#c9a24a"/><circle cx="20" cy="27" r="18" fill="${c}" stroke="#0002" stroke-width="1.5"/>
  <path d="M5 24 Q20 32 35 24" stroke="#fff8" stroke-width="3" fill="none"/><ellipse cx="13" cy="19" rx="5" ry="3.5" fill="#fff" opacity=".7" transform="rotate(-30 13 19)"/></svg>` }
function toy9(t){ return t.e?`<span class="emo9">${t.e}</span>`:ball9(t.c) }
const STAR9=`<svg viewBox="0 0 100 100"><path d="M50 4 L62 36 L96 37 L69 58 L79 92 L50 72 L21 92 L31 58 L4 37 L38 36 Z" fill="#ffd84a" stroke="#e8a816" stroke-width="5" stroke-linejoin="round"/><circle cx="41" cy="46" r="4" fill="#7a5a12"/><circle cx="59" cy="46" r="4" fill="#7a5a12"/><path d="M41 58 Q50 66 59 58" stroke="#7a5a12" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

// общая сцена: ёлка; done — сколько игрушек уже висит; star — горит ли звезда
// какая игрушка на каком месте висит (запоминаем на 1-м этапе, чтобы на следующих ёлка была такой же)
let ARR9=null;
function tree9Scene(done,star,low){
  room.className='room ep9room';
  room.innerHTML=`<div class="win9"></div><div class="floor9"></div><div class="tree9" id="r-tree">${TREE9}</div><div class="lights9" id="r-lights"></div><div class="tray9" id="r-tray"></div>`;
  const tree=$('r-tree'), s=rr();
  const W=low?Math.min(s.width*.8,s.height*.55):Math.min(s.width*.74,s.height*.48); tree.style.width=W+'px'; tree.style.height=W*1.2+'px'; room.style.setProperty('--ow',Math.max(26,W*.13)+'px');
  if(low) tree.style.top=Math.max(s.height*.04,s.height*.72-W*1.2)+'px';
  // гирлянда — отдельным слоем поверх игрушек, ровно по размеру ёлки
  const L=$('r-lights'); L.style.cssText=`left:${tree.offsetLeft-W/2}px;top:${tree.offsetTop}px;width:${W}px;height:${W*1.2}px`;
  for(let i=0;i<done;i++) hang9(i,false);
  if(star) putStar9(false);
  return tree;
}
function spot9(i){ const tree=$('r-tree'), [x,y]=SPOTS9[i]; return {x:tree.offsetLeft-tree.offsetWidth/2+x/200*tree.offsetWidth, y:tree.offsetTop+y/240*tree.offsetHeight} }
function hang9(i,anim){
  const o=document.createElement('div'); o.className='orn9 hung'; o.innerHTML=toy9(TOYS9[ARR9?.[i]??i]);
  const p=spot9(i); o.style.left=p.x+'px'; o.style.top=p.y+'px'; o.style.animationDelay=(-Math.random()*2)+'s'; room.appendChild(o);
  if(anim){ restart(o,'pop9') }
  return o;
}
function putStar9(anim){
  const tree=$('r-tree'), st=document.createElement('div'); st.className='star9'+(anim?' land':''); st.innerHTML=STAR9;
  st.style.left=tree.offsetLeft+'px'; st.style.top=(tree.offsetTop+8/240*tree.offsetHeight)+'px'; room.appendChild(st); return st;
}
const STARFISH9=`<svg viewBox="0 0 100 100"><path d="M50 8 L61 38 L94 39 L68 59 L77 91 L50 72 L23 91 L32 59 L6 39 L39 38 Z" fill="#ff8a5c" stroke="#ff8a5c" stroke-width="14" stroke-linejoin="round"/>
  <g fill="#ffd2b8"><circle cx="50" cy="22" r="3"/><circle cx="80" cy="42" r="3"/><circle cx="70" cy="78" r="3"/><circle cx="30" cy="78" r="3"/><circle cx="20" cy="42" r="3"/></g>
  <circle cx="43" cy="48" r="6" fill="#fff"/><circle cx="57" cy="48" r="6" fill="#fff"/><circle cx="44" cy="49" r="3" fill="#222"/><circle cx="58" cy="49" r="3" fill="#222"/><path d="M42 60 Q50 67 58 60" stroke="#8a3a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
// реплика чёрного паука в 9-м эпизоде — маленьким облачком слева от него (не закрывает ёлку и других пауков)
let chipB=null, chipBT=0;
function bsay(t,ms=1800){ if(!S2) return; chipB?.remove(); clearTimeout(chipBT); const c=document.createElement('div'); c.className='chip9'; c.innerHTML=bold(t); c.style.setProperty('--wc','#222');
  const s=rr(), x=parseFloat(S2.wrap.style.left), y=parseFloat(S2.wrap.style.top); c.style.top=(y+28)+'px'; c.style.right=(s.width-x+30)+'px';
  room.appendChild(c); chipB=c; speak(t,S2.pitch,S2.rate,S2.who,S2.voice); chipBT=setTimeout(()=>{ c.remove(); if(chipB===c) chipB=null },ms) }
function spider9(){
  S2=makeMain('small'); wearAll(S2,['santa']); S2.onTap=()=>bsay(pick(['Хи-хи, щекотно!','Я чёрный паук!','Красивая ёлка, правда?']),1500); const s=rr(); put(S2,{x:s.width*.86,y:s.height*.16});
  const th=document.createElement('div'); th.className='thread'; th.style.left=s.width*.86+'px'; th.style.height=s.height*.16+'px'; room.prepend(th);
}
function jingle9(k){ const sc=[72,74,76,77,79,81,83,84,86,88]; const f=440*2**((sc[k%sc.length]-69)/12); tone(f,.25,'sine',0,.05); tone(f*2,.12,'sine',.03,.02); tone(f*3,.08,'triangle',.05,.01) }

// 1. Игрушки: внизу лежат в коробке — нажимаешь, игрушка летит на ёлку.
// Фиолетовый паук хочет сам повесить все фиолетовые игрушки: если не успеть нажать на фиолетовую, он её утащит
SCENES.toys9=function(alive){
  tree9Scene(0,false); spider9();
  const s0=rr();
  // соперники: Фиолетовый охотится за фиолетовыми игрушками, Красный — за красными, и он быстрее
  const RIV=[
    {k:'p',cls:'purple',label:'Фиолетовый паук',pitch:1.7,poke:['Я самый фиолетовый!','Фиолетовый — лучший цвет!'],x:.14,y:.2,wait:1900,gap:[1800,3200],
     hi:'А все фиолетовые игрушки повешу я!',laugh:['Ха-ха-ха! Не успел!','Ха-ха! Моя!','Ха-ха-ха! Опять не успел!','Хи-хи! Фиолетовая — моя!'],
     more:'Ха-ха! Фиолетовых у меня больше!',less:'Эх, ты быстрый! Ладно, вешай остальные!'},
    {k:'r',cls:'red',label:'Красный паук',pitch:1.05,poke:['Я быстрее всех!','Не трогай — я тороплюсь!'],x:.1,y:.5,wait:1300,gap:[1300,2400],
     hi:'А я самый быстрый! Все красные — мои!',laugh:['Ха-ха-ха, догоняй!','Ха-ха! Догоняй!','Ха-ха-ха! Я быстрее!'],
     more:'Ха-ха! Красных у меня больше! Догоняй!',less:'Ого! Ты меня догнал!'},
    {k:'b',cls:'blue',col:'#2f7fd6',label:'Синий паук',pitch:.9,poke:['Буль-буль! Я синий, как море!','Синие шарики — самые красивые!'],x:.9,y:.36,wait:2000,gap:[2600,4400],
     hi:'А синие игрушки — мои! Буль-буль!',laugh:['Хи-хи! Синяя — моя!','Ха-ха! Не догнал!'],
     more:'Синих у меня больше!',less:'Ну ладно, ты молодец!'},
    {k:'y',cls:'gold',col:'#e8a816',label:'Жёлтый паук',pitch:1.4,poke:['Я блестящий, как солнышко!','Блеск-блеск!'],x:.3,y:.07,wait:1800,gap:[2600,4400],
     hi:'Всё жёлтое и блестящее — моё!',laugh:['Блестяшка моя! Ха-ха!','Ха-ха! Сверкает у меня!'],
     more:'Жёлтых у меня больше! Блеск!',less:'Ой, ты успел!'},
    {k:'g',cls:'green',col:'#3f9a4e',label:'Зелёный паук',pitch:.8,poke:['Я зелёный, как ёлочка!','Тсс, я прячусь в ветках!'],x:.91,y:.53,wait:2100,gap:[2800,4600],
     hi:'Зелёные шарики — мои! Под цвет ёлочки!',laugh:['Ха-ха! Зелёная — моя!','Хо-хо! Не успел!'],
     more:'Зелёных у меня больше!',less:'Эх, обогнал меня!'},
    {k:'k',cls:'pink',col:'#ff6fae',label:'Розовый паук',pitch:1.9,poke:['Ой, какой ты милый!','Я самый розовенький!'],x:.7,y:.07,wait:1700,gap:[2600,4400],
     hi:'А мне все розовенькие!',laugh:['Хи-хи-хи! Розовенькая моя!','Ой, хи-хи! Не успел!'],
     more:'Хи-хи! Розовых у меня больше!',less:'Ой, ты такой быстрый!'}];
  RIV[0].col='#8a3fe0'; RIV[1].col='#d62a1e';
  for(const R of RIV){
    R.P=makeWalker(R.cls+' small tiny9',{pitch:R.pitch,rate:1.15,who:R.cls,voice:1,label:R.label}); put(R.P,{x:s0.width*R.x,y:s0.height*R.y});
    const th=document.createElement('div'); th.className='thread'; th.style.left=s0.width*R.x+'px'; th.style.height=s0.height*R.y+'px'; room.prepend(th);
    R.mine=0; R.his=0; R.target=null; R.T=0;
    R.P.btn.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); restart(R.P.btn,pick(['jump','shake'])); tone(600+R.pitch*300,.1,'sine',0,.04,900+R.pitch*300);
      rsay(R,pick(R.poke.concat(['Хи-хи, щекотно!','Эй, не мешай!'])),1300) });
  }
  const tray=$('r-tray');
  tray.innerHTML=TOYS9.map((t,i)=>`<button class="toy9" data-i="${i}" aria-label="Игрушка">${toy9(t)}</button>`).join('');
  // реплики соперников — маленькое облачко рядом с пауком, только одно на экране
  let chip=null, chipT=0;
  function rsay(R,t,ms=1500){ chip?.remove(); clearTimeout(chipT); const c=document.createElement('div'); c.className='chip9'; c.textContent=t; c.style.setProperty('--wc',R.col);
    const s=rr(); c.style.top=(s.height*R.y-8)+'px'; if(R.x<.5) c.style.left=(s.width*R.x+34)+'px'; else c.style.right=(s.width*(1-R.x)+34)+'px';
    room.appendChild(c); chip=c; speak(t,R.pitch,1.15,R.cls,1); chipT=setTimeout(()=>{ c.remove(); if(chip===c) chip=null },ms) }
  setHint('Сначала послушай, кто какие игрушки хочет…');
  tray.classList.add('lock9');
  let n=0, started=false;
  (async()=>{
    bsay('Давай нарядим ёлку! Ой, а тут ещё пауки…',2200); await wait(2400);
    for(const R of RIV){ if(!alive()) return; restart(R.P.btn,'jump'); rsay(R,R.hi,1500); await wait(1600) }
    if(!alive()) return; chip?.remove();
    // отсчёт: 3, 2, 1, вешаем!
    const cd=document.createElement('div'); cd.className='cd9'; room.appendChild(cd);
    for(const t of ['3','2','1','Вешаем!']){ if(!alive()) return; cd.textContent=t; restart(cd,'pop'); tone(t.length>1?880:520,.18,'sine',0,.06); await wait(t.length>1?700:800) }
    cd.remove(); if(!alive()) return;
    started=true; tray.classList.remove('lock9'); setHint('Нажимай на игрушки! Хватай быстрее — разноцветные пауки хотят повесить их сами!');
    schedule(RIV[0]); setTimeout(()=>alive()&&schedule(RIV[1]),900); RIV.slice(2).forEach((R,i)=>setTimeout(()=>{ if(alive()) schedule(R) },2500+i*1400));
  })();
  // кто какую игрушку повесил: me — чёрный паук (игрок), иначе буква паука-соперника
  const SLOT=Array(TOYS9.length).fill(null);
  function fly(b,owner='me',wrong=null){
    b.disabled=true; b.classList.remove('want9'); b.classList.add('gone'); n++;
    const i=SLOT.findIndex(x=>!x); SLOT[i]={owner,b,el:null};
    const t=TOYS9[+b.dataset.i], from=b.getBoundingClientRect(), s=rr(), to=spot9(i);
    const f=document.createElement('div'); f.className='orn9 fly'; f.innerHTML=b.innerHTML; room.appendChild(f);
    const x0=from.left-s.left+from.width/2, y0=from.top-s.top+from.height*.2, t0=performance.now(), T=650;
    sfx.jump();
    (function step(){ if(!alive()) return; const k=Math.min(1,(performance.now()-t0)/T), q=1-(1-k)**2;
      f.style.left=(x0+(to.x-x0)*q)+'px'; f.style.top=(y0+(to.y-y0)*q-Math.sin(k*Math.PI)*50)+'px';
      if(k<1) return requestAnimationFrame(step);
      f.remove(); const o=hang9(i,true); o.innerHTML=toy9(t); SLOT[i].el=o; SLOT[i].toy=+b.dataset.i; ARR9=SLOT.map((x,k)=>x&&x.toy!=null?x.toy:k); jingle9(i); burst(s.left+to.x,s.top+to.y+12,14,4,['#fff','#ffe27a',t.c||'#ff9ab8']);
      if(wrong) setTimeout(()=>crash(i,wrong),700); else { SLOT[i].ok=true; sync() }
    })();
  }
  // счётчик = сколько игрушек правильно висит на ёлке (без прибавок — так он никогда не собьётся)
  let fin=false;
  function sync(){ const c=SLOT.filter(x=>x&&x.ok).length, was=p2; p2=c; render2(); if(c>was) sfx.tick(p2); if(c>=SLOT.length&&!fin){ fin=true; finale() } }
  // итог: сколько игрушек повесил сам чёрный паук, а сколько — соперники
  async function finale(){
    for(const R of RIV){ clearTimeout(R.T); R.target=null }
    const mine=SLOT.filter(x=>x&&x.owner==='me').length, others=SLOT.length-mine, w=n=>n+' '+plural(n,'игрушку','игрушки','игрушек');
    await wait(700); if(!alive()) return;
    if(mine>others){ sfx.fanfare(); restart(S2.btn,'jump'); bsay(`Я повесил ${w(mine)}, а пауки — ${others}! Я победил!`,2800); RIV.forEach(R=>restart(R.P.btn,'shake')) }
    else if(mine===others){ restart(S2.btn,'jump'); bsay(`Поровну: у меня ${mine} и у пауков ${others}! Ничья!`,2800) }
    else { restart(S2.btn,'shake'); RIV.forEach(R=>restart(R.P.btn,'jump')); bsay(`Я повесил ${w(mine)}, а пауки — ${others}. В следующий раз обгоню!`,2800) }
    await wait(3000); if(alive()) add2(0);
  }
  // соперник повесил шарик не своего цвета — шарик падает и сбивает все игрушки чёрного паука; их надо вешать заново
  function crash(i,R){
    if(!alive()) return;
    const drop=k=>{ const sl=SLOT[k]; SLOT[k]=null; n--; if(sl.el){ sl.el.classList.add('fall9'); setTimeout(()=>sl.el.remove(),900) }
      sl.b.disabled=false; sl.b.classList.remove('gone','want9'); sync(); };
    restart(SLOT[i].el,'shake'); rsay(R,pick(['Ой! Я перепутал цвет!','Ой-ой! Это же не мой шарик!']),1600); tone(300,.3,'triangle',0,.05,120);
    setTimeout(()=>{ if(!alive()) return;
      drop(i); let lost=0;
      SLOT.forEach((sl,k)=>{ if(sl&&sl.owner==='me'&&sl.el){ setTimeout(()=>{ if(SLOT[k]===sl){ drop(k) } },60*lost); lost++ } });
      sfx.thud(); noise(.6,1500,200,.12,0,'lowpass',.6); [0,.12,.24,.36].forEach(t=>tone(rand(700,1400),.08,'sine',t+.2,.03));
      sync(); if(lost){ restart(S2.btn,'shake'); setTimeout(()=>alive()&&bsay('Ой-ой-ой! Все мои игрушки упали! Вешаем заново!',2200),500) }
    },650);
  }
  tray.addEventListener('click',e=>{
    const b=e.target.closest('.toy9'); if(!b||b.disabled||busy2||!started) return;
    const t=TOYS9[+b.dataset.i];
    for(const R of RIV){
      if(b===R.target){ clearTimeout(R.T); R.target=null; R.mist=false; R.mine++; bsay(pick(['Успел!','Эта моя!','Ага, не отдам!']),900); restart(R.P.btn,'shake'); schedule(R) }
      else if(t[R.k]) R.mine++;
    }
    fly(b);
  });
  // паук присматривает «свою» игрушку (она дрожит и светится), и если её не нажать — забирает
  function schedule(R){ clearTimeout(R.T); R.T=setTimeout(()=>aim(R),rand(...R.gap)) }
  function aim(R){
    if(!alive()) return; if(busy2) return schedule(R);
    const left=[...tray.querySelectorAll('.toy9:not(.gone)')].filter(b=>TOYS9[+b.dataset.i][R.k]);
    if(!left.length) return;
    // иногда паук ошибается и хватает игрушку чужого цвета (когда у чёрного уже висит хотя бы пара игрушек)
    const busyB=RIV.map(x=>x.target), alien=[...tray.querySelectorAll('.toy9:not(.gone)')].filter(b=>!TOYS9[+b.dataset.i][R.k]&&!busyB.includes(b));
    R.mist=SLOT.filter(x=>x&&x.owner==='me').length>=2&&alien.length>0&&Math.random()<.22;
    const cand=R.mist?alien:left.filter(b=>!busyB.includes(b)); if(!cand.length) return schedule(R);
    R.target=pick(cand); R.target.style.setProperty('--wc',R.col); R.target.classList.add('want9'); tone(500+R.pitch*250,.15,'triangle',0,.03,700+R.pitch*400);
    R.T=setTimeout(()=>{ if(!alive()||!R.target) return; const b=R.target; R.target=null;
      restart(R.P.btn,'jump');
      if(R.mist){ R.mist=false; fly(b,R.k,R); rsay(R,'Ха-ха! Моя!',1000); schedule(R); return }
      R.his++; fly(b,R.k); rsay(R,pick(R.laugh),1400); sfx.laugh(); schedule(R) },R.wait);
  }

};

// 2. Звезда на макушку: паук спускается за звездой и ставит её наверх
SCENES.star9=function(alive){
  // Придумала Лиза: паук захотел пить, налил стакан и не допил; Фиолетовый взял стакан и опрокинул — воды стало больше и больше,
  // получилось море, из моря выползла морская звезда — и тоже хочет поставить звезду на ёлку!
  tree9Scene(TOYS9.length,false,true); spider9();
  const s=rr(), tray=$('r-tray'), th0=room.querySelector('.thread');
  room.insertAdjacentHTML('beforeend',`<div class="sea9" id="r-sea"></div><div class="glass9" id="r-glass"><i id="r-gw"></i></div><div class="sf9" id="r-sf">${STARFISH9}</div>`);
  const glass=$('r-glass'), gw=$('r-gw'), sea=$('r-sea'), sf=$('r-sf');
  { const gW=Math.round(s.width*.09); glass.style.width=gW+'px'; glass.style.height=Math.round(gW*1.38)+'px' }
  const go=(ms)=>new Promise(r=>setTimeout(r,ms));
  // паук ездит по ниточке вверх-вниз
  // без CSS-перехода у паука: иначе ниточка уезжает вниз раньше, а паук догоняет её с опозданием
  function slide(P,th,x,y0,y1,ms){ const t0=performance.now(); P.wrap.classList.add('noanim'); return new Promise(res=>(function st(){ if(!alive()) return; const k=Math.min(1,(performance.now()-t0)/ms), q=k<.5?2*k*k:1-(-2*k+2)**2/2, y=y0+(y1-y0)*q;
    put(P,{x:s.width*x,y:s.height*y}); th.style.height=s.height*y+'px'; if(k<1) requestAnimationFrame(st); else { P.wrap.classList.remove('noanim'); res() } })()) }
  setHint('Смотри, что будет…');
  (async()=>{
    bsay('Уф, сколько игрушек повесили! Мне надо попить.',2200); await go(2300); if(!alive()) return;
    glass.classList.add('in'); await go(500); if(!alive()) return;
    // наливаем
    sfx.water(); gw.style.height='85%'; bsay('Налью себе водички!',1500); await go(1600); if(!alive()) return;
    // спускаемся ровно к стакану: пьём, только когда доехали
    const gTop=(glass.getBoundingClientRect().top-rr().top)/s.height, yDrink=gTop-S2.wrap.offsetHeight*.3/s.height;
    await slide(S2,th0,.86,.16,yDrink,1100); if(!alive()) return; await go(250); if(!alive()) return;
    gw.style.transition='height .35s'; bsay('Глык-глык…',1400); for(const [k,h] of [[0,'72%'],[1,'58%'],[2,'45%']]){ tone(320-k*30,.12,'sine',0,.05,200); gw.style.height=h; await go(420); if(!alive()) return } await go(400); if(!alive()) return;
    bsay('Уф, больше не хочу. Поставлю тут.',1800); await go(1900); if(!alive()) return;
    await slide(S2,th0,.86,yDrink,.16,900); if(!alive()) return;
    // приходит Фиолетовый и опрокидывает стакан
    const Pp=makeWalker('purple small',{pitch:1.7,rate:1.15,who:'purple',voice:1,label:'Фиолетовый паук'}), th=document.createElement('div'); th.className='thread'; th.style.left=s.width*.7+'px'; th.style.zIndex=4; Pp.wrap.style.zIndex=5; room.prepend(th);
    talkers2.push(Pp); await slide(Pp,th,.7,-.1,yDrink,1300); if(!alive()) return;
    talk2(Pp,'О, водичка! Можно мне?',1500); await go(1600); if(!alive()) return;
    glass.classList.add('tip'); sfx.splash(); noise(1.2,900,200,.08,0,'lowpass',.7); talk2(Pp,'Ой-ой! Я её уронил!',1500); await go(700); if(!alive()) return;
    gw.style.height='0';
    sea.classList.add('rise1'); await go(1600); if(!alive()) return;
    bsay('Воды всё больше и больше!',1600); noise(2,600,200,.06,0,'lowpass',.6); sea.classList.add('rise2'); await go(1800); if(!alive()) return;
    glass.classList.add('float'); bsay('Это же целое море!',1500); sfx.splash(); await go(1200); if(!alive()) return;
    await slide(Pp,th,.7,yDrink,-.15,900); Pp.wrap.remove(); th.remove(); if(!alive()) return;
    // из моря выползает морская звезда
    sf.classList.add('up'); [0,.15,.3].forEach((t,i)=>tone(600+i*200,.15,'sine',t,.04)); await go(900); if(!alive()) return;
    bsay('Ой! Кто это?',1200); await go(1300); if(!alive()) return;
    sayStar('Привет! Я морская звезда! Я сама поставлю звезду на ёлку — я ведь тоже звезда!',2600); await go(2700); if(!alive()) return;
    race();
  })();
  // реплики морской звезды — облачком над ней
  function sayStar(t,ms){ sf.querySelector('.q9')?.remove(); const q=document.createElement('span'); q.className='q9'; q.textContent=t; sf.appendChild(q); speak(t,1.6,1.05,'B',1); setTimeout(()=>q.remove(),ms) }
  async function race(){
    // завязка: спорят, кто поставит звезду, и договариваются наперегонки
    bsay('Нет-нет, звезду поставлю я! Я же весь вечер ёлку наряжал!',2400); await go(2600); if(!alive()) return;
    sayStar('А я тоже хочу! Давай наперегонки — кто первый схватит звезду!',2600); await go(2800); if(!alive()) return;
    tray.innerHTML=`<button class="toy9 big float9" aria-label="Звезда">${STAR9}</button>`; const b=tray.querySelector('button'); b.disabled=true; restart(b,'pop'); sfx.magic();
    bsay('Вон она, на волнах качается! Готов?',1800); await go(2000); if(!alive()) return;
    const cd=document.createElement('div'); cd.className='cd9'; room.appendChild(cd);
    for(const t of ['3','2','1','Хватай!']){ if(!alive()) return; cd.textContent=t; restart(cd,'pop'); tone(t.length>1?880:520,.18,'sine',0,.06); await go(t.length>1?600:800) }
    cd.remove(); if(!alive()) return;
    b.disabled=false; setHint('Скорее нажми на звезду, пока её не забрала морская звезда!');
    const br=b.getBoundingClientRect(), x0=sf.offsetLeft, x1=br.left-s.left+br.width/2-sf.offsetWidth*.7, t0=performance.now(), T=3800; let done=false;
    (function crawl(){ if(!alive()||done) return; const k=Math.max(0,Math.min(1,(performance.now()-t0)/T));
      sf.style.left=(x0+(x1-x0)*k)+'px'; sf.firstElementChild.style.rotate=Math.sin(performance.now()/180)*8+'deg';
      if(k>=1){ done=true; starTakes(); return } requestAnimationFrame(crawl) })();
    b.addEventListener('click',async ()=>{ if(done) return; done=true; await put9(b,false); if(!alive()) return;
      bsay('Ура! Успел!',1400); await go(1600); if(!alive()) return;
      sayStar('Эх! Ты успел… Обидно!',2000); await go(2200); if(!alive()) return;
      bsay('Не грусти! Хочешь жить под нашей ёлкой?',2200); await go(2400); if(!alive()) return;
      sayStar('Хочу! Я буду самой морской игрушкой!',2200); sf.classList.add('home'); sfx.magic(); await go(2600); if(alive()) add2(1) });
    async function starTakes(){ await put9(b,true); if(!alive()) return; sayStar('Ура! Я поставила звезду! Ха-ха!',2000); await go(2200); if(!alive()) return;
      bsay('Эх, не успел… Ну ладно, зато как красиво!',2200); await go(2400); if(!alive()) return;
      sayStar('Спасибо! Можно я буду жить под вашей ёлкой?',2200); sf.classList.add('home'); await go(2400); if(!alive()) return;
      bsay('Конечно, живи!',1400); await go(1600); if(alive()) add2(1) }
  }
  // звезда летит на макушку (от кнопки или от морской звезды)
  async function put9(b,byStar){
    b.disabled=true; b.classList.add('gone');
    const tree=$('r-tree'), from=(byStar?sf:b).getBoundingClientRect();
    const fly=document.createElement('div'); fly.className='star9'; fly.innerHTML=STAR9; room.appendChild(fly);
    const x0=from.left-s.left+from.width/2, y0=from.top-s.top+from.height/2, x1=tree.offsetLeft, y1=tree.offsetTop+8/240*tree.offsetHeight, t0=performance.now(), T=1100;
    tone(520,.9,'sine',0,.03,1040);
    await new Promise(res=>(function step(){ if(!alive()) return; const k=Math.min(1,(performance.now()-t0)/T), q=k<.5?2*k*k:1-(-2*k+2)**2/2;
      fly.style.left=(x0+(x1-x0)*q)+'px'; fly.style.top=(y0+(y1-y0)*q-Math.sin(k*Math.PI)*80)+'px'; fly.style.rotate=(1-q)*720+'deg';
      k<1?requestAnimationFrame(step):res() })());
    if(!alive()) return; fly.classList.add('land'); sfx.magic(); burst(s.left+x1,s.top+y1,40,7,['#fff','#ffe27a','#ffd84a']); restart(S2.btn,'jump');
  }
};

// 3. Огоньки: на ёлке гирлянда — нажимай на лампочки, чтобы они зажглись
SCENES.lights9=function(alive){
  tree9Scene(TOYS9.length,true,true); spider9();
  const box=$('r-lights');
  const G=[[56,92,100,108,144,90,[.2,.5,.8]],[40,150,100,168,160,148,[.14,.38,.62,.86]],[24,194,100,212,176,192,[.12,.37,.63,.88]]];
  const q=(a,b,c,t)=>(1-t)**2*a+2*(1-t)*t*b+t*t*c;
  const B=G.flatMap(([x0,y0,x1,y1,x2,y2,ts])=>ts.map(t=>[q(x0,x1,x2,t),q(y0,y1,y2,t)+4]));
  const COL=['#ff4d4d','#ffd84a','#4fc3ff','#7dff7a','#ff7ae0'];
  box.innerHTML=`<svg viewBox="0 0 200 240">${G.map(([x0,y0,x1,y1,x2,y2])=>`<path d="M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}" stroke="#1f4a2a" stroke-width="2" fill="none"/>`).join('')}
    ${B.map(([x,y],i)=>`<circle class="bulb9" data-i="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8.5" style="--c:${COL[i%COL.length]}"/>`).join('')}</svg>`;
  setHint('Нажимай на лампочки — зажигай гирлянду');
  bsay('А теперь зажжём огоньки!',1800);
  let lit=0;
  handlers2={down(e){
    if(busy2) return; let best=null, bd=1e9;
    for(const c of box.querySelectorAll('.bulb9:not(.on)')){ const r=c.getBoundingClientRect(), d=Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY); if(d<bd){bd=d;best=c} }
    if(!best||bd>44) return;
    best.classList.add('on'); best.style.animationDelay=(-Math.random()*1.4)+'s'; const r=best.getBoundingClientRect();
    burst(r.left+r.width/2,r.top+r.height/2,10,3,['#fff',best.style.getPropertyValue('--c')]); jingle9(lit++);
