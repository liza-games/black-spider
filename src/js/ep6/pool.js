/* =====================================================================
   ЭПИЗОД 6 — ПАУК УЧИТСЯ ПЛАВАТЬ
   ===================================================================== */
const EP6=[
  {key:'gear',   title:'Раздевалка',            goal:3,  unit:'',       done:'Я готов плавать!'},
  {key:'run',    title:'Беги к бассейну',       goal:100,unit:'%',      done:'Вот он, бассейн!'},
  {key:'strokes',title:'Первые гребки',         goal:12, unit:'гребков',done:'Ура, я плыву!'},
  {key:'swim',   title:'Заплыв на 25 метров',   goal:25, unit:'м',      done:'Я доплыл!'},
  {key:'back',   title:'Плавание на спине',     goal:25, unit:'м',      done:'На спине плавать здорово!'},
  {key:'race',   title:'Гонка с Фиолетовым',    goal:25, unit:'м',      done:''},
  {key:'race2',  title:'Гонка с Красным',       goal:25, unit:'м',      done:''},
  {key:'medal',  title:'Награждение',           goal:1,  unit:'',       done:''}
];
STORIES[6]={n:6,levels:EP6,store:'spider-ep6',fin:['Паук научился плавать!',''],
  status(){ const f6=lsGet('spider-ep6',0), st6=lsGet('spider-ep6-stars',-1);
    return f6>=EP6.length?`Пройден ✓${st6>=0?` · ⭐ ${st6}`:''}`:f6>0?`Этап ${f6+1} из ${EP6.length}`:'Начать' }
};
const FROG=`<svg viewBox="0 0 120 120"><ellipse cx="60" cy="86" rx="40" ry="30" fill="#5cbf4f"/><ellipse cx="60" cy="92" rx="24" ry="18" fill="#c8ec9a"/>
  <circle cx="38" cy="44" r="17" fill="#5cbf4f"/><circle cx="82" cy="44" r="17" fill="#5cbf4f"/><circle cx="38" cy="42" r="11" fill="#fff"/><circle cx="82" cy="42" r="11" fill="#fff"/>
  <circle cx="40" cy="44" r="5.5" fill="#222"/><circle cx="80" cy="44" r="5.5" fill="#222"/><ellipse cx="60" cy="66" rx="34" ry="20" fill="#5cbf4f"/>
  <path d="M42 70 Q60 82 78 70" stroke="#2f7a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 26 Q60 8 84 26 L80 32 Q60 20 40 32Z" fill="#e8483c"/>
  <path d="M60 78 L60 96" stroke="#3d6fe0" stroke-width="2"/><rect x="54" y="96" width="14" height="8" rx="3" fill="#f5c03a" stroke="#c98f12" stroke-width="1.5"/></svg>`;
const GEAR={
  goggles:`<svg viewBox="0 0 60 30"><path d="M2 15 H10 M50 15 H58" stroke="#2f7de0" stroke-width="4"/><circle cx="20" cy="15" r="10" fill="#bfe6ff" stroke="#2f7de0" stroke-width="4"/><circle cx="40" cy="15" r="10" fill="#bfe6ff" stroke="#2f7de0" stroke-width="4"/></svg>`,
  cap:`<svg viewBox="0 0 60 36"><path d="M4 34 A26 26 0 0 1 56 34 Q30 26 4 34Z" fill="#2f7de0"/><path d="M12 22 Q30 12 48 22" stroke="#fff" stroke-width="3" fill="none"/></svg>`,
  arms:`<svg viewBox="0 0 60 30"><rect x="2" y="6" width="24" height="18" rx="9" fill="#f39a2e" stroke="#c96f12" stroke-width="2"/><rect x="34" y="6" width="24" height="18" rx="9" fill="#f39a2e" stroke="#c96f12" stroke-width="2"/></svg>`
};
function coachAt(x,y){
  const el=document.createElement('div'); el.className='coach'; el.innerHTML=`<div class="bubble"></div>${FROG}`;
  el.style.left=x+'px'; el.style.top=y+'px'; room.appendChild(el);
  return talkerFor(el,{pitch:1.25,rate:1.05,who:'coach',voice:1});
}
let stars6=0;

