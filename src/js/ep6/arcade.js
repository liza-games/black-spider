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

