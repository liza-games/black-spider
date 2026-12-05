
/* ---- День 2. Снеговик всей компанией: все три кома катаешь сам (пальцем влево-вправо), друзья болеют
   и вдвоём ставят каждый ком на место. Потом каждый друг приносит своё украшение: глазки (сам паук — нажми на голову),
   нос (Синий), шарф (Зелёный) — перетащить; пуговки (Красный) — нажать на живот столько раз, сколько скажет;
   колпак (Фиолетовый) — перетащить. В конце общее фото ---- */
SCENES.adv2=function(alive){
  room.className='room advday';
  room.innerHTML=`<div class="snowground"></div><div class="sman" id="r-sman"></div><div class="sball" id="r-ball"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.2,y:s.height*.2});
  { const th=document.createElement('div'); th.className='thread'; th.style.left=s.width*.2+'px'; th.style.height=s.height*.2+'px'; room.prepend(th) }
  const ball=$('r-ball'), man=$('r-sman'), SIZES=[.30,.23,.16];   // доли ширины сцены
  let k=0, size=.06, rot=0, bx=.5, lastX=null, stage='roll', roll=0;
  // друзья: Фиолетовый и Красный болеют и ставят комы, Синий и Зелёный приходят позже с украшениями
  const F={}, GY=s.height*.8, mk=(cls,pitch,col,x)=>{ const w=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(w,['santa']); w.col=col; w.home=x; put(w,{x,y:GY}); w.wrap.style.zIndex=2; return w };
  F.purple=mk('purple',1.7,'#8a3fe0',s.width*.1); F.red=mk('red',1.05,'#d62a1e',s.width*.3);
  const chip=(w,t,ms=1700)=>advChip(w,t,ms,w.col);
  // ком двигаем и растим через transform, раз в кадр, размеры сцены меряем один раз — чтобы не тормозило на телефоне
  const S0=rr(), BW=S0.width*.3; ball.style.width=ball.style.height=BW+'px'; let bq=false;
  const drawNow=()=>{ bq=false; const px=size*S0.width, sc=px/BW; ball.style.transform=`translate(${(bx*S0.width-BW/2).toFixed(1)}px,${(S0.height*.86-BW/2-px/2).toFixed(1)}px) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(0)}deg)` };
  const drawBall=()=>{ if(!bq){ bq=true; requestAnimationFrame(drawNow) } };
  drawBall();
  setHint('Води пальцем влево-вправо — катай снежный ком, он будет расти!');
  talk2(S2,'Слепим снеговика всей компанией? Катай ком пальцем!',2400);
  setTimeout(()=>alive()&&chip(F.purple,'Мы поможем!'),2600);
  // болельщики: не чаще раза в 2,5 с
  let cheerT=0; const CHEER=['Больше! Ещё больше!','Ого, какой ком!','Катай-катай!','Давай-давай!','Вот это да!'];
  const cheer=()=>{ const now=performance.now(); if(now-cheerT<2500) return; cheerT=now; const w=pick([F.purple,F.red]); restart(w.btn,'jump'); chip(w,pick(CHEER),1200) };
  // перетаскивание украшения
  let drag=null;
  handlers2={
    down(e,p){ const c=e.target.closest('.carry2'); if(c&&stage==='drag'){ drag={el:c,dx:p.x-parseFloat(c.style.left),dy:p.y-parseFloat(c.style.top)}; c.classList.add('held'); return } lastX=p.x },
    move(e,p){
      if(drag){ drag.el.style.left=(p.x-drag.dx)+'px'; drag.el.style.top=(p.y-drag.dy)+'px'; return }
      if(stage!=='roll'||lastX===null||!(e.buttons&1)) return; const st=rr(), dx=p.x-lastX; lastX=p.x;
      bx=Math.max(.06,Math.min(.94,bx+dx/st.width)); rot+=dx*1.6; size=Math.min(SIZES[k],size+Math.abs(dx)/st.width*.06); drawBall();
      // мягкий хруст снега каждые ~22px, а тон чуть ниже, чем больше ком
      roll+=Math.abs(dx); if(roll>22){ roll=0; noise(.09,2400-size*3000,700,.045,0,'bandpass',1.4); tone(520-size*600+rand(-20,20),.07,'sine',0,.012); if(Math.random()<.08) cheer() }
      if(size>=SIZES[k]) placeBall() },
    up(e,p){ lastX=null; if(drag){ const d=drag; drag=null; d.el.classList.remove('held'); dropped(d.el) } }
  };
  // ком готов: Фиолетовый и Красный подбегают, берут с двух сторон и ставят на снеговика
  async function placeBall(){
    stage='busy'; const st=S0, px=size*st.width, cy=st.height*.86-px/2;
    const below=[...man.children].reduce((h,c)=>h+c.offsetHeight*.82,0), mx=st.width*.7, my=st.height*(1-.13)-below-px/2;
    put(F.purple,{x:bx*st.width-px/2-st.width*.07,y:cy}); put(F.red,{x:bx*st.width+px/2+st.width*.07,y:cy}); await wait(950); if(!alive()) return;
    chip(F.red,pick(['Раз-два — взяли!','Взяли! Оп!','Тяжёлый!']),1100); restart(F.purple.btn,'jump'); restart(F.red.btn,'jump'); await wait(350); if(!alive()) return;
    ball.style.transition='transform .9s ease-in-out'; ball.style.transform=`translate(${(mx-BW/2).toFixed(1)}px,${(my-BW/2).toFixed(1)}px) scale(${(px/BW).toFixed(3)}) rotate(${rot.toFixed(0)}deg)`;
    put(F.purple,{x:mx-px/2-st.width*.07,y:my}); put(F.red,{x:mx+px/2+st.width*.07,y:my}); await wait(950); if(!alive()) return;
    const b=document.createElement('div'); b.className='sb'; b.style.width=b.style.height=px+'px'; b.style.bottom=below+'px'; man.appendChild(b);
    ball.style.transition='none'; ball.style.opacity=0; sfx.thud(); burst(st.left+mx,st.top+my,20,5,['#fff','#e6f6ff']); add2(1,false); k++;
    put(F.purple,{x:F.purple.home,y:GY}); put(F.red,{x:F.red.home,y:GY});
    if(k<3){ talk2(S2,['Отличный ком! Теперь поменьше!','Ещё один, самый маленький — голова!'][k-1],2000); await wait(900); if(!alive())return; size=.06; bx=.3; rot=0; ball.style.opacity=1; drawBall(); stage='roll'; return }
    await wait(900); if(!alive()) return; decorate();
  }
  // украшения по очереди
  const head=()=>man.children[2], belly=()=>man.children[1];
  const HAT='<svg viewBox="52 36 98 40"><path d="M74 68 Q76 45 100 42 Q123 39 141 57 Q131 54 124 56 Q128 61 127 68 Z" fill="#e8483c" stroke="#b8281e" stroke-width="1.5"/><rect x="70" y="62" width="60" height="10" rx="5" fill="#fff" stroke="#b9c3cb" stroke-width="1.8"/><circle cx="142" cy="58" r="6.5" fill="#fff" stroke="#b9c3cb" stroke-width="1.8"/></svg>';
  const NOSE='<svg viewBox="0 0 40 16"><path d="M0 3 Q2 8 0 13 L38 8 Z" fill="#f08a24"/><path d="M8 5 l1 6 M16 6 l1 4" stroke="#c8651a" stroke-width="1.5"/></svg>';
  const SCARF='<svg viewBox="0 0 100 40"><path d="M6 10 Q50 24 94 10 L94 22 Q50 36 6 22 Z" fill="#2f9e44"/><path d="M20 15 v10 M40 19 v10 M60 19 v10 M80 15 v10" stroke="#8fd49c" stroke-width="4"/><path d="M68 22 L74 40 L86 38 L80 20 Z" fill="#2f9e44"/></svg>';
  const STEPS=[
    {who:'black',kind:'tap',on:head,deco:'eyes',say:'А глазки поставлю я! Нажми на голову снеговика!',hint:'Нажми на голову снеговика'},
    {who:'blue',kind:'drag',item:NOSE,to:head,deco:'nose',say:'Я принёс нос! Перетащи морковку на снеговика!',hint:'Перетащи морковку на голову'},
    {who:'green',kind:'drag',item:SCARF,to:()=>[head(),belly()],deco:'scarf2',say:'Хи-хи! Шарф — чтобы ему не было холодно! Повяжи на шею!',hint:'Перетащи шарф на шею снеговика'},
    {who:'red',kind:'tap',on:belly,deco:'btn2',n:3,say:'А я принёс пуговки! Нажми на живот три раза!',hint:'Нажми на живот снеговика 3 раза'},
    {who:'purple',kind:'drag',item:HAT,to:head,deco:'hat2',say:'А это колпак — как у нас! Надень ему на голову!',hint:'Перетащи колпак на голову'}];
  let si=-1, taps=0, cur=null;
  function put2(d,html){ const t=d==='btn2'?belly():head(), e=document.createElement('span'); e.className='sd '+d; e.innerHTML=html||''; if(d==='eyes') e.innerHTML='<i></i><i></i>';
    if(d==='btn2') e.style.top=(30+taps*22)+'%'; t.appendChild(e); sfx.pop(); restart(t,'wob') }
  async function decorate(){
    si++; if(si>=STEPS.length) return photo(); const st=STEPS[si]; taps=0;
    if(st.who==='black'){ cur=S2; talk2(S2,st.say,2600) }
    else { if(!F[st.who]) F[st.who]=mk(st.who,{blue:.9,green:1.4}[st.who]||1,{blue:'#2f7fd6',green:'#2f9e44'}[st.who]||'#222',s.width*1.1);
      cur=F[st.who]; put(cur,{x:s.width*.36,y:GY}); await wait(950); if(!alive()) return; restart(cur.btn,'jump'); chip(cur,st.say,2800);
      if(st.kind==='drag'){ const c=document.createElement('div'); c.className='carry2 '+st.deco; c.innerHTML=st.item; c.style.left=(s.width*.36)+'px'; c.style.top=(GY-s.height*.2)+'px'; c.dataset.hx=c.style.left; c.dataset.hy=c.style.top; room.appendChild(c); restart(c,'pop') } }
    setHint(st.hint); stage=st.kind==='drag'?'drag':'tap';
  }
  function dropped(el){
    const st=STEPS[si], r=el.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
    const T=[].concat(st.to()), ok=T.some(t=>{ const q=t.getBoundingClientRect(); return cx>q.left-20&&cx<q.right+20&&cy>q.top-30&&cy<q.bottom+20 });
    if(!ok){ el.style.transition='left .3s,top .3s'; el.style.left=el.dataset.hx; el.style.top=el.dataset.hy; setTimeout(()=>el.style.transition='',320); tone(300,.1,'triangle',0,.03); return }
    el.remove(); put2(st.deco,st.item); add2(1,false); stage='busy'; next() }
  async function next(){ const st=STEPS[si]; if(cur!==S2){ chip(cur,pick(['Красота!','Ура!','Ему идёт!']),1100); await wait(1200); if(!alive()) return; put(cur,{x:cur===F.blue?s.width*.5:cur===F.green?s.width*.92:cur.home,y:GY}) } else { say(S2,'<b>Смотрит!</b>',900) } await wait(900); if(alive()) decorate() }
  // нажатия по снеговику: глазки и пуговки
  man.addEventListener('pointerdown',e=>{ if(stage!=='tap') return; const st=STEPS[si], t=st.on(); if(!t.contains(e.target)&&e.target!==t){ tone(300,.1,'triangle',0,.03); if(cur!==S2&&!cur._chip?.isConnected) chip(cur,st.deco==='btn2'?'Пуговки — на живот, на средний ком!':'Нажми на голову!',1400); return }
    e.stopPropagation(); put2(st.deco); taps++;
    if(st.n&&taps<st.n){ say(S2,`<b>${taps}!</b>`,600); return }
    add2(1,false); stage='busy'; next() });
  // общее фото: все вокруг снеговика, вспышка
  async function photo(){
    stage='busy'; setHint(''); const P=[[F.purple,.1],[F.red,.3],[F.blue,.46],[F.green,.92]];
    P.forEach(([w,x])=>put(w,{x:s.width*x,y:GY})); await wait(1000); if(!alive()) return;
    talk2(S2,'Все вместе! Скажите «снег»!',1600); await wait(1700); if(!alive()) return;
    P.forEach(([w])=>restart(w.btn,'jump')); restart(S2.btn,'jump');
    const fl=document.createElement('div'); fl.className='flash2'; room.appendChild(fl); noise(.12,5000,2000,.12,0,'highpass',.7); tone(1800,.05,'square',0,.03); setTimeout(()=>fl.remove(),900);
    await wait(900); if(!alive()) return; chip(F.green,'Хи-хи! Отличное фото!',1500); await wait(1600); if(alive()) add2(1) }
};
