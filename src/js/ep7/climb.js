/* =====================================================================
   ЛАЗАНИЕ ПО ДЕРЕВУ: нажимаешь на светящийся сучок — паук прыгает на него.
   Иногда сучков два, и на одном сидит пчела — туда лучше не прыгать. На некоторых монетки.
   ===================================================================== */
const CLIMB7={riv:['purple','blue'],base:[1.05,1.15]};
function climb7(alive){
  const key='climb7', own=items7(), goal=EPX[l2].goal;
  room.className='room'; room.innerHTML=`<canvas class="cv" id="r-cv"></canvas><div class="race-go" id="r-go"></div>
    <div class="tapzone" id="r-tz">Нажимай на светящийся сучок!</div>`;
  const tz=$('r-tz'), cv=$('r-cv'), g=cv.getContext('2d');
  S2=makeMain('small free'); wearAll(S2,own.filter(k=>LOOK7.includes(k)));
  const riv=rivals7(CLIMB7.riv).map((r,i)=>({...r,base:CLIMB7.base[i],h:0,v:0,stun:0,fin:false,ph:i*2,gag:false,side:i?.86:.14}));
  setHint('Нажимай на светящийся сучок — паук прыгнет на него. Где сидит пчела, туда не прыгай!');
  // ряды сучков: в каждом метре один или два; если два — на одном пчела
  const rows=[]; let prev=0;
  for(let h=1;h<=goal;h++){
    const two=h>2&&Math.random()<.35, s1=two?-1:(prev===-1?pick([0,1]):prev===1?pick([-1,0]):pick([-1,1]));
    const holds=two?[{s:-1},{s:1}]:[{s:s1}];
    if(two) holds[Math.random()<.5?0:1].bee=true;
    holds.forEach(o=>{ if(!o.bee&&Math.random()<.25) o.coin=true });
    rows.push({h,holds}); prev=holds.find(o=>!o.bee).s }
  const st={W:0,H:0,sw:0,row:0,h:0,from:0,jt:1,side:0,fromSide:0,stun:0,phase:'count',t:0,t0:0,last:performance.now(),cam:0,fx:[],earned:0,place:3,bub:0};
  window._c7={st,riv,rows};
  const PPM=()=>st.H/9;
  function size(){const r=rr(),dpr=Math.min(2,devicePixelRatio||1);st.W=r.width;st.H=r.height;
    const w=Math.min(st.H*.15,st.W*.22); S2.wrap.style.width=w+'px'; riv.forEach(r=>r.w.wrap.style.width=w*.72+'px'); st.sw=w;
    cv.width=Math.round(st.W*dpr);cv.height=Math.round(st.H*dpr);g.setTransform(dpr,0,0,dpr,0,0)}
  size(); let resized=false; const ro=new ResizeObserver(()=>{resized=true}); ro.observe(room);
  const SY=()=>st.H*.66, Yof=h=>SY()-(h-st.cam)*PPM(), sideX=s=>st.W/2+s*st.W*.13;
  const float=(text,col,x,y)=>st.fx.push({x,y,text,col:col||'#fff',k:0});
  const bubble=(t,html,ms,force)=>{const now=performance.now(); if(!force&&now-st.bub<900) return; st.bub=now; say(t,html,ms)};
  function jumpTo(o){
    const r=rows[st.row]; st.from=st.h; st.fromSide=st.side; st.side=o.s; st.jt=0; st.row++; tone(500+st.row*12,.07,'triangle',0,.04); restart(S2.btn,'jump');
    if(o.coin){ o.coin=false; st.earned+=10; tone(1800,.07,'sine',.1,.05); tone(2400,.09,'sine',.16,.04); float('+10 £','#ffe27a',sideX(o.s),Yof(r.h)-20) }
    if(o.bee){ if(own.includes('helmet')){ float('Дзынь! Каска!','#ffd23a',sideX(o.s),Yof(r.h)-20); sfx.boing(); o.bee=false; return }
      setTimeout(()=>{ if(!alive())return; st.stun=.9; st.row=Math.max(0,st.row-2); st.from=st.h; st.fromSide=st.side; st.jt=0; o.bee=false;
        sfx.thud(); restart(S2.btn,'shake'); bubble(S2,'<b>Ай!</b> Пчела! Ж-ж-ж!',1200,true); tone(220,.5,'sawtooth',0,.02,260) },180) }
  }
  handlers2={
    down(e,p){ if(st.phase!=='go'||st.stun>0||st.jt<.6) return; const r=rows[st.row]; if(!r) return;
      // ближайший сучок следующего ряда; можно нажать примерно — по своей половине экрана
      let best=null,bd=1e9; for(const o of r.holds){ const d=Math.hypot(p.x-sideX(o.s),(p.y-Yof(r.h))*.5); if(d<bd){bd=d;best=o} }
      if(r.holds.length===1&&bd>st.W*.32){ float('Сюда!','#ffe27a',sideX(r.holds[0].s),Yof(r.h)-24); return }
      jumpTo(best) },
    move(){}, up(){}
  };
  countdown7(alive,'Лазаем по дереву! Нажимай на светящийся сучок — я на него прыгну!',()=>{ st.phase='go'; st.t0=st.t; tz.style.opacity=.9 });
  let fins=0;
  function finish(place){ st.phase='end'; tz.style.opacity=0; award7(alive,key,place,st.earned) }
  function specials(){
    const rt=st.t-st.t0, P=riv.find(r=>r.c==='purple'), B=riv.find(r=>r.c==='blue');
    if(P&&!P.gag&&rt>6&&P.h>goal*.35){ P.gag=true; P.stun=1.8; P.flip=true; say(P.w,'<b>Смотрите!</b> Я вниз головой!',1700); setTimeout(()=>{P.flip=false},1800) }
    if(B&&!B.gag&&rt>6&&B.h>goal*.55){ B.gag=true; B.stun=1.5; B.h=Math.max(0,B.h-1.5); say(B.w,'<b>Ай!</b> Сова! Уху!',1600); tone(420,.3,'sine',0,.05,380); tone(330,.4,'sine',.35,.05,300) }
  }
  (function frame(){
    if(!alive()){ro.disconnect();return}
    const now=performance.now(), dt=Math.min(.05,(now-st.last)/1000); st.last=now; st.t+=dt; if(resized){resized=false;size()}
    const W=st.W,H=st.H,ppm=PPM();
    st.stun=Math.max(0,st.stun-dt);
    if(st.jt<1){ st.jt=Math.min(1,st.jt+dt/.22) }
    const target=st.row; st.h=st.from+(target-st.from)*(1-Math.pow(1-st.jt,2));
    if(st.phase==='go'){
      const m=Math.floor(Math.min(goal,st.row)); if(m>p2){p2=m;render2()}
      specials();
      if(st.row>=goal&&st.jt>=1){ p2=goal; render2(); st.place=1+riv.filter(r=>r.fin).length; finish(st.place) }
    }
    if(st.phase!=='count') riv.forEach(r=>{ r.stun=Math.max(0,r.stun-dt);
      if(st.phase==='go'){ const rub=Math.max(-.15,Math.min(.15,(st.h-r.h)/6)); r.v=r.stun>0?0:r.base*ease7s[key]*(1+rub)*(1+.1*Math.sin(st.t*1.5+r.ph)) }
      else if(!r.fin) r.v=Math.max(r.v,.9); else r.v=0;
      r.h=Math.min(goal+.4,r.h+r.v*dt); if(!r.fin&&r.h>=goal){r.fin=true;r.order=++fins} });
    if(st.phase==='go') st.place=1+riv.filter(r=>r.h>st.h).length;
    st.cam+=(st.h-st.cam)*Math.min(1,dt*5);
    // небо, облака
    const k=Math.min(1,st.cam/goal), sky=g.createLinearGradient(0,0,0,H); sky.addColorStop(0,mix('#9fd3ef','#5fb0e8',k)); sky.addColorStop(1,mix('#d8efd0','#bfe3f5',k)); g.fillStyle=sky; g.fillRect(0,0,W,H);
    g.fillStyle='rgb(255 255 255/.85)'; for(let i=0;i<6;i++){ const cy=((i*173+st.cam*ppm*.35)%(H+120))-60, cx=((i*97)%100)/100*W; g.beginPath(); g.ellipse(cx,cy,40,14,0,0,7); g.ellipse(cx+22,cy-8,26,12,0,0,7); g.fill() }
    const topY=Yof(goal+.9);
    const trunk=(cx,w)=>{ g.fillStyle='#8a5a32'; g.fillRect(cx-w/2,Math.max(-10,topY),w,H+20); g.strokeStyle='#6b4325'; g.lineWidth=2;
      for(let y=((st.cam*ppm)%34)-34;y<H;y+=34){ if(y<topY) continue; g.beginPath(); g.moveTo(cx-w*.3,y); g.quadraticCurveTo(cx,y+8,cx+w*.25,y+2); g.stroke() }
      if(topY>-80){ g.fillStyle='#3f8f45'; g.beginPath(); g.arc(cx,topY,w*1.4,Math.PI,0); g.fill(); g.beginPath(); g.arc(cx-w*.9,topY+w*.2,w*.8,0,7); g.arc(cx+w*.9,topY+w*.2,w*.8,0,7); g.fill() } };
    riv.forEach(r=>trunk(r.side*W,W*.1)); trunk(W/2,W*.22);
    const gy=Yof(-.5); g.fillStyle='#5f9a4e'; if(gy<H) g.fillRect(0,gy,W,H-gy);
    const fy=Yof(goal); if(fy>-40){ g.fillStyle='#fff'; g.fillRect(W/2-1,fy-H*.16,3,H*.1); g.fillStyle='#e8483c'; g.beginPath(); g.moveTo(W/2+2,fy-H*.16); g.lineTo(W/2+30,fy-H*.14); g.lineTo(W/2+2,fy-H*.12); g.fill() }
    // сучки
    rows.forEach((r,i)=>{ const y=Yof(r.h); if(y<-40||y>H+40) return; const next=i===st.row&&st.phase==='go';
      r.holds.forEach(o=>{ const x=sideX(o.s), R=W*.05;
        if(next&&!o.bee){ g.fillStyle=`rgb(255 230 90/${.35+.25*Math.sin(st.t*8)})`; g.beginPath(); g.arc(x,y,R*2,0,7); g.fill() }
        g.fillStyle=i<st.row?'#6b4325':'#a8774f'; g.strokeStyle='#5a3a1e'; g.lineWidth=3; g.beginPath(); g.ellipse(x,y,R*1.3,R*.7,0,0,7); g.fill(); g.stroke();
        if(o.coin) drawObs7(g,'coin',x,y+R*.2,R*2.2,st.t);
        if(o.bee){ const bx=x+Math.sin(st.t*6+i)*5, by=y-R*1.2+Math.cos(st.t*9+i)*3; g.font=`${Math.round(R*2.2)}px sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText('🐝',bx,by); g.textBaseline='alphabetic' } }) });
    g.fillStyle='rgb(255 255 255/.9)'; g.font=`800 ${Math.round(W*.032)}px Nunito,sans-serif`; g.textAlign='left';
    for(let m=5;m<goal;m+=5){ const y=Yof(m); if(y>-20&&y<H+20) g.fillText(m+' м',W/2+W*.2,y+4) }
    // надписи и табло
    g.textAlign='center'; g.font=`900 ${Math.round(W*.045)}px Nunito,sans-serif`;
    for(const f of st.fx){ f.k+=dt; g.globalAlpha=Math.max(0,1-f.k/1.1); g.fillStyle=f.col; g.strokeStyle='rgb(0 0 0/.4)'; g.lineWidth=3; g.strokeText(f.text,f.x,f.y-f.k*40); g.fillText(f.text,f.x,f.y-f.k*40) } g.globalAlpha=1; st.fx=st.fx.filter(f=>f.k<1.1);
    g.font=`800 ${Math.round(W*.045)}px Nunito,system-ui,sans-serif`; g.lineWidth=3; g.strokeStyle='rgb(0 0 0/.35)'; g.fillStyle='#fff';
    g.textAlign='left'; const pl=`Место: ${st.place} из ${riv.length+1}`; g.strokeText(pl,10,H*.07); g.fillText(pl,10,H*.07);
    g.textAlign='right'; const bk=`🐷 ${lsGet('spider-ep7-bank',0)+st.earned} £`; g.strokeText(bk,W-10,H*.07); g.fillText(bk,W-10,H*.07);
    // пауки
    const sx=sideX(st.fromSide+(st.side-st.fromSide)*st.jt), hop=Math.sin(Math.PI*st.jt)*ppm*.25;
    S2.btn.style.rotate=((st.side-st.fromSide)*(1-st.jt)*20).toFixed(1)+'deg';
    S2.wrap.style.transform=`translate(${sx-st.sw/2}px,${Yof(st.h)-st.sw*.62-hop}px)`;
    riv.forEach(r=>{ const w=r.w.wrap.offsetWidth; r.w.btn.style.rotate=r.flip?'180deg':(Math.sin(st.t*9+r.ph)*(r.v>.2?8:0)).toFixed(1)+'deg';
      r.w.wrap.style.transform=`translate(${r.side*W-w/2}px,${Yof(r.h)-w*.5}px)` });
    requestAnimationFrame(frame);
  })();
}
SCENES.climb7=climb7;

