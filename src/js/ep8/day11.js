
/* ---- День 11. Снежинки из бумаги (2 штуки): тапами сложить круглый лист, выбрать форму дырочек, навырезать сколько хочешь
   и развернуть в любой момент. Первая — шестилучевая (сгиб на 12 частей), вторая — восьмилучевая (сгиб на 8 частей).
   Готовая снежинка рисуется на canvas в полном разрешении экрана — без масок, поэтому чёткая на iPhone ---- */
SCENES.adv11=function(alive){
  room.className='room advday snow11';
  const NS='http://www.w3.org/2000/svg', D2R=Math.PI/180, R=90;
  const P=(r,deg)=>`${(r*Math.cos(deg*D2R)).toFixed(2)} ${(r*Math.sin(deg*D2R)).toFixed(2)}`;
  // три снежинки: у каждой свой цвет, своё число лучей и свой набор формочек
  const FL=[{col:'#ffffff',edge:'#9fc4e0',m:6,folds:[180,60,30],vb:[-8,-8,106,62],forms:['circle','diamond','tri']},
            {col:'#e2382c',edge:'#a8231a',m:8,folds:[180,90,45,22.5],vb:[-8,-8,106,48],forms:['heart','star','circle']},
            {col:'#ffd23a',edge:'#c99a12',m:5,folds:[180,72,36],vb:[-8,-8,106,70],forms:['moon','plus','drop'],notch:.5}];
  // формы дырочек: точки многоугольника в единицах радиуса (круг — отдельно)
  const SH={
    circle:null,
    diamond:[[0,-1.4],[1,0],[0,1.4],[-1,0]],
    tri:[[0,-1.3],[1.2,.9],[-1.2,.9]],
    star:Array.from({length:10},(_,k)=>{ const a=-Math.PI/2+k*Math.PI/5, r=k%2?.55:1.35; return [Math.cos(a)*r,Math.sin(a)*r] }),
    plus:[[-.4,-1.3],[.4,-1.3],[.4,-.4],[1.3,-.4],[1.3,.4],[.4,.4],[.4,1.3],[-.4,1.3],[-.4,.4],[-1.3,.4],[-1.3,-.4],[-.4,-.4]],
    moon:[...Array.from({length:13},(_,k)=>{ const a=(-100+k*200/12)*Math.PI/180; return [1.3*Math.cos(a),1.3*Math.sin(a)] }),
          ...Array.from({length:11},(_,k)=>{ const b=(90-k*18)*Math.PI/180; return [-.2+Math.cos(b),1.2*Math.sin(b)] })],
    drop:[[0,-1.55],...Array.from({length:14},(_,k)=>{ const a=(-40+k*260/13)*Math.PI/180; return [.95*Math.cos(a),.35+.95*Math.sin(a)] })],
    heart:Array.from({length:24},(_,k)=>{ const t=k/24*Math.PI*2; return [16*Math.sin(t)**3/14, -(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/14] })};
  const ICON={circle:'<circle cx="0" cy="0" r="1"/>'};
  const wedgeD=th=>`M0 0 L${P(R,0)} L${P(R*(FL[f]?.notch||.8),th)} Z`;
  const sector=th=>th>=359.9?`M${R} 0 A${R} ${R} 0 1 1 ${-R} 0 A${R} ${R} 0 1 1 ${R} 0 Z`:`M0 0 L${P(R,0)} A${R} ${R} 0 ${th>180?1:0} 1 ${P(R,th)} Z`;
  room.innerHTML=`<div class="col11"><div class="pap11" id="r-papw"><svg viewBox="-100 -100 200 200" id="r-pap"><defs><mask id="cut11" maskUnits="userSpaceOnUse" x="-120" y="-120" width="240" height="240"><rect x="-120" y="-120" width="240" height="240" fill="#fff"/><g id="r-holes"></g></mask></defs>
      <g id="r-g"><path id="r-shape" stroke-width="1" mask="url(#cut11)"/></g></svg></div>
    <div class="tools11" id="r-tools">${Object.keys(SH).map(k=>`<button data-k="${k}" aria-label="Форма"><svg viewBox="-1.6 -1.6 3.2 3.2">${k==='circle'?'<circle r="1.1"/>':`<polygon points="${SH[k].map(p=>p.join(',')).join(' ')}"/>`}</svg></button>`).join('')}</div>
    <button class="open11" id="r-open">Развернуть!</button></div><canvas class="flk11" id="r-flk" hidden></canvas><div class="shelf11" id="r-shelf"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.12,y:s.height*.9});
  const pap=$('r-pap'), papw=$('r-papw'), shape=$('r-shape'), g=$('r-g'), holes=$('r-holes'), tools=$('r-tools'), openB=$('r-open'), flk=$('r-flk');
  let f=0, stage='', th=360, fi=0, busy=false, form='circle', H=[];
  const vb=(a,ms)=>{ const from=pap.getAttribute('viewBox').split(' ').map(Number), t0=performance.now();
    return new Promise(res=>(function st(){ const k=Math.min(1,(performance.now()-t0)/ms), q=k<.5?2*k*k:1-(-2*k+2)**2/2;
      pap.setAttribute('viewBox',from.map((v,i)=>(v+(a[i]-v)*q).toFixed(2)).join(' ')); k<1?requestAnimationFrame(st):res() })()) };
  function pick11(k){ form=k; tools.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k)) }
  tools.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b){ pick11(b.dataset.k); tone(900,.05,'sine',0,.03) } });
  function begin(){
    const F=FL[f]; stage='fold'; th=360; fi=0; H=[]; holes.innerHTML=''; shape.setAttribute('fill',F.col); shape.setAttribute('stroke',F.edge); shape.setAttribute('d',sector(360));
    pap.setAttribute('viewBox','-100 -100 200 200'); g.removeAttribute('transform'); papw.classList.remove('gone'); flk.hidden=true; tools.classList.add('hid'); openB.classList.add('hid');
    tools.querySelectorAll('button').forEach(b=>b.style.display=F.forms.includes(b.dataset.k)?'':'none'); pick11(F.forms[0]);
    talk2(S2,['Вот круглый листок! Нажимай на него — сложим.','А теперь красная! Её сложим по-другому — будет восемь лучиков!','И последняя — жёлтая! У неё будет пять лучиков, как у звёздочки!'][f],2600);
    setHint('Нажимай на бумагу — она сложится');
    // на низких экранах уменьшаем лист, чтобы кнопки не заезжали под облачко паука (оно внизу, ~110px)
    requestAnimationFrame(()=>{ const rm=rr(), col=room.querySelector('.col11').getBoundingClientRect(), over=col.bottom-(rm.bottom-118);
      if(over>0) papw.style.width=Math.max(120,papw.offsetWidth-over)+'px' });
  }
  async function fold(){
    const F=FL[f], next=F.folds[fi++], from=th, t0=performance.now(); busy=true; sfx.page();
    await new Promise(res=>(function st(){ if(!alive()) return; const k=Math.min(1,(performance.now()-t0)/450), q=1-(1-k)**2, a=from+(next-from)*q;
      shape.setAttribute('d',sector(a)); g.setAttribute('transform',`rotate(${(-a/2).toFixed(1)})`); k<1?requestAnimationFrame(st):res() })());
    th=next;
    if(fi===F.folds.length){ g.removeAttribute('transform'); shape.setAttribute('d',wedgeD(th)); noise(.2,5000,2500,.05); await vb(F.vb,600); if(!alive()) return; stage='cut';
      tools.classList.remove('hid'); openB.classList.remove('hid'); restart(tools,'pop');
      setHint('Выбери форму и нажимай на бумагу — вырезай дырочки. Можно и по краям!');
      talk2(S2,'Выбирай форму и вырезай! Развернуть можно когда захочешь.',2600) }
    busy=false;
  }
  pap.addEventListener('pointerdown',e=>{
    if(busy) return;
    if(stage==='fold'){ fold(); return }
    if(stage!=='cut') return;
    if(H.length>=16){ say(S2,'Хватит дырочек — разворачивай!',1200); return }
    const pt=pap.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; const q=pt.matrixTransform(pap.getScreenCTM().inverse()), x=q.x, y=q.y;
    const rad=Math.hypot(x,y), ang=Math.atan2(y,x)/D2R; if(rad>R+8||ang<-10||ang>th+10) return;
    const r0=4+rad/90*3, h={k:form,x,y,r:r0}; H.push(h);
    let c;
    if(form==='circle'){ c=document.createElementNS(NS,'circle'); c.setAttribute('cx',x.toFixed(1)); c.setAttribute('cy',y.toFixed(1)); c.setAttribute('r',r0.toFixed(1)) }
    else { c=document.createElementNS(NS,'polygon'); c.setAttribute('points',SH[form].map(([a,b])=>`${(x+a*r0).toFixed(1)},${(y+b*r0).toFixed(1)}`).join(' ')) }
    c.setAttribute('fill','#000'); holes.appendChild(c);
    noise(.07,5000,3000,.05); tone(1500,.04,'square',0,.015);
  });
  // рисуем снежинку на canvas: клин с вырезанными дырочками, повёрнутый и отражённый m раз
  function draw(){
    const F=FL[f], dpr=Math.min(3,window.devicePixelRatio||1), W=Math.round(flk.clientWidth*dpr);
    flk.width=W; flk.height=W;
    const wc=document.createElement('canvas'); wc.width=W; wc.height=W; const w=wc.getContext('2d');
    w.setTransform(W/200,0,0,W/200,W/2,W/2);
    const wedge=new Path2D(wedgeD(th)); w.fillStyle=F.col; w.fill(wedge); w.lineWidth=.5; w.strokeStyle=F.col; w.stroke(wedge);
    w.globalCompositeOperation='destination-out';
    for(const h of H){ const p=new Path2D(); if(h.k==='circle') p.arc(h.x,h.y,h.r,0,Math.PI*2); else { SH[h.k].forEach(([a,b],i)=>i?p.lineTo(h.x+a*h.r,h.y+b*h.r):p.moveTo(h.x+a*h.r,h.y+b*h.r)); p.closePath() } w.fill(p) }
    const c=flk.getContext('2d'); c.clearRect(0,0,W,W);
    for(let k=0;k<F.m;k++) for(const m of [1,-1]){ c.setTransform(1,0,0,1,0,0); c.translate(W/2,W/2); c.rotate(k*2*Math.PI/F.m); c.scale(1,m); c.drawImage(wc,-W/2,-W/2) }
    c.setTransform(1,0,0,1,0,0);
  }
  openB.onclick=async ()=>{
    if(stage!=='cut'||busy) return;
    if(!H.length){ say(S2,'Сначала вырежи хоть одну дырочку!',1200); restart(openB,'shake'); return }
    stage='open'; tools.classList.add('hid'); openB.classList.add('hid'); papw.classList.add('gone'); sfx.page(); await wait(350); if(!alive()) return;
    flk.hidden=false; flk.style.filter=`drop-shadow(0 0 .6px ${FL[f].edge}) drop-shadow(0 3px 5px #0002)`; draw(); restart(flk,'unf11'); taDa(); const r=flk.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,40,6,['#fff','#9fd0f5','#ffe27a']);
    talk2(S2,pick(['Ух ты! Какая красивая снежинка!','Красота! Ни одной такой больше нет!','Вот это узор!']),2000); add2(1,false);
    await wait(2600); if(!alive()) return;
    const mini=document.createElement('img'); mini.src=flk.toDataURL(); $('r-shelf').appendChild(mini); IMGS.push(mini.src);
    if(++f<FL.length) begin(); else gallery();
  };
  // в конце — любуемся: снежинки парят, их можно двигать пальцем и крутить тапом
  const IMGS=[];
  function gallery(){
    flk.hidden=true; room.querySelector('.col11').style.display='none'; $('r-shelf').style.display='none'; handlers2={};
    const s=rr(), Wf=Math.min(s.width*.46,s.height*.3), pos=[[.3,.2],[.7,.32],[.38,.52]];
    IMGS.forEach((src,i)=>{ const d=document.createElement('div'); d.className='gal11'; d.style.width=Wf+'px'; d.style.left=(s.width*pos[i][0]-Wf/2)+'px'; d.style.top=(s.height*pos[i][1]-Wf/2)+'px';
      d.innerHTML=`<img src="${src}" alt="" draggable="false" style="animation-delay:${-i*1.3}s">`; room.appendChild(d); restart(d,'pop');
      let sx=0, sy=0, ox=0, oy=0, moved=false;
      d.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); d.setPointerCapture(e.pointerId); sx=e.clientX; sy=e.clientY; ox=d.offsetLeft; oy=d.offsetTop; moved=false; d.classList.add('drag'); room.appendChild(d) });
      d.addEventListener('pointermove',e=>{ if(!d.classList.contains('drag')) return; const dx=e.clientX-sx, dy=e.clientY-sy; if(Math.hypot(dx,dy)>6) moved=true;
        d.style.left=Math.max(-Wf*.3,Math.min(s.width-Wf*.7,ox+dx))+'px'; d.style.top=Math.max(-Wf*.3,Math.min(s.height-Wf*.7,oy+dy))+'px' });
      d.addEventListener('pointerup',e=>{ d.classList.remove('drag'); if(moved) { tone(700,.08,'sine',0,.03); return }
        const im=d.querySelector('img'); im.classList.remove('spin11'); void im.offsetWidth; im.classList.add('spin11');
        [1318,1568,2093].forEach((f,k)=>tone(f,.15,'sine',k*.07,.03)); const r=d.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,18,4,['#fff','#ffe27a','#9fd0f5']) });
    });
    talk2(S2,'Какие красивые! Потрогай их: можно двигать и крутить!',2800);
    setHint('Двигай снежинки пальцем и крути их тапом. Налюбуешься — нажми «Готово!»');
    const done=document.createElement('button'); done.className='open11 done11'; done.textContent='Готово!'; setTimeout(()=>{ if(alive()){ room.appendChild(done); restart(done,'pop') } },3200);
    done.onclick=()=>{ done.remove(); talk2(S2,'Повесим их на окошко!',1600); room.querySelectorAll('.gal11').forEach((d,i)=>{ d.style.transition='left .8s,top .8s,width .8s'; d.style.top=(s.height*.04)+'px'; d.style.left=(s.width*(.08+i*.3))+'px'; d.style.width=(s.width*.26)+'px' }); setTimeout(()=>alive()&&add2(0),1400) };
  };
  begin();
};
