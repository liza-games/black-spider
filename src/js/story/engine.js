/* =====================================================================
   ЭПИЗОД 2 — ЧЁРНЫЙ ПАУК ИДЁТ СПАТЬ
   ===================================================================== */
const room=$('room');
const EP2=[
  {key:'toilet', title:'Сходи в туалет',        goal:4, unit:'',        done:'Чистые лапки!'},
  {key:'teeth',  title:'Почисти зубы',          goal:6, unit:'пятнышек', done:'Зубки блестят!'},
  {key:'shower', title:'Помойся в душе',        goal:15,unit:'пузырей', done:'Брр! Чистый-пречистый!'},
  {key:'doors',  title:'Найди спальню',         goal:1, unit:'',        done:'Вот моя спальня!'},
  {key:'blanket',title:'Говорящее одеяло',      goal:3, unit:'прыжка',  done:'Какое весёлое одеяло!'},
  {key:'book',   title:'Почитай книжку',        goal:6, unit:'стр.',    done:'Ха-ха! Смешная сказка!'},
  {key:'hugs',   title:'Обними маму и папу',    goal:2, unit:'',        done:'Я вас люблю!'},
  {key:'sleep',  title:'Спокойной ночи',        goal:1, unit:'',        done:''}
];
const EP3=[
  {key:'boat',   title:'На лодке',             goal:1, unit:'',       done:''},
  {key:'stones1',title:'Сложение: лови муху с ответом', goal:5, unit:'камней', done:'Я умею складывать!'},
  {key:'stones2',title:'Вычитание: наперегонки с карпом', goal:5, unit:'камней', done:'Я быстрее карпа!'},
  {key:'stones3',title:'Умножение: наперегонки с Золотинкой', goal:5, unit:'камней', done:'Я умею умножать!'},
  {key:'stones5',title:'Наперегонки со щукой', goal:5, unit:'камней', done:'Я обогнал даже щуку!'},
  {key:'stones4',title:'Не упади в воду',      goal:5, unit:'камней', done:'Берег! Я допрыгал!'},
  {key:'shore',  title:'На берегу',            goal:4, unit:'',       done:''}
];
const EP4=[
  {key:'tale1',title:'Глава 1. Гостья с неба', goal:6, unit:'стр.', done:'Что же будет дальше?'},
  {key:'tale2',title:'Глава 2. Дорога наверх',  goal:6, unit:'стр.', done:'Ух, как высоко!'},
  {key:'tale3',title:'Глава 3. Дома',           goal:6, unit:'стр.', done:'Какая добрая сказка!'},
  {key:'sleep',title:'Спокойной ночи',          goal:1, unit:'',     done:''}
];
const EP5=[
  {key:'rain1',title:'Глава 1. Тучка',          goal:6, unit:'стр.',     done:'Сейчас будет дождик!'},
  {key:'rain2',title:'Глава 2. Радуга',         goal:6, unit:'стр.',     done:'А теперь вопросы!'},
  {key:'quiz', title:'Квиз по книжке',          goal:10,unit:'вопросов', done:''} // goal подменяется числом вопросов
];
const EP6=[
  {key:'gear',   title:'Раздевалка',            goal:3,  unit:'',       done:'Я готов плавать!'},
  {key:'run',    title:'Беги к бассейну',       goal:100,unit:'%',      done:'Вот он, бассейн!'},
  {key:'strokes',title:'Первые гребки',         goal:12, unit:'гребков',done:'Ура, я плыву!'},
  {key:'swim',   title:'Заплыв на 25 метров',   goal:25, unit:'м',      done:'Я доплыл!'},
  {key:'back',   title:'Плавание на спине',     goal:25, unit:'м',      done:'На спине плавать здорово!'},
  {key:'race',   title:'Гонка с Фиолетовым',    goal:25, unit:'м',      done:''},
  {key:'race2',  title:'Гонка с Красным',       goal:25, unit:'м',      done:''},
  {key:'medal',  title:'Награждение',           goal:1,  unit:'',       done:''}
];
const EP7=[
  {key:'spr7',   title:'Спринт: бег в ритм',          goal:30, unit:'м', done:''},
  {key:'shop7a', title:'Магазин',                     goal:1,  unit:'',  done:''},
  {key:'sling7', title:'Прыжок с рогатки',            goal:40, unit:'м', done:''},
  {key:'shop7b', title:'Магазин',                     goal:1,  unit:'',  done:''},
  {key:'climb7', title:'Лазание по дереву',           goal:25, unit:'м', done:''},
  {key:'shop7c', title:'Магазин',                     goal:1,  unit:'',  done:''},
  {key:'run7d',  title:'Финал: барьерный бег с Серебристым',goal:60, unit:'м', done:''},
  {key:'cup7',   title:'Кубок чемпиона',              goal:1,  unit:'',  done:''}
];
const EP9=[
  {key:'toys9',  title:'Повесь игрушки на ёлку',      goal:16, unit:'игрушек', done:'Какая нарядная ёлка!'},
  {key:'star9',  title:'Звезда на макушку',           goal:1,  unit:'',        done:'Звёздочка сияет!'},
  {key:'lights9',title:'Зажги огоньки',               goal:11, unit:'огоньков',done:'С Новым годом!'}
];
// (эпизод 8 — ниже, рядом со сценами)
const STORIES={
  9:{n:9,levels:EP9,store:'spider-ep9',fin:['Ёлка готова!','Паук любуется огоньками']},
  8:{n:8,levels:null,store:'spider-ep8',hub:true,fin:['Ёлка наряжена!','']},
  7:{n:7,levels:EP7,store:'spider-ep7',fin:['Паук — чемпион олимпиады!','']},
  2:{n:2,levels:EP2,store:'spider-ep2',fin:['Спокойной ночи!','Чёрный паук сладко спит']},
  6:{n:6,levels:EP6,store:'spider-ep6',fin:['Паук научился плавать!','']},
  5:{n:5,levels:EP5,store:'spider-ep5',fin:['Квиз пройден!','']},
  4:{n:4,levels:EP4,store:'spider-ep4',fin:['Спокойной ночи!','Паучок спит, а звёздочка светит над ним']},
  3:{n:3,levels:EP3,store:'spider-ep3',fin:['Друзья!','Паук вернулся на лодку и считает волны']}
};
let EPS=STORIES[2], EPX=EP2;
let l2=0,p2=0,busy2=false,hint2='',sceneId=0,S2=null,talkers2=[],ptr2=null,handlers2={};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const rr=()=>room.getBoundingClientRect();
function anchor(el,fx,fy){const r=el.getBoundingClientRect(),s=rr();return{x:r.left-s.left+r.width*fx,y:r.top-s.top+r.height*fy}}
function put(t,p){t.wrap.style.left=p.x+'px';t.wrap.style.top=p.y+'px'}
function walk(t,p,ms=950){t.btn.classList.add('crawl');put(t,p);return wait(ms).then(()=>t.btn.classList.remove('crawl'))}
function standPos(fx,t){const s=rr(),h=t.wrap.offsetWidth*.85;return{x:s.width*fx,y:s.height*.8-h*.5}}
function talk2(t,text,ms){
  if(t.dots){ speak(text,t.pitch,t.rate,t.who,t.voice,{start:()=>say(t,'',60000,true),end:()=>{ clearTimeout(t.hideT); t.bubble.classList.remove('show') }}); return }
  say(t,bold(text),ms);speak(text,t.pitch,t.rate,t.who,t.voice)}
