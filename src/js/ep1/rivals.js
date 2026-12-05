/* ---- соперники ---- */
const RIVALS={
  purple:{cls:'purple',label:'Фиолетовый паук',speed:3,dmin:1400,dmax:2800,pitch:1.7,color:'var(--violet)',
    hi:'Это моя еда!',bye:'Пока-пока!',laugh:['Ха-ха-ха! Не успел!','Хи-хи! Моя!','Ха-ха! Я быстрее!'],
    sad:['Эх! Не успел','Ну вот…','Ах ты!'],poke:['Не догонишь!','Хи-хи!','Я фиолетовый!']},
  red:{cls:'red',label:'Красный паук',name:'Красный',speed:3.4,dmin:900,dmax:1900,pitch:1.05,color:'var(--red)',
    hi:'Я самый быстрый!',bye:'Я ещё вернусь!',laugh:['Ха! Я быстрее!','Хо-хо! Опять моя!','Ха-ха! Догоняй!'],
    sad:['Что?!','Ррр!','Ах так?!'],poke:['Не тронь!','Я быстрый!','Ррр!']},
  green:{cls:'green',label:'Зелёный паук',name:'Зелёный',speed:3,dmin:1200,dmax:2600,pitch:1.4,color:'var(--green)',
    hi:'Привет! Я зелёный! Я люблю щекотать!',bye:'Пока! Хи-хи!',laugh:['Хи-хи! Эту я хотел!','Ням! Моя!','Хи-хи-хи! Вкусно!'],
    sad:['Ой! А я её хотел!','Эх, не успел!'],poke:['Хи-хи!']},
  blue:{cls:'blue',label:'Синий паук',name:'Синий',speed:4.6,dmin:600,dmax:1300,pitch:.75,color:'var(--blue)',
    hi:'Красный медленный! Я быстрее всех!',bye:'Не может быть…',laugh:['Ха! Я быстрее всех!','Хе-хе! Слишком медленно!','Вжух! Моя!'],
    sad:['Не может быть!'],poke:['Я самый быстрый!','Вжух!','Не может быть!']}
};
let R=null;
function summonRival(key){
  if(episode!==1) return;
  const cfg=RIVALS[key], s=makeSpider(cfg.cls,.73,cfg.label);
  s.cfg=cfg; s.init=true; s.x=rect().width*.73; s.y=-H()*1.5; s.state='enter';
  s.onArrive=()=>{talk(s,cfg.hi); planRival(); if(R===s) spawnPause=performance.now()+1400;
    if(cfg.cls==='purple'){ s.lastShow=performance.now()-2500;   // первый трюк — через пару секунд после прихода, дальше каждые 5–7 секунд
      s.showT=setInterval(()=>{ if(R!==s){clearInterval(s.showT);return}
        // хвастается не посреди охоты, а когда уже что-то поймал (или давно не хвастался)
        if(s.showing||s.feast||!['home','return'].includes(s.state)||performance.now()-s.lastShow<rand(4000,6000)) return;
        if(!(s.sinceShow>=1||performance.now()-s.lastShow>11000)) return;
        s.sinceShow=0;
        clearTimeout(s.timer); s.state='show'; showOff(s) },700) } };
  s.btn.addEventListener('click',()=>{
    if(cfg.cls==='blue'){brysh(s);return}
    if(cfg.cls==='green'){tickle(s);return}
    restart(s.btn,'laugh');talk(s,pick(cfg.poke))});
  B.anchorT=.27; R=s; sfx.whoosh();
}
function dismissRival(now){
  if(!R) return; const s=R; R=null; clearTimeout(s.timer); clearInterval(s.showT); s.showing=false;
  if(s.wcEl){s.wcEl.remove();s.wcEl=null} s.inWc=false; s.yucky=false; s.line.style.opacity=''; s.wrap.classList.remove('inwc','yuck','tremble');
  if(s.tickling){clearTimeout(s.tickleT);s.tickling=false;B.tickled=false;B.wrap.classList.remove('tickled')}
  if(s.target){s.target.el.classList.remove('hunted');s.target=null}
  B.anchorT=.5;
  if(now){destroy(s);return}
  talk(s,s.cfg.bye); setTimeout(()=>{s.state='leave';sfx.whoosh()},900);
}
function planRival(){
  const s=R; if(!s||s.feast||s.tickling||s.showing) return; clearTimeout(s.timer);
  s.timer=setTimeout(()=>{
    if(R!==s||s.state!=='home') return;
        const w=rect().width, ok=b=>!b.caught&&!b.dead&&!b.scatter&&b.x>20&&b.x<w-20;   // синих вонючек соперник тоже ест (и обезвреживает)
    const bad=bugs.filter(b=>ok(b)&&b.K.bad);
    let free=bugs.filter(b=>ok(b)&&!b.K.bad);
    if(bad.length&&(Math.random()<.35||!free.length)) free=bad;   // зазевался и погнался за осой или вонючкой
    if(!free.length){planRival();return}
    free.sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y));
    const b=free[0]; s.target=b; s.state='hunt';
    b.el.style.setProperty('--hc',s.cfg.color); b.el.classList.add('hunted');
  },rand(s.cfg.dmin,s.cfg.dmax));
}

