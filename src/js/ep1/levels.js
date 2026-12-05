/* ================= этапы ================= */
const LEVELS=[
  {key:'wake',title:'Разбуди паука',hint:'Потыкай в него пальцем',goal:3,unit:'',done:'Ааа! Я проснулся! Я чёрный паук!'},
  {key:'eyes',title:'Разминка: покрутим глазками',hint:'Води пальцем по кругу вокруг паука',goal:3,unit:'круга',done:'Глазки размяты!'},
  {key:'jump',title:'Разминка: попрыгай',hint:'Нажимай на паука',goal:5,unit:'прыжков',done:'Я готов!'},
  {key:'eat',title:'Пора обедать!',hint:'Тапай по букашкам — паук их поймает',goal:5,unit:'',done:'Вкусно! Ещё хочу!'},
  {key:'yuck',title:'Осторожно, невкусные!',hint:'Не ешь ос и зелёных вонючек. Нужно 8 вкусных',goal:8,unit:'',done:'Я всё различаю!'},
  {key:'poison',title:'Синие ядовитые вонючки',hint:'Съешь синюю, пока не кончилось колечко, иначе паук отравится. Нужно 8',goal:8,unit:'',done:'Я победил яд!'},
  {key:'purple',title:'Фиолетовый ворует еду',hint:'Успей съесть 7 раньше него',goal:7,unit:'',done:'Я обогнал Фиолетового!'},
  {key:'red',race:'red',title:'Гонка с Красным',hint:'Съешь 8 раньше, чем он',goal:8,unit:'',done:'Я быстрее Красного!'},
  {key:'blue',race:'blue',title:'Гонка с Синим',hint:'Он быстрее Красного! Съешь 8 раньше него',goal:8,unit:'',done:'Я быстрее всех пауков!'},
  {key:'green',rival:'green',title:'Зелёный щекотун',hint:'Съешь 8. Зелёный тоже ест букашек, а если его тронуть — защекочет!',goal:8,unit:'',done:'Я всех победил!'}
];
let level=0, prog=0, rprog=0, eyeAcc=0, busy=false;
const COUNT_WORDS=['Раз!','Два!','Три!','Четыре!','Пять!','Шесть!','Семь!'];
function save(){lsSet('spider-level',level)}
window.claude?.hot?.snapshot?.(()=>({level,episode,l2}));

