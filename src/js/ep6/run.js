/* 2. Пробежка к бассейну: прыжки через препятствия, как в Geometry Dash */
let cfg_run=null;
SCENES.run=function(alive){
  setHint(`Нажми — прыжок, ещё раз в воздухе — выше! Сердечек ${livesFor('run')}, а каждые 2 звёздочки дают ещё одно`);
  later(()=>alive()&&!st.tapped&&talk2(S2,'Если нажать два раза, я прыгну выше!',2600),500);
  const ground=st=>st.H*.8;
  cfg_run={dive:async st=>{
    splash2({x:st.W*.24+st.xoff,y:ground(st)+st.H*.06}); sfx.water(); S2.wrap.classList.add('vanish');
    lsSet('spider-ep6-stars-run',stars6);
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