/* 1. Раздевалка: очки, шапочка, нарукавники */
SCENES.gear=function(alive){
  stars6=0; try{localStorage.setItem('spider-ep6-stars-run','0')}catch(e){}
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="bench"></div>
    <div class="shelf">${['goggles','cap','arms'].map(k=>`<button class="item" data-k="${k}" aria-label="${k==='goggles'?'Очки':k==='cap'?'Шапочка':'Нарукавники'}">${GEAR[k]}</button>`).join('')}</div>`;
  const s=rr(); const C=coachAt(s.width*.2,s.height*.5);
  S2=makeMain(); put(S2,{x:s.width*.48,y:s.height*.66});
  setHint('Нажми на очки, шапочку и нарукавники, чтобы паук их надел');
  room.querySelectorAll('.item').forEach(b=>tapme(b,true));
  setTimeout(()=>alive()&&talk2(C,'Привет! Я тренер Ква. Чтобы плавать, нужны очки, шапочка и нарукавники!',3400),400);
  const lines={goggles:'Ой, всё синее! А, это очки!',cap:'Шапочка! Немножко тесновата.',arms:'Нарукавники! Теперь я не утону!'};
  room.querySelectorAll('.item').forEach(b=>b.onclick=async()=>{
    if(b.classList.contains('used')||busy2) return;
    const k=b.dataset.k; tapme(b,false); b.classList.add('used');
    const br=b.getBoundingClientRect(), sr=S2.wrap.getBoundingClientRect();
    b.style.translate=`${sr.left+sr.width/2-br.left-br.width/2}px ${sr.top+sr.height*.35-br.top-br.height/2}px`; b.style.scale='.5'; sfx.whoosh();
    await wait(650); if(!alive())return;
    S2.wrap.classList.add('w-'+k); restart(S2.btn,'jump'); sfx.magic(); talk2(S2,lines[k]); add2(1,false);
    if(p2>=3){await wait(1500); if(!alive())return; talk2(C,'Отлично! Бежим к бассейну!'); await wait(1300); if(alive()) celebrate2()}
  });
};

/* Сердечки: сколько раз можно врезаться. После неудачной попытки в следующий раз даётся на одно больше (до пяти) */
const fails6={};
function livesFor(key){return 3+Math.min(2,fails6[key]||0)}
// Сердечки в углу. st.sc — сколько звёздочек собрано: каждая вторая даёт сердечко (всего до шести),
// а после первой следующее сердечко уже заполнено наполовину
function heartPath(g,x,y,s){g.beginPath(); g.moveTo(x,y+s*.9); g.bezierCurveTo(x-s*1.6,y-s*.2,x-s*.7,y-s*1.3,x,y-s*.45); g.bezierCurveTo(x+s*.7,y-s*1.3,x+s*1.6,y-s*.2,x,y+s*.9)}
const heartSlot=(W,i)=>({x:14+W*.032+i*W*.032*2.3,y:W*.06});
function drawHearts(g,W,lives,max,st){
  const s=W*.032, half=st&&st.sc%2===1&&lives<6, slots=Math.max(max,lives+(half?1:0));
  for(let i=0;i<slots;i++){
    const {x,y}=heartSlot(W,i), pulse=st&&st.pulse>0&&i===lives-1?1+Math.sin(st.pulse/.4*Math.PI)*.45:1, q=s*pulse;
    heartPath(g,x,y,q); g.fillStyle='rgb(255 255 255/.55)'; g.fill();
    if(i<lives){heartPath(g,x,y,q); g.fillStyle='#e8436f'; g.fill()}
    else if(i===lives&&half){ g.save(); g.beginPath(); g.rect(x-s*2,y,s*4,s*2); g.clip(); heartPath(g,x,y,s); g.fillStyle='#f39ab4'; g.fill(); g.restore() }
    heartPath(g,x,y,q); g.strokeStyle='rgb(0 0 0/.25)'; g.lineWidth=1.5; g.stroke();
  }
}
function starHeart(st,x,y){
  st.sc=(st.sc||0)+1; st.fly=st.fly||[];
  if(st.sc%2===0&&st.lives+st.fly.length<6) st.fly.push({x0:x,y0:y,k:0});
}
// сердечко летит от места звёздочки в ряд в углу и только там добавляется
function flyHearts(g,st,W,dt){
  st.pulse=Math.max(0,(st.pulse||0)-dt);
  if(!st.fly||!st.fly.length) return;
  for(const f of st.fly){
    f.k=Math.min(1,f.k+dt/.7); const t=f.k, e=1-(1-t)*(1-t), to=heartSlot(W,st.lives);
    const x=f.x0+(to.x-f.x0)*e, y=f.y0+(to.y-f.y0)*e-Math.sin(t*Math.PI)*W*.12, s=W*.032*(1.6-.6*t);
    heartPath(g,x,y,s); g.fillStyle='#e8436f'; g.fill(); g.strokeStyle='#fff'; g.lineWidth=2; g.stroke();
    if(f.k>=1&&!f.done){ f.done=true; st.lives=Math.min(6,st.lives+1); st.maxH=Math.max(st.maxH||0,st.lives); st.pulse=.4; sfx.love() }
  }
  st.fly=st.fly.filter(f=>!f.done);
}
function hitSay(t,lives){ // облачко про оставшиеся сердечки
  say(t,lives>0?`<b>Ой!</b> ${lives===1?'Осталось последнее сердечко!':`Осталось ${lives} ${plural(lives,'сердечко','сердечка','сердечек')}`}`:'<b>Ой-ой!</b>',1300)}
function failStage(st,stars0){
  // слишком много столкновений: попытка заканчивается, этап можно начать заново
  st.done=true; st.failed=true; stars6=stars0; const key=EPX[l2].key; fails6[key]=(fails6[key]||0)+1;
  S2.btn.classList.remove('crawl'); restart(S2.btn,'sad'); sfx.yuck();
  setTimeout(()=>{ if(!st.failed||S2==null) return;
    talk2(S2,`Слишком много ударов… Ничего! Начнём сначала, и сердечек будет ${livesFor(key)}!`,3000);
    setHint('Сердечки закончились. Нажми, чтобы начать этап сначала');
    const z=$('r-tz'); if(z){z.textContent='Нажми — начать сначала'; z.style.opacity=1}
    st.canRetry=true },700);
}

/* Общий движок для пробежки и заплыва: мир едет влево, паук на месте, нажатие = прыжок или гребок */
function arcade(alive,cfg){
  room.className='room'; room.innerHTML=`<canvas class="cv" id="r-cv"></canvas><div class="tapzone" id="r-tz">${cfg.tapHint}</div>`;
  const cv=$('r-cv'), g=cv.getContext('2d');
  S2=makeMain('small free'); wearAll(S2,cfg.gear);
  const LIVES=livesFor(EPX[l2].key), stars0=stars6;
  const st={lives:LIVES,W:0,H:0,dist:0,obs:[],nextAt:0,y:0,vy:0,air:0,inv:0,slow:0,hits:0,last:performance.now(),done:false,t:0,lastOuch:0,tapped:false};
  function size(){const r=rr(),dpr=Math.min(2,devicePixelRatio||1); st.W=r.width; st.H=r.height; st.sw=S2.wrap.offsetWidth; st.ox=r.left; st.oy=r.top;
    cv.width=Math.round(r.width*dpr); cv.height=Math.round(r.height*dpr); g.setTransform(dpr,0,0,dpr,0,0)}
  size(); cfg.init(st);
  let resized=false; const ro=new ResizeObserver(()=>{resized=true}); ro.observe(room);
  const L=cfg.length(st);
  handlers2={move(){},down(e){e.preventDefault&&e.preventDefault(); if(st.failed){ if(st.canRetry){st.canRetry=false;enter2(l2)} return }
    if((st.done&&!st.waitJump)||busy2) return; if(!st.tapped){st.tapped=true;$('r-tz').style.opacity=0} cfg.tap(st)}};
  const sr=()=>st.sw*.3; // радиус паука для столкновений
  function hitRect(cx,cy,r,x,y,w,h){const nx=Math.max(x,Math.min(cx,x+w)),ny=Math.max(y,Math.min(cy,y+h));return (cx-nx)**2+(cy-ny)**2<r*r}
  function ouch(){
    st.inv=1.3; st.slow=.7; st.hits++; st.lives--; S2.wrap.classList.add('blink'); restart(S2.btn,'shake'); sfx.thud(); jolt();
    if(st.lives<=0){ S2.wrap.classList.remove('blink'); failStage(st,stars0); return }
    hitSay(S2,st.lives);   // только облачко, без голоса: запуск речи на телефоне подтормаживает игру
  }
  function star(x,y,r){g.save();g.translate(x,y);g.rotate(st.t*1.5);g.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#ffd23a';g.fill();g.strokeStyle='#e0a412';g.lineWidth=1.5;g.stroke();g.restore()}
  (function frame(){
    if(!alive()){ro.disconnect();return}
    const now=performance.now(), dt=Math.min(.05,(now-st.last)/1000); st.last=now; st.t+=dt;
    if(resized){resized=false;size()}
    const W=st.W,H=st.H, sx=W*.24;
    if(!st.done&&st.tapped){
      const v=cfg.speed(st)*(st.slow>0?.45:1); st.dist+=v*dt;
      st.slow=Math.max(0,st.slow-dt); st.inv=Math.max(0,st.inv-dt); if(st.inv<=0) S2.wrap.classList.remove('blink');
      while(st.nextAt<st.dist+W*1.2&&st.nextAt<L-W*.6){cfg.spawn(st,st.nextAt+W); st.nextAt+=cfg.gap(st)}
    }
    cfg.physics(st,dt);
    const prog=Math.min(1,st.dist/L), want=Math.floor(prog*EPX[l2].goal);
    if(want>p2&&!st.done){p2=want;render2()}
    // мир
    cfg.drawBg(g,st,L);
    const r=sr();
    for(const o of st.obs){
      o.sx=o.x-st.dist; if(o.sx<-W*.3||o.sx>W*1.3){if(o.sx<-W*.3)o.gone=true; continue}
      cfg.drawObs(g,o,st);
      if(o.star){ if(!o.got&&Math.hypot(o.sx-sx,o.sy-st.y)<r+W*.035){o.got=true;stars6++;starHeart(st,o.sx,o.sy);tone(1400,.08,'sine',0,.06);tone(1900,.12,'sine',.07,.05);burst(st.ox+o.sx,st.oy+o.sy,10,4)}
        else if(!o.got) star(o.sx,o.sy,W*.032); continue }
      if(st.inv<=0&&!st.done&&cfg.hits(o,st,sx,r,hitRect)) ouch();
    }
    st.obs=st.obs.filter(o=>!o.gone);
    g.font=`800 ${Math.round(W*.045)}px Nunito,system-ui,sans-serif`; g.fillStyle='#fff'; g.strokeStyle='rgb(0 0 0/.35)'; g.lineWidth=3; g.textAlign='right';
    g.strokeText(`⭐ ${stars6}`,W-12,W*.07); g.fillText(`⭐ ${stars6}`,W-12,W*.07); flyHearts(g,st,W,dt); drawHearts(g,W,st.lives,Math.max(LIVES,st.maxH||0),st);
    // паук двигается через transform: это не пересчитывает раскладку страницы
    S2.wrap.style.transform=`translate(${sx+(st.xoff||0)-st.sw/2}px,${st.y-st.sw*.425}px)`; S2.btn.style.rotate=(cfg.tilt?cfg.tilt(st,dt):0)+'deg';
    if(!st.done&&st.dist>=L){st.done=true; fails6[EPX[l2].key]=0; p2=EPX[l2].goal; render2(); cfg.finish(st)}
    requestAnimationFrame(frame);
  })();
  return st;
}

/* 2. Пробежка к бассейну: прыжки через препятствия, как в Geometry Dash */
let cfg_run=null;
SCENES.run=function(alive){
  setHint(`Нажми — прыжок, ещё раз в воздухе — выше! Сердечек ${livesFor('run')}, а каждые 2 звёздочки дают ещё одно`);
  setTimeout(()=>alive()&&!st.tapped&&talk2(S2,'Если нажать два раза, я прыгну выше!',2600),500);
  const ground=st=>st.H*.8;
  cfg_run={dive:async st=>{
    splash2({x:st.W*.24+st.xoff,y:ground(st)+st.H*.06}); sfx.water(); S2.wrap.classList.add('vanish');
    try{localStorage.setItem('spider-ep6-stars-run',String(stars6))}catch(e){}
    await wait(800); if(alive()) celebrate2();
  }};
  const st=arcade(alive,{
    gear:['cap','goggles','arms'], tapHint:'Нажми, чтобы бежать. Два нажатия — двойной прыжок',
    ouch:['Ой! Споткнулся!','Ай! Скользко!','Ух, мокрый пол!'],
    init(st){st.y=ground(st)-st.sw*.33; st.nextAt=st.W*.5},
    length:st=>st.W*.42*30, speed:st=>st.W*.42*(1+Math.min(.35,st.dist/(st.W*40))),
    gap:st=>st.W*(.55+Math.random()*.45),
    spawn(st,x){
      const t=pick(['flip','bucket','duck','ball','flip','duck']), W=st.W,H=st.H;
      const o={x,t,ph:Math.random()*6}; st.obs.push(o);
      if(Math.random()<.6) st.obs.push({x:x+(Math.random()<.5?0:W*.2),star:true,sy:ground(st)-H*(.28+Math.random()*.12)});
    },
    tap(st){
      if(st.waitJump){ // сама прыгаю в бассейн
        st.waitJump=false; st.diving=true; st.vy=-st.H*1.15; st.xoff=0; sfx.whoosh(); $('r-tz').style.opacity=0; talk2(S2,'Ура-а-а!',900); return }
      if(st.air<2){
        if(st.air===1){ st.doubles=(st.doubles||0)+1; if(st.doubles===1){ tone(880,.1,'sine',0,.06,1320); say(S2,'<b>Двойной прыжок!</b>',900) } $('r-tz').style.opacity=0 }
        st.vy=-st.H*(st.air?1.05:1.25); st.air++; sfx.jump() } },
    physics(st,dt){
      const gy=ground(st)-st.sw*.33;
      if(st.diving){ // полёт в бассейн
        st.xoff+=st.W*.42*dt; st.vy+=st.H*3.2*dt; st.y+=st.vy*dt;
        if(st.y>ground(st)+st.H*.04&&!st.splashed){st.splashed=true; cfg_run.dive(st)} return }
      if(st.y<gy||st.vy<0){st.vy+=st.H*3.6*dt; st.y+=st.vy*dt; if(st.y>=gy){st.y=gy;st.vy=0;st.air=0}}
      else {st.y=gy; st.air=0}
      // подсказка про двойной прыжок у первых прыжков, пока его ни разу не сделали
      if(!st.doubles&&st.air===1&&st.vy>-st.H*.35&&st.vy<st.H*.2&&(st.hintN||0)<4&&!st.hintOn){st.hintOn=true;st.hintN=(st.hintN||0)+1;const z=$('r-tz');z.textContent='Ещё раз — и выше!';z.style.opacity=1}
      if(st.hintOn&&(st.air===0||st.doubles)){st.hintOn=false;$('r-tz').style.opacity=0}
      S2.btn.classList.toggle('crawl',st.tapped&&st.air===0&&!st.done);
      if(st.done&&!st.diving) st.inv=1;
      for(const o of st.obs){ if(o.t==='duck') o.x-=st.W*.09*dt; }
    },
    drawBg(g,st,L){
      const W=st.W,H=st.H,gy=ground(st);
      g.fillStyle='#d8eef2'; g.fillRect(0,0,W,gy);
      g.strokeStyle='rgb(255 255 255/.9)'; g.lineWidth=2; const ts=W*.1, off=(st.dist*.5)%ts;
      for(let x=-off;x<W;x+=ts){g.beginPath();g.moveTo(x,0);g.lineTo(x,gy);g.stroke()} for(let y=ts;y<gy;y+=ts){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
      // окна и указатели
      for(let k=Math.floor(st.dist/(W*1.6));k<st.dist/(W*1.6)+2;k++){const x=k*W*1.6-st.dist*.5+W*.5; g.fillStyle='#9fd3ef'; g.fillRect(x,H*.12,W*.22,H*.18); g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(x,H*.12,W*.22,H*.18)}
      g.fillStyle='#e9e3d6'; g.fillRect(0,gy,W,H-gy); g.fillStyle='#e1d9c8'; const fs=W*.16, f2=st.dist%(fs*2);   // период = две плитки, иначе пол мигает
      for(let x=-f2;x<W;x+=fs*2) g.fillRect(x,gy,fs,H-gy);
      g.fillStyle='#bdb29a'; g.fillRect(0,gy,W,3);
      // бассейн в конце
      const px=L+W*.24-st.dist+W*.15; if(px<W){g.fillStyle='#3d9be0'; g.fillRect(px,gy+4,W*2,H-gy); g.fillStyle='#bfe6ff'; g.fillRect(px,gy+4,W*2,4)
        g.fillStyle='#2a2620'; g.font=`800 ${Math.round(W*.05)}px Nunito,sans-serif`; g.textAlign='left'; g.fillText('БАССЕЙН',px+8,gy-H*.06)}
    },
    drawObs(g,o,st){
      const W=st.W,H=st.H,gy=ground(st),x=o.sx;
      if(o.t==='flip'){g.fillStyle='#ff6fa8'; g.beginPath(); g.ellipse(x,gy-H*.018,W*.05,H*.018,0,0,7); g.fill(); g.strokeStyle='#fff'; g.lineWidth=3; g.beginPath(); g.arc(x,gy-H*.02,W*.025,Math.PI,0); g.stroke(); o.w=W*.1;o.h=H*.04}
      else if(o.t==='bucket'){o.w=W*.09;o.h=H*.11; g.fillStyle='#f5c03a'; g.beginPath(); g.moveTo(x-o.w/2,gy-o.h); g.lineTo(x+o.w/2,gy-o.h); g.lineTo(x+o.w*.38,gy); g.lineTo(x-o.w*.38,gy); g.fill(); g.strokeStyle='#c98f12'; g.lineWidth=2.5; g.beginPath(); g.arc(x,gy-o.h,o.w*.45,Math.PI,0); g.stroke()}
      else if(o.t==='duck'){o.w=W*.1;o.h=H*.085; const b=Math.sin(st.t*8+o.ph)*2; g.fillStyle='#ffd23a'; g.beginPath(); g.ellipse(x,gy-o.h*.38+b,o.w*.5,o.h*.38,0,0,7); g.fill(); g.beginPath(); g.arc(x+o.w*.25,gy-o.h*.82+b,o.h*.3,0,7); g.fill();
        g.fillStyle='#f39a2e'; g.beginPath(); g.moveTo(x+o.w*.48,gy-o.h*.86+b); g.lineTo(x+o.w*.7,gy-o.h*.78+b); g.lineTo(x+o.w*.48,gy-o.h*.7+b); g.fill(); g.fillStyle='#222'; g.beginPath(); g.arc(x+o.w*.3,gy-o.h*.9+b,2.2,0,7); g.fill()}
      else {const rr_=W*.045; o.by=gy-rr_-Math.abs(Math.sin(st.t*2.6+o.ph))*H*.24; o.r=rr_;
        ['#e8483c','#fff','#3d6fe0','#fff','#f5c03a','#fff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,o.by);g.arc(x,o.by,rr_,i*Math.PI/3+st.t,(i+1)*Math.PI/3+st.t);g.fill()})}
    },
    hits(o,st,sx,r,hitRect){
      const gy=ground(st);
      if(o.t==='ball') return Math.hypot(o.sx-sx,o.by-st.y)<r+o.r*.9;
      return hitRect(sx,st.y,r*.85,o.sx-o.w/2,gy-o.h,o.w,o.h);
    },
    finish(st){
      // мир остановился у края бассейна: прыгать в воду игрок решает сам
      S2.btn.classList.remove('crawl'); st.waitJump=true; st.inv=0; S2.wrap.classList.remove('blink');
      talk2(S2,'Вот он, бассейн! Прыгаем?',2000); setHint('Нажми, и паук прыгнет в бассейн!');
      const z=$('r-tz'); z.textContent='Нажми — прыжок в бассейн!'; z.style.opacity=1;
    }
  });
};

/* 3. Первые гребки: левой, правой, по очереди */
SCENES.strokes=function(alive){
  try{stars6=+localStorage.getItem('spider-ep6-stars-run')||stars6}catch(e){}
  room.className='room poolside';
  room.innerHTML=`<div class="waves"></div><div class="paddles"><button id="r-pl">◀ Левой лапкой</button><button id="r-pr">Правой лапкой ▶</button></div>`;
  const s=rr(); const C=coachAt(s.width*.86,s.height*.28);
  S2=makeMain('small'); wearAll(S2,['cap','goggles','arms']); put(S2,{x:s.width*.14,y:s.height*.52});
  setHint('Греби лапками по очереди: левой, правой, левой…');
  let last=null, lock=false;
  setTimeout(()=>alive()&&talk2(C,'Ква! Греби по очереди: левой, правой!',2800),400);
  const COUNT=['Раз!','Два!','Три!','Четыре!','Пять!','Шесть!','Семь!','Восемь!','Девять!','Десять!','Одиннадцать!','Двенадцать!'];
  const hintBtn=()=>{$('r-pl').classList.toggle('hint',last!=='L');$('r-pr').classList.toggle('hint',last!=='R')};
  hintBtn();
  function stroke(side){
    if(lock||busy2) return;
    const btn=$(side==='L'?'r-pl':'r-pr'); 
    if(side===last){ restart(S2.btn,'shake'); sfx.yuck(); talk2(C,'Теперь другой лапкой!',1300); return }
    last=side; hintBtn(); lock=true; setTimeout(()=>lock=false,260);
    const legs=S2.btn.querySelector(side==='L'?'.legs-l':'.legs-r'); legs.style.transition='rotate .15s'; legs.style.rotate=side==='L'?'-22deg':'22deg'; setTimeout(()=>{legs.style.rotate=''},170);
    const r=rr(); const x=r.width*(.14+.66*(p2+1)/EPX[l2].goal);
    const w=document.createElement('div'); w.className='ripple2'; w.style.left=S2.wrap.offsetLeft+'px'; w.style.top=(r.height*.56)+'px'; room.appendChild(w); setTimeout(()=>w.remove(),900);
    put(S2,{x,y:r.height*.52}); tone(side==='L'?520:620,.12,'sine',0,.06); sfx.water();
    add2(1,false); speak(COUNT[p2-1],1.25,1.1,'coach',1);
    if(p2>=EPX[l2].goal){ setTimeout(()=>{ if(!alive())return; talk2(C,'Молодец! Теперь настоящий заплыв!'); setTimeout(()=>alive()&&celebrate2(),1500)},500) }
  }
  $('r-pl').onclick=()=>stroke('L'); $('r-pr').onclick=()=>stroke('R');
};

/* 4. Заплыв: как во Flappy Bird — паук тонет, нажатие = гребок вверх */
SCENES.swim=function(alive){
  try{stars6=+localStorage.getItem('spider-ep6-stars-run')||stars6}catch(e){}
  setHint(`Нажимай, чтобы грести вверх, и проплывай между поплавками. Сердечек ${livesFor('swim')}, 2 звёздочки — ещё сердечко`);
  const top=st=>st.H*.1, bot=st=>st.H*.9;
  arcade(alive,{
    gear:['cap','goggles','arms'], tapHint:'Нажми, чтобы плыть',
    ouch:['Ой! Буль!','Ай, поплавок!','Ух! Чуть не врезался!'],
    init(st){st.y=st.H*.5; st.nextAt=st.W*.55},
    length:st=>st.W*.36*38, speed:st=>st.W*.36,
    gap:st=>st.W*(.62+Math.random()*.3),
    spawn(st,x){
      const H=st.H, k=Math.min(1,st.dist/(st.W*.36*30));            // чем дальше, тем труднее
      const t=Math.random()<.62?'gate':pick(['ball','fish']);
      const gapH=H*(.4-.08*k), mid=H*(.28+Math.random()*.44);
      const o={x,t,mid,gapH,amp:t==='gate'&&Math.random()<.25+.45*k?H*(.06+.06*Math.random()):0,ph:Math.random()*6,sp:1+Math.random()*.8};
      st.obs.push(o);
      if(Math.random()<.7) st.obs.push({x:x+(t==='gate'?0:st.W*.3),star:true,sy:t==='gate'?mid:H*(.25+Math.random()*.5),gate:o});
    },
    tap(st){ st.push=.18; sfx.water(); S2.btn.classList.add('crawl'); clearTimeout(st.pt); st.pt=setTimeout(()=>S2.btn.classList.remove('crawl'),350) },
    physics(st,dt){
      if(!st.tapped){st.y=st.H*.5+Math.sin(st.t*2)*6; return}
      // гребок разгоняет вверх не мгновенно, а за долю секунды
      if(st.push>0){const k=Math.min(dt,st.push); st.push-=dt; st.vy=Math.max(-st.H*.62,st.vy-st.H*4.6*k)}
      st.vy=Math.min(st.vy+st.H*1.15*dt,st.H*.55); st.y+=st.vy*dt;
      const r=st.sw*.3; if(st.y<top(st)+r){st.y=top(st)+r;st.vy=Math.max(0,st.vy)} if(st.y>bot(st)-r){st.y=bot(st)-r;st.vy=Math.min(0,st.vy)}
      for(const o of st.obs){ if(o.star&&o.gate) o.sy=o.gate.cy??o.sy; }
    },
    tilt:(st,dt)=>{const want=Math.max(-20,Math.min(20,st.vy/st.H*34)); st.tl=(st.tl||0)+(want-(st.tl||0))*Math.min(1,dt*6); return st.tl},   // наклон догоняет плавно
    drawBg(g,st,L){
      const W=st.W,H=st.H,t=top(st),b=bot(st);
      const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#5bb8f0'); gr.addColorStop(1,'#2a7cc4'); g.fillStyle=gr; g.fillRect(0,0,W,H);
      g.fillStyle='#d8eef2'; g.fillRect(0,0,W,t-4);
      g.strokeStyle='#bfe6ff'; g.lineWidth=3; g.beginPath(); for(let x=0;x<=W;x+=6) g.lineTo(x,t+Math.sin(x*.06+st.t*3)*3); g.stroke();
      // дорожка на дне и плитка
      g.fillStyle='#e9f6fb'; g.fillRect(0,b,W,H-b); g.fillStyle='#1d4f8a'; g.fillRect(0,b-H*.03,W,H*.012);
      g.strokeStyle='rgb(255 255 255/.15)'; g.lineWidth=1; const ts=W*.12, off=(st.dist*.6)%ts;
      for(let x=-off;x<W;x+=ts){g.beginPath();g.moveTo(x,t);g.lineTo(x,b);g.stroke()}
      // разметка метров
      g.fillStyle='rgb(255 255 255/.55)'; g.font=`800 ${Math.round(W*.04)}px Nunito,sans-serif`; g.textAlign='center';
      for(let m=5;m<25;m+=5){const x=m/25*L-st.dist+W*.24; if(x>-40&&x<W+40){g.fillRect(x-1,t,2,b-t); g.fillText(m+' м',x,b+H*.06)}}
      const fx=L-st.dist+W*.24+W*.06; if(fx<W){g.fillStyle='#f1e7d6'; g.fillRect(fx,t-H*.06,W,b-t+H*.12); g.fillStyle='#e8483c'; g.fillRect(fx,t,8,b-t)}
    },
    drawObs(g,o,st){
      const W=st.W,H=st.H,x=o.sx,t=top(st),b=bot(st);
      if(o.t==='gate'){
        o.cy=o.mid+(o.amp?Math.sin(st.t*1.6*o.sp+o.ph)*o.amp:0); o.cy=Math.max(t+o.gapH/2+10,Math.min(b-o.gapH/2-10,o.cy));
        const gt=o.cy-o.gapH/2, gb=o.cy+o.gapH/2, w=W*.07; o.w=w; o.gt=gt; o.gb=gb;
        g.strokeStyle='#fff'; g.lineWidth=2; g.beginPath(); g.moveTo(x,t); g.lineTo(x,gt); g.stroke();
        for(let y=t+w*.5,i=0;y<gt-2;y+=w*.95,i++){g.fillStyle=i%2?'#fff':'#e8483c'; g.beginPath(); g.ellipse(x,y,w*.5,w*.45,0,0,7); g.fill()}
        const ng=g.createLinearGradient(x-w/2,0,x+w/2,0); ng.addColorStop(0,'#2fbf6a'); ng.addColorStop(.5,'#7be08f'); ng.addColorStop(1,'#2fbf6a');
        g.fillStyle=ng; g.beginPath(); g.roundRect?g.roundRect(x-w/2,gb,w,b-gb+10,w/2):g.rect(x-w/2,gb,w,b-gb+10); g.fill();
      } else if(o.t==='ball'){ o.r=W*.05; o.cy=(t+b)/2+Math.sin(st.t*1.8*o.sp+o.ph)*(b-t)*.36;
        ['#e8483c','#fff','#3d6fe0','#fff','#f5c03a','#fff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,o.cy);g.arc(x,o.cy,o.r,i*Math.PI/3+st.t,(i+1)*Math.PI/3+st.t);g.fill()})
      } else { o.x-=W*.12*(1/60); o.cy=(t+b)/2+Math.sin(st.t*2.4*o.sp+o.ph)*(b-t)*.32; const s=W*.05;
        g.fillStyle='#f08a3c'; g.beginPath(); g.ellipse(x,o.cy,s,s*.6,0,0,7); g.fill(); g.beginPath(); g.moveTo(x+s*.8,o.cy); g.lineTo(x+s*1.5,o.cy-s*.5); g.lineTo(x+s*1.5,o.cy+s*.5); g.fill();
        g.fillStyle='#fff'; g.beginPath(); g.arc(x-s*.45,o.cy-s*.15,s*.18,0,7); g.fill(); g.fillStyle='#222'; g.beginPath(); g.arc(x-s*.5,o.cy-s*.15,s*.09,0,7); g.fill(); o.r=s*.7 }
    },
    hits(o,st,sx,r,hitRect){
      if(o.t==='gate') return hitRect(sx,st.y,r*.8,o.sx-o.w/2,top(st),o.w,o.gt-top(st))||hitRect(sx,st.y,r*.8,o.sx-o.w/2,o.gb,o.w,bot(st)-o.gb);
      return Math.hypot(o.sx-sx,o.cy-st.y)<r*.85+o.r;
    },
    async finish(st){ talk2(S2,'Я доплыл до бортика! Двадцать пять метров!',2400); sfx.fanfare(); try{localStorage.setItem('spider-ep6-stars-run',String(stars6))}catch(e){}
      await wait(1400); if(alive()) celebrate2() }
  });
};

/* 6. Плавание на спине: вид сверху, паук плывёт вверх по дорожке, нажатие слева/справа — сдвиг */
SCENES.back=function(alive){
  try{stars6=+localStorage.getItem('spider-ep6-stars-run')||stars6}catch(e){}
  room.className='room'; room.innerHTML=`<canvas class="cv" id="r-cv"></canvas><div class="tapzone" id="r-tz">◀ нажми слева · нажми справа ▶</div>`;
  const cv=$('r-cv'), g=cv.getContext('2d');
  S2=makeMain('small free'); wearAll(S2,['cap','goggles','arms']);
  setHint(`Нажимай слева или справа, чтобы оплывать игрушки. Сердечек ${livesFor('back')}, 2 звёздочки — ещё сердечко`);
  const LIVES=livesFor('back'), stars0=stars6;
  const st={lives:LIVES,W:0,H:0,sw:0,dist:0,lane:1,x:0,obs:[],nextAt:0,inv:0,slow:0,t:0,last:performance.now(),started:false,done:false,lastOuch:0};
  const lx=i=>st.W*(.3+.2*i);
  function size(){const r=rr(),dpr=Math.min(2,devicePixelRatio||1);st.W=r.width;st.H=r.height;st.sw=S2.wrap.offsetWidth;st.ox=r.left;st.oy=r.top;cv.width=Math.round(st.W*dpr);cv.height=Math.round(st.H*dpr);g.setTransform(dpr,0,0,dpr,0,0)}
  size(); st.x=lx(1); let resized=false; const ro=new ResizeObserver(()=>{resized=true}); ro.observe(room);
  const L=()=>st.H*.34*32, SPEED=()=>st.H*.34;
  setTimeout(()=>alive()&&talk2(S2,'Ложусь на спинку и смотрю в потолок! Плыву!',2400),400);
  handlers2={move(){},down(e){
    if(st.failed){ if(st.canRetry){st.canRetry=false;enter2(l2)} return }
    if(st.done||busy2) return; if(!st.started){st.started=true;$('r-tz').style.opacity=0}
    const r=rr(), left=(e.clientX-r.left)<r.width/2; st.lane=Math.max(0,Math.min(2,st.lane+(left?-1:1))); tone(left?500:600,.08,'sine',0,.05); sfx.water();
  }};
  function spawn(d){
    const t=pick(['duck','ball','board','duck','board']), lane=Math.floor(Math.random()*3);
    st.obs.push({d,t,lane,ph:Math.random()*6,dir:Math.random()<.5?-1:1});
    if(Math.random()<.65) st.obs.push({d:d+st.H*(.25+Math.random()*.15),star:true,lane:(lane+1+Math.floor(Math.random()*2))%3});
  }
  function ouch(){st.inv=1.3;st.slow=.7;st.lives--;S2.wrap.classList.add('blink');restart(S2.btn,'shake');sfx.yuck();
    if(st.lives<=0){S2.wrap.classList.remove('blink');failStage(st,stars0);return}
    hitSay(S2,st.lives)}
  (function frame(){
    if(!alive()){ro.disconnect();return}
    const now=performance.now(), dt=Math.min(.05,(now-st.last)/1000); st.last=now; st.t+=dt; if(resized){resized=false;size()}
    const W=st.W,H=st.H, sy=H*.72, r=st.sw*.3;
    if(st.started&&!st.done){
      st.dist+=SPEED()*(st.slow>0?.45:1)*dt; st.slow=Math.max(0,st.slow-dt); st.inv=Math.max(0,st.inv-dt); if(st.inv<=0) S2.wrap.classList.remove('blink');
      while(st.nextAt<st.dist+H*1.3&&st.nextAt<L()-H*.5){ if(st.nextAt>H*.6) spawn(st.nextAt); st.nextAt+=H*(.42+Math.random()*.3) }
    }
    st.x+=(lx(st.lane)-st.x)*Math.min(1,dt*9);
    // вода и дорожки сверху
    g.fillStyle='#3d9be0'; g.fillRect(0,0,W,H);
    const off=st.dist%(H*.25);
    g.fillStyle='#1d4f8a'; g.fillRect(W*.5-4,0,8,H); for(let y=off-H*.25;y<H;y+=H*.25){g.fillStyle='rgb(255 255 255/.12)';g.fillRect(0,y,W,2)}
    for(const x of [W*.12,W*.88]){ for(let y=(st.dist*1)%24-24,i=Math.floor(st.dist/24);y<H;y+=24,i--){g.fillStyle=(i%2)?'#e8483c':'#fff';g.beginPath();g.ellipse(x,y,7,10,0,0,7);g.fill()} }
    g.fillStyle='#d8eef2'; g.fillRect(0,0,W*.06,H); g.fillRect(W*.94,0,W*.06,H);
    const fy=sy-(L()-st.dist)-r; if(fy>-20){g.fillStyle='#f1e7d6';g.fillRect(0,0,W,Math.max(0,fy));g.fillStyle='#e8483c';g.fillRect(W*.15,fy-6,W*.7,6)}
    g.fillStyle='rgb(255 255 255/.7)'; g.font=`800 ${Math.round(W*.04)}px Nunito,sans-serif`; g.textAlign='left';
    for(let m=5;m<25;m+=5){const y=sy-(m/25*L()-st.dist); if(y>-20&&y<H+20) g.fillText(m+' м',W*.065,y)}
    for(const o of st.obs){
      const y=sy-(o.d-st.dist); if(y>H+60){o.gone=true;continue} if(y<-60) continue;
      let x=lx(o.lane);
      if(o.star){ if(!o.got){ if(Math.abs(x-st.x)<r+W*.05&&Math.abs(y-sy)<r+W*.05){o.got=true;stars6++;starHeart(st,x,y);tone(1400,.08,'sine',0,.06);tone(1900,.12,'sine',.07,.05);burst(st.ox+x,st.oy+y,10,4)}
          else{g.save();g.translate(x,y);g.rotate(st.t*1.5);g.beginPath();for(let i=0;i<10;i++){const q=i%2?W*.014:W*.032,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#ffd23a';g.fill();g.restore()} } continue }
      let rr_=W*.055;
      if(o.t==='board'){ x=W*.5+Math.sin(st.t*1.2+o.ph)*W*.22*o.dir; g.fillStyle='#ff6fa8'; g.beginPath(); g.roundRect?g.roundRect(x-W*.08,y-W*.05,W*.16,W*.1,W*.03):g.rect(x-W*.08,y-W*.05,W*.16,W*.1); g.fill(); g.fillStyle='#fff'; g.fillRect(x-W*.05,y-2,W*.1,4); rr_=W*.07 }
      else if(o.t==='duck'){ const b=Math.sin(st.t*3+o.ph)*2; g.fillStyle='#ffd23a'; g.beginPath(); g.ellipse(x,y+b,W*.05,W*.065,0,0,7); g.fill(); g.beginPath(); g.arc(x,y-W*.05+b,W*.032,0,7); g.fill(); g.fillStyle='#f39a2e'; g.beginPath(); g.moveTo(x-6,y-W*.08+b); g.lineTo(x+6,y-W*.08+b); g.lineTo(x,y-W*.1+b); g.fill() }
      else { ['#e8483c','#fff','#3d6fe0','#fff','#f5c03a','#fff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.arc(x,y,rr_,i*Math.PI/3+st.t,(i+1)*Math.PI/3+st.t);g.fill()}) }
      if(st.inv<=0&&!st.done&&Math.abs(x-st.x)<r*.8+rr_&&Math.abs(y-sy)<r*.8+rr_) ouch();
    }
    st.obs=st.obs.filter(o=>!o.gone);
    g.font=`800 ${Math.round(W*.045)}px Nunito,sans-serif`; g.textAlign='right'; g.fillStyle='#fff'; g.strokeStyle='rgb(0 0 0/.35)'; g.lineWidth=3; g.strokeText(`⭐ ${stars6}`,W-12,W*.07); g.fillText(`⭐ ${stars6}`,W-12,W*.07); flyHearts(g,st,W,dt); drawHearts(g,W,st.lives,Math.max(LIVES,st.maxH||0),st);
    S2.wrap.style.transform=`translate(${st.x-st.sw/2}px,${sy-st.sw*.425}px)`; S2.btn.classList.toggle('crawl',st.started&&!st.done);
    const want=Math.floor(Math.min(1,st.dist/L())*25); if(want>p2&&!st.done){p2=want;render2()}
    if(!st.done&&st.dist>=L()){st.done=true;fails6.back=0;p2=25;render2();S2.btn.classList.remove('crawl');talk2(S2,'Коснулся бортика! На спине тоже умею!',2400);sfx.fanfare();
      try{localStorage.setItem('spider-ep6-stars-run',String(stars6))}catch(e){} setTimeout(()=>alive()&&celebrate2(),1500)}
    requestAnimationFrame(frame);
  })();
};

/* 7–8. Гонки: каждое нажатие — гребок. С Красным — четыре дорожки и игрушки на воде:
   нажимаешь на свою верхнюю или нижнюю дорожку, и паук туда переплывает */
const raceEase={purple:1,red:1};   // после каждого проигрыша соперник плывёт чуть медленнее
const RIVAL6={
  purple:{cls:'purple',name:'Фиолетовый',pitch:1.7,base:.15,len:4.2,
    hi:['Привет! Спорим, я плаваю быстрее?','Опять наперегонки? Давай!'],lead:['Догоняй!','Я быстрее!','Хи-хи, не догонишь!'],behind:['Ой! Ты обгоняешь!','Эй, подожди!'],
    win:'Ха-ха! Я первый!',lose:'Ух! Ты молодец! В следующий раз я тебя обгоню!',me:'Я первый! Я обогнал Фиолетового!'},
  red:{cls:'red',name:'Красный',pitch:1.05,base:.19,len:4.6,lanes:true,
    hi:['Я самый быстрый пловец! А в воде ещё и игрушки!','Снова ты? Я всё равно быстрее!'],lead:['Ха! Я быстрее!','Догоняй, если сможешь!'],behind:['Что?! Не может быть!','Ррр! Обгоняешь?!'],
    win:'Ха-ха! Я самый быстрый!',lose:'Ничего себе! Ты быстрее меня!',me:'Я обогнал даже Красного!'}
};
function raceScene(alive,key){
  const R6=RIVAL6[key];
  try{stars6=+localStorage.getItem('spider-ep6-stars-run')||stars6}catch(e){}
  room.className='room'; room.innerHTML=`<canvas class="cv" id="r-cv"></canvas><div class="race-go" id="r-go"></div><div class="tapzone" id="r-tz">${R6.lanes?'Жми на свою дорожку часто-часто!':'Жми часто-часто, чтобы плыть быстрее!'}</div>`;
  if(R6.lanes) $('r-tz').style.cssText='top:16%;bottom:auto';   // подсказка не закрывает дорожки игрока
  const cv=$('r-cv'), g=cv.getContext('2d');
  S2=makeMain('small free'); wearAll(S2,['cap','goggles','arms']);
  const P=makeWalker(R6.cls+' small free',{pitch:R6.pitch,rate:1.15,who:key,voice:1,label:R6.name+' паук'}); P.wrap.classList.add('w-cap','w-goggles');
  setHint(R6.lanes?'Жми на свою верхнюю или нижнюю дорожку: это гребок туда. Оплывай игрушки!'
                  :'Жми на экран часто-часто: каждое нажатие — гребок. Обгони Фиолетового!');
  const st={W:0,H:0,sw:0,px:0,rx:0,pv:0,rv:0,t:0,last:performance.now(),phase:'count',cam:0,taunt:0,lead:null,
            pl:3,rl:0,py:0,ry:0,obs:[],pinv:0,rinv:0};
  // центры дорожек: 0–1 у соперника, 2–3 у игрока; без дорожек — по одной на каждого
  const LY=()=>R6.lanes?[.27,.41,.62,.76].map(k=>k*st.H):[.36*st.H,.36*st.H,.66*st.H,.66*st.H];
  function size(){const r=rr(),dpr=Math.min(2,devicePixelRatio||1);st.W=r.width;st.H=r.height;st.sw=S2.wrap.offsetWidth;st.oy=r.top;cv.width=Math.round(st.W*dpr);cv.height=Math.round(st.H*dpr);g.setTransform(dpr,0,0,dpr,0,0)}
  size(); let resized=false; const ro=new ResizeObserver(()=>{resized=true}); ro.observe(room);
  st.py=LY()[st.pl]; st.ry=LY()[st.rl];
  const L=()=>st.W*R6.len, BASE=()=>st.W*R6.base*raceEase[key];
  if(R6.lanes){ // игрушки на воде: на каждой паре дорожек своя
    const W=st.W; for(let x=W*.9;x<L()-W*.4;x+=W*(.62+Math.random()*.4)){
      st.obs.push({x,lane:2+Math.floor(Math.random()*2),t:pick(['duck','ball','board']),ph:Math.random()*6});
      st.obs.push({x:x+W*(Math.random()*.3-.15),lane:Math.floor(Math.random()*2),t:pick(['duck','ball','board']),ph:Math.random()*6,dodge:Math.random()<.8});
    }
  }
  function stroke(e){
    if(st.phase!=='go'||busy2) return;
    if(R6.lanes&&e&&e.clientY!=null){ const ly=LY(), y=e.clientY-st.oy, want=y<(ly[2]+ly[3])/2?2:3;
      if(want!==st.pl){st.pl=want; tone(want===2?700:500,.07,'sine',0,.05)} }
    st.pv=Math.min(st.W*.32,st.pv+st.W*.05); tone(rand(500,700),.05,'sine',0,.04);
    restart(S2.btn,'paddle'); clearTimeout(st.pT); st.pT=setTimeout(()=>S2.btn.classList.remove('paddle'),340);
  }
  handlers2={move(){},down:stroke};
  (async()=>{
    await wait(400); if(!alive())return; talk2(P,R6.hi[raceEase[key]<1?1:0],2800);
    await wait(2900); if(!alive())return; talk2(S2,R6.lanes?'Посмотрим! Буду оплывать игрушки!':'Посмотрим!',1600);
    await wait(1700); if(!alive())return;
    for(const n of ['3','2','1']){ const go=$('r-go'); go.textContent=n; restart(go,'pop'); tone(520,.15,'sine',0,.07); await wait(700); if(!alive())return }
    const go=$('r-go'); go.textContent='Старт!'; restart(go,'pop'); tone(880,.3,'triangle',0,.08); st.phase='go';
    setTimeout(()=>{if(alive()){go.textContent='';$('r-tz').style.opacity=.9}},700);
  })();
  async function finish(win){
    st.phase='end'; P.btn.classList.remove('crawl'); $('r-tz').style.opacity=0;
    if(win){
      raceEase[key]=1; restart(S2.btn,'jump'); talk2(S2,R6.me,2400); sfx.fanfare(); banner('Победа!');
      await wait(2500); if(!alive())return; restart(P.btn,'sad'); talk2(P,R6.lose,2800);
      try{localStorage.setItem('spider-ep6-stars-run',String(++stars6))}catch(e){}
      await wait(2900); if(alive()) celebrate2();
    } else {
      raceEase[key]=Math.max(.7,raceEase[key]*.9); restart(P.btn,'laugh'); sfx.laugh(); talk2(P,R6.win,1800);
      await wait(2000); if(!alive())return; talk2(S2,'Ничего! Ещё раз!',1500); setHint(`${R6.name} приплыл первым. Нажми, чтобы попробовать ещё раз`);
      st.phase='retry'; const z=$('r-tz'); z.textContent='Нажми — ещё раз!'; z.style.opacity=1;
      handlers2={move(){},down(){ if(st.phase==='retry'){st.phase='x'; enter2(l2)} }};
    }
  }
  function drawToy(o,x,y,W){
    if(o.t==='duck'){const b=Math.sin(st.t*3+o.ph)*2; g.fillStyle='#ffd23a'; g.beginPath(); g.ellipse(x,y+b,W*.06,W*.045,0,0,7); g.fill(); g.beginPath(); g.arc(x+W*.045,y-W*.02+b,W*.03,0,7); g.fill();
      g.fillStyle='#f39a2e'; g.beginPath(); g.moveTo(x+W*.07,y-W*.03+b); g.lineTo(x+W*.1,y-W*.02+b); g.lineTo(x+W*.07,y-W*.008+b); g.fill(); o.r=W*.055}
    else if(o.t==='board'){g.fillStyle='#ff6fa8'; g.beginPath(); g.roundRect?g.roundRect(x-W*.08,y-W*.045,W*.16,W*.09,W*.03):g.rect(x-W*.08,y-W*.045,W*.16,W*.09); g.fill(); g.fillStyle='#fff'; g.fillRect(x-2,y-W*.03,4,W*.06); o.r=W*.065}
    else {o.r=W*.05; ['#e8483c','#fff','#3d6fe0','#fff','#f5c03a','#fff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.arc(x,y,o.r,i*Math.PI/3+st.t,(i+1)*Math.PI/3+st.t);g.fill()})}
  }
  (function frame(){
    if(!alive()){ro.disconnect();return}
    const now=performance.now(), dt=Math.min(.05,(now-st.last)/1000); st.last=now; st.t+=dt; if(resized){resized=false;size()}
    const W=st.W,H=st.H, ly=LY(), off=W*.12, r=st.sw*.3;
    st.pinv=Math.max(0,st.pinv-dt); st.rinv=Math.max(0,st.rinv-dt);
    if(st.phase==='go'){
      st.pv*=Math.exp(-1.15*dt); st.px+=st.pv*dt;
      const gapK=Math.max(-.25,Math.min(.25,(st.px-st.rx)/(W*.8)));           // соперник держится рядом
      st.rv+=(BASE()*(1+gapK)-st.rv)*Math.min(1,dt*2); st.rx+=st.rv*dt;
      // соперник оплывает игрушки (почти всегда)
      if(R6.lanes){ const ahead=st.obs.find(o=>o.lane<2&&o.lane===st.rl&&o.x>st.rx&&o.x-st.rx<W*.35); if(ahead&&ahead.dodge) st.rl=1-st.rl }
      // столкновения с игрушками
      for(const o of st.obs){ if(!o.r) continue;
        if(o.lane===st.pl&&st.pinv<=0&&Math.abs(o.x-st.px)<r*.8+o.r&&Math.abs(ly[o.lane]-st.py)<r){st.pinv=1;st.pv*=.25;restart(S2.btn,'shake');sfx.yuck();say(S2,pick(['<b>Ой!</b> Игрушка!','<b>Буль!</b>','<b>Ай!</b> Уточка!']),900)}
        if(o.lane===st.rl&&st.rinv<=0&&Math.abs(o.x-st.rx)<r*.8+o.r&&Math.abs(ly[o.lane]-st.ry)<r){st.rinv=1;st.rv*=.3;restart(P.btn,'shake');say(P,'<b>Ай!</b> Кто тут плавает?!',1000)}
      }
      P.btn.classList.add('crawl');
      const lead=st.px>st.rx+W*.05?'me':st.rx>st.px+W*.05?'him':st.lead;
      if(lead!==st.lead&&now-st.taunt>2200){st.taunt=now; st.lead=lead; say(P,bold(pick(lead==='me'?R6.behind:R6.lead)),1300)}
      const m=Math.floor(Math.min(1,st.px/L())*25); if(m>p2){p2=m;render2()}
      if(st.px>=L()||st.rx>=L()){ const win=st.px>=st.rx; p2=win?25:p2; render2(); finish(win) }
    }
    st.py+=(ly[st.pl]-st.py)*Math.min(1,dt*10); st.ry+=(ly[st.rl]-st.ry)*Math.min(1,dt*7);
    st.cam+=(Math.max(0,Math.min(L()+W*.25-W,(st.px+st.rx)/2-W*.35))-st.cam)*Math.min(1,dt*4);
    const c=st.cam;
    g.fillStyle='#3d9be0'; g.fillRect(0,0,W,H); g.fillStyle='#d8eef2'; g.fillRect(0,0,W,H*.14); g.fillRect(0,H*.86,W,H*.14);
    const ropes=R6.lanes?[[H*.18,1],[H*.34,.6],[H*.51,1],[H*.69,.6],[H*.83,1]]:[[H*.2,1],[H*.51,1],[H*.82,1]];
    for(const [y,a] of ropes){ g.globalAlpha=a; for(let x=-(c%24),i=Math.floor(c/24);x<W;x+=24,i++){g.fillStyle=i%2?'#e8483c':'#fff';g.beginPath();g.ellipse(x,y,10,a<1?5:7,0,0,7);g.fill()} g.globalAlpha=1 }
    g.fillStyle='rgb(29 79 138/.6)'; for(const y of ly) g.fillRect(0,y+st.sw*.42,W,3);
    g.fillStyle='rgb(255 255 255/.75)'; g.font=`800 ${Math.round(W*.04)}px Nunito,sans-serif`; g.textAlign='center';
    for(let m=5;m<25;m+=5){const x=m/25*L()-c+off; if(x>-30&&x<W+30){g.fillRect(x-1,H*.14,2,H*.72); g.fillText(m+' м',x,H*.11)}}
    const fx=L()-c+off+st.sw*.4; if(fx<W+20){g.fillStyle='#f1e7d6'; g.fillRect(fx,H*.14,W,H*.72); g.fillStyle='#f5c03a'; g.fillRect(fx-6,H*.14,6,H*.72)}
    for(const o of st.obs){ const x=o.x-c+off; if(x<-60||x>W+60){o.r=o.r||W*.05;continue} drawToy(o,x,ly[o.lane],W) }
    g.fillStyle='#fff'; g.font=`800 ${Math.round(W*.04)}px Nunito,sans-serif`; g.textAlign='left';
    g.fillText(R6.name,8,(R6.lanes?H*.18:ly[0])-(R6.lanes?6:st.sw*.5)); g.fillText('Ты',8,(R6.lanes?H*.51:ly[2])-(R6.lanes?6:st.sw*.5));
    S2.wrap.style.transform=`translate(${st.px-c+off-st.sw/2}px,${st.py-st.sw*.425}px)`;
    P.wrap.style.transform=`translate(${st.rx-c+off-st.sw/2}px,${st.ry-st.sw*.425}px)`;
    requestAnimationFrame(frame);
  })();
}
SCENES.race=alive=>raceScene(alive,'purple');
SCENES.race2=alive=>raceScene(alive,'red');

/* 5. Награждение */
SCENES.medal=function(alive){
  try{stars6=+localStorage.getItem('spider-ep6-stars-run')||stars6}catch(e){}
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="podium" id="r-pod"><div style="height:44px">2</div><div style="height:72px;background:#e0b04a">1</div><div style="height:30px">3</div></div>
    <button class="medalbtn" id="r-medal" aria-label="Медаль"><svg viewBox="0 0 60 80"><path d="M18 0 L30 34 L42 0" stroke="#3d6fe0" stroke-width="8" fill="none"/><circle cx="30" cy="52" r="22" fill="#f5c03a" stroke="#c98f12" stroke-width="4"/><path d="M30 38 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1z" fill="#fff8"/></svg></button>`;
  const s=rr(), pod=$('r-pod'); const C=coachAt(s.width*.18,s.height*.45);
  S2=makeMain(); wearAll(S2,['cap','goggles']);
  const top1=anchor(pod.children[1],.5,0); put(S2,{x:top1.x,y:top1.y-S2.wrap.offsetWidth*.38});
  const P=makeWalker('purple small',{pitch:1.7,rate:1.15,who:'purple',voice:1,label:'Фиолетовый паук'}); P.wrap.classList.add('w-cap','w-goggles');
  const top2=anchor(pod.children[0],.5,0); put(P,{x:top2.x,y:top2.y-P.wrap.offsetWidth*.32});
  const Rd=makeWalker('red small',{pitch:1.05,rate:1.15,who:'red',voice:0,label:'Красный паук'}); Rd.wrap.classList.add('w-cap','w-goggles');
  const top3=anchor(pod.children[2],.5,0); put(Rd,{x:top3.x,y:top3.y-Rd.wrap.offsetWidth*.32});
  const m=$('r-medal'); m.style.left=(s.width*.78)+'px'; m.style.top=(s.height*.3)+'px'; m.style.translate='-50% -50%'; tapme(m,true);
  setHint('Нажми на медаль, и тренер наградит паука');
  setTimeout(()=>alive()&&talk2(C,'Ква! Награждается чемпион заплыва… чёрный паук!',3200),400);
  setTimeout(()=>alive()&&!m.disabled&&talk2(P,'Ты был быстрее меня! Поздравляю!',2600),3900);
  m.onclick=async()=>{
    if(m.disabled) return; m.disabled=true; tapme(m,false);
    const sp=S2.wrap.getBoundingClientRect(), rm=rr(); m.style.left=(sp.left-rm.left+sp.width/2)+'px'; m.style.top=(sp.top-rm.top+sp.height*.62)+'px'; m.style.scale='.4'; sfx.whoosh();
    await wait(950); if(!alive())return;
    m.remove(); S2.wrap.classList.add('w-medal'); restart(S2.btn,'jump'); sfx.fanfare(); banner('Чемпион!'); add2(1,false);
    for(let k=0;k<4;k++) setTimeout(()=>burst(rand(.15,.85)*innerWidth,rand(.25,.5)*innerHeight,55,10),k*300);
    talk2(S2,`Ура! Я научился плавать! И собрал ${stars6} ${plural(stars6,'звёздочку','звёздочки','звёздочек')}!`,3200);
    setTimeout(()=>{ if(!alive())return; P.wrap.classList.add('w-medal','silver'); restart(P.btn,'jump'); sfx.magic();
      speak('Ура, серебро!',P.pitch,P.rate,P.who,P.voice); burst(rr().left+P.wrap.offsetLeft,rr().top+P.wrap.offsetTop,16,5) },3500);
    setTimeout(()=>{ if(!alive())return; Rd.wrap.classList.add('w-medal','bronze'); restart(Rd.btn,'jump'); sfx.magic(); speak('Бронза — тоже медаль!',Rd.pitch,Rd.rate,Rd.who,Rd.voice); burst(rr().left+Rd.wrap.offsetLeft,rr().top+Rd.wrap.offsetTop,16,5) },5600);   // коротко, чтобы облачко не закрывало чемпиона
    try{ if(stars6>lsGet('spider-ep6-stars',-1)) lsSet('spider-ep6-stars',stars6) }catch(e){}
    EPS.fin=['Паук научился плавать!',`Медаль и ${stars6} ⭐`];
    l2=EPX.length; lsSet(EPS.store,l2); render2();
  };
};