$('steps').innerHTML=LEVELS.map(()=>'<i></i>').join('');
// полоска при кручении глаз: обновляется один раз за кадр и сразу, без анимации
let eyeRaf=0;
function eyeBar(){ if(eyeRaf) return; eyeRaf=requestAnimationFrame(()=>{ eyeRaf=0; const L=LEVELS[level]; if(L&&L.key==='eyes') $('barMe').style.width=Math.min(100,eyeAcc/TAU/L.goal*100)+'%' }) }
function render(){
  [...$('steps').children].forEach((d,i)=>{d.className=i<level?'done':i===level?'now':''});
  const fin=level>=LEVELS.length;
  $('bars').style.visibility=$('count').style.visibility=fin?'hidden':'';   /* место остаётся — сцена в конце не прыгает */ $('replay').hidden=true; if(fin) showEndStar(); else endShown=false;
  if(fin){$('eyebrow').textContent='Все этапы пройдены';$('task').textContent='Ты чемпион!';
    $('hint').textContent='Лови букашек сколько хочешь или забери звезду';return}
  const L=LEVELS[level];
  $('eyebrow').textContent=`Эпизод 1 · этап ${level+1} из ${LEVELS.length}`;
  $('task').textContent=L.title; $('hint').textContent=L.hint;
  const turns=eyeAcc/TAU;
  const frac=L.key==='eyes'?turns/L.goal:prog/L.goal;
  $('barMe').classList.toggle('live',L.key==='eyes');   // при кручении глаз полоска едет за пальцем без пружинки
  $('barMe').style.width=Math.min(100,frac*100)+'%';
  $('barRivalWrap').hidden=!L.race;
  if(L.race) $('barR').style.background=RIVALS[L.race].color;
  $('barR').style.width=Math.min(100,rprog/L.goal*100)+'%';
  $('count').innerHTML=L.race?`Ты <b>${prog}</b> : <em style="color:${RIVALS[L.race].color}">${rprog}</em> ${RIVALS[L.race].name}`
    :L.key==='eyes'?`<b>${Math.min(L.goal,Math.floor(turns))}</b> / ${L.goal} ${L.unit}`
    :`<b>${prog}</b> / ${L.goal}${L.unit?' '+L.unit:''}`;
}
function addProg(n){
  const L=LEVELS[level]; if(!L||busy) return;
  prog=Math.max(0,prog+n); render();
  if(n>0) sfx.tick(prog);
  if(prog>=L.goal) complete();
}
function complete(){
  busy=true; const L=LEVELS[level];
  const c=spiderCenter(B); cheer(c.x,c.y);
  B.wrap.classList.remove('eyes','asleep');
  scatterBugs();
  restart(B.btn,'jump'); talk(B,L.done,.45,2200);
  setTimeout(()=>{busy=false;enterLevel(level+1)},2300);
}
function enterLevel(i){
  if(episode!==1){level=i;save();return} // отложенный переход, а игрок уже ушёл в меню
  level=i; prog=0; rprog=0; eyeAcc=0; lastA=null; save();
  const key=LEVELS[i]?.key||'final';
  B.wrap.classList.toggle('asleep',key==='wake');
  B.wrap.classList.toggle('eyes',key==='eyes');
  render(); restart($('hud'),'pop');
  poisonChance=0;
  // новые букашки — чуть погодя; на этапах с новым соперником — только когда он пришёл и поздоровался
  const rivalComing=['purple','red','blue','green'].includes(key)&&(!R||R.cfg.cls!==(LEVELS[i].race||LEVELS[i].rival||key));
  spawnPause=rivalComing?Infinity:performance.now()+900;
  switch(key){
    case 'poison': spawnOn=true; maxBugs=5; badChance=.1; poisonChance=.72; introBugs(()=>'bluebug',2);
      setTimeout(()=>talk(B,'Синие вонючки! Их надо съесть, пока не пшикнули!'),1200); break;
    case 'wake': spawnOn=false; break;
    case 'eyes': spawnOn=false; setTimeout(()=>talk(B,'Ой, глаза затекли! Давай их покрутим!'),200); break;
    case 'jump': spawnOn=false; setTimeout(()=>talk(B,'Теперь попрыгаем!'),200); break;
    case 'eat': spawnOn=true; maxBugs=3; badChance=0; setTimeout(()=>talk(B,'Ух, проголодался!'),200); break;
    case 'purple': spawnOn=true; maxBugs=5; badChance=.2; poisonChance=.12;
      if(!R){ summonRival('purple');
        // первый соперник — наш паук удивляется: подпрыгивает, «Ой! Кто это?», а после приветствия Фиолетового отвечает
        const still=()=>episode===1&&level===i;
        setTimeout(()=>{ if(!still())return; restart(B.btn,'jump'); tone(500,.12,'sine',0,.06,900); tone(900,.15,'sine',.12,.05,1300); talk(B,'Ой! Кто это там спускается?',.45,1800) },500);
        const s=R, hi=s.onArrive; s.onArrive=()=>{ hi();
          setTimeout(()=>{ if(!still()||R!==s)return; restart(B.btn,'jump'); talk(B,'Эй! Это я тут охочусь! Кто быстрее?',.45,2200) },1600) } }
      break;
    case 'red': case 'blue': case 'green': {
      const want=LEVELS[i].race||LEVELS[i].rival, still=()=>level===i&&!R; spawnOn=true; maxBugs=5; badChance=.2; poisonChance=.12;   // у соперников летают все букашки
      if(R&&R.cfg.cls!==want){dismissRival();setTimeout(()=>{if(still())summonRival(want)},1800)}
      else if(!R){if(key==='red')summonRival(want);else setTimeout(()=>{if(still())summonRival(want)},1200)}
      if(key==='blue') setTimeout(()=>talk(B,'Ещё один паук? Синий!'),300);
      if(key==='green') setTimeout(()=>talk(B,'Ой, а этот зелёный!'),300);
      break}
    case 'yuck': spawnOn=true; maxBugs=5; badChance=.75; dismissRival(); introBugs(()=>pick(BAD));
      setTimeout(()=>talk(B,'Осторожно! Осы и вонючки невкусные!'),1200); break;
    default: spawnOn=true; maxBugs=5; badChance=.2; poisonChance=.15; dismissRival();
      sfx.fanfare(); banner('Чемпион!');
      for(let k=0;k<5;k++) setTimeout(()=>burst(rand(.15,.85)*innerWidth,rand(.2,.5)*innerHeight,60,11),k*300);
      setTimeout(()=>talk(B,'Ура! Я самый сытый паук!',.45,2500),400);
  }
}

