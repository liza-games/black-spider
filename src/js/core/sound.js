let sfxBus=null, noiseBuf=null;
function bus(){
  ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  if(!sfxBus){ const c=ac.createDynamicsCompressor(); c.threshold.value=-18; c.ratio.value=4; c.connect(ac.destination);
    sfxBus=ac.createGain(); sfxBus.gain.value=1.25; sfxBus.connect(c); sfxBus.comp=c }
  return sfxBus;
}
function tone(f,dur,type='triangle',delay=0,vol=.07,f2){
  if(!soundOn) return;
  try{
    const out=bus();
    const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
    o.type=type;o.frequency.setValueAtTime(f,t);
    if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+dur+.05);
    o.connect(g).connect(out);o.start(t);o.stop(t+dur+.06);
  }catch(e){}
}
// шум через фильтр: хруст, всплеск, шорох, свист ветра
function noise(dur,f1,f2,vol=.08,delay=0,type='bandpass',q=1.2){
  if(!soundOn) return;
  try{
    const out=bus();
    if(!noiseBuf){ noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1 }
    const src=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(), t=ac.currentTime+delay;
    src.buffer=noiseBuf; src.loop=true; f.type=type; f.Q.value=q;
    f.frequency.setValueAtTime(f1,t); if(f2) f.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.004); g.gain.exponentialRampToValueAtTime(.001,t+dur);
    src.connect(f).connect(g).connect(out); src.start(t,Math.random()*.5); src.stop(t+dur+.05);
  }catch(e){}
}
const sfx={
  jump:()=>{tone(180,.15,'square',0,.05,520);noise(.12,800,2400,.03,0,'bandpass',.8)},
  chomp:(k=1)=>{noise(.05,2600*k,900,.11,0);noise(.05,2200*k,700,.09,.09);tone(150*k,.08,'sine',0,.09,60);tone(130*k,.07,'sine',.09,.07,55)},   // хрум-хрум
  tick:n=>{tone(520+n*70,.09,'sine',0,.07);tone((520+n*70)*2,.05,'sine',0,.02)},
  yuck:()=>{tone(170,.35,'sawtooth',0,.05,70);tone(176,.35,'sawtooth',0,.04,74);noise(.25,600,200,.04,0,'lowpass',.7)},
  laugh:()=>[0,.14,.28,.42].forEach((d,i)=>tone(700-i*60,.09,'triangle',d,.07,500-i*60)),
  snore:()=>{tone(90,.4,'sine',0,.08,60);noise(.4,300,150,.03,0,'lowpass',.7)},
  fanfare:()=>{[523,659,784,1047].forEach((f,i)=>{tone(f,.22,'triangle',i*.1,.08);tone(f*2,.12,'sine',i*.1,.02)});
    [1047,1319,1568].forEach(f=>tone(f,.7,'sine',.44,.035));noise(.6,6000,9000,.02,.44,'highpass',.5)},
  whoosh:()=>noise(.32,500,3200,.07,0,'bandpass',1.4),
  click:()=>{tone(1200,.025,'square',0,.025,700);noise(.02,4000,2000,.03)},
  flush:()=>{noise(1.2,1800,250,.09,0,'lowpass',1);tone(400,1,'sine',.1,.03,120)},
  water:()=>{noise(.35,1600,500,.07,0,'lowpass',.8);for(let i=0;i<7;i++)tone(rand(700,1500),.06,'sine',.05+i*.07,.025,rand(1600,2400))},
  boing:()=>{tone(140,.25,'sine',0,.1,620);tone(620,.3,'sine',.25,.07,300)},
  magic:()=>[660,880,990,1320,1760].forEach((f,i)=>{tone(f,.22,'sine',i*.07,.045);tone(f*1.5,.12,'sine',i*.07+.02,.012)}),
  page:()=>{noise(.18,1500,4000,.05,0,'bandpass',.7);tone(1500,.1,'triangle',0,.015,500)},
  door:()=>{tone(220,.3,'sawtooth',0,.025,160);noise(.25,400,200,.04,0,'lowpass',1)},
  love:()=>[523,659,784].forEach((f,i)=>tone(f,.4,'sine',i*.12,.05)),
  lullaby:()=>[659,587,523,587,659,659,659].forEach((f,i)=>tone(f,.45,'sine',i*.42,.05)),
  poison:()=>{noise(.35,3000,600,.08,0,'bandpass',1);[0,.18,.36].forEach((d,i)=>tone(260-i*40,.2,'sine',.25+d,.08,200-i*40))},
  pop:()=>{tone(rand(500,700),.06,'sine',0,.09,rand(1400,1900));noise(.03,5000,3000,.05,0,'highpass',.7)},   // пузырь: «чпок»
  splash:()=>{noise(.45,2500,400,.12,0,'lowpass',.9);tone(300,.15,'sine',0,.05,90)},
  thud:()=>{tone(110,.15,'sine',0,.12,45);noise(.1,700,200,.07,0,'lowpass',1)}
};
// мягкое пробуждение: тихий тёплый аккорд медленно нарастает и тает, сверху лёгкий «вдох»
function wakeSound(){
  if(!soundOn) return;
  try{ const out=bus(), t0=ac.currentTime+.05;
    [[523.25,0],[659.25,.18],[783.99,.36],[1046.5,.6]].forEach(([f,d])=>{
      const o=ac.createOscillator(), g=ac.createGain(); o.type='sine'; o.frequency.value=f;
      const t=t0+d; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.035,t+.45); g.gain.exponentialRampToValueAtTime(.0008,t+2.2);
      o.connect(g).connect(out); o.start(t); o.stop(t+2.3) });
    noise(1.4,400,1400,.018,0,'lowpass',.5);
  }catch(e){}
}
// вибрация к звукам: Android — настоящая, iPhone — лёгкий «тик» через системный переключатель (работает не на всех версиях)
const HAPT={jump:'tap',click:'tap',boing:'tap',pop:'tap',tick:'tap',chomp:'good',magic:'good',yuck:'bad',poison:'bad',thud:'bad',splash:'tap',fanfare:'win'};
const hapEl=(()=>{try{const l=document.createElement('label'); l.setAttribute('aria-hidden','true'); l.style.cssText='position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
  const i=document.createElement('input'); i.type='checkbox'; i.setAttribute('switch',''); i.tabIndex=-1; l.appendChild(i); document.body.appendChild(l); return l}catch(e){return null}})();
