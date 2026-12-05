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
SCENES.sling7=sling7;
SCENES.climb7=climb7;
SCENES.spr7=alive=>race7(alive,'spr7');

SCENES.run7b=alive=>race7(alive,'run7b');
SCENES.run7c=alive=>race7(alive,'run7c');

/* Магазин: покупки за деньги из копилки. Кроссовки и носочки помогают в забеге, остальное — для красоты */
function shop7(alive,last){
  let bank=lsGet('spider-ep7-bank',0); const own=items7();
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="sbank" id="r-sbank"></div>
    <div class="shop7">${SHOP7.map(it=>`<button class="sitem${own.includes(it.k)?' own':''}" data-k="${it.k}"><span class="se">${it.e}</span><span class="sn">${it.n}</span><span class="sdesc">${it.d}</span><span class="spr">${own.includes(it.k)?'✓ есть':it.p+' £'}</span></button>`).join('')}</div>
    <button class="sdone" id="r-sdone">Готово ›</button>`;
  const s=rr(); S2=makeMain(); wearAll(S2,own.filter(k=>LOOK7.includes(k))); put(S2,{x:s.width*.22,y:s.height*.82});
  const md=medals7(), mt=['spr7','sling7','climb7'].map(k=>md[k]?MED7[md[k]-1]:'').join('');
  const upd=()=>{$('r-sbank').textContent=`🐷 ${bank} £`+(mt?'  '+mt:'')}; upd();
  setHint('Нажми на вещь, чтобы купить её за деньги из копилки');
  setTimeout(()=>alive()&&talk2(S2,'Магазин! Что бы мне купить?',2200),400);
  room.querySelectorAll('.sitem').forEach(b=>b.onclick=()=>{
    if(busy2) return; const it=SHOP7.find(x=>x.k===b.dataset.k);
    if(own.includes(it.k)){ talk2(S2,'Это у меня уже есть!',1400); return }
    if(bank<it.p){ restart(b,'shake'); sfx.yuck(); const need=it.p-bank;
      talk2(S2,`Не хватает ${need} ${need%10===1&&need%100!==11?'фунта':'фунтов'}! Надо ещё медалей!`,2400); return }
    bank-=it.p; lsSet('spider-ep7-bank',bank); own.push(it.k); lsSet('spider-ep7-items',JSON.stringify(own)); upd();
    b.classList.add('own'); b.querySelector('.spr').textContent='✓ есть'; sfx.magic(); restart(S2.btn,'jump');
    const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,18,5);
    if(LOOK7.includes(it.k)) S2.wrap.classList.add('w-'+it.k);
    talk2(S2,it.say,2400);
  });
  $('r-sdone').textContent=last?'На финал ›':'Дальше ›';
  $('r-sdone').onclick=async()=>{ if(busy2||$('r-sdone').disabled) return; $('r-sdone').disabled=true; sfx.click();
    talk2(S2,last?'Теперь финал!':'Вперёд, к следующему виду спорта!',1600); await wait(1500); if(alive()) enter2(l2+1) };
}
SCENES.shop7a=alive=>shop7(alive,false);
SCENES.shop7b=alive=>shop7(alive,false);
SCENES.shop7c=alive=>shop7(alive,true);
SCENES.run7d=alive=>race7(alive,'run7d');

/* Кубок чемпиона после финала */
const CUP7=`<svg viewBox="0 0 120 140"><path d="M30 10 H90 V40 Q90 78 60 82 Q30 78 30 40Z" fill="#f5c03a" stroke="#c98f12" stroke-width="4"/>
  <path d="M30 22 H14 Q10 50 34 56 M90 22 H106 Q110 50 86 56" fill="none" stroke="#c98f12" stroke-width="6"/>
  <rect x="52" y="82" width="16" height="22" fill="#e0a412"/><rect x="34" y="104" width="52" height="14" rx="3" fill="#c98f12"/><rect x="28" y="118" width="64" height="14" rx="3" fill="#8a5a12"/>
  <path d="M60 24 l5 10 11 1.5 -8 7.5 2 11 -10 -5.5 -10 5.5 2 -11 -8 -7.5 11 -1.5z" fill="#fff6"/><path d="M40 18 Q44 40 52 52" stroke="#fff8" stroke-width="4" fill="none"/></svg>`;
SCENES.cup7=function(alive){
  const bank=lsGet('spider-ep7-bank',0), own=items7();
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="podium" id="r-pod"><div style="height:44px">2</div><div style="height:72px;background:#e0b04a">1</div><div style="height:30px">3</div></div>
    <button class="cupbtn" id="r-cup" aria-label="Кубок">${CUP7}</button>`;
  const s=rr(), pod=$('r-pod');
  S2=makeMain(); wearAll(S2,own.filter(k=>LOOK7.includes(k)));
  const top1=anchor(pod.children[1],.5,0); put(S2,{x:top1.x,y:top1.y-S2.wrap.offsetWidth*.38});
  const Sv=makeWalker('small',{pitch:1.1,rate:1.1,who:'r7',voice:1,label:'Серебристый паук'}); Sv.wrap.style.setProperty('--spider','#9fb3c8');
  const top2=anchor(pod.children[0],.5,0); put(Sv,{x:top2.x,y:top2.y-Sv.wrap.offsetWidth*.32});
  const R2=makeWalker('red small',{pitch:1.05,rate:1.15,who:'red',voice:0,label:'Красный паук'});
  const top3=anchor(pod.children[2],.5,0); put(R2,{x:top3.x,y:top3.y-R2.wrap.offsetWidth*.32});
  const c=$('r-cup'); c.style.left=(s.width*.8)+'px'; c.style.top=(s.height*.28)+'px'; tapme(c,true);
  setHint('Нажми на кубок, и паук получит его');
  setTimeout(()=>alive()&&talk2(S2,'Это мой кубок?!',1800),400);
  setTimeout(()=>alive()&&!c.disabled&&say(Sv,'<b>Ты быстрее молнии!</b>',2200),2400);
  c.onclick=async()=>{
    if(c.disabled) return; c.disabled=true; tapme(c,false);
    const sp=S2.wrap.getBoundingClientRect(), rm=rr(); c.style.left=(sp.left-rm.left+sp.width*.92)+'px'; c.style.top=(sp.top-rm.top+sp.height*.3)+'px'; c.style.scale='.6';   // держит кубок лапкой сбоку, облачко не закрывает sfx.whoosh();
    await wait(950); if(!alive())return;
    restart(S2.btn,'jump'); sfx.fanfare(); banner('Чемпион!'); add2(1,false);
    for(let k=0;k<5;k++) setTimeout(()=>burst(rand(.15,.85)*innerWidth,rand(.2,.5)*innerHeight,55,10),k*300);
    talk2(S2,'Ура! Кубок мой! Я чемпион паучьей олимпиады!',3200);
    setTimeout(()=>{ if(alive()){ restart(Sv.btn,'jump'); restart(R2.btn,'jump'); sfx.magic() } },3300);
    EPS.fin=['Чёрный паук — чемпион! 🏆',`В копилке ${bank} £. Можно бежать ещё, копить и покупать!`];
    l2=EPX.length; lsSet(EPS.store,l2); render2();
  };
};