/* ---- нажатия на чёрного паука (pointerdown — без задержки клика) ---- */
function tapBlack(){
  if(B.state!=='home') return;
  const key=LEVELS[level]?.key;
  if(B.poisoned){say(B,'<b>Ой…</b>',900);return}
  if(B.scared){say(B,'<b>Я боюсь!</b>',900);return}
  if(B.tickled){say(B,'<b>Ха-ха!</b> Щекотно!',900);return}
  if(key==='wake'&&!busy){
    if(prog+1>=LEVELS[0].goal){addProg(1);return}
    addProg(1); restart(B.btn,'stir'); sfx.snore();
    say(B,pick(['Ммм…','Хррр…','Ещё пять минуточек…']),1300); return;
  }
  restart(B.btn,'jump'); sfx.jump();
  if(key==='jump'&&!busy){talk(B,COUNT_WORDS[prog]||'Хоп!');addProg(1)}
  else if(!busy) talk(B,'Я чёрный паук!');
}
B.btn.addEventListener('pointerdown',e=>{e.preventDefault();tapBlack()});
B.btn.addEventListener('click',e=>{if(e.detail===0)tapBlack()});

/* ---- разминка глаз: круги пальцем вокруг паука ---- */
let pointer=null, lastA=null;
addEventListener('pointermove',e=>{
  pointer={x:e.clientX,y:e.clientY};
  if(episode!==1||LEVELS[level]?.key!=='eyes'||busy) return;
  if(e.pointerType==='touch'&&e.buttons===0) return;
  const c=spiderCenter(B), dx=e.clientX-c.x, dy=e.clientY-c.y;
  if(Math.hypot(dx,dy)<B.wrap.offsetWidth*.22){lastA=null;return}
  const a=Math.atan2(dy,dx);
  if(lastA!==null){
    let d=a-lastA; while(d>Math.PI)d-=TAU; while(d<-Math.PI)d+=TAU;
    if(Math.abs(d)<2.2){      // быстрый круг на телефоне даёт редкие события — большие шаги тоже засчитываем
      const before=Math.floor(eyeAcc/(TAU/4));
      eyeAcc+=Math.abs(d);
      if(Math.floor(eyeAcc/(TAU/4))>before){ sfx.tick(Math.floor(eyeAcc/(TAU/4))); render() }   // счёт кругов — только на четвертях
      eyeBar();
      if(eyeAcc>=LEVELS[level].goal*TAU) complete();
    }
  }
  lastA=a;
});
addEventListener('pointerup',()=>{lastA=null});
addEventListener('pointercancel',()=>{lastA=null});

