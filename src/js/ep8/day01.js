
/* ---- День 1. Горячий шоколад: кафе для пауков. Каждый гость заказывает зефирки (а потом и печенье).
   Кружка сама не закрывается — надо самому нажать «Подать», так что лишнее легко положить; лишнюю зефирку
   можно съесть (нажать на неё). Заказы усложняются: «на одну больше, чем Красному», «сколько у паука лапок» ---- */
SCENES.adv1=function(alive){
  const CUP7='<svg class="cup7" viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="57" cy="91" rx="54" ry="7" fill="#0002"/><ellipse cx="57" cy="88" rx="54" ry="9" fill="#fbf6ee" stroke="#d6c7b2" stroke-width="1.2"/><ellipse cx="57" cy="86.5" rx="40" ry="5.5" fill="#efe4d3"/><ellipse cx="57" cy="88" rx="54" ry="9" fill="none" stroke="#d9a63a" stroke-width="1"/><path d="M99 30 C116 26 121 44 110 56 C104 62 94 64 88 63" fill="none" stroke="#e8ddd0" stroke-width="7" stroke-linecap="round"/><path d="M99 30 C116 26 121 44 110 56 C104 62 94 64 88 63" fill="none" stroke="#fbf6ee" stroke-width="4.5" stroke-linecap="round"/><path d="M13 20 C14 52 26 78 44 84 L70 84 C88 78 100 52 101 20 Z" fill="url(#cupg7)" stroke="#d6c7b2" stroke-width="1"/><path d="M15.5 36 C 40 44 74 44 99 36 L98 46 C74 54 40 54 16.5 46 Z" fill="#d23a32"/><g fill="#fff" opacity=".9"><circle cx="30" cy="45" r="1.4"/><circle cx="44" cy="48" r="1.4"/><circle cx="57" cy="49" r="1.4"/><circle cx="70" cy="48" r="1.4"/><circle cx="84" cy="45" r="1.4"/></g><path d="M24 58 C28 70 34 77 40 80" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><ellipse cx="57" cy="20" rx="44" ry="9.5" fill="#fbf6ee" stroke="#d9a63a" stroke-width="1.6"/><defs><linearGradient id="cupg7" x1="0" x2="1"><stop offset="0" stop-color="#efe6da"/><stop offset=".35" stop-color="#fffdf9"/><stop offset="1" stop-color="#e4d8c8"/></linearGradient></defs></svg>';
  room.className='room advkitchen cafe7';
  room.innerHTML=`<div class="mug" id="r-mug">${CUP7}<div class="cocoa"><div class="mallows" id="r-ml"></div></div><i class="handle"></i><div class="steam"><i></i><i></i><i></i></div></div>
    <div class="mlbag" id="r-bag" role="button" aria-label="Пакет с зефирками"><span>зефир</span></div>
    <div class="ckjar7" id="r-ck" role="button" aria-label="Печенье"><span>🍪</span></div>
    <div class="mugnum" id="r-num"></div><button class="serve7" id="r-serve">Подать ☕</button>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.14,y:s.height*.86});
  const TK=3+Math.floor(Math.random()*3);
  const ORDERS=[
    {cls:'purple',col:'#8a3fe0',pitch:1.7,m:2,c:0,txt:'Фиолетовому: <b>2</b> зефирки',ask:'Мне две зефирки, пожалуйста!'},
    {cls:'red',col:'#d62a1e',pitch:1.05,m:3,c:1,txt:'Красному: <b>3</b> зефирки и <b>1</b> печенька',ask:'А мне три зефирки и одну печеньку!'},
    {cls:'blue',col:'#2f7fd6',pitch:.9,m:4,c:0,txt:'Синему: на <b>1</b> зефирку больше, чем Красному',ask:'А мне на одну зефирку больше, чем Красному! И без печенья.'},
    // зелёный любит щекотать: сколько раз пощекочет чёрного — столько зефирок
    {cls:'green',col:'#2f9e44',pitch:1.4,m:TK,c:0,tickle:TK,txt:'Зелёному: столько зефирок, сколько раз он пощекочет',ask:'Хи-хи! Я люблю щекотать! Сколько раз пощекочу — столько зефирок мне!'},
    {self:1,m:8,c:2,txt:'Мне: столько зефирок, сколько у паука лапок, и <b>2</b> печеньки',ask:'А мне — столько зефирок, сколько у меня лапок! И две печеньки!'}];
  const NUM=['ноль','одна','две','три','четыре','пять','шесть','семь','восемь','девять','десять'];
  // места для зефирок и печенья на поверхности шоколада
  const SLOT=[[24,30],[50,22],[76,30],[36,58],[64,58],[18,62],[82,62],[50,44],[30,12],[70,12],[50,74],[12,40]];
  let o=0, lock=true, G=null, tickling=false; const ml=$('r-ml');
  // зелёный подбегает и щекочет чёрного n раз — считаем «хи-хи»
  async function tickle(n){
    if(tickling||!G) return; tickling=true; const g=G; put(g,{x:s.width*.36,y:s.height*.86}); await wait(950); if(!alive()||g!==G){ tickling=false; return }
    for(let k=0;k<n;k++){ restart(g.btn,'jump'); restart(S2.btn,'shake'); say(S2,'<b>Хи-хи!</b>',520); [900,1200,1000].forEach((h,q)=>tone(h+k*40,.06,'square',q*.07,.02)); await wait(800); if(!alive()) return }
    put(g,{x:s.width*.86,y:s.height*.86}); await wait(900); tickling=false;
    if(alive()&&g===G) advChip(g,'Сколько раз я пощекотал? Столько зефирок!',2200,'#2f9e44') }
  const cnt=k=>ml.querySelectorAll(k==='m'?'i.m7':'i.c7').length;
  function relayout(){ [...ml.children].forEach((e,k)=>{ const [x,y]=SLOT[k%SLOT.length]; e.style.left=x+'%'; e.style.top=y+'%' }) }
  function order(){
    const O=ORDERS[o]; ml.innerHTML=''; $('r-num').innerHTML=O.txt; restart($('r-mug'),'pop'); G?.wrap.remove(); G=null;
    if(O.self){ talk2(S2,O.ask,2600) }
    else { G=makeWalker(O.cls+' small',{pitch:O.pitch,rate:1.15,who:O.cls,voice:1,label:''}); wearAll(G,['santa']); put(G,{x:s.width*.86,y:s.height*.86}); restart(G.btn,'jump');
      setTimeout(()=>alive()&&advChip(G,O.ask,2600,O.col),300);
      if(O.tickle){ setTimeout(()=>alive()&&tickle(O.tickle),2900); G.btn.addEventListener('click',()=>tickle(O.tickle)) }
      else G.btn.addEventListener('click',()=>advChip(G,O.ask,2600,O.col)) }
    setHint(o===0?'Положи зефирки и нажми «Подать». Лишнюю зефирку можно съесть — нажми на неё':'Собери заказ и нажми «Подать»'); lock=false }
  function add(kind){
    if(lock) return; const m=document.createElement('i'); m.className=kind==='m'?'m7':'c7'; if(kind==='c') m.textContent='🍪'; m.style.rotate=rand(-30,30)+'deg'; ml.appendChild(m); relayout();
    if(kind==='m'){ const n=cnt('m'); restart($('r-bag'),'squish'); tone(400+n*60,.1,'sine',0,.05,300); noise(.05,1200,600,.03); say(S2,`<b>${NUM[n]||n}!</b>`,700); speak(NUM[n]||String(n),S2.pitch,S2.rate,S2.who,S2.voice) }
    else { restart($('r-ck'),'squish'); tone(300,.08,'triangle',0,.05,250); noise(.08,2500,900,.04) }
  }
  $('r-bag').addEventListener('pointerdown',e=>{ e.preventDefault(); add('m') });
  $('r-ck').addEventListener('pointerdown',e=>{ e.preventDefault(); add('c') });
  // лишнее можно съесть: нажми на зефирку или печеньку в кружке
  ml.addEventListener('pointerdown',e=>{ const t=e.target.closest('i'); if(!t||lock) return; e.preventDefault(); e.stopPropagation();
    t.remove(); relayout(); sfx.chomp(1.2); restart(S2.btn,'jump'); say(S2,pick(['<b>Ням!</b>','<b>Вкусно!</b>','<b>Хрум!</b>']),600) });
  $('r-serve').addEventListener('click',async()=>{
    if(lock||tickling) return; const O=ORDERS[o], m=cnt('m'), c=cnt('c'), W=G||S2, col=O.col||'#222';
    if(m===O.m&&c===O.c){ lock=true; sfx.magic(); restart(W.btn,'jump'); const msg=pick(['Спасибо! Вкуснятина!','Ровно сколько надо!','Ура, шоколад!']); G?advChip(G,msg,1600,col):talk2(S2,msg,1600); add2(1,false);
      await wait(1900); if(!alive()) return; if(++o<ORDERS.length) order(); else party(); return }
    restart(W.btn,'shake'); tone(260,.15,'triangle',0,.04,200);
    const msg=m<O.m?'Маловато зефирок!':m>O.m?'Ой, многовато зефирок!':c<O.c?'А где печенье?':'Печенья не надо!';
    G?advChip(G,O.tickle&&m!==O.m?msg+' Нажми на меня — пощекочу ещё!':msg,1800,col):talk2(S2,msg+(O.self?' Посчитай мои лапки!':''),1800);
  });
  // финал: все гости вместе пьют шоколад
  async function party(){
    lock=true; G?.wrap.remove(); G=null; ['r-mug','r-bag','r-ck','r-num','r-serve'].forEach(id=>{ const e=$(id); if(e) e.style.display='none' });
    const C=[['purple',1.7,'#8a3fe0'],['red',1.05,'#d62a1e'],['blue',.9,'#2f7fd6'],['green',1.4,'#2f9e44']], X=[.3,.5,.7,.88], all=[];
    put(S2,{x:s.width*.12,y:s.height*.5}); all.push([S2,'#222']);
    C.forEach(([cls,pitch,col],k)=>{ const w=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(w,['santa']); put(w,{x:s.width*X[k],y:s.height*.5}); all.push([w,col]) });
    await wait(400); if(!alive()) return;
    // у каждого — маленькая чашка с паром
    const cups=all.map(([w])=>{ const c=document.createElement('div'); c.className='minicup7'; c.innerHTML=CUP7+'<i class="mc7"><b></b><b></b></i><div class="steam"><i></i><i></i><i></i></div>';
      c.style.left=parseFloat(w.wrap.style.left)+'px'; c.style.top=(parseFloat(w.wrap.style.top)+s.height*.17)+'px'; room.appendChild(c); return c });
    talk2(S2,'Ура! Все вместе пьём горячий шоколад!',2400); sfx.magic();
    const LINES=['Ммм!','Вкуснотища!','Горяченький!','Спасибо!','Ням!','Ммм, зефирки!'];
    for(let k=0;k<9&&alive();k++){ await wait(k?650:1200); if(!alive()) return; const q=k%all.length, [w,col]=all[(q*3+1)%all.length], cp=cups[all.findIndex(x=>x[0]===w)];
      restart(cp,'sip'); noise(.35,700,300,.05,.15,'lowpass',1); if(w!==S2) advChip(w,pick(LINES),900,col); else say(S2,'<b>'+pick(LINES)+'</b>',900) }
    await wait(900); if(alive()) add2(0) }
  talk2(S2,'Открываем кафе горячего шоколада! Слушай заказы!',2200);
  setTimeout(()=>alive()&&order(),2200);
};
