/* =====================================================================
   ДВИЖОК ЭПИЗОДОВ 2–9
   Каждый эпизод регистрирует себя в STORIES (см. js/epN/):
     STORIES[n]={n, levels:[{key,title,goal,unit,done}…], store:'ключ сохранения', fin:['заголовок','подпись'],
       status(f)  — подпись на карточке в меню (f — сохранённый этап); по умолчанию «Этап 2 из 8»
       onMenu()   — дополнительно при показе меню
       hud()      — дополнительно при обновлении карточки этапа
       afterStage(i) — этап пройден; без него — следующий этап
       onSleep()  — в общей сцене «Спокойной ночи»}
   Сцена этапа — SCENES[level.key](alive): рисует room, ставит S2 = главного паука и зовёт add2(n).
   ===================================================================== */
const room=$('room');
const STORIES={};
const SCENES={};   // сцены этапов по ключу: SCENES[key](alive)
let EPS=null, EPX=[];
let l2=0,p2=0,busy2=false,hint2='',sceneId=0,S2=null,talkers2=[],ptr2=null,handlers2={};
/* Жизнь сцены. Всё, что сцена откладывает на потом, — через later(fn,ms) или await wait(ms):
   такие таймеры принадлежат сцене и отменяются, когда из неё уходят. Поэтому старая сцена не может
   заговорить, дёрнуть паука или засчитать очко уже в следующей (S2, add2, talk2 — общие).
   alive() — сцена ещё на экране (её получает SCENES[key](alive)). */
let scope=null;
function openScope(){
  scope?.dispose();
  const sid=++sceneId, timers=new Set(), alive=()=>sid===sceneId;
  alive.later=(fn,ms)=>{ const t=setTimeout(()=>{ timers.delete(t); if(alive()) fn() },ms); timers.add(t); return t };
  alive.dispose=()=>{ for(const t of timers) clearTimeout(t); timers.clear() };
  return scope=alive;
}
function closeScope(){ scope?.dispose(); scope=null; sceneId++ }
// вне сцены (её уже закрыли) откладывать нечего — такой вызов просто ничего не делает
function later(fn,ms){ return scope?scope.later(fn,ms):0 }
const wait=ms=>new Promise(r=>later(r,ms));
// Плавное движение, которое принадлежит сцене: step(q, k) вызывается сразу и потом каждый кадр,
// k — доля времени от 0 до 1, q — она же после ease. Обещание исполняется, когда k дошло до 1.
// Если сцену закрыли, кадры прекращаются и обещание не исполняется — код после await дальше не идёт.
const EASE={linear:k=>k, out:k=>1-(1-k)**2, inOut:k=>k<.5?2*k*k:1-(-2*k+2)**2/2};
function tween(ms,step,ease=EASE.linear){
  const alive=scope, t0=performance.now();
  return new Promise(res=>{ if(!alive) return;
    (function frame(){ if(!alive()) return; const k=Math.min(1,(performance.now()-t0)/ms); step(ease(k),k); k<1?requestAnimationFrame(frame):res() })() });
}
const rr=()=>room.getBoundingClientRect();
function anchor(el,fx,fy){const r=el.getBoundingClientRect(),s=rr();return{x:r.left-s.left+r.width*fx,y:r.top-s.top+r.height*fy}}
function put(t,p){t.wrap.style.left=p.x+'px';t.wrap.style.top=p.y+'px'}
function walk(t,p,ms=950){t.btn.classList.add('crawl');put(t,p);return wait(ms).then(()=>t.btn.classList.remove('crawl'))}
function standPos(fx,t){const s=rr(),h=t.wrap.offsetWidth*.85;return{x:s.width*fx,y:s.height*.8-h*.5}}
function talk2(t,text,ms){
  if(t.dots){ speak(text,t.pitch,t.rate,t.who,t.voice,{start:()=>say(t,'',60000,true),end:()=>{ clearTimeout(t.hideT); t.bubble.classList.remove('show') }}); return }
  say(t,bold(short2(text)),ms);speak(text,t.pitch,t.rate,t.who,t.voice)}
/* облачко не должно закрывать игру: в нём только начало фразы (целыми предложениями, ~45 букв),
   а целиком фразу произносит голос. Подробности — в подсказке над сценой (setHint). */
function short2(text){
  const parts=text.split(/(?<=[!?.…])\s+/); let out=parts[0];
  for(let i=1;i<parts.length&&out.length+parts[i].length<=45;i++) out+=' '+parts[i];
  return out }
// нажал на сцену — облачка сразу прячутся, чтобы не мешали (ответ на нажатие появится уже после)
room.addEventListener('pointerdown',()=>room.querySelectorAll('.bubble.show').forEach(b=>b.classList.remove('show')),true);
function tapme(el,on){if(el)el.classList.toggle('tapme',on)}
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

// Шапка этапа — общая для всех эпизодов (и для первого): точки этапов, надписи, видимость полосок.
// at — номер этапа, of — сколько их; когда этапы кончились (at>=of), показывает done=[надзаголовок, задание,
// подсказка] и звезду конца эпизода и возвращает true. Полоски и счёт эпизод заполняет сам.
function stageHud({n,at,of,task,hint,done}){
  const st=$('steps'); if(st.children.length!==of) st.innerHTML='<i></i>'.repeat(of);
  [...st.children].forEach((d,i)=>{ d.className=i<at?'done':i===at?'now':'' });
  const fin=at>=of;
  $('bars').style.visibility=$('count').style.visibility=fin?'hidden':'';   /* место остаётся — сцена в конце не прыгает */
  $('replay').hidden=true; if(fin) showEndStar(); else endShown=false;
  if(fin){ [$('eyebrow').textContent,$('task').textContent,$('hint').textContent]=done; return true }
  $('eyebrow').textContent=`Эпизод ${n} · этап ${at+1} из ${of}`;
  $('task').textContent=task; $('hint').textContent=hint;
  return false;
}
function render2(){
  const L=EPX[l2];
  $('barRivalWrap').hidden=true;
  if(stageHud({n:EPS.n,at:l2,of:EPX.length,task:L?.title,hint:hint2,done:[`Эпизод ${EPS.n} пройден`,EPS.fin[0],EPS.fin[1]]})) return;
  EPS.hud?.();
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
  cheer(r.left+r.width/2,r.top+r.height/2);
  if(L.done) talk2(S2,L.done,2200);
  const sid=sceneId; setTimeout(()=>{if(sid===sceneId){busy2=false; if(EPS.afterStage) EPS.afterStage(l2); else enter2(l2+1)}},2600);
}
function leave2(){closeScope();room.innerHTML='';talkers2=[];S2=null;handlers2={};busy2=false}
function enter2(i){
  l2=i; p2=0; busy2=false; lsSet(EPS.store,i); musicQuiet(false);
  restart($('stage2'),'enter');
  closeScope(); talkers2=[]; handlers2={}; onRender2=null; room.innerHTML=''; room.className='room';
  $('steps').innerHTML='';
  if(i>=EPX.length){render2();return}
  hint2=''; render2(); restart($('hud'),'pop');
  const alive=openScope();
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

function wearAll(t,list){list.forEach(k=>t.wrap.classList.add('w-'+k))}