/* ================= игровой цикл ================= */
function update(s,h){
  s.anchor+=(s.anchorT-s.anchor)*.05;
  const o=home(s);
  if(!s.init){s.x=o.x;s.y=o.y;s.init=true}
  switch(s.state){
    case 'home': s.x=o.x; s.y=o.y; break;
    case 'enter': s.x=o.x; s.y+=(o.y-s.y)*.06;
      if(Math.abs(o.y-s.y)<1.5){s.y=o.y;s.state='home';s.onArrive&&s.onArrive()} break;
    case 'leave': s.x=o.x; s.y+=(-h*2-s.y)*.05; if(s.y<-h*1.3){destroy(s);return false} break;
    case 'tickle': {
      const tx=B.x+B.wrap.offsetWidth*.55, ty=B.y, dx=tx-s.x, dy=ty-s.y, d=Math.hypot(dx,dy);
      if(s.tickleOn){s.x=tx+Math.sin(performance.now()/40)*7;s.y=ty}
      else if(d<9) startTickle(s);
      else{const v=Math.min(7,d);s.x+=dx/d*v;s.y+=dy/d*v}
      break}
    case 'flee': s.x+=(o.x-s.x)*.12; s.y+=(-h*.2-s.y)*.12; break;
    case 'wc': { // соперник бежит в туалет после вонючки
      const p=s.wcp, dx=p.x-s.x, dy=p.y-h*.62-s.y, d=Math.hypot(dx,dy);
      if(d>4){const v=Math.min(6,d);s.x+=dx/d*v;s.y+=dy/d*v}
      else if(!s.inWc){ s.inWc=true; s.wrap.classList.add('tremble'); say(s,'<b>М-м-м…</b>',1500); restart(s.wcEl,'shake');   // сидит на унитазе
        setTimeout(()=>{ sfx.flush(); setTimeout(()=>{ s.inWc=false; s.wrap.classList.remove('yuck','tremble'); s.wcEl&&s.wcEl.remove(); s.wcEl=null;
          s.yucky=false; if(spiders.includes(s)&&s.state==='wc'){ s.state='return'; say(s,'<b>Фух! Полегчало!</b>',1200) } },1200) },2000) }
      break}
    case 'hunt': {
      const b=s.target;
      if(!b||b.dead){s.target=null;if(s.feast)feastNext(s);else s.state='return';break}
      const tx=b.x, ty=b.y-h*.22, dx=tx-s.x, dy=ty-s.y, d=Math.hypot(dx,dy);
      if(s===B){s.x+=dx*.2;s.y+=dy*.2;if(d<8)blackCatch(b)}
      else if(d<10&&!b.caught) rivalCatch(s,b);
      else if(d>1){const v=Math.min(s.feast?8:s.cfg.speed,d);s.x+=dx/d*v;s.y+=dy/d*v}
      break}
    case 'return': s.x+=(o.x-s.x)*.08; s.y+=(o.y-s.y)*.08;
      if(Math.hypot(o.x-s.x,o.y-s.y)<2){s.x=o.x;s.y=o.y;s.state='home';if(s===R)planRival()} break;
  }
  s.btn.classList.toggle('crawl',['hunt','return','enter','leave','flee','tickle','wc'].includes(s.state)&&!s.inWc);
  return true;
}
function frame(){
  if(episode!==1){drawFx();requestAnimationFrame(frame);return}   // в других эпизодах первый не считается в фоне
  const r=rect(), h=H(), now=performance.now();
  const fdt=Math.min(100,now-(frame.lastNow||now)); frame.lastNow=now;
  for(const b of bugs.filter(b=>b.K.poison&&!b.caught&&!b.dead)){
    if(B.poisoned){ b.fuse+=fdt; b.fuse=Math.max(b.fuse,now+2000) }   // пока паук отходит от яда — никто не пшикает
    const rem=b.fuse-now;
    b.el.style.setProperty('--p',Math.max(0,Math.min(1,rem/FUSE)));
    b.el.classList.toggle('hurry',rem<2000);
    if(rem<=0) explode(b);
  }
  // осы и зелёные вонючки не живут вечно: покружатся и улетают за край (а если вкусных нет — улетают быстрее)
  const tastyHere=bugs.some(q=>!q.K.bad&&!q.dead);
  for(const b of bugs) if(b.life&&!b.leaving&&!b.caught&&now-b.born>(tastyHere?b.life:Math.min(b.life,3500))){b.leaving=true; b.a=Math.atan2(Math.sin(b.a),Math.cos(b.a)); b.exitDir=b.x<r.width/2?(b.a<0?-Math.PI:Math.PI):0}
  for(const b of [...bugs]){
    if(b.caught){b.el.style.transform=`translate(${b.x}px,${b.y}px)`;continue}
    b.t+=.02;
    if(b.leaving){ b.a+=(b.exitDir-b.a)*.06; if(b.x<-25||b.x>r.width+25){removeBug(b);continue} }
    else b.a+=Math.sin(b.t*1.7+b.x*.01)*.05+(Math.random()-.5)*.08;
    const m=40, top=r.height*.32;
    // у края не ползаем: в полосе у края букашку мягко тянет к середине (синих — сильнее, чтобы их было видно целиком)
    const E=Math.max(62,r.width*.14)*(b.K.poison?1.3:1);
    const nearEdge=!b.leaving&&(b.x<E||b.x>r.width-E||b.y>r.height-E*.8);
    if(nearEdge){
      const ta=Math.atan2(r.height*.62-b.y,r.width/2-b.x); let d=ta-b.a; d=Math.atan2(Math.sin(d),Math.cos(d)); b.a+=d*(b.K.poison?.16:.09) }
    if(!b.leaving&&(b.x<m&&Math.cos(b.a)<0||b.x>r.width-m&&Math.cos(b.a)>0)) b.a=Math.PI-b.a;
    if(b.y<top&&Math.sin(b.a)<0||b.y>r.height-m&&Math.sin(b.a)>0) b.a=-b.a;
    for(const s of spiders){
      const dx=b.x-s.x, dy=b.y-(s.y+h*.4), d=Math.hypot(dx,dy);
      if(d<h*.8&&!b.leaving) b.a+=(Math.atan2(dy,dx)-b.a)*.08;
    }
    const sp=b.K.speed*(level>=LEVELS.findIndex(L=>L.key==='red')?1.2:1)*(nearEdge?1.7:1)*(b.scatter?2.6:1);   // от края — побыстрее   // с гонки с Красным букашки шустрее
    b.x+=Math.cos(b.a)*sp; b.y+=Math.sin(b.a)*sp;
    b.x=Math.min(Math.max(b.x,-30),r.width+30); b.y=Math.min(Math.max(b.y,20),r.height-20);
    const turn=b.k==='ladybug'||b.k==='stinkbug';
    b.el.style.transform=`translate(${b.x}px,${b.y}px) rotate(${turn?b.a*57.3+90:0}deg)`;
    const fl=turn?1:(Math.cos(b.a)<0?-1:1); if(b.fl!==fl){ b.fl=fl; b.el.firstElementChild.style.transform=`scaleX(${fl})` }
  }
  for(const s of [...spiders]){
    if(!update(s,h)) continue;
    s.wrap.style.transform=`translate(${s.x-s.wrap.offsetWidth/2}px,${s.y-h*.35}px)`;
    s.line.setAttribute('x1',r.width*s.anchor);s.line.setAttribute('y1',-5);
    s.line.setAttribute('x2',s.x);s.line.setAttribute('y2',s.y);
    clampBubble(s,r.width);
  }
  drawFx();
  requestAnimationFrame(frame);
}

