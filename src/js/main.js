/* ---- старт ---- */
// кнопки меню — здесь, когда все эпизоды уже записались в STORIES
$('m1').addEventListener('click',()=>{unlockAudio();EP1.start()});
for(const n in STORIES) $('m'+n).addEventListener('click',()=>{unlockAudio();startStory(+n,STORIES[n].hub?0:undefined)});   // календарь — всегда с ёлки
$('menuBtn').addEventListener('click',showMenu);
// «Сначала»: этап эпизода с первого (эпизод может что-то обнулить сам — onRestart)
$('restart').addEventListener('click',()=>{ if(episode===1){ EP1.restart(); return } STORIES[episode]?.onRestart?.(); enter2(0) });
// конец эпизода: звезда улетает с салютом, потом сами возвращаемся в меню, и карточка эпизода радостно подпрыгивает
$('replay').addEventListener('click',()=>{
  const b=$('replay'); if(b.classList.contains('taken')) return; b.classList.add('taken');
  const r=b.querySelector('svg').getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,70,10); ringFx(r.left+r.width/2,r.top+r.height/2,'#ffd23a'); sfx.magic();
  const ep=episode; setTimeout(()=>{ b.classList.remove('taken'); showMenu(); celebrateCard(ep) },1050);
});
const hot=window.claude?.hot?.data;
if(hot?.episode===1) EP1.start();
else if(STORIES[hot?.episode]) startStory(hot.episode,hot.l2|0);
else{
  showMenu();
  // при запуске меню «спит»: чёрный экран со щёлочкой глаза. Нажатие открывает глаза и включает музыку.
  // При перезагрузке после смены языка — сразу открыто
  let awake=false; try{awake=sessionStorage.getItem('spider-awake')==='1'}catch(e){}
  if(!awake){
    const w=$('wake'); w.hidden=false; document.body.classList.add('sleepy');
    const open=()=>{ if(w.classList.contains('open')) return; unlockAudio(); w.classList.add('open'); document.body.classList.remove('sleepy'); wakeSound(); setTimeout(()=>{ if(episode===0&&!musTrack) playMusic(0) },2900);   // мелодия меню — когда аккорд пробуждения отзвучал
      try{sessionStorage.setItem('spider-awake','1')}catch(e){} setTimeout(()=>w.remove(),2000) };
    w.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open()}); w.addEventListener('pointerdown',e=>e.preventDefault()); w.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')open()});
  }
}

