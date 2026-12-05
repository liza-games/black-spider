/* =====================================================================
   ПРЫЖОК С РОГАТКИ (как в Angry Birds): тянешь паука назад на паутинке-рогатке,
   видна пунктирная дорожка полёта, отпускаешь — летит. Кто дальше прыгнет.
   Сначала прыгают соперники (их флажки остаются), потом у паука три попытки.
   Мир в метрах: земля y=0, рогатка в x=0.
   ===================================================================== */
const SLING7={riv:['purple','green'],dist:[[20,24],[25,30]]};
const ease7s={sling7:1,climb7:1};
function sling7(alive){
  const key='sling7', own=items7(), VMAX=own.includes('socks')?21.5:20, Gm=9.8, H0=1.4, TRIES=3;
  room.className='room'; room.innerHTML=`<canvas class="cv" id="r-cv"></canvas><div class="race-go" id="r-go"></div>
    <div class="tapzone" id="r-tz">Потяни паука назад и отпусти!</div>`;
  const tz=$('r-tz'), cv=$('r-cv'), g=cv.getContext('2d');
  S2=makeMain('small free'); wearAll(S2,own.filter(k=>LOOK7.includes(k)));
  const riv=rivals7(SLING7.riv).map((r,i)=>({...r,best:0,x:-3-i*1.6,y:0,flag:null}));
  riv.forEach(r=>r.w.wrap.style.opacity=.95);
  setHint('Потяни паука пальцем назад, как в рогатке, и отпусти. Пунктир покажет, куда он полетит');
  const coins=[]; for(let i=0;i<6;i++) coins.push({x:rand(9,34),y:rand(2.5,8),done:false});
  const mush={x:rand(17,24)};   // грибок-батут: попал — подпрыгнул дальше
  const st={W:0,H:0,sw:0,ppm:30,phase:'intro',t:0,last:performance.now(),camX:-4,try:0,best:0,flags:[],earned:0,
    sx:0,sy:H0,vx:0,vy:0,rot:0,aim:null,fx:[],sand:[],who:null};
  window._sl7={st,riv,mush};
  const POCKET=()=>({x:0,y:H0});
  function size(){const r=rr(),dpr=Math.min(2,devicePixelRatio||1);st.W=r.width;st.H=r.height;
    st.ppm=Math.min(st.W/11,st.H*.66/10);
    const w=Math.min(st.H*.13,st.W*.18); S2.wrap.style.width=w+'px'; riv.forEach(r=>r.w.wrap.style.width=w*.85+'px'); st.sw=w;
    cv.width=Math.round(st.W*dpr);cv.height=Math.round(st.H*dpr);g.setTransform(dpr,0,0,dpr,0,0)}
  size(); let resized=false; const ro=new ResizeObserver(()=>{resized=true}); ro.observe(room);
  const GY=()=>st.H*.86, X=x=>(x-st.camX)*st.ppm, Y=y=>GY()-y*st.ppm;
  const float=(text,col,x,y)=>st.fx.push({x,y,text,col:col||'#fff',k:0});
  // полёт с отскоком от грибка; возвращает точки (для пунктира и для соперников)
  function simulate(vx,vy,steps,dt=1/60){ let x=0,y=H0,pts=[]; for(let i=0;i<steps;i++){ vy-=Gm*dt; x+=vx*dt; y+=vy*dt; pts.push({x,y}); if(y<=0) break } return pts }
  const aimV=a=>{ const dx=a.x0-a.x, dy=a.y-a.y0, len=Math.hypot(dx,dy), pw=Math.min(1,len/(st.W*.32));
    let ang=Math.atan2(dy,dx); ang=Math.max(.17,Math.min(1.4,ang)); return {pw,vx:Math.cos(ang)*pw*VMAX,vy:Math.sin(ang)*pw*VMAX,len:Math.min(len,st.W*.32),ang} };
  function launch(who,vx,vy){ st.who=who; st.sx=0; st.sy=H0; st.vx=vx; st.vy=vy; st.rot=0; st.bounced=false; st.phase='fly'; sfx.whoosh(); tone(500,.25,'sine',0,.05,1400) }
  // скорость, чтобы улететь примерно на D метров под 45°
  function vFor(D){ let lo=3,hi=30; for(let k=0;k<30;k++){ const v=(lo+hi)/2, p=simulate(v*.7071,v*.7071,900); (p[p.length-1].x<D)?lo=v:hi=v } return lo }
  handlers2={
    down(e,p){ if(st.phase!=='aim') return; st.aim={x0:p.x,y0:p.y,x:p.x,y:p.y}; tone(300,.08,'triangle',0,.03) },
    move(e,p){ if(!st.aim||!(e.buttons&1)) return; st.aim.x=p.x; st.aim.y=p.y; const v=aimV(st.aim); if(Math.random()<.2) tone(200+v.pw*500,.04,'sine',0,.02) },
    up(){ if(!st.aim||st.phase!=='aim') return; const v=aimV(st.aim); st.aim=null;
      if(v.pw<.15){ float('Тяни сильнее!','#ffe27a',0,H0+2); return }
      launch('me',v.vx,v.vy); tz.style.opacity=0 }
  };
  async function rivalsJump(){
    for(const r of riv){
      if(!alive()) return;
      r.x=0; r.y=H0; st.rivNow=r; say(r.w,'<b>Моя очередь!</b>',1200); await wait(1100); if(!alive()) return;
      const D=rand(...SLING7.dist[riv.indexOf(r)])*ease7s[key], v=vFor(D);
      launch(r,v*.7071,v*.7071);
      if(r.c==='purple') r.w.btn.animate([{rotate:'0deg'},{rotate:'-720deg'}],{duration:1600});
      while(st.phase==='fly'&&alive()) await wait(100);
      if(!alive()) return;
      r.best=st.landX; r.flag={x:st.landX,c:COL7[r.c][1]||{purple:'#8b5cd6',green:'#4caf50'}[r.c]};
      say(r.w,r.c==='purple'?`<b>Сальто!</b> ${Math.round(st.landX)} м!`:`<b>Пчух!</b> ${Math.round(st.landX)} м!`,1600); await wait(1500);
      r.x=-3-riv.indexOf(r)*1.6; r.y=0; st.rivNow=null; st.camX=-4;
    }
  }
  (async()=>{
    await wait(400); if(!alive())return;
    talk2(S2,'Прыжок с рогатки! Тяни меня назад и отпускай — кто дальше улетит?',3200); await wait(3400); if(!alive())return;
    await rivalsJump(); if(!alive())return;
    nextTry();
  })();
  function nextTry(){
    if(st.try>=TRIES){ return finish() }
    st.try++; st.sx=0; st.sy=H0; st.vx=st.vy=0; st.rot=0; st.who='me'; st.phase='aim'; st.camX=-4;
    const go=$('r-go'); go.textContent=`Попытка ${st.try} из ${TRIES}`; restart(go,'pop'); setTimeout(()=>{ if(alive()&&go.textContent.startsWith('Попытка')) go.textContent='' },1200);
    tz.style.opacity=.9; if(st.try===1) setTimeout(()=>alive()&&st.phase==='aim'&&talk2(S2,'Тяни меня назад!',1500),1300);
  }
  function finish(){
    st.phase='end'; tz.style.opacity=0;
    const place=1+riv.filter(r=>r.best>st.best).length; st.place=place; p2=EPX[l2].goal; render2();
    award7(alive,key,place,st.earned);
  }
  function landed(){
    const who=st.who; st.landX=st.sx; st.phase='landed';
    for(let i=0;i<14;i++) st.sand.push({x:st.sx,y:0,vx:rand(-3,3),vy:rand(2,6),k:0});
    sfx.thud(); noise(.25,1500,400,.07);
    if(who!=='me') return;
    const d=st.sx, better=d>st.best; st.best=Math.max(st.best,d); st.flags.push({x:d,c:'#222'});
    const m=Math.floor(Math.min(EPX[l2].goal,st.best)); if(m>p2){p2=m;render2()}
    const rb=Math.max(...riv.map(r=>r.best));
    float(`${Math.round(d)} м!`,better?'#ffe27a':'#fff',d,2.2);
    if(d>rb){ restart(S2.btn,'jump'); talk2(S2,pick(['Дальше всех!','Ух ты, как далеко!','Я лечу как птица!']),1600); sfx.magic() }
    else if(d<8){ restart(S2.btn,'sad'); talk2(S2,'Ой, совсем рядом! Тяни сильнее!',1800) }
    else { talk2(S2,'Ещё чуть-чуть! Целься повыше!',1800) }
    setTimeout(()=>{ if(alive()&&st.phase==='landed') nextTry() },2100);
  }
  (function frame(){
    if(!alive()){ro.disconnect();return}
    const now=performance.now(), dt=Math.min(.04,(now-st.last)/1000); st.last=now; st.t+=dt; if(resized){resized=false;size()}
    const W=st.W,H=st.H,ppm=st.ppm;
    if(st.phase==='fly'){
      for(let k=0;k<3;k++){ const h=dt/3; st.vy-=Gm*h; st.sx+=st.vx*h; st.sy+=st.vy*h; st.rot+=st.vx*h*30;
        if(st.who==='me') for(const c of coins){ if(!c.done&&Math.hypot(c.x-st.sx,c.y-st.sy)<1.1){ c.done=true; st.earned+=10; tone(1800,.07,'sine',0,.05); tone(2400,.09,'sine',.06,.04); float('+10 £','#ffe27a',c.x,c.y+1) } }
        if(st.sy<=0){ st.sy=0;
          if(!st.bounced&&Math.abs(st.sx-mush.x)<1.2){ st.bounced=true; st.vy=Math.abs(st.vy)*.75; st.vx*=1.05; sfx.boing(); float('Боинг!','#fff',st.sx,2); if(st.who==='me') bubble2('<b>Боинг!</b> Грибок-батут!') }
          else { landed(); break } } }
    }
    // камера: во время полёта — за пауком, при прицеливании — у рогатки
    const tgt=st.phase==='fly'||st.phase==='landed'?st.sx-W/ppm*.4:-W/ppm*.3;
    st.camX+=(tgt-st.camX)*Math.min(1,dt*(st.phase==='fly'?6:3));
    // небо, холмы, песочная яма
    const sky=g.createLinearGradient(0,0,0,H); sky.addColorStop(0,'#9fd3ef'); sky.addColorStop(1,'#e8f4dc'); g.fillStyle=sky; g.fillRect(0,0,W,H);
    for(let i=Math.floor(st.camX*ppm*.3/90)-1;i<Math.floor(st.camX*ppm*.3/90)+W/90+2;i++){ const x=i*90-st.camX*ppm*.3; g.fillStyle='#b5d9a0'; g.beginPath(); g.arc(x+45,GY()-10,60,Math.PI,0); g.fill() }
    g.fillStyle='#6fa055'; g.fillRect(0,GY(),W,H-GY());
    const p0=X(6), p1=X(46); g.fillStyle='#f0d38a'; g.fillRect(p0,GY()-3,p1-p0,14);
    g.fillStyle='rgb(255 255 255/.9)'; g.font=`800 ${Math.round(W*.034)}px Nunito,sans-serif`; g.textAlign='center';
    for(let m=10;m<=45;m+=5){ const x=X(m); if(x>-20&&x<W+20){ g.fillRect(x-1,GY()+10,2,8); g.fillText(m+' м',x,GY()+32) } }
    // грибок-батут
    { const x=X(mush.x), y=GY(); g.fillStyle='#f3e7d3'; g.fillRect(x-6,y-18,12,18); g.fillStyle='#e8483c'; g.beginPath(); g.ellipse(x,y-18,ppm*1.1,ppm*.55,0,Math.PI,0); g.fill(); g.fillStyle='#fff'; [[-.5,-.3],[.3,-.35],[0,-.1]].forEach(([a,b])=>{g.beginPath(); g.arc(x+a*ppm,y-18+b*ppm,4,0,7); g.fill()}) }
    // рогатка из двух веточек и паутинки
    const fx0=X(-.35), fx1=X(.35), fy=Y(H0+.5), base=Y(0);
    g.strokeStyle='#7a5230'; g.lineWidth=7; g.lineCap='round'; g.beginPath(); g.moveTo(X(0),base); g.lineTo(X(0),Y(H0-.6)); g.lineTo(fx0,fy); g.moveTo(X(0),Y(H0-.6)); g.lineTo(fx1,fy); g.stroke();
    // флажки соперников и попыток
    const flag=(x,c,lab)=>{ const px=X(x); if(px<-30||px>W+30) return; g.fillStyle='#555'; g.fillRect(px-1,GY()-ppm*2,3,ppm*2); g.fillStyle=c; g.beginPath(); g.moveTo(px+2,GY()-ppm*2); g.lineTo(px+26,GY()-ppm*1.7); g.lineTo(px+2,GY()-ppm*1.4); g.fill();
      if(lab){ g.fillStyle='#fff'; g.font=`900 ${Math.round(W*.032)}px Nunito,sans-serif`; g.textAlign='left'; g.fillText(lab,px+4,GY()-ppm*2.1) } };
    riv.forEach(r=>r.flag&&flag(r.flag.x,r.flag.c,Math.round(r.flag.x)+''));
    st.flags.forEach(f=>flag(f.x,f.x===st.best?'#f5c03a':'#ddd',f.x===st.best?Math.round(f.x)+'':''));
    // монетки
    for(const c of coins){ if(c.done) continue; const x=X(c.x); if(x>-30&&x<W+30) drawObs7(g,'coin',x,Y(c.y)+ppm*.4,ppm*1.2,st.t) }
    // натянутая паутинка и пунктир, как в Angry Birds
    let px=X(st.sx), py=Y(st.sy);
    if(st.phase==='aim'){
      if(st.aim){ const v=aimV(st.aim), k=v.len/Math.hypot(st.aim.x0-st.aim.x,st.aim.y0-st.aim.y||1e-6);
        px=X(0)+(st.aim.x-st.aim.x0)*Math.min(1,k)*.6; py=Y(H0)+(st.aim.y-st.aim.y0)*Math.min(1,k)*.6;
        const pts=simulate(v.vx,v.vy,120,1/30); g.fillStyle='#fff'; pts.forEach((q,i)=>{ if(i%2) return; g.globalAlpha=1-i/pts.length*.8; g.beginPath(); g.arc(X(q.x),Y(q.y),Math.max(2,4-i/30),0,7); g.fill() }); g.globalAlpha=1;
        g.fillStyle='#fff'; g.font=`900 ${Math.round(W*.045)}px Nunito,sans-serif`; g.textAlign='center'; g.fillText(`Сила: ${Math.round(v.pw*100)}%`,W/2,H*.12) }
      else { px=X(0); py=Y(H0)+Math.sin(st.t*3)*2 }
      g.strokeStyle='#fff'; g.lineWidth=3; g.beginPath(); g.moveTo(fx0,fy); g.lineTo(px,py); g.lineTo(fx1,fy); g.stroke();
    } else if(st.phase!=='fly'||st.sx>1){ g.strokeStyle='rgb(255 255 255/.8)'; g.lineWidth=2; g.beginPath(); g.moveTo(fx0,fy); g.quadraticCurveTo(X(0),Y(H0),fx1,fy); g.stroke() }
    // песок, надписи, табло
    st.sand.forEach(s=>{s.k+=dt;s.vy-=12*dt;s.x+=s.vx*dt;s.y=Math.max(0,s.y+s.vy*dt); g.globalAlpha=Math.max(0,1-s.k); g.fillStyle='#e0bf6a'; g.beginPath(); g.arc(X(s.x),Y(s.y),3,0,7); g.fill()}); g.globalAlpha=1; st.sand=st.sand.filter(s=>s.k<1);
    g.textAlign='center'; g.font=`900 ${Math.round(W*.05)}px Nunito,sans-serif`;
    for(const f of st.fx){ f.k+=dt; g.globalAlpha=Math.max(0,1-f.k/1.4); g.fillStyle=f.col; g.strokeStyle='rgb(0 0 0/.4)'; g.lineWidth=3; g.strokeText(f.text,X(f.x),Y(f.y)-f.k*30); g.fillText(f.text,X(f.x),Y(f.y)-f.k*30) } g.globalAlpha=1; st.fx=st.fx.filter(f=>f.k<1.4);
    g.font=`800 ${Math.round(W*.042)}px Nunito,system-ui,sans-serif`; g.lineWidth=3; g.strokeStyle='rgb(0 0 0/.35)'; g.fillStyle='#fff';
    g.textAlign='left'; const tl=st.best?`Лучший: ${Math.round(st.best)} м`:''; g.strokeText(tl,10,H*.06); g.fillText(tl,10,H*.06);
    g.textAlign='right'; const bk=`🐷 ${lsGet('spider-ep7-bank',0)+st.earned} £`; g.strokeText(bk,W-10,H*.06); g.fillText(bk,W-10,H*.06);
    // пауки
    const meFly=st.who==='me'&&(st.phase==='fly'||st.phase==='landed');
    const meX=meFly?X(st.sx):st.phase==='aim'?px:X(-1.6), meY=meFly?Y(st.sy):st.phase==='aim'?py:Y(0);
    S2.btn.style.rotate=(st.who==='me'&&st.phase==='fly'?st.rot:0).toFixed(0)+'deg';
    S2.wrap.style.transform=`translate(${meX-st.sw/2}px,${meY-st.sw*.55}px)`;
    riv.forEach(r=>{ const w=r.w.wrap.offsetWidth, flying=st.who===r&&(st.phase==='fly'||st.phase==='landed'), here=st.rivNow===r;
      const x=flying?X(st.sx):here?X(0):r.best?X(r.best+.6):X(r.x), y=flying?Y(st.sy):here?Y(H0):Y(0);
      r.w.wrap.style.transform=`translate(${x-w/2}px,${y-w*.55}px)` });
    requestAnimationFrame(frame);
  })();
  function bubble2(html){ say(S2,html,900) }
}

SCENES.sling7=sling7;