function tapme(el,on){if(el)el.classList.toggle('tapme',on)}
function mix(a,b,t){t=Math.max(0,Math.min(1,t));const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);
  return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function clampDom(s){
  const bb=s.bubble; if(!bb||!bb.classList.contains('show')) return;
  const st=rr(), wr=s.wrap.getBoundingClientRect(), left=wr.left-st.left+bb.offsetLeft, w=bb.offsetWidth;
  let shift=0; if(left+w>st.width-6) shift=st.width-6-(left+w); if(left+shift<6) shift=6-left;
  // по высоте тоже: если облачко вылезает за верх сцены, опускаем его и прячем хвостик
  const prev=+bb.dataset.dy||0, natTop=bb.getBoundingClientRect().top-st.top-prev;
  const dy=natTop<6?Math.round(6-natTop):0; bb.dataset.dy=dy;
  bb.classList.toggle('nt',dy>0);
  bb.style.translate=`${shift}px ${dy}px`;
}
function makeWalker(cls,opts={}){
  const node=$('spiderTpl').content.firstElementChild.cloneNode(true);
  node.classList.add('walker','noanim'); (cls||'').split(' ').filter(Boolean).forEach(c=>node.classList.add(c));
  room.appendChild(node);
  const t={wrap:node,btn:node.querySelector('.sp'),bubble:node.querySelector('.bubble'),mouth:node.querySelector('.mouth'),
    pl:node.querySelector('.pl'),pr:node.querySelector('.pr'),stageEl:room,pitch:.4,rate:1.1,who:'B',voice:0,...opts};
  node.querySelector('.sp').setAttribute('aria-label',opts.label||'Чёрный паук');
  requestAnimationFrame(()=>requestAnimationFrame(()=>node.classList.remove('noanim')));
  talkers2.push(t); return t;
}
function makeMain(cls){
  const t=makeWalker(cls);
  t.btn.addEventListener('pointerdown',e=>{
    if(handlers2.move) return; // в сценах с рисованием пальцем тап по пауку — часть игры
    e.preventDefault(); if(busy2) return;
    if(t.wrap.classList.contains('asleep')){say(t,'<b>Хррр…</b>',1000);return}
    restart(t.btn,'jump'); sfx.jump(); const line=pick(['Я чёрный паук!','Хи-хи, щекотно!','Скоро спать!']); t.onTap?t.onTap(line):talk2(t,line);
  });
  return t;
}
function talkerFor(el,opts){const t={wrap:el,bubble:el.querySelector('.bubble'),stageEl:room,...opts};talkers2.push(t);return t}
function placeEl(el,p,instant){if(instant)el.classList.add('noanim');el.style.left=p.x+'px';el.style.top=p.y+'px';
  if(instant)requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.remove('noanim')))}

