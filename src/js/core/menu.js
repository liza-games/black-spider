
/* =====================================================================
   МЕНЮ И ЭПИЗОДЫ
   ===================================================================== */
let episode=0;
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
  const a=lsGet('spider-level',0);
  $('m1s').textContent=a>=LEVELS.length?'Пройден ✓':a>0?`Этап ${a+1} из ${LEVELS.length}`:'Начать';
  for(const S of Object.values(STORIES)){
    const f=lsGet(S.store,0);
    $('m'+S.n+'s').textContent=S.status?S.status(f):f>=S.levels.length?'Пройден ✓':f>0?`Этап ${f+1} из ${S.levels.length}`:'Начать';
    S.onMenu?.();
  }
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