/* глаза */
setInterval(()=>{
  if(episode!==1) return;
  const eyesLevel=LEVELS[level]?.key==='eyes';
  for(const s of spiders){
    let p=null, d=3;
    if(s===B&&B.poisoned){const a=performance.now()/90;p={x:Math.cos(a),y:Math.sin(a)};d=4.5}
    else if(s===B&&eyesLevel&&pointer){const c=spiderCenter(B);p={x:pointer.x-c.x,y:pointer.y-c.y};d=5}
    else{
      let t=s.target;
      if(!t&&bugs.length){let best=1e9;for(const b of bugs){const q=Math.hypot(b.x-s.x,b.y-s.y);if(q<best){best=q;t=b}}}
      if(t) p={x:t.x-s.x,y:t.y-(s.y+H()*.1)};
      else if(R&&s===B) p={x:R.x-B.x,y:0};
    }
    if(!p) continue;
    const a=Math.atan2(p.y,p.x);
    s.pl.setAttribute('cx',90+Math.cos(a)*d);s.pl.setAttribute('cy',82+Math.sin(a)*d);
    s.pr.setAttribute('cx',110+Math.cos(a)*d);s.pr.setAttribute('cy',82+Math.sin(a)*d);
  }
},50);

/* ================= старт / перезапуск ================= */
function resetAll(){
  clearBugs(); huntQueue.length=0; dismissRival(true); cureSpider();
  for(const s of [...spiders]) if(s!==B) destroy(s);
  B.target=null; B.state='home'; B.anchorT=.5; B.scared=false; B.tickled=false; B.wrap.classList.remove('tickled'); busy=false;
}
$('restart').addEventListener('click',()=>{if(episode===7){lsSet('spider-ep7-bank',0);lsSet('spider-ep7-items','[]')} if(episode>=2){enter2(0);return}resetAll();enterLevel(0)});
// конец эпизода: звезда улетает с салютом, потом сами возвращаемся в меню, и карточка эпизода радостно подпрыгивает
$('replay').addEventListener('click',()=>{
  const b=$('replay'); if(b.classList.contains('taken')) return; b.classList.add('taken');
  const r=b.querySelector('svg').getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,70,10); ringFx(r.left+r.width/2,r.top+r.height/2,'#ffd23a'); sfx.magic();
  const ep=episode; setTimeout(()=>{ b.classList.remove('taken'); showMenu(); celebrateCard(ep) },1050);
});
requestAnimationFrame(frame);

function startEp1(){
  showScreen(1);
  $('steps').innerHTML=LEVELS.map(()=>'<i></i>').join('');
  resetAll();
  const sv=Math.max(0,lsGet('spider-level',0)|0); enterLevel(sv>=LEVELS.length?0:sv);   // пройденный эпизод из меню начинается сначала
}
EP1={
  start:startEp1,
  levels:LEVELS,
  startAt(i){ startEp1(); enterLevel(i) },   // для tools/smoke.mjs
  leave(){ resetAll(); spawnOn=false },
  status(){ const a=lsGet('spider-level',0); return a>=LEVELS.length?'Пройден ✓':a>0?`Этап ${a+1} из ${LEVELS.length}`:'Начать' }
};