/* Соперник съел осу или вонючку: очко не засчитывается, он отвлекается, а чёрный паук может поесть */
function rivalYuck(s,b){
  s.target=null; s.state='eating'; s.yucky=true; removeBug(b); clearTimeout(s.timer);
  restart(s.btn,'shake'); s.wrap.classList.add('yuck'); sfx.yuck();
  const back=ms=>setTimeout(()=>{ s.wrap.classList.remove('yuck'); s.yucky=false; if(spiders.includes(s)&&['eating','flee'].includes(s.state)) s.state='return' },ms);
  if(b.K===KINDS.wasp){
    talk(s,'Фу! Неприятно! Колется оса!',undefined,2000);
    setTimeout(()=>say(B,bold(pick(['Хи-хи! Он съел осу!','Ой! Осу съел!'])),1300),1500);
    back(2600);
  } else {
    talk(s,'Ой-ой! Я обкакался!',undefined,2200);
    const c=spiderCenter(s), poo=document.createElement('div'); poo.className='poo'; poo.textContent='💩';
    poo.style.left=c.x+'px'; poo.style.top=c.y+'px'; document.body.appendChild(poo); setTimeout(()=>poo.remove(),1800);
    tone(140,.35,'sawtooth',.3,.06,60);
    setTimeout(()=>{ if(!spiders.includes(s)||s.state!=='eating') return;
      // рядом появляется туалет, паук бежит туда, прячется, смывает и возвращается
      const w=rect().width, h=stage.clientHeight, wc=document.createElement('div'); wc.className='wc'; wc.textContent='🚽';
      s.wcp={x:s.x<w/2?w*.2:w*.8,y:h*.8}; wc.style.left=s.wcp.x+'px'; wc.style.top=s.wcp.y+'px'; stage.appendChild(wc); s.wcEl=wc;
      s.state='wc'; say(s,'<b>Мне срочно в туалет!</b>',1400) },1600);
    setTimeout(()=>say(B,bold(pick(['Хи-хи-хи! Не надо было есть вонючку!','Фу-у! Хи-хи!'])),1500),2200);
  }
}

/* Фиолетовый-хвастун: иногда останавливается показать трюк и пару секунд ничего не ловит */
const TRICKS7=[
  {t:'Смотри, как я умею! Сальто!',c:'flip7',ms:1100},
  {t:'А я умею танцевать! Ля-ля-ля!',c:'dance7',ms:2200},
  {t:'Смотри! Я кручусь, как волчок!',c:'spin7',ms:1600},
  {t:'А я могу стоять на голове!',c:'head7',ms:1800},
  {t:'Смотри, какие у меня мускулы!',c:'flex7',ms:1500},
  {t:'Я прыгаю выше всех! Опа!',c:'hop7',ms:1200},
  {t:'Смотри, я невидимка! Ууу!',c:'ghost7',ms:1700},
  {t:'А я умею пускать сердечки!',c:'jump',ms:1000,hearts:true},
  {t:'Смотри, я на одной ножке!',c:'wobble7',ms:1800}
];
function showOff(s){
  s.lastShow=performance.now(); s.showing=true;
  const trick=pick(TRICKS7.filter(x=>x!==s.lastTrick)); s.lastTrick=trick;
  talk(s,trick.t,undefined,2200); sfx.magic();
  setTimeout(()=>{ if(R!==s||!s.showing) return; restart(s.btn,trick.c);
    if(trick.hearts){ const r=s.btn.getBoundingClientRect(); hearts(r.left+r.width/2,r.top+r.height*.4,14) } },350);
  if(Math.random()<.6) setTimeout(()=>{ if(R===s&&s.showing) say(B,bold(pick(['Пока он хвастается — я ем!','Хи-хи, покажи ещё!','Красиво! А я пока поем!','Ого! А я пока муху поймаю!'])),1400) },900);
  const end=()=>{ s.showing=false; s.btn.classList.remove(trick.c,'dizzy7'); if(s.state==='show') s.state='return'; s.lastShow=performance.now(); if(R===s){ restart(s.btn,'laugh'); planRival() } };
  // иногда трюк не удаётся: голова кружится — ещё секунда без охоты
  if(Math.random()<.35) setTimeout(()=>{ if(R!==s||!s.showing) return; s.btn.classList.remove(trick.c); restart(s.btn,'dizzy7');
      say(s,bold(pick(['Ой… голова кружится…','Ой-ой, не получилось!','Хи… упс!'])),1300); sfx.boing();
      setTimeout(()=>say(B,bold(pick(['Ха-ха! Закружился!','Хвастунишка!'])),1200),500); setTimeout(end,1400) },2300);
  else setTimeout(end,2300);
}

