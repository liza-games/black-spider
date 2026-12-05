
/* =====================================================================
   МЕНЮ И ЭПИЗОДЫ
   ===================================================================== */
let episode=0;
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:+v}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function showScreen(ep){
  if(ep!==episode&&!(ep===0&&menuMusicLater)) playMusic(ep);   // у меню тоже своя мелодия (после звезды — чуть позже)
  episode=ep;
  $('menu').hidden=ep!==0; $('stage').hidden=ep!==1; $('stage2').hidden=ep<2;
}
function showMenu(){
  stopSpeech();
  if(episode===1){resetAll();spawnOn=false}
  if(episode>=2) leave2();
  showScreen(0);
  const a=lsGet('spider-level',0), b=lsGet('spider-ep2',0), c=lsGet('spider-ep3',0);
  $('m1s').textContent=a>=LEVELS.length?'Пройден ✓':a>0?`Этап ${a+1} из ${LEVELS.length}`:'Начать';
  $('m2s').textContent=b>=EP2.length?'Пройден ✓':b>0?`Этап ${b+1} из ${EP2.length}`:'Начать';
  $('m3s').textContent=c>=EP3.length?'Пройден ✓':c>0?`Этап ${c+1} из ${EP3.length}`:'Начать';
  const f6=lsGet('spider-ep6',0), st6=lsGet('spider-ep6-stars',-1);
  $('m6s').textContent=f6>=EP6.length?`Пройден ✓${st6>=0?` · ⭐ ${st6}`:''}`:f6>0?`Этап ${f6+1} из ${EP6.length}`:'Начать';
  const f7=lsGet('spider-ep7',0), bank7=lsGet('spider-ep7-bank',0);
  $('m7s').textContent=(f7>=EP7.length?'Пройден ✓ 🏆':f7>0?({shop:'Магазин',cup7:'Кубок',run7d:'Финал',spr7:'Спринт',sling7:'Рогатка',climb7:'Лазание'}[EP7[f7].key.startsWith('shop')?'shop':EP7[f7].key]||''):'Начать')+(bank7>0?` · 🐷 ${bank7} £`:'');
  $('m8s').textContent=advStatus();
  { const f9=lsGet('spider-ep9',0); $('m9s').textContent=f9>=EP9.length?'Пройден ✓':f9>0?`Этап ${f9+1} из ${EP9.length}`:'Начать' }
  // сезонный эпизод: с середины ноября до Рождества (и в волшебном режиме) — первым в меню, с лентой; иначе — в конце
  { const c=$('m8'), box=c.parentElement, on=advSeason();
    c.classList.toggle('season',on); c.dataset.rib='❄ Только в декабре ❄'; if(on){ if(box.firstElementChild!==c) box.prepend(c) } else if(box.lastElementChild!==c) box.append(c) }
  const e=lsGet('spider-ep5',0), best=lsGet('spider-quiz-best-pct',-1);
  $('m5s').textContent=e>=EP5.length?`Пройден ✓${best>=0?` · лучший результат ${best}%`:''}`:e===2?`Квиз${best>=0?` · лучший результат ${best}%`:''}`:e>0?'Глава 2 из 2':'Начать';
  const d=lsGet('spider-ep4',0), b4=lsGet('spider-ep4-best',-1); $('m4s').textContent=d>=EP4.length?`Прочитана ✓${b4>=0?` · ⭐ ${b4} из 18`:''}`:d>0?`Глава ${Math.min(d+1,3)} из 3`:'Начать';
}
function startEp1(){
  showScreen(1);
  $('steps').innerHTML=LEVELS.map(()=>'<i></i>').join('');
  resetAll();
  const sv=Math.max(0,lsGet('spider-level',0)|0); enterLevel(sv>=LEVELS.length?0:sv);   // пройденный эпизод из меню начинается сначала
}
function startStory(n,at){
  EPS=STORIES[n]; EPX=EPS.levels; showScreen(n);
  let l=at??Math.max(0,lsGet(EPS.store,0)|0); if(l>=EPX.length) l=at==null?0:EPX.length-1;
  // календарь всегда открывается с ёлки: «последний день» общий для обычного и волшебного режима и мог бы оказаться закрытым
  if(EPS.hub&&at==null) l=0;
  enter2(l);
}
$('m1').addEventListener('click',()=>{unlockAudio();startEp1()});
$('m2').addEventListener('click',()=>{unlockAudio();startStory(2)});
$('m3').addEventListener('click',()=>{unlockAudio();startStory(3)});
$('m4').addEventListener('click',()=>{unlockAudio();startStory(4)});
$('m5').addEventListener('click',()=>{unlockAudio();startStory(5)});
$('m6').addEventListener('click',()=>{unlockAudio();startStory(6)});
$('m7').addEventListener('click',()=>{unlockAudio();startStory(7)});
$('m8').addEventListener('click',()=>{unlockAudio();startStory(8,0)});
$('m9').addEventListener('click',()=>{unlockAudio();startStory(9)});
$('menuBtn').addEventListener('click',showMenu);

