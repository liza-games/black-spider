/* Конец эпизода: на весь экран — сияние с лучами «как в аниме» и милая пухлая звёздочка.
   Музыка эпизода стихает, сыплется звёздная пыль. Нажал — звезда рассыпается искрами, мягкий переход в меню,
   карточка эпизода подпрыгивает, и только потом начинается мелодия меню */
let endShown=false, menuMusicLater=false;
const CUTE_STAR=`<svg viewBox="0 0 160 160" aria-hidden="true"><defs>
  <radialGradient id="cs1" cx="42%" cy="34%"><stop offset="0" stop-color="#fffbd6"/><stop offset=".5" stop-color="#ffdf5c"/><stop offset="1" stop-color="#f6b928"/></radialGradient></defs>
  <path d="M80 18 L98 58 L141 62 L108 90 L118 133 L80 111 L42 133 L52 90 L19 62 L62 58 Z" fill="#e9a21c" stroke="#e9a21c" stroke-width="26" stroke-linejoin="round"/>
  <path d="M80 18 L98 58 L141 62 L108 90 L118 133 L80 111 L42 133 L52 90 L19 62 L62 58 Z" fill="url(#cs1)" stroke="url(#cs1)" stroke-width="18" stroke-linejoin="round"/>
  <ellipse cx="62" cy="46" rx="12" ry="6" fill="#fff" opacity=".55" transform="rotate(-30 62 46)"/>
  <ellipse cx="60" cy="96" rx="9" ry="5.5" fill="#ff8fb0" opacity=".65"/><ellipse cx="100" cy="96" rx="9" ry="5.5" fill="#ff8fb0" opacity=".65"/>
  <g class="ceyes"><ellipse cx="66" cy="80" rx="7" ry="9" fill="#3a2410"/><ellipse cx="94" cy="80" rx="7" ry="9" fill="#3a2410"/>
  <circle cx="68.5" cy="76" r="2.8" fill="#fff"/><circle cx="96.5" cy="76" r="2.8" fill="#fff"/></g>
  <path d="M72 96 Q80 104 88 96" stroke="#3a2410" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
function stardust(dur=1.6,vol=.03){   // звёздная пыль: тихие высокие «динь» сыплются сверху вниз
  const sc=[1568,1760,2093,2349,2637,3136,3520]; const n=Math.round(dur*14);
  for(let i=0;i<n;i++){ const f=sc[Math.floor(Math.random()*sc.length)]*(1-i/n*.25); tone(f,.18,'sine',i*dur/n+Math.random()*.05,vol*(1-i/n*.6),f*.98) }
}
function showEndStar(){
  if(endShown) return; endShown=true;
  // ждём, пока паук договорит последнюю фразу (но не дольше 6 секунд)
  const t0=performance.now(), sid=episode;
  (function wait(){ if(!endShown||episode!==sid) return; const el=performance.now()-t0;
    if((el>2200&&!speaking)||el>6000) reallyShowEndStar(); else setTimeout(wait,200) })();
}
// эпичный аккорд при переходе в меню: быстрый взлёт, торжественный аккорд, удар литавры и блеск
function epicSting(){
  [392,523.25,659.25,783.99].forEach((f,i)=>{ tone(f,.16,'triangle',i*.07,.06); tone(f*2,.1,'sine',i*.07,.02) });
  const t=.32; [523.25,659.25,783.99,1046.5].forEach(f=>{ tone(f,1.5,'triangle',t,.045); tone(f*1.005,1.5,'sine',t,.03) });
  tone(130.8,.9,'sine',t,.14,65); noise(.5,300,120,.09,t,'lowpass',.8);          // «бум» литавры
  noise(1.4,5000,9000,.03,t,'highpass',.6); stardust(1.6,.025);                   // блеск сверху
}
// «Та-дааа!»: короткое «та» и долгий яркий мажорный аккорд с тарелкой и звёздной пылью
function taDa(){
  if(!soundOn) return;
  [392,523.25].forEach(f=>{ tone(f,.13,'square',0,.035); tone(f,.13,'triangle',0,.05) });            // «та»
  const t=.2;
  [[523.25,.05],[659.25,.045],[783.99,.045],[1046.5,.04]].forEach(([f,v])=>{                          // «дааа»
    tone(f,1.8,'triangle',t,v); tone(f*1.004,1.8,'square',t,v*.25); tone(f*2,1.2,'sine',t,v*.3) });
  tone(130.8,1,'sine',t,.12,98); noise(1.6,6000,10000,.05,t,'highpass',.4);                           // бас и тарелка
  setTimeout(()=>stardust(1.6,.022),700);
}
function reallyShowEndStar(){
  stopMusic(); taDa();
  const o=document.createElement('div'); o.className='endfx'; o.innerHTML=`<div class="erays"></div><div class="eglow"></div>
    ${Array.from({length:14},()=>`<i class="espark" style="left:${rand(6,94)}%;top:${rand(8,92)}%;animation-delay:${rand(0,2).toFixed(2)}s;--sz:${rand(10,22).toFixed(0)}px"></i>`).join('')}
    <button class="estar" aria-label="Забрать звезду и вернуться в меню">${CUTE_STAR}</button><div class="ecap">Забери звезду!</div>`;
  document.body.appendChild(o);
  const star=o.querySelector('.estar');
  o.onclick=e=>{   // нажать можно на звезду или в любое место экрана
    e.stopPropagation(); if(o.classList.contains('taken')) return; o.classList.add('taken');
    const r=star.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
    burst(x,y,90,12,['#ffe27a','#fff6c0','#ffd23a','#ffffff','#ffb3d0']); ringFx(x,y,'#ffd23a');
    [783.99,1046.5,1318.5].forEach((f,i)=>tone(f,.35,'sine',i*.05,.035));
    const ep=episode;
    setTimeout(()=>{ o.classList.add('out'); epicSting() },550);
    setTimeout(()=>{ menuMusicLater=true; showMenu(); o.remove(); celebrateCard(ep);
      setTimeout(()=>{ menuMusicLater=false; if(episode===0&&!musTrack) playMusic(0) },2200) },1150);
  };
}
function celebrateCard(ep){
  const c=$('m'+ep); if(!c) return; try{c.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
  setTimeout(()=>{ restart(c,'justdone'); const r=c.getBoundingClientRect(); burst(r.left+r.width*.25,r.top+r.height/2,40,8); sfx.love(); setTimeout(()=>c.classList.remove('justdone'),2600) },600);
}

requestAnimationFrame(frame);