let lastBuzz=0;
function buzz(k){
  const now=performance.now(); if(now-lastBuzz<45) return; lastBuzz=now;
  if(navigator.vibrate){ try{navigator.vibrate(k==='win'?[25,50,25,50,70]:k==='bad'?[45,40,45]:k==='good'?22:10)}catch(e){} return }
  if(!hapEl) return; const tick=()=>{try{hapEl.click()}catch(e){}};
  tick(); if(k==='bad'||k==='win') setTimeout(tick,110); if(k==='win') setTimeout(tick,240);
}
for(const k in HAPT){ const f=sfx[k]; sfx[k]=(...a)=>{ buzz(HAPT[k]); return f(...a) } }

$('sound').addEventListener('click',()=>{
  soundOn=!soundOn; $('sound').setAttribute('aria-pressed',soundOn);
  $('sound').textContent=soundOn?'🔊 Звук':'🔇 Звук';
  if(!soundOn){ stopSpeech(); stopMusic() } else playMusic(episode);
});

function jingle9(k){ const sc=[72,74,76,77,79,81,83,84,86,88]; const f=440*2**((sc[k%sc.length]-69)/12); tone(f,.25,'sine',0,.05); tone(f*2,.12,'sine',.03,.02); tone(f*3,.08,'triangle',.05,.01) }
