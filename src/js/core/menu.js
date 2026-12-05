
/* =====================================================================
   МЕНЮ И ЭПИЗОДЫ
   ===================================================================== */
let episode=0;   // что на экране: 0 — меню, 1 — эпизод 1, 2…9 — эпизоды на движке STORIES
// у эпизода 1 свой движок (js/ep1); он записывает сюда {start(), leave(), status()}
let EP1=null;
function showScreen(ep){
  if(ep!==episode&&!(ep===0&&menuMusicLater)) playMusic(ep);   // у меню тоже своя мелодия (после звезды — чуть позже)
  episode=ep; document.documentElement.dataset.ep=ep;   // CSS эпизода (css/epN.css) действует только при своём data-ep
  $('menu').hidden=ep!==0; $('stage').hidden=ep!==1; $('stage2').hidden=ep<2;
}
function showMenu(){
  stopSpeech();
  if(episode===1) EP1.leave();
  if(episode>=2) leave2();
  showScreen(0);
  $('m1s').textContent=EP1.status();
  for(const S of Object.values(STORIES)){
    const f=lsGet(S.store,0);
    $('m'+S.n+'s').textContent=S.status?S.status(f):f>=S.levels.length?'Пройден ✓':f>0?`Этап ${f+1} из ${S.levels.length}`:'Начать';
    S.onMenu?.();
  }
}
function startStory(n,at){
  EPS=STORIES[n]; EPX=EPS.levels; showScreen(n);
  let l=at??Math.max(0,lsGet(EPS.store,0)|0); if(l>=EPX.length) l=at==null?0:EPX.length-1;
  // календарь всегда открывается с ёлки: «последний день» общий для обычного и волшебного режима и мог бы оказаться закрытым
  if(EPS.hub&&at==null) l=0;
  enter2(l);
}
