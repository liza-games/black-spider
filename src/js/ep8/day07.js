
/* ---- День 7. Снегопад, три части:
   1) ловить снежинки — они летят пауку в рот (10 штук). Листики трогать нельзя (паук плюётся, минус снежинка).
      Пропущенные снежинки наметают сугробы, листики остаются лежать на снегу, снежинка на паука — он чихает;
   2) приходят друзья: каждый просит снежинку своего цвета (голубую, розовую, золотую) — нажми на такую,
      и она летит другу в рот; не та — «Не та!» (по две каждому, 6 штук);
   3) снега намело — все ложатся в сугроб и делают снежных ангелов: нажимай на паука, он машет лапками (4 ангела) ---- */
// след снежного ангела: крылья, юбочка и голова
const ANGEL7='<svg viewBox="0 0 100 100"><path d="M50 24 C40 24 26 8 8 16 C2 34 20 48 36 52 L22 94 H78 L64 52 C80 48 98 34 92 16 C74 8 60 24 50 24Z" fill="#dcebf7" stroke="#b3cde3" stroke-width="2"/><circle cx="50" cy="15" r="10" fill="#dcebf7" stroke="#b3cde3" stroke-width="2"/></svg>';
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
    if(phase<3){ const u=Math.min(110,heap[bin(s.width*.5)]); put(S2,{x:s.width*.5,y:s.height*.74-Math.max(0,u-28)}) }
    noise(.12,1800,600,.03,0,'highpass',.5); f.remove();
  }
  // снежинка упала прямо на паука — он чихает и стряхивает снег
  let sneezeT=0;
  function onSpider(o){ o.el.remove(); const now=performance.now(); restart(S2.btn,'shake');
    if(now-sneezeT>2500){ sneezeT=now; say(S2,pick(['<b>Апчхи!</b>','<b>Ой, прямо на нос!</b>','<b>Апчхи!</b> Холодно!']),1000); tone(600,.08,'sine',0,.04,900); noise(.25,2500,500,.08,.1,'bandpass',.6) } }
  // снежинки двигаем сами (не CSS-анимацией): тогда точно знаем, где снежинка в момент нажатия, и летит она к пауку оттуда
  const P1=10, P2=16;
  // часть 2: друзья и цветные снежинки
  const TINT={blue:['#5ab4ff','голубую'],pink:['#ff7eb6','розовую'],gold:['#ffc531','золотую']};
  let phase=1, FR=[], wi=0, want=null, whiteSaid=0;
  const fchip=(w,t,ms=1800)=>advChip(w,t,ms,w.col);
  async function phase2(){
    phase=0; talk2(S2,'Смотри, кто пришёл! Друзья тоже хотят снежинок!',2400);
    FR=[['purple',1.7,'#8a3fe0',.12],['red',1.05,'#d62a1e',.29],['green',1.4,'#2f9e44',.86]].map(([cls,pitch,col,x])=>{ const w=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(w,['santa']); w.col=col; w.home=x; put(w,{x:s.width*(x<.5?-.1:1.1),y:s.height*.76}); return w });
    await wait(200); if(!alive()) return; FR.forEach(w=>put(w,{x:s.width*w.home,y:s.height*.76})); await wait(1400); if(!alive()) return;
    FR.forEach(w=>w.btn.addEventListener('click',()=>{ if(phase===2&&FR[wi%3]===w) ask() }));
    setHint('Лови снежинку того цвета, который просит друг!'); phase=2; nextWant(); spawn() }
  function nextWant(){ const prev=want; want=pick(Object.keys(TINT).filter(k=>k!==prev)); ask() }
  // над тем, кто сейчас просит, висит снежинка нужного цвета — чтобы не забыть, когда облачко пропадёт
  let mark=null;
  function ask(){ const w=FR[wi%3]; restart(w.btn,'jump'); fchip(w,`Поймай мне ${TINT[want][1]} снежинку!`,2400);
    mark?.remove(); mark=document.createElement('div'); mark.className='want7'; mark.textContent='❄'; mark.style.setProperty('--tc',TINT[want][0]);
    mark.style.left=w.wrap.style.left; mark.style.top=(parseFloat(w.wrap.style.top)-s.height*.12)+'px'; room.appendChild(mark) }
  // часть 3: снежные ангелы
  async function phase3(){
    phase=3; setHint(''); mark?.remove(); talk2(S2,'Ого, сколько снега намело! Давайте делать снежных ангелов!',2600); await wait(2600); if(!alive()) return;
    const all=[S2,...FR], X=[.38,.14,.62,.86];
    all.forEach((w,i)=>{ put(w,{x:s.width*X[i],y:s.height*.79}); const a=document.createElement('div'); a.className='angel7'; a.innerHTML=ANGEL7; a.style.left=s.width*X[i]+'px'; a.style.top=s.height*.79+'px'; room.appendChild(a); w.angel=a; w.flaps=0 });
    await wait(900); if(!alive()) return; all.forEach(w=>w.btn.classList.add('lie7'));
    setHint('Нажимай на паука — он машет лапками и рисует снежного ангела');
    let done=0;
    all.forEach(w=>w.btn.addEventListener('pointerdown',e=>{ if(phase!==3||w.flaps>=3) return; e.stopPropagation(); w.flaps++;
      restart(w.btn,'flap7'); noise(.25,1600,500,.05,0,'bandpass',.8); w.angel.style.setProperty('--k',w.flaps/3);
      if(w.flaps<3) return;
      const c=center(w.angel); burst(c.cx,c.cy,14,4,['#fff','#e6f6ff']); [1046,1318].forEach((f,q)=>tone(f,.12,'sine',q*.08,.04)); add2(1,false);
      later(()=>{ w.btn.classList.remove('lie7'); if(w===S2) say(S2,'<b>Мой ангел!</b>',1000); else fchip(w,pick(['Смотри, ангел!','Какой красивый!','Хи-хи, я ангел!']),1300) },500);
      if(++done===all.length) later(()=>{ talk2(S2,'Какие красивые снежные ангелы!',2000); later(()=>add2(0),1500) },1400) }));
  }
  let caught=0, n=0, leafSaid=0; const flakes=[];
  function spawn(){
    if(!alive()||phase===0||phase===3) return;
    n++; const r=Math.random(), pr=Math.min(1,p2/P1), kind=phase===2?(r<.62?'tint':'flake'):n<4?'flake':r<.18+pr*.17?'leaf':'flake';
    // в части 2 нужный цвет попадается чаще
    const tint=kind==='tint'?(Math.random()<.45?want:pick(Object.keys(TINT))):null;
    const f=document.createElement('button'); f.className='flake'+(kind==='leaf'?' leaf1':tint?' tint7':''); f.setAttribute('aria-label',kind==='leaf'?'Листик':'Снежинка');
    f.textContent=kind==='leaf'?pick(['🍂','🍁']):'❄'; if(tint) f.style.setProperty('--tc',TINT[tint][0]);
    const st=rr(), sp=phase===2?1.2:1+pr*.7, o={el:f,kind,tint,x:rand(.08,.92)*st.width,y:-30,vy:rand(60,95)*sp*(kind==='leaf'?.85:1),sway:rand(15,35)*(kind==='leaf'?1.8:1),ph:rand(0,6),rot:0,vr:rand(-60,60)*(kind==='leaf'?2:1),eat:0};
    f.style.fontSize=(kind==='leaf'?rand(30,38):rand(30,44))+'px'; room.appendChild(f); flakes.push(o);
    f.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(o.eat||o.bad) return;
      if(kind==='leaf'){ o.bad=1; f.classList.add('bad1'); o.vy=420; o.vr=600; restart(S2.btn,'shake'); tone(220,.18,'sawtooth',0,.04,140);
        say(S2,leafSaid++?pick(['<b>Фу!</b>','<b>Тьфу!</b>','<b>Это листик!</b>']):'<b>Фу! Это же листик!</b> Его не едят',1100);
        if(caught>0){ caught--; add2(-1) } return }
      if(phase===2){
        if(!tint){ if(whiteSaid++%3===0) say(S2,'<b>Ням! А друзьям — цветные!</b>',1100) }
        else if(tint!==want){ const w=FR[wi%3]; o.bad=1; f.classList.add('bad1'); o.vy=300; restart(w.btn,'shake'); tone(260,.15,'triangle',0,.04,200); fchip(w,`Не та! Мне ${TINT[want][1]}!`,1500); return }
        else { const w=FR[wi%3], m=anchor(w.btn,.5,.62); o.eat=1; o.to=w; o.fx=o.x; o.fy=o.y; o.tx=m.x; o.ty=m.y; o.t=0; f.classList.add('eaten'); [1318,1760].forEach((h,q)=>tone(h,.08,'sine',q*.06,.04)); return } }
      const m=anchor(S2.btn,.5,.62); o.eat=1; o.fx=o.x; o.fy=o.y; o.tx=m.x; o.ty=m.y; o.t=0; f.classList.add('eaten'); tone(rand(1500,2100),.08,'sine',0,.04) };
    later(spawn,rand(550,900)/sp);
  }
  spawn();
  let last=performance.now();
  (function tick(now){
    if(!alive()) return; const dt=Math.min(.05,(now-last)/1000); last=now;
    const sx0=parseFloat(S2.wrap.style.left), sy0=parseFloat(S2.wrap.style.top);
    for(let i=flakes.length-1;i>=0;i--){ const o=flakes[i], f=o.el;
      if(o.eat){ o.t=Math.min(1,o.t+dt/.4); const k=o.t*o.t; o.x=o.fx+(o.tx-o.fx)*k; o.y=o.fy+(o.ty-o.fy)*k;
        if(o.t>=1){ f.remove(); flakes.splice(i,1); sfx.chomp(1.3);
          if(o.to){ const w=o.to; restart(w.btn,'jump'); fchip(w,pick(['Ням! Спасибо!','Моя любимая!','Холодненькая! Ура!']),1300); add2(1,false); wi++;
            mark?.remove(); if(p2>=P2) phase3(); else later(nextWant,1400); continue }
          restart(S2.btn,'jump');
          if(phase===2) continue;
          caught++; if(caught%4===2) say(S2,pick(['<b>Ням!</b>','<b>Холодненько!</b>','<b>Вкусно!</b>','<b>Ещё!</b>']),800); add2(1,false);
          if(p2>=P1&&phase===1) phase2(); continue } }
      else { o.y+=o.vy*dt; o.ph+=dt*1.3; o.rot+=o.vr*dt; const x=o.x+Math.sin(o.ph)*o.sway;
        if(o.kind==='flake'&&!o.bad&&Math.abs(x-sx0)<32&&Math.abs(o.y-(sy0-28))<14){ flakes.splice(i,1); onSpider(o); continue }
        if(o.y>groundY(x)-heap[bin(x)]){ o.x=x; flakes.splice(i,1); land(o); continue } }
      const sx=o.eat?0:Math.sin(o.ph)*o.sway;
      f.style.transform=`translate(${(o.x+sx-f.offsetWidth/2).toFixed(1)}px,${(o.y-f.offsetHeight/2).toFixed(1)}px) rotate(${o.rot.toFixed(0)}deg) scale(${o.eat?1-.7*o.t:1})`; }
    requestAnimationFrame(tick);
  })(last);
};
