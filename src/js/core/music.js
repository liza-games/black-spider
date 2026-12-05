/* ================= фоновая музыка =================
   Короткие мелодии-петли, сыгранные синтезатором (без файлов). Восьмые ноты, MIDI-номера, 0 — пауза */
const MUSIC={
  9:{bpm:120,wave:'triangle',vol:.028,   // ёлка: «Deck the Halls» (народная)
     mel:[79,0,0,77,76,0,74,0, 72,0,74,0,76,0,72,0, 74,76,77,74,76,0,0,74, 72,0,71,0,72,0,0,0],
     bass:[48,0,55,0,48,0,55,0, 53,0,57,0,48,0,55,0, 50,0,57,0,48,0,55,0, 43,0,50,0,48,0,0,0]},
  0:{bpm:108,wave:'triangle',vol:.03,   // главное меню: тема чёрного паука, вприпрыжку
     mel:[67,0,72,0,76,74,72,0, 69,0,72,0,77,76,74,0, 71,0,74,0,79,77,76,74, 72,0,76,0,72,0,0,0,
          67,0,72,0,76,74,72,0, 69,0,72,0,77,76,74,0, 79,0,77,76,74,0,71,0, 72,0,0,0,0,0,0,0],
     bass:[48,0,55,0,52,0,55,0, 53,0,57,0,53,0,57,0, 55,0,59,0,55,0,59,0, 48,0,55,0,48,0,0,0]},
  1:{bpm:120,wave:'triangle',vol:.032,
     mel:[72,0,76,0,79,0,76,0, 74,0,77,0,81,0,77,0, 76,0,79,0,84,0,79,0, 77,76,74,0,72,0,0,0],
     bass:[48,0,0,0,55,0,0,0, 50,0,0,0,57,0,0,0, 52,0,0,0,55,0,0,0, 53,0,0,0,48,0,0,0]},
  2:{bpm:84,wave:'sine',vol:.03,
     mel:[76,0,79,0,76,0, 74,0,72,0,74,0, 76,0,74,0,72,0, 67,0,0,0,0,0],
     bass:[48,0,55,0,52,0, 43,0,50,0,55,0, 45,0,52,0,57,0, 48,0,55,0,52,0]},
  3:{bpm:96,wave:'sine',vol:.026,
     mel:[69,72,76,72,69,72,76,72, 65,69,72,69,65,69,72,69, 67,72,76,72,67,72,76,72, 67,71,74,71,67,71,74,71],
     bass:[45,0,0,0,0,0,0,0, 41,0,0,0,0,0,0,0, 48,0,0,0,0,0,0,0, 43,0,0,0,0,0,0,0]},
  4:{bpm:70,wave:'sine',vol:.022,
     mel:[84,0,0,88,0,0,91,0,0,88,0,0, 86,0,0,89,0,0,93,0,0,89,0,0, 84,0,0,88,0,0,91,0,0,96,0,0, 91,0,0,88,0,0,86,0,0,84,0,0],
     bass:[60,0,0,0,0,0,0,0,0,0,0,0, 62,0,0,0,0,0,0,0,0,0,0,0, 64,0,0,0,0,0,0,0,0,0,0,0, 55,0,0,0,0,0,0,0,0,0,0,0]},
  5:{bpm:104,wave:'triangle',vol:.026,
     mel:[81,0,79,0,76,0,79,0, 81,0,84,0,81,0,0,0, 79,0,76,0,74,0,76,0, 79,0,76,0,74,0,72,0],
     bass:[57,0,0,0,0,0,0,0, 53,0,0,0,0,0,0,0, 55,0,0,0,0,0,0,0, 48,0,0,0,0,0,0,0]},
  6:{bpm:126,wave:'triangle',vol:.028,
     mel:[77,0,81,77,0,81,84,0, 82,0,79,0,76,0,0,0, 74,0,77,74,0,77,81,0, 79,0,76,0,77,0,0,0],
     bass:[41,0,53,0,41,0,53,0, 43,0,55,0,48,0,55,0, 46,0,58,0,46,0,58,0, 48,0,55,0,41,0,0,0]},
  7:{bpm:140,wave:'triangle',vol:.03,
     mel:[67,0,71,74,79,0,74,0, 76,0,72,0,76,79,84,0, 83,0,79,0,76,0,74,0, 71,74,79,0,79,0,0,0],
     bass:[43,43,0,43,50,0,50,0, 48,48,0,48,52,0,52,0, 47,47,0,47,50,0,50,0, 43,0,50,0,43,0,0,0]},
  8:{bpm:132,wave:'triangle',vol:.028,   // адвент-календарь: «Jingle Bells»
     mel:[76,0,76,0,76,0,0,0, 76,0,76,0,76,0,0,0, 76,0,79,0,72,0,0,74, 76,0,0,0,0,0,0,0,
          77,0,77,0,77,0,0,77, 77,0,76,0,76,0,76,76, 76,0,74,0,74,0,76,0, 74,0,0,0,79,0,0,0,
          76,0,76,0,76,0,0,0, 76,0,76,0,76,0,0,0, 76,0,79,0,72,0,0,74, 76,0,0,0,0,0,0,0,
          77,0,77,0,77,0,0,77, 77,0,76,0,76,0,76,76, 79,0,79,0,77,0,74,0, 72,0,0,0,0,0,0,0],
     bass:[48,0,55,0,48,0,55,0, 48,0,55,0,48,0,55,0, 48,0,55,0,48,0,55,0, 48,0,55,0,48,0,55,0,
           53,0,57,0,53,0,57,0, 48,0,55,0,48,0,55,0, 50,0,55,0,50,0,55,0, 43,0,50,0,43,0,50,0,
           48,0,55,0,48,0,55,0, 48,0,55,0,48,0,55,0, 48,0,55,0,48,0,55,0, 48,0,55,0,48,0,55,0,
           53,0,57,0,53,0,57,0, 48,0,55,0,48,0,55,0, 43,0,50,0,43,0,50,0, 48,0,55,0,48,0,0,0]}
};
let musicOn=(()=>{try{return localStorage.getItem('spider-music')!=='off'}catch(e){return true}})();
let musBus=null, musTimer=0, musTrack=null, musStep=0, musNext=0;
const midi=m=>440*Math.pow(2,(m-69)/12);
function musNote(f,t,dur,type,vol){
  const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=f;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.015); g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  o.connect(g).connect(musBus); o.start(t); o.stop(t+dur+.05);
}
function musicTick(){
  if(!musTrack||!ac) return; const T=musTrack, step=60/T.bpm/2;
  if(musNext<ac.currentTime-.5) musNext=ac.currentTime+.05;   // вкладку прятали — не догоняем пропущенное
  while(musNext<ac.currentTime+.3){
    const i=musStep%T.mel.length, m=T.mel[i], b=T.bass[i%T.bass.length];
    if(m) musNote(midi(m),musNext,step*1.7,T.wave,T.vol);
    if(b) musNote(midi(b),musNext,step*1.9,'sine',T.vol*1.25);
    musNext+=step; musStep++;
  }
}
function playMusic(ep){
  stopMusic(); if(!musicOn||!soundOn||!MUSIC[ep]) return;
  try{ bus(); if(!musBus){ musBus=ac.createGain(); musBus.gain.value=1; musBus.connect(sfxBus.comp) } }catch(e){return}
  musBus.gain.cancelScheduledValues(ac.currentTime); musBus.gain.value=1;
  musTrack=MUSIC[ep]; musStep=0; musNext=ac.currentTime+.15; musTimer=setInterval(musicTick,90);
}
function stopMusic(){ clearInterval(musTimer); musTrack=null }
// в музыкальных играх (гирлянда-повторялка, колокольчики) фоновая мелодия плавно затихает, чтобы не мешать слушать
function musicQuiet(on){ if(!musBus||!ac) return; const g=musBus.gain, t=ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(on?0:1,t+(on?.6:1)) }
function musicBtn(){ const b=$('music'); b.textContent=musicOn?'🎵':'🎵̸'; b.setAttribute('aria-pressed',musicOn); b.classList.toggle('off',!musicOn) }
$('music').addEventListener('click',()=>{ musicOn=!musicOn; try{localStorage.setItem('spider-music',musicOn?'on':'off')}catch(e){} musicBtn(); musicOn?playMusic(episode):stopMusic() });
musicBtn();