function render2(){
  $('steps').innerHTML=EPX.map((_,i)=>`<i class="${i<l2?'done':i===l2?'now':''}"></i>`).join('');
  const fin=l2>=EPX.length;
  $('bars').style.visibility=$('count').style.visibility=fin?'hidden':'';   /* место остаётся — сцена в конце не прыгает */ $('replay').hidden=true; if(fin) showEndStar(); else endShown=false;
  $('barRivalWrap').hidden=true;
  if(fin){$('eyebrow').textContent=`Эпизод ${EPS.n} пройден`;$('task').textContent=EPS.fin[0];$('hint').textContent=EPS.fin[1];return}
  const L=EPX[l2];
  $('eyebrow').textContent=`Эпизод ${EPS.n} · этап ${l2+1} из ${EPX.length}`;
  $('task').textContent=L.title; $('hint').textContent=hint2;
  if(EPS.hub){ $('steps').innerHTML=''; $('eyebrow').textContent=l2===0?`Эпизод 8 · открыто ${advDone().size} из 24${advMagic()?' · 🪄':''}`:`Адвент-календарь · ${l2} декабря`;
    $('bars').style.visibility=$('count').style.visibility=(l2===0||EPX[l2].ownBar)?'hidden':'' }
  $('barMe').style.width=Math.min(100,p2/L.goal*100)+'%';
  $('count').innerHTML=`<b>${Math.min(p2,L.goal)}</b> / ${L.goal}${L.unit?' '+L.unit:''}`;
  if(onRender2) onRender2();
}
let onRender2=null;
function setHint(t){hint2=t;render2()}
function add2(n,auto=true){
  if(busy2) return; p2=Math.max(0,p2+n); render2(); if(n>0) sfx.tick(p2);
  if(auto&&p2>=EPX[l2].goal) celebrate2();
}
function celebrate2(){
  busy2=true; const L=EPX[l2], r=S2.wrap.getBoundingClientRect();
  burst(r.left+r.width/2,r.top+r.height/2,70,10);
  setTimeout(()=>{burst(innerWidth*.2,innerHeight*.35,40,8);burst(innerWidth*.8,innerHeight*.35,40,8)},250);
  sfx.fanfare(); banner(pick(['Отлично!','Супер!','Молодец!','Класс!','Ура!']));
  if(L.done) talk2(S2,L.done,2200);
  const sid=sceneId; setTimeout(()=>{if(sid===sceneId){busy2=false; if(EPS.hub){advMark(l2);advJust=l2;enter2(0)} else enter2(l2+1)}},2600);
}
function leave2(){sceneId++;room.innerHTML='';talkers2=[];S2=null;handlers2={};busy2=false}
function enter2(i){
  l2=i; p2=0; busy2=false; lsSet(EPS.store,i); musicQuiet(false);
  restart($('stage2'),'enter');
  sceneId++; talkers2=[]; handlers2={}; onRender2=null; room.innerHTML=''; room.className='room';
  $('steps').innerHTML='';
  if(i>=EPX.length){render2();return}
  hint2=''; render2(); restart($('hud'),'pop');
  const sid=sceneId, alive=()=>sid===sceneId;
  requestAnimationFrame(()=>{if(alive()) SCENES[EPX[i].key](alive)});
}

/* ---- указатель в сценах с рисованием ---- */
const pt2=e=>{const s=rr();return{x:e.clientX-s.left,y:e.clientY-s.top}};
$('stage2').addEventListener('pointerdown',e=>{handlers2.down?.(e,pt2(e))});
addEventListener('pointermove',e=>{if(episode<2)return;ptr2={x:e.clientX,y:e.clientY};handlers2.move?.(e,pt2(e))});
addEventListener('pointerup',e=>{if(episode>=2)handlers2.up?.(e)});
addEventListener('pointercancel',e=>{if(episode>=2)handlers2.up?.(e)});

/* облачка в пределах сцены и глаза, следящие за пальцем */
function loop2(){
  if(episode>=2){
    const arcadeOn=S2&&S2.wrap.classList.contains('free'); loop2.n=(loop2.n||0)+1;
    if(!arcadeOn||loop2.n%8===0) for(const t of talkers2) clampDom(t);
    if(!arcadeOn&&S2&&ptr2&&S2.pl&&!S2.wrap.classList.contains('asleep')){
      const r=S2.btn.getBoundingClientRect(), a=Math.atan2(ptr2.y-(r.top+r.height*.5),ptr2.x-(r.left+r.width/2));
      S2.pl.setAttribute('cx',90+Math.cos(a)*3);S2.pl.setAttribute('cy',82+Math.sin(a)*3);
      S2.pr.setAttribute('cx',110+Math.cos(a)*3);S2.pr.setAttribute('cy',82+Math.sin(a)*3);
    }
  }
  requestAnimationFrame(loop2);
}
loop2();
