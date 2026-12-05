
/* ---- День 4. Печём пряники: раскатать тесто, вырезать формочками, испечь (вынуть, когда золотые), украсить по пунктиру ---- */
const GB_SHAPES={
  spider:'<g stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M38 44 L18 30 M38 50 L14 50 M38 56 L18 70 M62 44 L82 30 M62 50 L86 50 M62 56 L82 70"/></g><circle cx="50" cy="54" r="20"/><circle cx="50" cy="32" r="12"/>',
  star:'<path d="M50 10 L61 38 L91 38 L67 56 L76 86 L50 68 L24 86 L33 56 L9 38 L39 38 Z"/>',
  tree:'<path d="M50 8 L74 40 H62 L84 70 H58 V88 H42 V70 H16 L38 40 H26 Z"/>'
};
SCENES.adv4=function(alive){
  room.className='room advkitchen';
  room.innerHTML=`<div class="gbstage" id="r-gs"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.13,y:s.height*.84});
  const gs=$('r-gs');
  const go=fn=>{ if(alive()) fn() };
  // друзья заказывают пряники: каждый хочет свою фигурку, во время выпечки болтают, в конце получают свой пряник
  const FR=[['purple',1.7,'#8a3fe0'],['red',1.05,'#d62a1e'],['green',1.4,'#2f9e44']].map(([cls,pitch,col],k)=>{ const w=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(w,['santa']); w.col=col; put(w,{x:s.width*(.42+k*.21),y:s.height*.88}); return w });
  const fchip=(w,t,ms=1700)=>advChip(w,t,ms,w.col);
  const WANT=['spider','star','tree'].sort(()=>Math.random()-.5), NAMES={spider:'паучка',star:'звёздочку',tree:'ёлочку'};
  talk2(S2,'Давай печь пряники! Друзья уже ждут! Сначала раскатаем тесто!',2600);
  roll();

  // 1. Раскатать тесто: сначала скалкой вправо-влево (тесто растёт вширь), потом вверх-вниз (растёт в высоту).
  //    Звук — мягкий хруст, как у снежного кома во 2-м дне, только ниже и глуше
  function roll(){
    setHint('Води пальцем вправо-влево — раскатывай тесто скалкой');
    gs.innerHTML=`<div class="dough" id="r-dough"></div><div class="pin" id="r-pin"><i></i></div>`;
    // только transform (без пересчёта раскладки), рисуем раз в кадр, размеры сцены меряем один раз — иначе на телефоне тормозит
    const dough=$('r-dough'), pin=$('r-pin'), R0=rr(), W=R0.width, H=R0.height; let ph=0, k=0, k2=0, last=null, acc=0, px=.5, py=.5, queued=false;
    const draw=()=>{ queued=false;
      dough.style.transform=`translate(-50%,-50%) scale(${(1+1*k+.53*k2).toFixed(3)},${(1-.05*k+.36*k2).toFixed(3)})`;
      pin.style.transform=ph===0?`translate(${((px-.5)*.72*W).toFixed(1)}px,-50%)`:`translate(0,-50%) translateY(${((py-.5)*.34*H).toFixed(1)}px) rotate(90deg)` };
    const req=()=>{ if(!queued){ queued=true; requestAnimationFrame(draw) } }; draw();
    const crunch=d=>{ acc+=d; if(acc>22){ acc=0; noise(.09,900-(k+k2)*150,350,.05,0,'bandpass',1.2); tone(240-(k+k2)*40+rand(-15,15),.07,'sine',0,.012) } };
    handlers2={ down(e,p){ last={x:p.x,y:p.y} }, up(){ last=null },
      move(e,p){ if(last===null||!(e.buttons&1)) return; const dx=p.x-last.x, dy=p.y-last.y; last={x:p.x,y:p.y};
        if(ph===0){ px=Math.max(0,Math.min(1,px+dx/W*1.4)); k=Math.min(1,k+Math.abs(dx)/W*.3); crunch(Math.abs(dx)); req();
          if(k>=1){ ph=1; last=null; sfx.pop(); restart(pin,'pop'); talk2(S2,'А теперь вверх-вниз!',1600); setHint('Теперь води пальцем вверх-вниз'); req() } return }
        py=Math.max(0,Math.min(1,py+dy/H*2.2)); k2=Math.min(1,k2+Math.abs(dy)/H*.45); crunch(Math.abs(dy)); req();
        if(k2>=1){ handlers2={}; add2(1,false); sfx.pop(); talk2(S2,'Ровненько! Теперь формочки!',1800); setTimeout(()=>go(cut),900) } } };
  }

  // 2. Вырезать: друг говорит, какой пряник хочет; выбери формочку и нажми на тесто
  function cut(){
    setHint('Слушай, какой пряник хочет друг: выбери формочку и нажми на тесто');
    gs.innerHTML=`<div class="dough flat" id="r-dough"></div><div class="cutters">${['spider','star','tree'].map(k=>`<svg viewBox="0 0 100 100" class="cutter" data-k="${k}">${GB_SHAPES[k]}</svg>`).join('')}</div>`;
    const dough=$('r-dough'); let n=0, sel=null;
    const ask=()=>{ const w=FR[n]; restart(w.btn,'jump'); fchip(w,`Мне — ${NAMES[WANT[n]]}!`,2400) };
    setTimeout(()=>alive()&&ask(),1500);
    FR.forEach((w,i)=>w.btn.onclick=()=>{ if(i===n&&n<3) ask() });
    gs.querySelectorAll('.cutter').forEach(c=>c.addEventListener('pointerdown',e=>{ e.stopPropagation(); if(c.classList.contains('used')) return;
      gs.querySelectorAll('.cutter').forEach(x=>x.classList.remove('pick4')); c.classList.add('pick4'); sel=c.dataset.k; tone(700,.05,'sine',0,.03) }));
    handlers2={ down(e,p){
      const r=dough.getBoundingClientRect(), st=rr(), x=p.x+st.left, y=p.y+st.top;
      if(x<r.left+20||x>r.right-20||y<r.top+20||y>r.bottom-20||n>=3) return;
      if(!sel){ say(S2,'Сначала выбери формочку!',1200); gs.querySelectorAll('.cutter:not(.used)').forEach(c=>restart(c,'shake')); return }
      if(sel!==WANT[n]){ const w=FR[n]; restart(w.btn,'shake'); tone(260,.15,'triangle',0,.04,200); fchip(w,`Нет-нет! Я хочу ${NAMES[WANT[n]]}!`,1800); return }
      const k=sel; sel=null; n++; const c=document.createElement('div'); c.className='gbcut'; c.innerHTML=`<svg viewBox="0 0 100 100">${GB_SHAPES[k]}</svg>`;
      c.style.left=(x-r.left)/r.width*100+'%'; c.style.top=(y-r.top)/r.height*100+'%'; dough.appendChild(c);
      gs.querySelector(`.cutter[data-k="${k}"]`).classList.replace('pick4','used'); fchip(FR[n-1],pick(['Ура! Мой!','Вот это да!','Спасибо!']),1100);
      if(n<3) setTimeout(()=>alive()&&ask(),1300);
      tone(240,.08,'square',0,.03,120); noise(.06,1200,600,.05); restart(c,'stamp');
      add2(1,false);
      if(n>=3){ handlers2={}; talk2(S2,'Три пряника! В духовку!',1800); setTimeout(()=>go(bake),1200) } } };
  }

  // 3. Испечь: пряники за стеклом темнеют; нажать «Достать!», когда они золотые. Рано — пусть ещё пекутся, поздно — подгорели, печём новые
  function bake(){
    setHint('Смотри на пряники и нажми «Достать!», когда они станут золотыми');
    gs.innerHTML=`<div class="oven"><div class="ovwin" id="r-ow">${['spider','star','tree'].map(k=>`<svg viewBox="0 0 100 100" class="ovc">${GB_SHAPES[k]}</svg>`).join('')}</div>
      <div class="ovbar"><i class="z1"></i><i class="z2"></i><i class="z3"></i><b id="r-ob"></b></div><button class="ovbtn" id="r-take">Достать!</button></div>`;
    const ow=$('r-ow'), mark=$('r-ob'); let t0=performance.now(), done=false;
    const T=7000;   // от сырого до горелого
    const col=f=>f<.5?mix('#f2dcb0','#d99a4a',f/.5):f<.8?mix('#d99a4a','#a8662a',(f-.5)/.3):mix('#a8662a','#3a2414',Math.min(1,(f-.8)/.2));
    const said={};
    // во время выпечки облачка друзей — наверху, чтобы не закрывать кнопку «Достать!»
    const ochip=(w,t)=>{ fchip(w,t,1500); if(w._chip){ w._chip.style.top='1%' } };
    (function tick(){ if(!alive()||done) return; const f=Math.min(1,(performance.now()-t0)/T);
      // друзья у духовки: Фиолетовый торопит (рано!), Красный нюхает, Зелёный волнуется, когда пора
      if(f>.15&&!said.a){ said.a=1; ochip(FR[0],'Уже готово? Уже можно?') }
      if(f>.45&&!said.b){ said.b=1; ochip(FR[1],'Ммм, как вкусно пахнет!') }
      if(f>.72&&!said.c){ said.c=1; ochip(FR[2],'Ой-ой, не подгорели бы!') }
      ow.style.color=col(f); mark.style.left=f*100+'%'; ow.classList.toggle('smoke',f>.85);
      if(Math.random()<.04) noise(.3,300,150,.015,0,'lowpass',.6);
      if(f>=1){ burnt(); return } requestAnimationFrame(tick) })();
    function burnt(){ done=true; restart(S2.btn,'laugh'); sfx.laugh(); talk2(S2,'Ой, подгорели! Ничего, испечём новые!',2200); setTimeout(()=>go(bake),2400) }
    $('r-take').onclick=()=>{ if(done) return; const f=(performance.now()-t0)/T;
      if(f<.42){ restart(ow,'shake'); talk2(S2,'Ещё сыроватые! Подождём…',1500); tone(300,.12,'triangle',0,.04); return }
      if(f>.85){ burnt(); return }
      done=true; $('r-take').disabled=true; sfx.magic(); talk2(S2,f<.75?'Золотые! Как надо!':'Румяные! Вкусно пахнет!',1800); add2(1,false); setTimeout(()=>go(decorate),1800) };
  }

  // 4. Украсить: у каждого друга — свой пряник той формы, что он заказал, и свой узор; глазурь цвета друга.
  //    Веди пальцем по пунктиру; пряник готов — улетает к другу
  function decorate(){
    setHint('Веди пальцем по пунктиру — это глазурь');
    talk2(S2,'Теперь украсим каждому его пряник — по точечкам!',2200);
    const BIG={
      spider:'<g stroke="#c9873f" stroke-width="12" stroke-linecap="round"><path d="M70 90 L30 60 M70 100 L22 100 M70 112 L28 140 M78 122 L48 170 M130 90 L170 60 M130 100 L178 100 M130 112 L172 140 M122 122 L152 170"/></g><circle cx="100" cy="105" r="46" fill="#d99a4a" stroke="#b8792e" stroke-width="5"/><circle cx="100" cy="64" r="26" fill="#d99a4a" stroke="#b8792e" stroke-width="5"/><circle cx="91" cy="62" r="4.5" fill="#3a2410"/><circle cx="109" cy="62" r="4.5" fill="#3a2410"/>',
      star:'<path d="M100 14 L123 74 L186 74 L135 112 L154 176 L100 138 L46 176 L65 112 L14 74 L77 74 Z" fill="#d99a4a" stroke="#b8792e" stroke-width="5" stroke-linejoin="round"/><circle cx="90" cy="92" r="4.5" fill="#3a2410"/><circle cx="110" cy="92" r="4.5" fill="#3a2410"/>',
      tree:'<path d="M100 12 L150 78 H126 L170 140 H118 V178 H82 V140 H30 L74 78 H50 Z" fill="#d99a4a" stroke="#b8792e" stroke-width="5" stroke-linejoin="round"/>'};
    // узоры: у каждой формы свои
    const PAT={
      spider:['M68 132 Q100 152 132 132','M58 100 L70 90 L82 100 L94 90 L106 100 L118 90 L130 100 L142 90'],
      star:['M84 112 Q100 124 116 112','M100 30 L100 58 M40 82 L66 84 M160 82 L134 84'],
      tree:['M70 70 Q100 86 130 70','M48 126 Q100 152 152 126']};
    let i=0;
    (function cookie(){
      if(!alive()) return; const k=WANT[i], w=FR[i], P=PAT[k];
      restart(w.btn,'jump'); fchip(w,pick(['Украсишь мой пряник?','А мой — самый красивый?','Мой! Мой! Украшай!']),1600);
      gs.innerHTML=`<div class="gbwrap"><svg viewBox="0 0 200 200" id="r-gbsvg">${BIG[k]}
        ${P.map((d,j)=>`<path class="guide" id="r-gd${j}" d="${d}"/>`).join('')}<g id="r-ice" fill="none" stroke="${w.col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".85"></g></svg></div>`;
      const svg=$('r-gbsvg'), ice=$('r-ice'); restart(svg.parentNode,'pop');
      // точки на каждом пунктире; закрашиваем те, рядом с которыми прошёл палец
      const G=P.map((d,j)=>{ const el=$('r-gd'+j), L=el.getTotalLength(), pts=[]; for(let l=0;l<=L;l+=4){ const q=el.getPointAtLength(l); pts.push({x:q.x,y:q.y,on:false}) } return {el,pts,done:false} });
      const toSvg=e=>{ const r=svg.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*200,y:(e.clientY-r.top)/r.height*200} };
      let path=null, last=null, left=G.length;
      handlers2={
        down(e){ const q=toSvg(e); last=q; path=document.createElementNS('http://www.w3.org/2000/svg','path'); path.setAttribute('d',`M${q.x.toFixed(1)} ${q.y.toFixed(1)}`); ice.appendChild(path) },
        move(e){ if(!path||!(e.buttons&1)) return; const q=toSvg(e); if(Math.hypot(q.x-last.x,q.y-last.y)<2.5) return; last=q;
          path.setAttribute('d',path.getAttribute('d')+` L${q.x.toFixed(1)} ${q.y.toFixed(1)}`); if(Math.random()<.2) tone(rand(900,1300),.04,'sine',0,.02);
          for(const g of G){ if(g.done) continue; for(const pt of g.pts){ if(!pt.on&&Math.hypot(pt.x-q.x,pt.y-q.y)<11) pt.on=true }
            if(g.pts.filter(p=>p.on).length/g.pts.length>=.85){ g.done=true; g.el.classList.add('iced'); g.el.style.stroke=w.col; const r=svg.getBoundingClientRect(), b=g.el.getBBox();
              burst(r.left+(b.x+b.width/2)/200*r.width,r.top+(b.y+b.height/2)/200*r.height,18,4,['#fff',w.col,'#ffe27a']); [1046,1318].forEach((f,q)=>tone(f,.12,'sine',q*.08,.04));
              if(--left===0) give() } } },
        up(){ path=null }
      };
      // пряник готов — улетает к другу
      async function give(){ handlers2={}; await wait(500); if(!alive()) return; ice.style.opacity=.4;
        const r=svg.getBoundingClientRect(), st=rr(), c=document.createElement('div'); c.className='gbgive4'; c.innerHTML=`<svg viewBox="0 0 100 100">${GB_SHAPES[k]}</svg>`;
        c.style.left=(r.left-st.left+r.width/2)+'px'; c.style.top=(r.top-st.top+r.height/2)+'px'; c.style.setProperty('--ic',w.col); room.appendChild(c); svg.parentNode.style.opacity=0; await wait(30);
        c.style.left=parseFloat(w.wrap.style.left)+'px'; c.style.top=(parseFloat(w.wrap.style.top)-st.height*.08)+'px'; await wait(650); if(!alive()) return;
        c.remove(); sfx.chomp(1.2); restart(w.btn,'jump'); fchip(w,pick(['Хрум! Спасибо!','Ням-ням! Красота!','Самый вкусный!']),1300); add2(1,false); await wait(1400); if(!alive()) return;
        if(++i<3) cookie(); else { restart(S2.btn,'jump'); sfx.chomp(1); talk2(S2,'Всем по прянику! А мне — крошки! Ням!',1800); setTimeout(()=>go(()=>add2(1)),1200) } }
    })();
  }
};
