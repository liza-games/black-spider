/* ================= насекомые ================= */
const KINDS={
  fly:{name:'муха',says:['Ам! Вкусная муха!','Ням! Муха!'],speed:2.4,svg:`
    <ellipse class="flap flapL" cx="22" cy="20" rx="12" ry="7" fill="var(--wing)"/>
    <ellipse class="flap flapR" cx="38" cy="20" rx="12" ry="7" fill="var(--wing)"/>
    <ellipse cx="30" cy="32" rx="9" ry="13" fill="#3d4048"/>
    <circle cx="30" cy="18" r="7" fill="#3d4048"/>
    <circle cx="26" cy="16" r="3.5" fill="#c8302a"/><circle cx="34" cy="16" r="3.5" fill="#c8302a"/>`},
  ladybug:{name:'божья коровка',says:['Хрум! Божья коровка!','Ам! Красненькая!'],speed:1.2,svg:`
    <circle cx="30" cy="16" r="8" fill="#222"/>
    <path d="M30 14 C14 14 12 46 30 48 C48 46 46 14 30 14Z" fill="#e23b2e"/>
    <line x1="30" y1="15" x2="30" y2="48" stroke="#222" stroke-width="2"/>
    <circle cx="22" cy="26" r="3.5" fill="#222"/><circle cx="38" cy="26" r="3.5" fill="#222"/>
    <circle cx="23" cy="38" r="3" fill="#222"/><circle cx="37" cy="38" r="3" fill="#222"/>
    <circle cx="27" cy="12" r="1.8" fill="#fff"/><circle cx="33" cy="12" r="1.8" fill="#fff"/>`},
  mosquito:{name:'комар',says:['Попался, комар!','Ам! Больше не укусишь!'],speed:3,svg:`
    <g stroke="#555a63" stroke-width="1.6" fill="none"><path d="M28 30 L14 44 M30 32 L24 50 M32 32 L38 50 M34 30 L48 44 M29 28 L12 34 M33 28 L50 34"/></g>
    <ellipse class="flap flapL" cx="20" cy="22" rx="11" ry="4" fill="var(--wing)"/>
    <ellipse class="flap flapR" cx="40" cy="22" rx="11" ry="4" fill="var(--wing)"/>
    <ellipse cx="31" cy="32" rx="3.5" ry="12" fill="#6b5a48"/>
    <circle cx="31" cy="18" r="4" fill="#6b5a48"/><line x1="31" y1="15" x2="31" y2="4" stroke="#6b5a48" stroke-width="1.5"/>`},
  butterfly:{name:'бабочка',says:['Ам! Бабочка!','Ням-ням, бабочка!'],speed:1.6,svg:`
    <g class="flap flapL slow"><ellipse cx="18" cy="22" rx="14" ry="12" fill="#f2a530"/><ellipse cx="20" cy="40" rx="10" ry="9" fill="#e86b9a"/><circle cx="16" cy="22" r="4" fill="#fff6"/></g>
    <g class="flap flapR slow"><ellipse cx="42" cy="22" rx="14" ry="12" fill="#f2a530"/><ellipse cx="40" cy="40" rx="10" ry="9" fill="#e86b9a"/><circle cx="44" cy="22" r="4" fill="#fff6"/></g>
    <ellipse cx="30" cy="30" rx="3" ry="15" fill="#2b2b2b"/>
    <path d="M29 16 Q24 6 21 5 M31 16 Q36 6 39 5" stroke="#2b2b2b" stroke-width="1.5" fill="none"/>`},
  wasp:{name:'оса',bad:true,yuck:['Ай! Оса колется!','Фу! Оса!'],speed:2.6,svg:`
    <ellipse class="flap flapL" cx="21" cy="22" rx="11" ry="6" fill="var(--wing)"/>
    <ellipse class="flap flapR" cx="39" cy="22" rx="11" ry="6" fill="var(--wing)"/>
    <ellipse cx="30" cy="34" rx="9" ry="14" fill="#f5c518"/>
    <path d="M22 30 h16 M22 38 h16 M25 45 h10" stroke="#222" stroke-width="4"/>
    <path d="M27 47 L30 56 L33 47Z" fill="#222"/>
    <circle cx="30" cy="18" r="6.5" fill="#222"/>
    <path d="M25 14 L29 16 M35 14 L31 16" stroke="#f5c518" stroke-width="2" stroke-linecap="round"/>`},
  bluebug:{name:'синяя вонючка',poison:true,says:['Хрум! Яд обезврежен!','Ам! Успел!','Ням! Не успела пшикнуть!'],speed:1.1,svg:`
    <path class="stink" d="M10 22 q4 -4 0 -8 q-4 -4 0 -8 M50 22 q4 -4 0 -8 q-4 -4 0 -8" stroke="#8a7cf0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M27 9 L22 2 M33 9 L38 2" stroke="#1d3f7a" stroke-width="1.6"/>
    <path d="M30 14 L45 23 L41 46 L30 53 L19 46 L15 23Z" fill="#3d7fd9"/>
    <path d="M30 23 L38 27 L30 41 L22 27Z" fill="#2a5fae"/>
    <circle cx="23" cy="35" r="2" fill="#bcd6ff"/><circle cx="37" cy="35" r="2" fill="#bcd6ff"/><circle cx="30" cy="46" r="2" fill="#bcd6ff"/>
    <circle cx="30" cy="12" r="5" fill="#1f4a8a"/>`},
  stinkbug:{name:'вонючка',bad:true,yuck:['Бее! Вонючка!','Фу! Как воняет!'],speed:1.3,svg:`
    <path class="stink" d="M10 20 q4 -4 0 -8 q-4 -4 0 -8 M50 20 q4 -4 0 -8 q-4 -4 0 -8" stroke="#8fc45a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M27 9 L22 2 M33 9 L38 2" stroke="#2f4f22" stroke-width="1.6"/>
    <path d="M30 14 L45 23 L41 46 L30 53 L19 46 L15 23Z" fill="#6aa84f"/>
    <path d="M30 23 L38 27 L30 41 L22 27Z" fill="#4e8a37"/>
    <circle cx="30" cy="12" r="5" fill="#3f6f2c"/>`}
};
const TASTY=Object.keys(KINDS).filter(k=>!KINDS[k].bad&&!KINDS[k].poison), BAD=Object.keys(KINDS).filter(k=>KINDS[k].bad);
const bugs=[];
const FUSE=2800; // сколько живёт синяя вонючка до «пшика»
let spawnOn=false, maxBugs=0, badChance=0, poisonChance=0;
function spawnBug(force){
  const roll=Math.random();
  const onlyBad=bugs.length>0&&bugs.every(q=>q.K.bad);   // на экране одни невкусные — следующая точно вкусная
  const blues=bugs.filter(q=>q.K.poison&&!q.dead).length;
  const r=rect(), k=force?force():onlyBad?pick(TASTY):roll<poisonChance&&blues<2?'bluebug':roll<poisonChance+badChance?pick(BAD):pick(TASTY), K=KINDS[k];
  const el=document.createElement('button');
  el.className='bug'; el.setAttribute('aria-label',K.bad?K.name+' — невкусная!':K.name);
  el.innerHTML=`<svg viewBox="0 0 60 60">${K.svg}</svg>`;
  stage.appendChild(el);
  const fromLeft=Math.random()<.5;
  const b={el,k,K,x:fromLeft?-30:r.width+30,y:r.height*.38+Math.random()*(r.height*.52),
    a:fromLeft?0:Math.PI,t:Math.random()*100,caught:false,dead:false,born:performance.now(),life:K.bad?(LEVELS[level]?.key==='yuck'?rand(11000,15000):rand(7000,10000)):0};   // на этапе про невкусных они задерживаются дольше
  if(K.poison){b.fuse=performance.now()+FUSE+1200;el.classList.add('poison');el.setAttribute('aria-label','синяя вонючка — съешь её быстрее!')}
  el.addEventListener('pointerdown',e=>{e.preventDefault();hunt(b)});
  el.addEventListener('click',e=>{if(e.detail===0)hunt(b)});
  bugs.push(b);
}
/* синяя вонючка не съедена вовремя — пшик, паук отравился */
function puff(x,y){
  const c=document.createElement('div'); c.className='cloud';
  c.style.left=x+'px'; c.style.top=y+'px'; stage.appendChild(c);
  setTimeout(()=>c.remove(),1500);
}
function explode(b){
  puff(b.x,b.y); removeBug(b); jolt(); streak=0;
  setTimeout(()=>puff(B.x,B.y+H()*.3),250);
  poisonSpider();
}
let poisonT=0;
function poisonSpider(){
  B.poisoned=true; B.wrap.classList.add('poisoned');
  const free=q=>{q.caught=false;q.el.classList.remove('caught')};
  if(B.target){free(B.target);B.target=null}
  huntQueue.forEach(free); huntQueue.length=0;
  if(B.state==='hunt'||B.state==='eating') B.state='return';
  talk(B,pick(['Ой… мне плохо…','Ой-ой, кружится голова…','Фу! Синий яд!']),.3);
  sfx.poison();
  if(LEVELS[level]?.key==='poison') addProg(-1);
  clearTimeout(poisonT);
  poisonT=setTimeout(()=>{B.poisoned=false;B.wrap.classList.remove('poisoned');talk(B,'Фух, полегчало!')},3200);
}
function cureSpider(){clearTimeout(poisonT);B.poisoned=false;B.wrap.classList.remove('poisoned')}
let spawnPause=0;   // пока Синий съедает всё — новые не прилетают
setInterval(()=>{if(spawnOn&&bugs.length<maxBugs&&performance.now()>spawnPause) spawnBug()},800);
// новый вид букашек: старые улетают, а новые сразу прилетают втроём, чтобы их было видно
function introBugs(kind,n=3){
  const w=rect().width; for(const b of bugs) if(!b.caught){ b.leaving=true; b.a=Math.atan2(Math.sin(b.a),Math.cos(b.a)); b.exitDir=b.x<w/2?(b.a<0?-Math.PI:Math.PI):0 }
  [300,900,1500].slice(0,n).forEach(d=>setTimeout(()=>{ if(spawnOn) spawnBug(kind) },d));
}
function removeBug(b){
  b.dead=true; b.el.classList.add('gone');
  setTimeout(()=>b.el.remove(),250);
  const i=bugs.indexOf(b); if(i>=0) bugs.splice(i,1);
}
// между этапами все букашки разбегаются за край, новые ждут начала следующего этапа
function scatterBugs(){
  spawnPause=Infinity; const w=rect().width;
  for(const b of bugs) if(!b.caught&&!b.dead){ b.leaving=true; b.scatter=true; b.el.classList.add('scatter'); b.fuse=Infinity; b.el.classList.remove('hurry');
    b.a=Math.atan2(Math.sin(b.a),Math.cos(b.a)); b.exitDir=b.x<w/2?(b.a<0?-Math.PI:Math.PI):0 }
}
function clearBugs(){for(const b of [...bugs]){b.dead=true;b.el.remove()} bugs.length=0}

