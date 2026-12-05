/* 6. Плавание на спине: вид сверху, паук плывёт вверх по дорожке, нажатие слева/справа — сдвиг */
SCENES.back=function(alive){
  stars6=lsGet('spider-ep6-stars-run',0)||stars6;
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
  later(()=>alive()&&talk2(S2,'Ложусь на спинку и смотрю в потолок! Плыву!',2400),400);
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
      lsSet('spider-ep6-stars-run',stars6); later(()=>alive()&&celebrate2(),1500)}
    requestAnimationFrame(frame);
  })();
};

