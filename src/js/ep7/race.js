
/* =====================================================================
   ЭПИЗОД 7 — БОЛЬШОЙ ЗАБЕГ
   Много пауков на беговой дорожке. Обогнал всех — 100 игровых фунтов в копилку паучка.
   Пришёл не первым — ничего не теряешь, просто бежишь ещё раз (соперники становятся чуть медленнее).
   ===================================================================== */
const EP7=[
  {key:'spr7',   title:'Спринт: бег в ритм',          goal:30, unit:'м', done:''},
  {key:'shop7a', title:'Магазин',                     goal:1,  unit:'',  done:''},
  {key:'sling7', title:'Прыжок с рогатки',            goal:40, unit:'м', done:''},
  {key:'shop7b', title:'Магазин',                     goal:1,  unit:'',  done:''},
  {key:'climb7', title:'Лазание по дереву',           goal:25, unit:'м', done:''},
  {key:'shop7c', title:'Магазин',                     goal:1,  unit:'',  done:''},
  {key:'run7d',  title:'Финал: барьерный бег с Серебристым',goal:60, unit:'м', done:''},
  {key:'cup7',   title:'Кубок чемпиона',              goal:1,  unit:'',  done:''}
];
STORIES[7]={n:7,levels:EP7,store:'spider-ep7',fin:['Паук — чемпион олимпиады!',''],
  status(){ const f7=lsGet('spider-ep7',0), bank7=lsGet('spider-ep7-bank',0);
    return (f7>=EP7.length?'Пройден ✓ 🏆':f7>0?({shop:'Магазин',cup7:'Кубок',run7d:'Финал',spr7:'Спринт',sling7:'Рогатка',climb7:'Лазание'}[EP7[f7].key.startsWith('shop')?'shop':EP7[f7].key]||''):'Начать')+(bank7>0?` · 🐷 ${bank7} £`:'') }
};
const COL7={silver:['Серебристый','#9fb3c8'],purple:['Фиолетовый'],green:['Зелёный'],blue:['Синий'],red:['Красный'],orange:['Оранжевый','#f08a1e'],pink:['Розовый','#e85d9a'],yellow:['Жёлтый','#d9b31a']};
const RACE7={
  spr7:{len:3.2,riv:['purple','green','blue'],base:[.11,.12,.13],rhythm:true},
  run7a:{len:3.2,riv:['purple','green','blue'],base:[.125,.14,.15]},
  run7b:{len:4,  riv:['purple','green','orange','blue','red'],base:[.13,.145,.155,.165,.175]},
  run7c:{len:4.8,riv:['purple','green','orange','blue','pink','yellow','red'],base:[.13,.14,.15,.16,.17,.18,.19]},
  run7d:{len:5.4,riv:['silver'],base:[.25]}
};
const ease7={spr7:1,run7a:1,run7b:1,run7c:1,run7d:1};
const ORD7=['первый','второй','третий','четвёртый','пятый','шестой','седьмой','восьмой'];
const TAUNT7={pass:['Ой! Обгоняет!','Эй, куда?!','Быстрый какой!'],lead:['Догоняй!','Не догонишь!','Хи-хи!']};
const TRACK7={spr7:{kind:'stadium',obs:[]},run7d:{kind:'stadium',obs:['hurdle','puddle','stone']},run7a:{kind:'stadium',obs:['hurdle','puddle']},run7b:{kind:'forest',obs:['root','puddle','stump']},run7c:{kind:'night',obs:['hurdle','stone','puddle']}};
const OBS7={hurdle:'Ой! Барьер!',puddle:'Буль! Лужа!',stone:'Ай! Камешек!',root:'Ой! Корень!',stump:'Ай! Пенёк!',banana:'Уи-и-и! Банан!',trip:'Ой! Подножка!'};
const SHOP7=[
  {k:'shoes',d:'бег быстрее',  n:'Кроссовки',        e:'👟',p:150,say:'Кроссовки! Теперь я бегаю быстрее!'},
  {k:'socks',d:'прыжки дальше',  n:'Прыгучие носочки', e:'🧦',p:120,say:'Прыгучие носочки! Теперь я прыгаю дальше!'},
  {k:'helmet',d:'пчёлы и барьеры не страшны', n:'Каска-таран',      e:'⛑️',p:180,say:'Каска-таран! Пчёлы не страшны, а барьеры разлетаются!'},
  {k:'boots',d:'не скользко',  n:'Резиновые сапожки',e:'🥾',p:100,say:'Резиновые сапожки! Лужи и бананы мне не страшны!'},
  {k:'cap',d:'для красоты',    n:'Шапочка',          e:'🧢',p:50, say:'Шапочка! Красота!'},
  {k:'goggles',d:'для красоты',n:'Очки',             e:'🥽',p:80, say:'Очки! Я как настоящий спортсмен!'},
  {k:'medal',d:'для красоты',  n:'Золотая медаль',   e:'🏅',p:200,say:'Золотая медаль! Я чемпион!'}
];
const items7=()=>{try{return JSON.parse(localStorage.getItem('spider-ep7-items'))||[]}catch(e){return []}};
const LOOK7=['cap','goggles','medal','helmet','shoes','socks','boots'];   // всё купленное видно на пауке
function race7(alive,key){
  const R=RACE7[key], TR=TRACK7[key], N=R.riv.length, n=N+1, me=Math.floor(n/2), own=items7();
  const stepK=own.includes('shoes')?1.1:1, JD=own.includes('socks')?.75:.55;
  const RH=!!R.rhythm, BEAT=.55, TRV=1.7;   // спринт: кружочки едут к колечку — нажать, когда кружок в колечке
  room.className='room'; room.innerHTML=`<canvas class="cv" id="r-cv"></canvas><div class="race-go" id="r-go"></div>
    <div class="tapzone" id="r-tz">${RH?'Жми, когда кружок в колечке!':'Жми или смахни → бег · ↑ прыжок'}</div>`;
  const tz=$('r-tz'); tz.style.bottom='3%';
  const cv=$('r-cv'), g=cv.getContext('2d');
  S2=makeMain('small free'); wearAll(S2,own.filter(k=>LOOK7.includes(k)));
  const riv=R.riv.map((c,i)=>{ const [name,col]=COL7[c];
    const w=makeWalker((col?'':c)+' small free',{pitch:1.3,rate:1.15,who:'r7',voice:1,label:name+' паук'});
    if(col) w.wrap.style.setProperty('--spider',col);
    return {w,c,name,lane:i<me?i:i+1,base:R.base[i],sty:['steady','sprint','finish'][i%3],x:0,v:0,fin:false,ph:Math.random()*6,stun:0,jt:-1} });
  setHint(RH?'Кружочки едут к колечку. Нажимай, когда кружок в колечке! Медаль — первым трём':key==='run7d'?'Жми или смахивай вправо — бежать, смахни вверх — прыжок. Обгони Серебристого!':'Жми или смахивай вправо — бежать, смахни вверх — прыжок');
  if(RH) $('r-tz').style.bottom='2%';
  // всё в долях ширины экрана: x=1 — одна ширина
  const st={notes:[],earned:0,W:0,H:0,sw:0,px:0,pv:0,jt:-1,jd:JD,stun:0,turbo:0,tick:0,t:0,last:performance.now(),phase:'count',cam:0,taunt:0,bub:0,place:n,pfin:false,fx:[],dashUsed:false,trip:null,tickled:false,blueFell:false};
  window._r7={st,riv,me};   // для проверок
  const top=()=>st.H*.24, bot=()=>st.H*.86, lh=()=>(bot()-top())/n, laneY=i=>top()+lh()*(i+.5);
  function size(){const r=rr(),dpr=Math.min(2,devicePixelRatio||1);st.W=r.width;st.H=r.height;
    const w=Math.min(st.H*.62/n*1.7,st.W*.2); [S2,...riv.map(r=>r.w)].forEach(t=>t.wrap.style.width=w+'px'); st.sw=w;
    cv.width=Math.round(st.W*dpr);cv.height=Math.round(st.H*dpr);g.setTransform(dpr,0,0,dpr,0,0)}
  size(); let resized=false; const ro=new ResizeObserver(()=>{resized=true}); ro.observe(room);
  const L=R.len, goal=EPX[l2].goal, M=L/goal;   // M — один метр
  let bank=lsGet('spider-ep7-bank',0);
  // препятствия на всех дорожках и бонусы на дорожке игрока
  const obs=[];
  for(let i=0;i<n&&TR.obs.length;i++){ const mine=i===me; let x=(mine?.85:1)+Math.random()*.3;
    while(x<L-.35){ obs.push({x,lane:i,t:pick(TR.obs)}); x+=mine?rand(.6,.9):rand(.9,1.4) } }
  for(let x=.6;x<L-.4;x+=rand(.32,.55)){ if(obs.some(o=>o.lane===me&&Math.abs(o.x-x)<.16)) continue;
    const r=Math.random(); obs.push({x,lane:me,t:RH?'coin':r<.45?'coin':r<.66?'fly':r<.83?'banana':'spring',bonus:true}) }
  window._r7.obs=obs;
  const air=(jt,jd)=>jt>=0&&jt/jd>.08&&jt/jd<.92;
  const jumpH=(jt,jd)=>jt<0?0:Math.sin(Math.PI*Math.min(1,jt/jd))*lh()*1.2;
  function jump(big,fwd){ if(st.phase!=='go'||st.jt>=0) return; st.jt=0; st.jd=JD*(big?1.8:fwd?1.25:1); st.fwd=!!(fwd||big); big?sfx.boing():sfx.jump(); restart(S2.btn,'jump') }
  function float(text,col){ st.fx.push({x:st.px,y:laneY(me)-st.sw*.6,text,col:col||'#fff',k:0}) }
  function bubble(t,html,ms,force){ const now=performance.now(); if(!force&&now-st.bub<900) return; st.bub=now; say(t,html,ms) }
  function hit(kind,o){
    const X0=()=>{const r=rr();return {x:r.left+(o.x-st.cam+.14)*st.W,y:r.top+laneY(me)}};
    if(o&&own.includes('helmet')&&['hurdle','stone','root','stump'].includes(kind)){   // каска: препятствие разлетается
      o.broken=true; const p=X0(); burst(p.x,p.y,22,6,['#c9a06a','#8d9199','#fff','#e8483c']); ringFx(p.x,p.y,'#ffd23a'); sfx.thud(); noise(.2,1200,300,.08); jolt();
      st.pv*=.9; float('Бах!','#ffd23a'); restart(S2.btn,'jump'); return }
    if(own.includes('boots')&&(kind==='puddle'||kind==='banana')){                       // сапожки: не скользко
      if(o) o.broken=kind==='banana'; float(kind==='puddle'?'Шлёп!':'Не скользко!','#bfe6ff'); if(kind==='puddle') sfx.water(); return }
    st.pv*=kind==='banana'?.08:.15; st.stun=.55; kind==='puddle'?sfx.splash():sfx.thud(); jolt(); restart(S2.btn,kind==='banana'?'laugh':'shake');
    if(kind==='banana'){ S2.btn.style.rotate='0deg'; S2.btn.animate([{rotate:'0deg'},{rotate:'360deg'}],{duration:600}); sfx.whoosh() }
    bubble(S2,bold(OBS7[kind]),1000,true);
  }
  // нажатие — шаг; смахнуть вправо — рывок вперёд; вверх или по диагонали вверх — прыжок
  let p0=null;
  const now0=()=>performance.now();
  const step=k=>{ const t=st.tick>0?.5:1; st.pv=Math.min(.4,st.pv+k*stepK*t*(st.stun>0?.4:1)) };
  handlers2={
    down(e){ if(st.phase!=='go'||busy2) return; p0={x:e.clientX,y:e.clientY,used:false};
      if(RH){ // ближайший кружок у колечка: точно — большой шаг, примерно — поменьше, мимо — почти ничего
        const nt=st.notes.filter(n=>!n.j&&Math.abs(n.t-st.t)<.2).sort((a,b)=>Math.abs(a.t-st.t)-Math.abs(b.t-st.t))[0];
        if(!nt){ st.combo=0; st.pv*=.7; tone(220,.05,'triangle',0,.03); if(now0()-st.bub>2500) bubble(S2,'<b>Подожди</b> кружочек!',1000); return }
        const off=Math.abs(nt.t-st.t); nt.j=off<.11?'great':'good'; nt.jt=st.t;
        if(nt.j==='great'){ st.combo=Math.min(5,(st.combo||0)+1); step(.1*(1+.06*st.combo)); tone(1200,.06,'square',0,.03); noise(.05,4000,2500,.05); float(st.combo>=3?`Отлично! ×${st.combo}`:'Отлично!','#ffe27a') }
        else { st.combo=0; step(.06); tone(800,.05,'triangle',0,.03); float('Хорошо','#fff') }
        return }
      step(.05); tone(rand(300,420),.04,'triangle',0,.035) },
    move(e){ if(!p0||p0.used||!(e.buttons&1)||st.phase!=='go') return;
      const dx=e.clientX-p0.x, dy=e.clientY-p0.y; if(Math.hypot(dx,dy)<28) return; p0.used=true;
      if(dy<-20&&-dy>Math.abs(dx)*.45){ const fwd=dx>15&&dx>-dy*.35; jump(false,fwd); if(fwd) step(.08) }   // вверх или вверх-вправо
      else if(dx>0){ step(.08); tone(700,.12,'sine',0,.04,1200); float('Вжух!','#fff') } },  // рывок вправо
    up(){p0=null}
  };
  (async()=>{
    await wait(400); if(!alive())return;
    const intro={spr7:'Спринт! Барабан стучит: бум, бум, бум! Нажимай в такт — и я помчусь!',run7a:'Стадион! Через барьеры и лужи надо прыгать! Если обгоню всех, мне дадут сто фунтов!',
                 run7b:'Забег по лесу! Тут корни, пеньки и лужи!',run7c:'Ночной забег! Семь соперников! Ничего не вижу… ой, фонарики!',
                 run7d:'Финал! Серебристый паук — самый быстрый на свете! Кто победит, получит кубок!'}[key];
    talk2(S2,intro,3400);
    await wait(3600); if(!alive())return;
    for(const w of ['На старт!','Внимание!']){ const go=$('r-go'); go.textContent=w; restart(go,'pop'); tone(520,.15,'sine',0,.07); speak(w,1.2,1.05,'ann',1); await wait(1000); if(!alive())return }
    const go=$('r-go'); go.textContent='Марш!'; restart(go,'pop'); tone(880,.3,'triangle',0,.08); speak('Марш!',1.2,1.1,'ann',1); st.phase='go'; st.t0=st.t; st.notes=[];
    setTimeout(()=>{if(alive()){go.textContent='';tz.style.opacity=.9}},700);
  })();
  async function finish(place){
    st.phase='end'; tz.style.opacity=0;
    const need=key==='run7d'?1:3;
    if(place<=need){ ease7[key]=1;
      if(key==='run7d'){ const bank=lsGet('spider-ep7-bank',0)+100+st.earned; lsSet('spider-ep7-bank',bank); restart(S2.btn,'jump'); sfx.fanfare(); banner('🏆 +100 £');
        for(let k=0;k<3;k++) setTimeout(()=>burst(rand(.2,.8)*innerWidth,rand(.25,.45)*innerHeight,40,8),k*260);
        talk2(S2,'Я обогнал Серебристого! Я чемпион!',3000); await wait(3000); if(alive()) celebrate2() }
      else award7(alive,key,place,st.earned);
    } else { ease7[key]=Math.max(.7,ease7[key]*.9); retry7(alive,key,place,riv.find(r=>r.order===1)?.w,need) }
  }
  // хитрости соперников
  function specials(dt){
    const P=riv.find(r=>r.c==='purple'), G=riv.find(r=>r.c==='green'), Bl=riv.find(r=>r.c==='blue'), Sv=riv.find(r=>r.c==='silver');
    const rt=st.t-st.t0, away=st.px>.7;   // хитрости — только когда забег уже идёт, а не на старте, где все стоят рядом
    if(Sv&&rt>3&&(st.svNext=st.svNext||st.t+rand(5,8))&&st.t>=st.svNext&&Sv.stun<=0){ st.svNext=st.t+rand(6,9); Sv.v=Math.max(Sv.v,.36); bubble(Sv.w,'<b>Вжух!</b> Я быстрее молнии!',1300,true); sfx.whoosh() }
    if(P&&!RH&&!st.trip&&rt>4&&away&&Math.abs(P.x-st.px)<.08&&P.stun<=0){ st.trip={at:st.t+1.5}; say(P.w,'<b>Хи-хи!</b> Сейчас подножку поставлю!',1500); float('Прыгай! ↑','#ffe27a') }
    if(st.trip&&!st.trip.done&&st.t>=st.trip.at){ st.trip.done=true;
      if(air(st.jt,st.jd)){ P.stun=.8; say(P.w,'<b>Мимо!</b> Ой-ой!',1200); bubble(S2,'<b>Перепрыгнул!</b>',1000,true); sfx.boing() }
      else { hit('trip'); restart(P.w.btn,'laugh'); sfx.laugh() } }
    if(Bl&&!st.blueFell&&Bl.x>L*.5){ st.blueFell=true; Bl.stun=1.6; Bl.v=0; obs.push({x:Bl.x+.02,lane:Bl.lane,t:'puddle',done:true,rd:true,rj:true}); say(Bl.w,'<b>Буль!</b> Лужа! Я весь мокрый!',1600); sfx.water() }
    if(G&&!st.tickled&&rt>4&&away&&Math.abs(G.x-st.px)<.06&&G.stun<=0){ st.tickled=true; G.stun=1.3; st.tick=1.3; st.pv*=.3; restart(S2.btn,'laugh');
      say(G.w,'<b>Щекотушки!</b>',1300); setTimeout(()=>say(S2,'<b>Хи-хи-хи!</b> Щекотно!',1200),300); sfx.laugh() }
  }
  let fins=0;
  (function frame(){
    if(!alive()){ro.disconnect();return}
    const now=performance.now(), dt=Math.min(.05,(now-st.last)/1000); st.last=now; st.t+=dt; if(resized){resized=false;size()}
    const W=st.W,H=st.H,off=.14,LH=lh();
    if(RH&&st.phase==='go'){
      // неровный ритм: группы по одному, два и три кружка подряд и паузы; первые четыре — по одному, чтобы привыкнуть
      if(st.nextG===undefined){ st.nextG=st.t0+TRV+BEAT; st.groups=0 }
      while(st.nextG<st.t+TRV+.1){ const u=BEAT/2, g0=st.nextG, r=Math.random();
        const kind=st.groups++<4?1:r<.38?1:r<.68?2:r<.83?3:0;   // 0 — пауза
        for(let i=0;i<kind;i++) st.notes.push({t:g0+i*u,grp:kind});
        st.nextG=g0+(kind===0?2:kind+1)*u }
      for(const n of st.notes){ if(!n.boom&&st.t>=n.t){ n.boom=true; tone(90,.12,'sine',0,.12,55); noise(.04,1800,900,.03) }   // барабан, когда кружок в колечке
        if(!n.j&&st.t>n.t+.2){ n.j='miss'; n.jt=st.t; st.combo=0 } }
      st.notes=st.notes.filter(n=>st.t-n.t<1) }
    if(st.phase!=='count'){
      // игрок
      st.stun=Math.max(0,st.stun-dt); st.tick=Math.max(0,st.tick-dt); st.turbo=Math.max(0,st.turbo-dt);
      st.pv*=Math.exp(-(st.pfin?2.5:1.15)*dt); if(st.turbo>0) st.pv=Math.max(st.pv,.3);
      if(st.tick>0) st.pv=Math.min(st.pv,.05); st.px+=st.pv*dt;
      if(st.jt>=0){st.jt+=dt; if(st.fwd) st.px+=.2*dt; if(st.jt>=st.jd){st.jt=-1; st.fwd=false}}   // прыжок вперёд — паук пролетает дальше
      if(st.phase==='go'){
        for(const o of obs){ if(o.lane!==me||o.done||st.px<o.x-.02) continue; o.done=true;
          if(!o.bonus){ if(!air(st.jt,st.jd)) hit(o.t,o); continue }
          if(o.t==='coin'){ st.earned+=10; tone(1800,.07,'sine',0,.05); tone(2400,.09,'sine',.06,.04); float('+10 £','#ffe27a') }
          else if(o.t==='fly'){ st.pv=Math.max(st.pv,.42); st.turbo=1.4; sfx.chomp(); bubble(S2,'<b>Ням!</b> Турбо-муха!',900,true); float('ТУРБО!','#9cf') }
          else if(o.t==='banana'){ if(!air(st.jt,st.jd)) hit('banana',o) }
          else if(o.t==='spring'){ if(!air(st.jt,st.jd)){ st.jt=-1; jump(true); st.pv=Math.max(st.pv,.4); float('Боинг!','#fff') } }
        }
        specials(dt);
      }
      // соперники
      riv.forEach((r,i)=>{
        r.stun=Math.max(0,r.stun-dt);
        if(st.phase==='go'){
          const pr=r.x/L, prof=r.sty==='sprint'?(pr<.4?1.25:.9):r.sty==='finish'?(pr<.6?.88:1.22):1;
          const rub=Math.max(-.2,Math.min(.2,(st.px-r.x)/.8));
          const target=r.stun>0?0:r.base*1.22*ease7[key]*prof*(1+rub)*(1+.06*Math.sin(st.t*1.7+r.ph));
          r.v+=(target-r.v)*Math.min(1,dt*(r.stun>0?6:2));
        } else if(!r.fin) r.v=Math.max(r.v,.12);
        if(r.x>L+.2) r.v*=Math.exp(-3*dt);
        if(r.jt>=0){r.jt+=dt; if(r.jt>=.55) r.jt=-1}
        for(const o of obs){ if(o.lane!==r.lane) continue;
          if(!o.rj&&r.x>=o.x-.12){ o.rj=true; if(Math.random()<.85) o.willJump=true }
          if(o.willJump&&r.jt<0&&r.x>=o.x-.07&&!o.rd) r.jt=0;
          if(!o.rd&&r.x>=o.x-.02){ o.rd=true; if(!air(r.jt,.55)){ r.stun=.5; r.v*=.2; restart(r.w.btn,'shake');
            if(Math.abs(r.x-st.px)<.5) bubble(r.w,'<b>Ой!</b>',700) } } }
        r.x+=r.v*dt;
        if(!r.fin&&r.x>=L){r.fin=true; r.order=++fins}
        const rr2=r.jt<0&&(r.w.btn.classList.contains('crawl')?r.v>.015:r.v>.05); if(rr2!==r.w.btn.classList.contains('crawl')) r.w.btn.classList.toggle('crawl',rr2);
      });
      const run=st.jt<0&&(S2.btn.classList.contains('crawl')?st.pv>.015:st.pv>.06); if(run!==S2.btn.classList.contains('crawl')) S2.btn.classList.toggle('crawl',run);
      if(st.phase==='go'){
        const place=1+riv.filter(r=>r.x>st.px).length;
        if(place!==st.place&&now-st.taunt>2500&&st.t-st.t0>3){
          const near=riv.reduce((a,b)=>Math.abs(b.x-st.px)<Math.abs(a.x-st.px)?b:a);
          bubble(near.w,bold(pick(place<st.place?TAUNT7.pass:TAUNT7.lead)),1200); st.taunt=now }
        st.place=place;
        const m=Math.floor(Math.min(1,st.px/L)*goal); if(m>p2){p2=m;render2()}
        if(st.px>=L){ st.pfin=true; p2=goal; render2(); st.place=1+riv.filter(r=>r.fin).length; finish(st.place) }
      }
    }
    st.cam+=(Math.max(0,Math.min(L+.3-1,st.px-.38))-st.cam)*Math.min(1,dt*4);
    const c=st.cam, X=x=>(x-c+off)*W;
    drawTrack7(g,st,TR.kind,c,n,me,W,H,top(),bot(),goal,L);
    // препятствия и бонусы
    for(const o of obs){ const x=X(o.x); if(x<-60||x>W+60) continue; if(o.broken||o.bonus&&o.done&&o.t!=='banana') continue;
      drawObs7(g,o.t,x,laneY(o.lane)+LH*.22,LH,st.t) }
    // всплывающие надписи
    g.textAlign='center'; g.font=`900 ${Math.round(W*.045)}px Nunito,sans-serif`;
    for(const f of st.fx){ f.k+=dt; g.globalAlpha=Math.max(0,1-f.k/1.1); g.fillStyle=f.col; g.strokeStyle='rgb(0 0 0/.4)'; g.lineWidth=3;
      g.strokeText(f.text,X(f.x),f.y-f.k*40); g.fillText(f.text,X(f.x),f.y-f.k*40) } g.globalAlpha=1; st.fx=st.fx.filter(f=>f.k<1.1);
    // табло
    g.font=`800 ${Math.round(W*.045)}px Nunito,system-ui,sans-serif`; g.lineWidth=3; g.strokeStyle='rgb(0 0 0/.35)'; g.fillStyle='#fff';
    g.textAlign='left'; const pl=`Место: ${st.place} из ${n}`; g.strokeText(pl,10,H*.07); g.fillText(pl,10,H*.07);
    g.textAlign='right'; const bk=`🐷 ${bank+st.earned} £`; g.strokeText(bk,W-10,H*.07); g.fillText(bk,W-10,H*.07);
    g.textAlign='left'; g.font=`800 ${Math.round(W*.038)}px Nunito,sans-serif`; g.fillStyle='#fff8c0';
    g.fillText('Ты '+['shoes','socks','helmet','boots'].filter(k=>own.includes(k)).map(k=>SHOP7.find(x=>x.k===k).e).join(''),6,top()+LH*me+LH*.38);
    if(RH&&st.phase==='go'){ const ty=H*.16, tx=W*.16, r0=Math.min(W,H)*.045;
      g.fillStyle='rgb(0 0 0/.22)'; g.beginPath(); g.roundRect(tx-r0*1.6,ty-r0*1.5,W-tx+r0*1.6,r0*3,r0*1.5); g.fill();
      g.strokeStyle='#ffe27a'; g.lineWidth=4; g.beginPath(); g.arc(tx,ty,r0*1.25,0,7); g.stroke();
      g.strokeStyle='rgb(255 255 255/.7)'; g.lineWidth=r0*.5; g.lineCap='round';
      for(let i=1;i<st.notes.length;i++){ const a=st.notes[i-1], b=st.notes[i]; if(a.j||b.j||b.t-a.t>BEAT/2+.01) continue;
        g.beginPath(); g.moveTo(tx+(a.t-st.t)/TRV*(W-tx),ty); g.lineTo(tx+(b.t-st.t)/TRV*(W-tx),ty); g.stroke() }
      for(const n of st.notes){ const x=tx+(n.t-st.t)/TRV*(W-tx); if(x>W+r0) continue;
        if(n.j==='great'||n.j==='good'){ const k=(st.t-n.jt)/.35; if(k>1) continue; g.globalAlpha=1-k; g.strokeStyle=n.j==='great'?'#ffe27a':'#fff'; g.lineWidth=4; g.beginPath(); g.arc(tx,ty,r0*(1.2+k*1.5),0,7); g.stroke(); g.globalAlpha=1; continue }
        g.globalAlpha=n.j==='miss'?Math.max(0,.6-(st.t-n.jt)):1; g.fillStyle=n.j==='miss'?'#999':'#fff'; g.beginPath(); g.arc(x,ty+(n.j==='miss'?(st.t-n.jt)*60:0),r0,0,7); g.fill();
        if(!n.j){ g.fillStyle='#e8483c'; g.beginPath(); g.arc(x,ty,r0*.55,0,7); g.fill() } g.globalAlpha=1 } }
    const bob=S2.btn.classList.contains('crawl')?Math.abs(Math.sin(st.t*12))*st.sw*.05*Math.min(1,st.pv/.2):0;
    S2.btn.style.rotate=st.fwd&&st.jt>=0?'14deg':'';
    S2.wrap.style.transform=`translate(${X(st.px)-st.sw/2}px,${laneY(me)-st.sw*.425-jumpH(st.jt,st.jd)-bob}px)`;
    riv.forEach(r=>{const b=r.w.btn.classList.contains('crawl')?Math.abs(Math.sin(st.t*12+r.ph))*st.sw*.05*Math.min(1,r.v/.2):0; r.w.wrap.style.transform=`translate(${X(r.x)-st.sw/2}px,${laneY(r.lane)-st.sw*.425-jumpH(r.jt,.55)-b}px)`});
    requestAnimationFrame(frame);
  })();
}
function drawTrack7(g,st,kind,c,n,me,W,H,top,bot,goal,L){
  const night=kind==='night', forest=kind==='forest', lh=(bot-top)/n, off=.14, X=x=>(x-c+off)*W;
  // небо
  g.fillStyle=night?'#1b2452':forest?'#cfe8c6':'#bfe6f5'; g.fillRect(0,0,W,top);
  if(night){ g.fillStyle='#fff'; for(let i=0;i<24;i++){const x=((i*97-c*W*.1)%W+W)%W, y=(i*37)%(top*.6)+6; g.globalAlpha=.5+.5*Math.sin(st.t*2+i); g.fillRect(x,y,2,2)} g.globalAlpha=1;
    g.fillStyle='#f5e7a1'; g.beginPath(); g.arc(W*.6,top*.3,W*.045,0,7); g.fill() }
  if(forest){ for(let i=Math.floor(c*W*.5/50)-1;i<Math.floor(c*W*.5/50)+W/50+2;i++){ const x=i*50-c*W*.5, h=top*(.55+.25*((i*7919)%5)/5);
      g.fillStyle='#7a5230'; g.fillRect(x+20,top-h*.45,8,h*.45); g.fillStyle=i%2?'#3f8f45':'#2f7a3a'; g.beginPath(); g.arc(x+24,top-h*.55,h*.38,0,7); g.fill() } }
  else { // трибуна со зрителями
    g.fillStyle=night?'#2c3350':'#c9d3de'; g.fillRect(0,top*.55,W,top*.45);
    for(let x=-(c*W*.5%18),i=Math.floor(c*W*.5/18);x<W;x+=18,i++){ g.fillStyle=['#e8483c','#3d6fe0','#f5c03a','#5cbf4f','#e85d9a'][i%5]; g.beginPath(); g.arc(x+9,top*.72+Math.sin(st.t*6+i)*(st.phase==='go'?2:0),5,0,7); g.fill() } }
  // дорожки
  g.fillStyle=night?'#6b3f4a':forest?'#9a6a3e':'#d9663f'; g.fillRect(0,top,W,bot-top);
  g.fillStyle=night?'#22301f':forest?'#5f9a4e':'#8fd07a'; g.fillRect(0,bot,W,H-bot);
  g.fillStyle='rgb(255 255 255/.13)'; g.fillRect(0,top+lh*me,W,lh);
  g.strokeStyle=forest?'rgb(255 255 255/.45)':'#fff'; g.lineWidth=2; g.beginPath(); for(let i=0;i<=n;i++){g.moveTo(0,top+lh*i);g.lineTo(W,top+lh*i)} g.stroke();
  if(night){ // фонари: пятна света на дорожке
    for(let i=Math.floor(c/.6)-1;i<Math.floor(c/.6)+4;i++){ const x=X(i*.6); const gr=g.createRadialGradient(x,top+(bot-top)/2,4,x,top+(bot-top)/2,W*.35);
      gr.addColorStop(0,'rgb(255 230 150/.35)'); gr.addColorStop(1,'rgb(255 230 150/0)'); g.fillStyle=gr; g.fillRect(x-W*.35,top,W*.7,bot-top);
      g.fillStyle='#555'; g.fillRect(x-2,top*.45,4,top*.55); g.fillStyle='#ffe27a'; g.beginPath(); g.arc(x,top*.45,6,0,7); g.fill() } }
  g.fillStyle='rgb(255 255 255/.8)'; g.font=`800 ${Math.round(W*.035)}px Nunito,sans-serif`; g.textAlign='center';
  for(let m=10;m<goal;m+=10){const x=X(m/goal*L); if(x>-30&&x<W+30){g.fillRect(x-1,top,2,bot-top); g.fillText(m+' м',x,top-4)}}
  const sx=X(0); if(sx>-10&&sx<W){g.fillStyle='#fff';g.fillRect(sx-2,top,4,bot-top)}
  const fx=X(L); if(fx>-20&&fx<W+20){ const q=Math.max(6,lh/4); for(let y=top,k=0;y<bot;y+=q,k++) for(let j=0;j<2;j++){g.fillStyle=(k+j)%2?'#141412':'#fff';g.fillRect(fx+j*q,y,q,q)} }
}
function drawObs7(g,t,x,y,s,tt){
  g.save(); g.translate(x,y);
  if(t==='hurdle'){ g.fillStyle='#fff'; g.fillRect(-s*.3,-s*.5,3,s*.5); g.fillRect(s*.3-3,-s*.5,3,s*.5); g.fillStyle='#e8483c'; g.fillRect(-s*.36,-s*.6,s*.72,s*.16); g.fillStyle='#fff'; g.fillRect(-s*.12,-s*.6,s*.24,s*.16) }
  else if(t==='puddle'){ g.fillStyle='#4aa3e8'; g.beginPath(); g.ellipse(0,-s*.05,s*.42,s*.14,0,0,7); g.fill(); g.fillStyle='rgb(255 255 255/.5)'; g.beginPath(); g.ellipse(-s*.12,-s*.08,s*.12,s*.04,0,0,7); g.fill() }
  else if(t==='stone'){ g.fillStyle='#8d9199'; g.beginPath(); g.ellipse(0,-s*.18,s*.26,s*.2,0,0,7); g.fill(); g.fillStyle='#b4b8bf'; g.beginPath(); g.ellipse(-s*.07,-s*.26,s*.09,s*.06,0,0,7); g.fill() }
  else if(t==='root'){ g.strokeStyle='#5a3a1e'; g.lineWidth=s*.12; g.lineCap='round'; g.beginPath(); g.moveTo(-s*.4,0); g.quadraticCurveTo(0,-s*.45,s*.4,0); g.stroke() }
  else if(t==='stump'){ g.fillStyle='#7a5230'; g.fillRect(-s*.22,-s*.45,s*.44,s*.45); g.fillStyle='#c9a06a'; g.beginPath(); g.ellipse(0,-s*.45,s*.22,s*.08,0,0,7); g.fill() }
  else if(t==='coin'){ const k=Math.abs(Math.cos(tt*3)); g.fillStyle='#f5c03a'; g.strokeStyle='#c98f12'; g.lineWidth=2; g.beginPath(); g.ellipse(0,-s*.45,s*.2*k+1,s*.2,0,0,7); g.fill(); g.stroke();
    if(k>.5){g.fillStyle='#8a5a12'; g.font=`900 ${Math.round(s*.26)}px Nunito,sans-serif`; g.textAlign='center'; g.fillText('£',0,-s*.36)} }
  else if(t==='fly'){ const b=Math.sin(tt*8)*2; g.fillStyle='rgb(150 220 255/.35)'; g.beginPath(); g.arc(0,-s*.5+b,s*.3,0,7); g.fill(); g.fillStyle='rgb(220 235 255/.85)';
    g.beginPath(); g.ellipse(-s*.1,-s*.62+b,s*.1,s*.06,-.5,0,7); g.ellipse(s*.1,-s*.62+b,s*.1,s*.06,.5,0,7); g.fill(); g.fillStyle='#3d4048'; g.beginPath(); g.ellipse(0,-s*.5+b,s*.08,s*.12,0,0,7); g.fill() }
  else if(t==='banana'){ g.strokeStyle='#f5d33a'; g.lineWidth=s*.13; g.lineCap='round'; g.beginPath(); g.arc(0,-s*.35,s*.22,.3,Math.PI-.3); g.stroke(); g.fillStyle='#6b4a1e'; g.fillRect(s*.17,-s*.27,4,4) }
  else if(t==='spring'){ g.strokeStyle='#9aa7b2'; g.lineWidth=3; g.beginPath(); for(let i=0;i<=6;i++){g.lineTo((i%2?-1:1)*s*.18,-i*s*.08)} g.stroke(); g.fillStyle='#e8483c'; g.fillRect(-s*.25,-s*.54,s*.5,s*.07) }
  g.restore();
}
SCENES.run7a=alive=>race7(alive,'run7a');
/* ---- Олимпиада: награды и повтор, общие для всех видов ---- */
const MED7=['🥇','🥈','🥉'], PRIZE7=[100,50,25], MEDN7=['золото','серебро','бронзу'];
const medals7=()=>{try{return JSON.parse(localStorage.getItem('spider-ep7-medals'))||{}}catch(e){return {}}};
async function award7(alive,key,place,extra){
  const prize=PRIZE7[place-1]+extra, bank=lsGet('spider-ep7-bank',0)+prize; lsSet('spider-ep7-bank',bank);
  const md=medals7(); if(!md[key]||md[key]>place){ md[key]=place; lsSet('spider-ep7-medals',JSON.stringify(md)) }
  restart(S2.btn,'jump'); sfx.fanfare(); banner(`${MED7[place-1]} +${prize} £`);
  for(let k=0;k<(place===1?3:1);k++) setTimeout(()=>burst(rand(.2,.8)*innerWidth,rand(.25,.45)*innerHeight,place===1?40:24,8),k*260);
  [0,.12,.24,.36,.48].forEach(d=>tone(rand(1500,2100),.08,'sine',d,.05));
  talk2(S2,place===1?'Я первый! Золотая медаль!':`Я ${ORD7[place-1]}! У меня ${MEDN7[place-1]}!`,2800);
  await wait(3000); if(alive()) celebrate2();
}
async function retry7(alive,key,place,winner,need){
  if(winner){ restart(winner.btn,'laugh'); sfx.laugh(); say(winner,'<b>Ха-ха! Я первый!</b>',1800) }
  await wait(1600); if(!alive())return;
  restart(S2.btn,'sad');
  talk2(S2,need===1?`Я пришёл ${ORD7[place-1]}… Надо обогнать всех! Ещё раз!`:`Я пришёл ${ORD7[place-1]}… Хочу на пьедестал! Ещё раз!`,2600);
  setHint(need===1?`Ты ${place}-й. Чтобы получить кубок, нужно прийти первым. Нажми, чтобы попробовать ещё раз`:`Ты ${place}-й. Медаль дают первым трём. Нажми, чтобы попробовать ещё раз`);
  const tz=$('r-tz'); if(tz){ tz.textContent='Нажми — ещё раз!'; tz.style.opacity=1 }
  let gone=false; handlers2={move(){},down(){ if(!gone){gone=true; enter2(l2)} }};
}
async function countdown7(alive,intro,onGo){
  await wait(400); if(!alive())return;
  talk2(S2,intro,3400); await wait(3600); if(!alive())return;
  for(const w of ['На старт!','Внимание!']){ const go=$('r-go'); go.textContent=w; restart(go,'pop'); tone(520,.15,'sine',0,.07); speak(w,1.2,1.05,'ann',1); await wait(1000); if(!alive())return }
  const go=$('r-go'); go.textContent='Марш!'; restart(go,'pop'); tone(880,.3,'triangle',0,.08); speak('Марш!',1.2,1.1,'ann',1); onGo();
  setTimeout(()=>{ if(alive()) go.textContent='' },700);
}
function rivals7(list){
  return list.map(c=>{ const [name,col]=COL7[c];
    const w=makeWalker((col?'':c)+' small free',{pitch:1.3,rate:1.15,who:'r7',voice:1,label:name+' паук'});
    if(col) w.wrap.style.setProperty('--spider',col); return {w,c,name} });
}

SCENES.spr7=alive=>race7(alive,'spr7');
SCENES.run7b=alive=>race7(alive,'run7b');
SCENES.run7c=alive=>race7(alive,'run7c');
SCENES.run7d=alive=>race7(alive,'run7d');