/* Тапы не теряются: если паук занят, букашка встаёт в очередь и он ловит её следующей */
const huntQueue=[];
function hunt(b){
  if(b.dead||b.caught||b.scatter||level===0||B.poisoned||B.scared||B.tickled||!['home','return','eating','hunt'].includes(B.state)) return;
  buzz('tap');   // отклик прямо под пальцем (на iPhone вибрация работает только в момент нажатия)
  b.caught=true; b.el.classList.add('caught');
  if(B.state==='hunt'||B.state==='eating') huntQueue.push(b);
  else {B.target=b; B.state='hunt'}
}
function nextHunt(){
  while(huntQueue.length){const b=huntQueue.shift(); if(!b.dead){B.target=b;B.state='hunt';return true}}
  return false;
}
let streak=0, streakT=0;
function blackCatch(b){
  B.target=null; B.state='eating'; removeBug(b);
  { const r=rect(), x=r.left+b.x, y=r.top+b.y; burst(x,y,b.K.bad?8:14,4,CRUMBS[b.k]); ringFx(x,y,b.K.bad?'#9be06a':null) }
  if(R&&R.target===b){
    R.target=null; R.state='return'; restart(R.btn,'sad');
    setTimeout(()=>{if(R)talk(R,pick(R.cfg.sad))},700);
  }
  if(b.K.bad){
    restart(B.btn,'shake'); restart(B.wrap,'yuck'); setTimeout(()=>B.wrap.classList.remove('yuck'),1300);
    talk(B,pick(b.K.yuck),.6); sfx.yuck(); jolt(); streak=0;
    if(['yuck','poison'].includes(LEVELS[level]?.key)) addProg(-1);
  }else{
    restart(B.btn,'chomp'); sfx.chomp({fly:1,ladybug:.85,mosquito:1.25,butterfly:1.1,bluebug:.75}[b.k]||1);
    // серия: быстрые поимки подряд — тон выше и похвала
    const now=performance.now(); streak=now-streakT<2600?streak+1:1; streakT=now;
    if(streak>=2) tone(660*Math.pow(1.122,Math.min(streak,10)),.12,'sine',.12,.05);
    if([3,5,8,12].includes(streak)) setTimeout(()=>say(B,`<b>Ого!</b> ${streak} подряд!`,1100),250);
    const lk=LEVELS[level]?.key, eating=['eat','purple','red','yuck','poison','blue','green'];
    const finishing=eating.includes(lk)&&!busy&&prog+1>=LEVELS[level].goal;
    if(!finishing) talk(B,pick(b.K.says),.5); // на последней букашке говорит фразу победы
    if(eating.includes(lk)) addProg(1);
  }
  setTimeout(()=>{if(B.state==='eating'&&!nextHunt())B.state='return'},350);
}
/* Тронул зелёного паука: он подползает к чёрному и щекочет его */
function tickle(s){
  if(s.tickling||s.state==='enter'||s.state==='leave') return;
  s.tickling=true; s.tickleOn=false; clearTimeout(s.timer);
  if(s.target){s.target.el.classList.remove('hunted');s.target=null}
  s.state='tickle'; talk(s,'Щекотушки!');
}
function startTickle(s){
  s.tickleOn=true; B.tickled=true; B.wrap.classList.add('tickled');
  const free=q=>{q.caught=false;q.el.classList.remove('caught')};
  if(B.target){free(B.target);B.target=null}
  huntQueue.forEach(free); huntQueue.length=0;
  if(B.state==='hunt'||B.state==='eating') B.state='return';
  talk(B,pick(['Ха-ха-ха! Щекотно!','Ой, хи-хи! Хватит!','Ха-ха! Не могу!']),undefined,2600);
  [0,700,1400,2100].forEach(d=>setTimeout(()=>{if(B.tickled)sfx.laugh()},d));
  s.tickleT=setTimeout(()=>endTickle(s),2800);
}
function endTickle(s){
  clearTimeout(s.tickleT); s.tickling=false; s.tickleOn=false;
  B.tickled=false; B.wrap.classList.remove('tickled');
  if(spiders.includes(s)){s.state='return';talk(s,'Хи-хи! Защекотал!')}
  setTimeout(()=>talk(B,'Ух… насмеялся!'),900);
}
/* Тронул синего паука: «Брысь!», чёрный убегает вверх, синий съедает всех букашек */
function brysh(s){
  if(s.feast||s.state==='enter'||s.state==='leave') return;
  s.feast=true; clearTimeout(s.timer);
  if(s.target){s.target.el.classList.remove('hunted');s.target=null}
  restart(s.btn,'shake'); talk(s,'Брысь!',.6); sfx.yuck();
  // чёрный пугается и удирает
  B.scared=true;
  const free=q=>{q.caught=false;q.el.classList.remove('caught')};
  if(B.target){free(B.target);B.target=null}
  huntQueue.forEach(free); huntQueue.length=0;
  B.state='flee';
  setTimeout(()=>talk(B,pick(['Ой-ой! Убегаю!','Ай! Страшно!'])),500);
  s.feastList=bugs.filter(b=>!b.dead&&!b.K.bad&&!b.K.poison);
  spawnPause=Infinity;   // новые букашки подождут, пока Синий ест; невкусные улетают
  { const w=rect().width; for(const b of bugs) if(!s.feastList.includes(b)&&!b.caught){ b.leaving=true; b.a=Math.atan2(Math.sin(b.a),Math.cos(b.a)); b.exitDir=b.x<w/2?(b.a<0?-Math.PI:Math.PI):0 } }
  clearTimeout(s.feastT); s.feastT=setTimeout(()=>endFeast(s),9000);
  setTimeout(()=>feastNext(s),700);
}
function feastNext(s){
  if(!spiders.includes(s)||!s.feast) return;
  const next=s.feastList.find(b=>!b.dead&&!b.caught);
  if(next){s.target=next;s.state='hunt';next.el.style.setProperty('--hc',s.cfg.color);next.el.classList.add('hunted')}
  else endFeast(s);
}
function endFeast(s){
  if(!s.feast) return;
  s.feast=false; clearTimeout(s.feastT);
  // пустой экран немного постоит, потом прилетят новые — сразу стайкой из трёх
  spawnPause=performance.now()+2600;
  [2700,3100,3500].forEach(d=>setTimeout(()=>{ if(spawnOn&&episode===1&&bugs.length<maxBugs) spawnBug() },d));
  if(s.target){s.target.el.classList.remove('hunted');s.target=null}
  if(spiders.includes(s)){
    s.state='return'; restart(s.btn,'laugh'); sfx.laugh();
    talk(s,s.feastList.length?'Ха-ха! Всё моё!':'Ха-ха! Испугался!');
  }
  setTimeout(()=>{B.scared=false;if(B.state==='flee')B.state='return';
    setTimeout(()=>talk(B,s.feastList.length?'Эх… всех съел…':'Фух, он ушёл'),400)},1200);
}
function raceScore(){
  if(!LEVELS[level]?.race||busy) return false;
  rprog++; render();
  if(rprog<LEVELS[level].goal) return false;
  busy=true;
  setTimeout(()=>banner('Ещё раз!'),900);
  setTimeout(()=>{prog=0;rprog=0;busy=false;render();talk(B,'Ну всё, теперь я!')},2600);
  return true;
}
function rivalCatch(s,b){
  if(s.feast){
    s.target=null; s.state='eating'; removeBug(b); restart(s.btn,'chomp'); sfx.chomp();
    say(s,'<b>Ам!</b>',600);
    if(raceScore()) setTimeout(()=>talk(s,'Ха-ха-ха! Я победил!'),300);
    setTimeout(()=>feastNext(s),250);
    return;
  }
  if(b.K.bad){rivalYuck(s,b);return}
  s.target=null; s.state='eating'; removeBug(b); restart(s.btn,'chomp'); sfx.chomp(); s.sinceShow=(s.sinceShow||0)+1;
  let won=false;
  if(LEVELS[level]?.race&&!busy){rprog++;render();won=rprog>=LEVELS[level].goal}
  setTimeout(()=>{
    if(!spiders.includes(s)) return;
    restart(s.btn,'laugh'); sfx.laugh();
    talk(s,won?'Ха-ха-ха! Я победил!':pick(s.cfg.laugh).replace('Моя','Моя '+b.K.name),undefined,2200);
    restart(B.btn,'sad');
    setTimeout(()=>say(B,bold(pick(['Эй! Это моя!','Нечестно!','Ну погоди!'])),1500),900);
  },450);
  if(won){
    busy=true;
    setTimeout(()=>banner('Ещё раз!'),900);
    setTimeout(()=>{prog=0;rprog=0;busy=false;render();talk(B,'Ну всё, теперь я!')},2600);
  }
  setTimeout(()=>{if(s.state==='eating'&&!s.yucky)s.state='return'},1900);
}

