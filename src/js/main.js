/* ---- старт ---- */
// кнопки меню — здесь, когда все эпизоды уже записались в STORIES
$('m1').addEventListener('click',()=>{unlockAudio();EP1.start()});
for(const n in STORIES) $('m'+n).addEventListener('click',()=>{unlockAudio();startStory(+n,STORIES[n].hub?0:undefined)});   // календарь — всегда с ёлки
$('menuBtn').addEventListener('click',showMenu);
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

