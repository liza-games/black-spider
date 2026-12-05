
/* ---- День 7. Снегопад: ловить снежинки — они летят пауку в рот.
   Вместе со снегом падают последние осенние листики — их трогать нельзя (паук плюётся, минус снежинка).
   Пропущенные снежинки ложатся на землю и наметают сугробы; листики остаются лежать на снегу;
   а если снежинка упадёт прямо на паука — он чихает. Чем ближе к концу, тем быстрее снег и больше листиков ---- */
SCENES.adv7=function(alive){
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="drifts1" id="r-drifts"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.5,y:s.height*.74});
  setHint('Нажимай на снежинки — паук их поймает! Листики не трогай');
  talk2(S2,'Ура, снегопад! Давай ловить снежинки! Только листики — фу, невкусные!',2800);
  // сугробы: делим землю на полоски, каждая упавшая снежинка подсыпает снега в свою полоску (и чуть-чуть в соседние)
  const groundY=x=>{ const W=s.width, u=(x/W-.5)*2; return s.height*(.835+.035*u*u) };
  const NB=9, heap=Array(NB).fill(0), dr=$('r-drifts');
  dr.innerHTML=heap.map((_,k)=>`<i style="left:${(k+.5)/NB*100}%;bottom:${((1-groundY((k+.5)/NB*s.width)/s.height)*100-1.2).toFixed(1)}%"></i>`).join(''); const HB=[...dr.children];
  const bin=x=>Math.max(0,Math.min(NB-1,Math.floor(x/s.width*NB)));
  function land(o){
    const k=bin(o.x), f=o.el;
    if(o.kind==='leaf'){ f.classList.add('lay1'); f.style.transform=`translate(${(o.x-f.offsetWidth/2).toFixed(1)}px,${(groundY(o.x)-heap[k]-f.offsetHeight*.6).toFixed(1)}px) rotate(${rand(-70,70).toFixed(0)}deg) scale(.7)`; return }
    heap[k]+=9; if(k>0) heap[k-1]+=4; if(k<NB-1) heap[k+1]+=4;
    HB.forEach((h,j)=>{ h.style.height=Math.min(110,heap[j])+'px'; h.style.width=(22+Math.min(110,heap[j])/5)+'%' }); restart(HB[k],'pop');
    // паук стоит на сугробе: когда снега под ним много, он забирается повыше
    { const u=Math.min(110,heap[bin(s.width*.5)]); put(S2,{x:s.width*.5,y:s.height*.74-Math.max(0,u-28)}) }
    noise(.12,1800,600,.03,0,'highpass',.5); f.remove();
  }
  // снежинка упала прямо на паука — он чихает и стряхивает снег
  let sneezeT=0;
  function onSpider(o){ o.el.remove(); const now=performance.now(); restart(S2.btn,'shake');
    if(now-sneezeT>2500){ sneezeT=now; say(S2,pick(['<b>Апчхи!</b>','<b>Ой, прямо на нос!</b>','<b>Апчхи!</b> Холодно!']),1000); tone(600,.08,'sine',0,.04,900); noise(.25,2500,500,.08,.1,'bandpass',.6) } }
  // снежинки двигаем сами (не CSS-анимацией): тогда точно знаем, где снежинка в момент нажатия, и летит она к пауку оттуда
  let caught=0, n=0, leafSaid=0; const flakes=[];
  (function spawn(){
    if(!alive()||p2>=EPX[l2].goal) return;
    n++; const r=Math.random(), pr=p2/EPX[l2].goal, kind=n<4?'flake':r<.18+pr*.17?'leaf':'flake';
    const f=document.createElement('button'); f.className='flake'+(kind==='leaf'?' leaf1':''); f.setAttribute('aria-label',kind==='leaf'?'Листик':'Снежинка');
    f.textContent=kind==='leaf'?pick(['🍂','🍁']):'❄';
    const st=rr(), sp=1+pr*.7, o={el:f,kind,x:rand(.08,.92)*st.width,y:-30,vy:rand(60,95)*sp*(kind==='leaf'?.85:1),sway:rand(15,35)*(kind==='leaf'?1.8:1),ph:rand(0,6),rot:0,vr:rand(-60,60)*(kind==='leaf'?2:1),eat:0};
    f.style.fontSize=(kind==='leaf'?rand(30,38):rand(30,44))+'px'; room.appendChild(f); flakes.push(o);
    f.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(o.eat||o.bad) return;
      if(kind==='leaf'){ o.bad=1; f.classList.add('bad1'); o.vy=420; o.vr=600; restart(S2.btn,'shake'); tone(220,.18,'sawtooth',0,.04,140);
        say(S2,leafSaid++?pick(['<b>Фу!</b>','<b>Тьфу!</b>','<b>Это листик!</b>']):'<b>Фу! Это же листик!</b> Его не едят',1100);
        if(caught>0){ caught--; add2(-1) } return }
      const m=anchor(S2.btn,.5,.62); o.eat=1; o.fx=o.x; o.fy=o.y; o.tx=m.x; o.ty=m.y; o.t=0; f.classList.add('eaten'); tone(rand(1500,2100),.08,'sine',0,.04) };
    setTimeout(spawn,rand(550,900)/sp);
  })();
  let last=performance.now();
  (function tick(now){
    if(!alive()) return; const dt=Math.min(.05,(now-last)/1000); last=now;
    const sx0=parseFloat(S2.wrap.style.left), sy0=parseFloat(S2.wrap.style.top);
    for(let i=flakes.length-1;i>=0;i--){ const o=flakes[i], f=o.el;
      if(o.eat){ o.t=Math.min(1,o.t+dt/.4); const k=o.t*o.t; o.x=o.fx+(o.tx-o.fx)*k; o.y=o.fy+(o.ty-o.fy)*k;
        if(o.t>=1){ f.remove(); flakes.splice(i,1); sfx.chomp(1.3); restart(S2.btn,'jump');
          caught++; if(caught%4===2) say(S2,pick(['<b>Ням!</b>','<b>Холодненько!</b>','<b>Вкусно!</b>','<b>Ещё!</b>']),800); add2(1); continue } }
      else { o.y+=o.vy*dt; o.ph+=dt*1.3; o.rot+=o.vr*dt; const x=o.x+Math.sin(o.ph)*o.sway;
        if(o.kind==='flake'&&!o.bad&&Math.abs(x-sx0)<32&&Math.abs(o.y-(sy0-28))<14){ flakes.splice(i,1); onSpider(o); continue }
        if(o.y>groundY(x)-heap[bin(x)]){ o.x=x; flakes.splice(i,1); land(o); continue } }
      const sx=o.eat?0:Math.sin(o.ph)*o.sway;
      f.style.transform=`translate(${(o.x+sx-f.offsetWidth/2).toFixed(1)}px,${(o.y-f.offsetHeight/2).toFixed(1)}px) rotate(${o.rot.toFixed(0)}deg) scale(${o.eat?1-.7*o.t:1})`; }
    requestAnimationFrame(tick);
  })(last);
};
