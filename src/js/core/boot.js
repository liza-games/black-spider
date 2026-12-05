const $=id=>document.getElementById(id);
// язык: 'ru' или 'en'. Английская версия собирается из этого же файла (build.py + src/i18n/en.json),
// поэтому здесь от языка зависят только голос, склонения и ключи сохранений
const LANG=window.SPIDER_LANG==='en'?'en':'ru';
$('langcur').textContent=LANG.toUpperCase();
$('langbtn').onclick=e=>{ e.stopPropagation(); const l=$('langlist'); l.hidden=!l.hidden; $('langbtn').setAttribute('aria-expanded',String(!l.hidden)) };
addEventListener('click',e=>{ if(!e.target.closest('.langdd')){ $('langlist').hidden=true; $('langbtn').setAttribute('aria-expanded','false') } });
document.querySelectorAll('.langlist button').forEach(b=>{
  b.classList.toggle('on',b.dataset.lang===LANG);
  b.onclick=()=>{ if(b.dataset.lang===LANG) return; try{localStorage.setItem('spider-lang',b.dataset.lang)}catch(e){} try{speechSynthesis.cancel()}catch(e){} location.reload() };
});
const stage=$('stage'), threads=$('threads');
const rect=()=>stage.getBoundingClientRect();
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rand=(a,b)=>a+Math.random()*(b-a);
const TAU=Math.PI*2;
let soundOn=true, ac;

/* ================= нажатия не выделяют текст и не открывают меню ================= */
document.addEventListener('selectstart',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
