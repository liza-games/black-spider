
/* ================= звук ================= */
/* Речь идёт по очереди: фраза не обрывает другую. У каждого паука в очереди
   не больше одной ждущей фразы, а устаревшие (старше 3 с) пропускаются. */
const sq=[]; let speaking=false, spId=0, spTimer=0;
function speak(text,pitch=.4,rate=1,who='B',voiceIdx=0,hooks=null){
  if(!soundOn||!('speechSynthesis' in window)) return;
  for(let i=sq.length-1;i>=0;i--) if(sq[i].who===who) sq.splice(i,1);
  // вслух: без кавычек и тире, иначе некоторые голоса произносят сами знаки («бэкслэш»)
  // повторы через дефис («хи-хи-хи», «ха-ха», «динь-динь») голос читает странно («хи одиннадцатый…»):
  // смех пишем слитно («хихихи»), остальные повторы — через запятую
  text=text.replace(/(^|[^а-яё])([а-яё]{1,5})((?:-\2)+)(?![а-яё])/gi,(m,b,w,r)=>{ const p=[w,...r.slice(1).split('-')]; return b+(/^х[иаеоу]$/i.test(w)?p.join(''):p.join(', ')) });
  text=text.replace(/[«»„“”"\\]/g,'').replace(/\s+[—–]\s+/g,', ').replace(/,\s*,/g,',').replace(/([!?.…]),/g,'$1').trim();
  sq.push({text,pitch,rate,who,voiceIdx,hooks,t:performance.now()});
  if(!speaking) nextSpeech();
}
function nextSpeech(){
  clearTimeout(spTimer);
  let it; while((it=sq.shift())&&performance.now()-it.t>3000);
  if(!it){speaking=false;return}
  speaking=true; const id=++spId, done=()=>{ it.hooks&&it.hooks.end&&it.hooks.end(); if(id===spId)nextSpeech() };
  const u=new SpeechSynthesisUtterance(it.text);
  u.lang=LANG==='en'?'en-GB':'ru-RU'; u.pitch=pitchFor(it.pitch); u.rate=it.rate;
  // Говорим только русским голосом. Если на устройстве его нет, лучше молчать:
  // иначе телефон читает русский текст словацким, японским или китайским голосом.
  const all=speechSynthesis.getVoices(), ru=ruVoices(all);
  // список голосов на компьютере (Chrome, Edge) приходит не сразу: пока он пустой, не говорим голосом по умолчанию
  // (обычно английским — он читает русский текст тарабарщиной), а ждём; через ~2 секунды пропускаем реплику
  if(!all.length){ it.tries=(it.tries||0)+1; if(it.tries<8){ sq.unshift(it); it.t=performance.now(); spTimer=setTimeout(nextSpeech,250); return } speaking=false; return }
  if(!ru.length){noRuVoice(true);speaking=false;sq.length=0;return}
  {const v=it.voiceIdx==='male'?maleVoice(ru):ru[Math.min(it.voiceIdx,ru.length-1)];u.voice=v;u.lang=v.lang.replace('_','-');noRuVoice(false)}
  u.onend=done; u.onerror=done; if(it.hooks&&it.hooks.start) u.onstart=it.hooks.start;
  spTimer=setTimeout(done,1200+it.text.length*120); // на случай, если onend не придёт
  speechSynthesis.resume();
  speechSynthesis.speak(u);
}
// английские голоса телефона и так низкие (например, Daniel), поэтому в английской версии все герои звучат выше
const pitchFor=p=>LANG==='en'?Math.min(2,p+.9):p;
function ruVoices(all){   // голоса нужного языка (название историческое: сначала был только русский)
  const re=LANG==='en'?/^en([-_]|$)/i:/^ru([-_]|$)/i, main=LANG==='en'?/en[-_]GB/i:/ru[-_]RU/i;
  const ru=all.filter(v=>re.test(v.lang||''));
  // сначала голоса самого устройства и основной вариант языка (ru-RU / en-GB): они надёжнее сетевых
  return ru.sort((a,b)=>(b.localService-a.localService)||(main.test(b.lang)-main.test(a.lang)));
}
// мужской русский голос для папы: Юрий (iPhone/Mac), Павел/Дмитрий (Windows/Edge), Максим; иначе — не тот, которым говорит паук
const MALE_RE=/yuri|юрий|pavel|павел|dmitr|дмитр|maxim|максим|daniel|arthur|oliver|george|rishi|fred|aaron|gordon|thomas|ryan|guy|male|мужск/i;
function maleVoice(ru){return ru.find(v=>MALE_RE.test(v.name)&&!/female|женск/i.test(v.name))||ru[ru.length-1]}
// проверка голоса из меню: говорит фразу и пишет, каким голосом и что пошло не так
$('vtest').onclick=()=>{
  const info=$('vinfo'), show=t=>{info.textContent=t};
  // ссылка «Как добавить голос?» появляется только после проверки голоса; если голоса нет — сразу раскрыта
  { const h=$('vhelp'), all0=('speechSynthesis' in window)?speechSynthesis.getVoices():[]; h.hidden=false; if(all0.length&&!ruVoices(all0).length) h.open=true }
  if(!('speechSynthesis' in window)){show('Этот браузер не умеет говорить вслух.');return}
  if(!soundOn){show('Звук выключен — включи его кнопкой «Звук» внизу.');return}
  const all=speechSynthesis.getVoices(), ru=ruVoices(all), v=ru[0];
  speechSynthesis.cancel(); speaking=false; sq.length=0;
  const u=new SpeechSynthesisUtterance('Привет! Я чёрный паук!'); u.lang=LANG==='en'?'en-GB':'ru-RU'; u.pitch=pitchFor(.4);
  if(v){u.voice=v; u.lang=v.lang.replace('_','-')}
  const base=v?`Голос: ${v.name} (${v.lang}).`:all.length?'На устройстве нет голоса для этого языка.':'Список голосов пока пуст — нажми ещё раз.';
  show(base+' Говорю…');
  u.onstart=()=>show(base+' Говорю…');
  u.onend=()=>show(base+' Если ничего не было слышно, проверь громкость и беззвучный режим телефона.');
  u.onerror=e=>show(base+' Ошибка: '+(e.error||'неизвестная'));
  speechSynthesis.resume(); speechSynthesis.speak(u);
};
function noRuVoice(on){const n=$('vnote'); if(n) n.hidden=!on}
// инструкция, как поставить голос: под то устройство, на котором открыта игра (остальные — ниже, на всякий случай)
(function(){
  const ua=navigator.userAgent||'', touchMac=/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
  const os=/iPhone|iPad|iPod/.test(ua)||touchMac?'ios':/Android/.test(ua)?'android':/Mac/.test(ua)?'mac':/Windows/.test(ua)?'win':'other';
  const T={
    ios:'<b>iPhone / iPad:</b> Настройки → Основные → пункт про чтение и речь (по-английски Read &amp; Speak) → Голоса → Русский → скачай «Милена» или «Юрий». В iOS до 26-й: Настройки → Универсальный доступ → Устный контент → Голоса. Потом закрой и снова открой игру.',
    mac:'<b>Mac:</b> Системные настройки → Универсальный доступ → Устный контент → Системный голос → Управлять голосами… → Русский → отметь «Милена» или «Юрий». Потом перезапусти браузер.',
    win:'<b>Windows:</b> Параметры → Время и язык → Речь → Управление голосами → Добавить голоса → Русский. Потом перезапусти браузер. Проще всего открыть игру в Microsoft Edge: там русские голоса уже есть.',
    android:'<b>Android:</b> Настройки → Специальные возможности (или Система → Язык и ввод) → Синтез речи → Google → Установка голосовых данных → Русский. Потом закрой и снова открой игру.',
    other:'<b>Chrome на компьютере:</b> при включённом интернете в нём есть голос «Google русский» — открой игру в Chrome или Edge.'
  };
  const order=[os,...['ios','mac','win','android','other'].filter(k=>k!==os)];
  const box=$('vhelpt'); if(box) box.innerHTML=order.map((k,i)=>`<li${i?' class="other"':''}>${T[k]}</li>`).join('');
})();
function checkVoices(){const all=speechSynthesis.getVoices(); if(all.length) noRuVoice(!ruVoices(all).length)}
if('speechSynthesis' in window){
  checkVoices(); setTimeout(checkVoices,1500);
  try{speechSynthesis.addEventListener('voiceschanged',checkVoices)}catch(e){speechSynthesis.onvoiceschanged=checkVoices}
}
function stopSpeech(){sq.length=0;spId++;speaking=false;clearTimeout(spTimer);if('speechSynthesis' in window)speechSynthesis.cancel()}
/* iOS разрешает голос и звук только после настоящего касания (touchend/click).
   Тапы теперь ловятся через pointerdown, поэтому «разблокируем» речь отдельно. */
let unlocked=false;
function unlockAudio(){
  try{ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state!=='running') ac.resume()}catch(e){}
  const wk=document.getElementById('wake'); if(!musTrack&&episode===0&&!unlocked&&(!wk||wk.hidden)) setTimeout(()=>{ if(!musTrack&&episode===0) playMusic(0) },0);   // если экрана с глазом нет (после смены языка)   // музыка меню — с первого касания (раньше браузер не даёт звук)
  if(unlocked||!('speechSynthesis' in window)) return;
  unlocked=true;
  const u=new SpeechSynthesisUtterance(' '); u.volume=0; u.lang=LANG==='en'?'en-GB':'ru-RU';
  speechSynthesis.speak(u);
}
['touchend','click','keydown'].forEach(t=>addEventListener(t,unlockAudio,{capture:true}));
// все звуки идут через общую шину с компрессором: громкие места не хрипят, тихие слышно
