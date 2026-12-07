
/* ---- День 8. Каток: паук катается за пальцем и смотрит туда, куда едет. Части: собрать звёздочки, проехать сердечко по точкам,
   потом друзья: нарядить Фиолетового (подобрать украшение и догнать),
   догнать Красного (самый быстрый, всё время удирает; рядом с пауком иногда поскальзывается),
   и убегать от Зелёного (теперь он водит и щекочет — продержись, пока не кончится время) ---- */
SCENES.adv8=function(alive){
  room.className='room rink';
  room.innerHTML=`<canvas class="cv" id="r-cv"></canvas>`;
  S2=makeMain('small free'); wearAll(S2,['santa']); const s=rr(); S2.dots=true;
  const cv=$('r-cv'), g=cv.getContext('2d'), dpr=Math.min(2,devicePixelRatio||1); cv.width=s.width*dpr; cv.height=s.height*dpr; g.setTransform(dpr,0,0,dpr,0,0);
  const sw=Math.min(s.width*.24,s.height*.15); S2.wrap.style.width=sw+'px';
  const st={x:s.width*.5,y:s.height*.6,vx:0,vy:0,tx:null,ty:null,trail:[],stars:[],t:0,part:'stars',got:0};
  // звёздочка всегда одна и подальше от паука — за каждой надо прокатиться
  const addStar=()=>{ if(st.part!=='stars') return; let x,y,n=0; do{ x=rand(.12,.88)*s.width; y=rand(.18,.88)*s.height }while(Math.hypot(x-st.x,y-st.y)<s.width*.45&&++n<40); st.stars.push({x,y,k:0}) };
  addStar();
  // сердечко из 10 точек — проехать по порядку, следующая мигает
  const HEART=Array.from({length:10},(_,i)=>{ const t=i/10*Math.PI*2+Math.PI, x=16*Math.sin(t)**3, y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
    return {x:s.width*.5+x/17*s.width*.36, y:s.height*.5+y/17*s.height*.3, on:false} });
  let hi=0;
  // Фиолетовый на коньках — убегает, его надо догнать три раза
  let P=null; const pv={x:0,y:0,vx:0,vy:0,stun:0}; const PSPD=.6;
  setHint('Веди пальцем по льду — паук покатится за ним. Собери звёздочки!');
  talk2(S2,'Ура, каток! Покатаемся? Веди меня пальцем!',2400);
  handlers2={ down(e,p){ st.tx=p.x; st.ty=p.y }, move(e,p){ if(e.buttons&1){ st.tx=p.x; st.ty=p.y } }, up(){ st.tx=null } };
  // украшения для Фиолетового: лежат на льду подальше от него и от паука; подобрал — везёшь на себе, догнал — надел на него
  const WEAR=[{k:'bow',e:'🎀',say:'Бантик? Ну ладно, я красивый!'},{k:'scarf',e:'🧣',say:'Шарфик! Тепло-о-о!'},{k:'bell',e:'🔔',say:'Динь-динь! Теперь меня слышно!'}];
  let item=null, carry=null, wornN=0, teaseT=0;
  function spawnItem(){
    if(wornN>=WEAR.length) return; let best=null,bd=-1;
    for(let k=0;k<30;k++){ const x=rand(.15,.85)*s.width, y=rand(.18,.85)*s.height, d=Math.min(Math.hypot(x-st.x,y-st.y),Math.hypot(x-pv.x,y-pv.y)*1.3); if(d>bd){bd=d;best={x,y}} }
    const w=WEAR[wornN], el=document.createElement('div'); el.className='rinkitem'; el.textContent=w.e; el.style.left=best.x+'px'; el.style.top=best.y+'px'; room.appendChild(el);
    item={...best,w,el}; tone(1200,.1,'sine',0,.03,1600) }
  const sparkle=(x,y,n=22)=>{ const r=rr(); burst(r.left+x,r.top+y,n,5,['#ffe27a','#fff','#bfe6ff']) };
  function nextPart(part){
    st.part=part;
    if(part==='heart'){ talk2(S2,'Теперь фигурное катание! Нарисуем коньками сердечко — по точкам!',2800); setHint('Катись по светящимся точкам по очереди — получится сердечко') }
    if(part==='tag'){ talk2(S2,'Ой, кто это там? Фиолетовый! Нарядим его — возьми бантик и догони!',2800); setHint('Подбери украшение на льду, а потом догони Фиолетового и надень на него');
      P=makeWalker('purple small free',{pitch:1.3,rate:1.15,who:'r7',voice:1,label:'Фиолетовый паук'}); P.wrap.style.width=sw*.9+'px'; P.dots=true;
      pv.x=s.width*.85; pv.y=s.height*.2; later(()=>alive()&&P&&talk2(P,'Не догонишь! Я самый быстрый на льду!',2000),1200);
      later(()=>alive()&&spawnItem(),900) }
  }
  // зрачки: сдвигаем к направлению взгляда
  function look(w,a){ if(!w.pl) return; const c=Math.cos(a)*3.5, d=Math.sin(a)*3.5;
    w.pl.setAttribute('cx',(90+c).toFixed(1)); w.pl.setAttribute('cy',(82+d).toFixed(1)); w.pr.setAttribute('cx',(110+c).toFixed(1)); w.pr.setAttribute('cy',(82+d).toFixed(1)) }
  // ---- друзья после Фиолетового: Красный (догнать дважды) и Зелёный (продержаться, пока он ловит) ----
  let F=null, stunMe=0; const TIME8=12;
  function friend(kind){
    if(P){ P.wrap.remove(); P=null }
    if(F){ F.w.wrap.remove(); F=null }
    const red=kind==='red', w=makeWalker(kind+' small free',{pitch:red?1.05:1.4,rate:1.15,who:kind,voice:1,label:red?'Красный паук':'Зелёный паук'});
    wearAll(w,['santa']); w.wrap.style.width=sw*.9+'px'; w.dots=true;
    F={kind,w,on:true,x:s.width*(red?.85:.15),y:s.height*.2,vx:0,vy:0,ang:0,think:0,run:2.4,rest:0,immune:1,got:0,left:TIME8};
    st.part=kind;
    if(red){ talk2(S2,'А вот и Красный! Он самый быстрый — догони его два раза!',2600); setHint('Красный очень быстрый — загоняй его к бортику!');
      later(()=>alive()&&talk2(w,'Догони, если сможешь! Вжух!',1800),1400) }
    else { talk2(S2,'Ой, Зелёный! Теперь он водит — убегай, а то защекочет!',2600); setHint('Убегай от Зелёного, пока не кончится время!');
      const t=document.createElement('div'); t.className='timer8'; t.id='r-timer8'; room.appendChild(t); F.immune=2.5;
      later(()=>alive()&&talk2(w,'Хи-хи! Сейчас защекочу!',1800),1400) }
  }
  function runFriend(dt){
    const f=F, near=Math.hypot(f.x-st.x,f.y-st.y)<sw*.6; f.immune=Math.max(0,f.immune-dt);
    if(f.kind==='red'){
      // всё время удирает, быстрее Фиолетового; когда паук совсем рядом — иногда поскальзывается на миг
      f.slipT=(f.slipT||0)-dt;
      if(f.rest<=0&&f.slipT<=0&&Math.hypot(f.x-st.x,f.y-st.y)<sw*1.5){ f.slipT=1.6; if(Math.random()<.45){ f.rest=.6; restart(f.w.btn,'shake'); tone(300,.2,'sine',0,.04,160); if(Math.random()<.5) talk2(f.w,pick(['Ой, скользко!','Ай, лёд!']),700) } }
      if(f.rest>0){ f.rest-=dt; f.vx*=Math.pow(.2,dt); f.vy*=Math.pow(.2,dt) }
      else { f.think-=dt;
        if(f.think<=0){ f.think=.2; const R=Math.min(s.width,s.height)*.28; let bs=-1e9;
          for(let k=0;k<16;k++){ const a=k/16*Math.PI*2, x=f.x+Math.cos(a)*R, y=f.y+Math.sin(a)*R, edge=Math.min(Math.min(x,s.width-x)/s.width,Math.min(y,s.height-y)/s.height);
            const sc=Math.hypot(x-st.x,y-st.y)-(edge<.14?(.14-edge)*s.width*9:0)+Math.cos(a-f.ang)*R*.25; if(sc>bs){bs=sc;f.best=a} } f.ang=f.best }
        const spd=.64*s.width; f.vx+=(Math.cos(f.ang)*spd-f.vx)*3*dt; f.vy+=(Math.sin(f.ang)*spd-f.vy)*3*dt }
      if(near&&f.immune<=0){ f.got++; f.immune=2; f.rest=0; f.vx=(f.x-st.x)*6; f.vy=(f.y-st.y)*6; sparkle(f.x,f.y,24); restart(f.w.btn,'shake'); sfx.pop(); add2(1,false);
        if(f.got<2) talk2(f.w,'Ай! Поймал! Ну, ещё разок!',1600);
        else { f.on=false; st.part='wait'; talk2(f.w,'Ты быстрее меня! Вот это да!',2000); later(()=>alive()&&friend('green'),2400) } } }
    else {
      // Зелёный догоняет паука; поймал — щекочет: паук хохочет и на миг замирает, а время откатывается назад
      const ang=Math.atan2(st.y-f.y,st.x-f.x), spd=(f.immune>0?.15:.45)*s.width; f.vx+=(Math.cos(ang)*spd-f.vx)*2*dt; f.vy+=(Math.sin(ang)*spd-f.vy)*2*dt;
      f.left-=dt; const tm=$('r-timer8'); if(tm) tm.textContent='⏱ '+Math.max(0,Math.ceil(f.left));
      if(near&&f.immune<=0){ f.immune=2.2; stunMe=1.2; f.left=Math.min(TIME8,f.left+3); restart(S2.btn,'dance7'); [900,1150,1000,1250].forEach((h,q)=>tone(h,.07,'square',q*.12,.02));
        talk2(S2,pick(['Ха-ха-ха! Щекотно!','Хи-хи-хи! Не могу!','Ой, хи-хи!']),1200); talk2(f.w,'Хи-хи, попался!',1000); f.vx=(f.x-st.x)*5; f.vy=(f.y-st.y)*5 }
      if(f.left<=0){ f.on=false; st.part='done'; $('r-timer8')?.remove(); add2(1,false); talk2(f.w,'Хи-хи! Ты слишком быстрый! Сдаюсь!',2000); later(()=>alive()&&add2(0),2200) } }
    f.x=Math.max(sw*.4,Math.min(s.width-sw*.4,f.x+f.vx*dt)); f.y=Math.max(sw*.4,Math.min(s.height-sw*.3,f.y+f.vy*dt));
    f.w.btn.style.rotate=Math.max(-20,Math.min(20,f.vx*.06)).toFixed(1)+'deg'; f.w.wrap.style.transform=`translate(${(f.x-sw*.45).toFixed(1)}px,${(f.y-sw*.45).toFixed(1)}px)`;
    f.w.wrap.style.opacity=f.immune>0&&f.kind==='red'?.55+.45*Math.round(st.t*8%1):1 }
  window._rink={st,pv,friend:k=>{ p2=21; render2(); friend(k) },foe:()=>F,item:()=>item,carry:()=>carry,P:()=>P,toTag:()=>{ st.got=8; hi=HEART.length; p2=18; render2(); nextPart('tag') }};   // для автопроверки
  let last=performance.now(), swish=0;
  (function frame(now){
    if(!alive()) return; const dt=Math.min(.04,(now-last)/1000); last=now; st.t+=dt;
    stunMe=Math.max(0,stunMe-dt);
    if(st.tx!==null&&stunMe<=0){ st.vx+=(st.tx-st.x)*3.2*dt; st.vy+=(st.ty-st.y)*3.2*dt }
    st.vx*=Math.pow(.35,dt); st.vy*=Math.pow(.35,dt); st.x+=st.vx*dt; st.y+=st.vy*dt;
    st.x=Math.max(sw*.4,Math.min(s.width-sw*.4,st.x)); st.y=Math.max(sw*.4,Math.min(s.height-sw*.3,st.y));
    const sp=Math.hypot(st.vx,st.vy); if(sp>40){ st.trail.push({x:st.x,y:st.y+sw*.25}); swish+=sp*dt; if(swish>90){ swish=0; noise(.12,5000,3000,.02,0,'bandpass',2) } }
    // 1) звёздочки
    if(st.part==='stars'){ for(const z of st.stars){ z.k+=dt; if(!z.got&&Math.hypot(z.x-st.x,z.y-st.y)<sw*.55){ z.got=true; st.got++; sparkle(z.x,z.y); [1318,1568].forEach((f,i)=>tone(f,.12,'sine',i*.07,.04));
          if(st.got%3===1) say(S2,pick(['<b>Вжух!</b>','<b>Звёздочка!</b>','<b>Ура!</b>']),700); add2(1,false);
          if(st.got<8) later(()=>alive()&&addStar(),350); else { st.part='wait'; st.stars.forEach(z=>{ if(!z.got){ z.got=true; sparkle(z.x,z.y,10) } }); later(()=>alive()&&nextPart('heart'),900) } } }
      st.stars=st.stars.filter(z=>!z.got) }
    // 2) сердечко
    if(st.part==='heart'&&hi<HEART.length){ const h=HEART[hi]; if(Math.hypot(h.x-st.x,h.y-st.y)<sw*.75){ h.on=true; hi++; tone(660+hi*60,.12,'sine',0,.04); add2(1,false);
        if(hi===HEART.length){ sparkle(s.width*.5,s.height*.5,60); taDa(); talk2(S2,'Сердечко на льду! Красота!',1800); later(()=>alive()&&nextPart('tag'),2200) } } }
    // 3) догонялки: убегает от паука, отталкивается от бортиков
    if(st.part==='tag'&&P){
      pv.stun=Math.max(0,pv.stun-dt); pv.immune=Math.max(0,(pv.immune||0)-dt);
      // куда удирать: перебираем 16 направлений и берём то, где окажемся дальше всего от паука, но не у бортика —
      // так он не забивается в угол, а выкатывается вдоль борта мимо паука и кружит по катку
      pv.think=(pv.think||0)-dt;
      if(pv.stun<=0&&pv.think<=0){ pv.think=.22; const R=Math.min(s.width,s.height)*.28, d0=Math.hypot(pv.x-st.x,pv.y-st.y);
        let best=null,bs=-1e9;
        for(let k=0;k<16;k++){ const a=k/16*Math.PI*2, x=pv.x+Math.cos(a)*R, y=pv.y+Math.sin(a)*R;
          const mX=Math.min(x,s.width-x), mY=Math.min(y,s.height-y), edge=Math.min(mX/s.width,mY/s.height);
          let sc=Math.hypot(x-st.x,y-st.y) - (edge<.14?(.14-edge)*s.width*9:0) + Math.cos(a-(pv.ang||0))*R*.25;   // плавнее — не дёргается туда-сюда
          if(sc>bs){bs=sc;best=a} }
        pv.ang=best; pv.calm=d0>s.width*.55 }
      // всегда удирает, и быстро — догнать по прямой нельзя; но когда паук совсем рядом, он иногда поскальзывается
      pv.slipT=(pv.slipT||0)-dt;
      if(pv.stun<=0&&pv.slipT<=0&&Math.hypot(pv.x-st.x,pv.y-st.y)<sw*1.6){ pv.slipT=1.8; if(Math.random()<.4){ pv.stun=.75; pv.tired=true; restart(P.btn,'shake'); tone(300,.2,'sine',0,.04,160); if(Math.random()<.6) talk2(P,pick(['Ой, скользко!','Ай, лёд!','Уф!']),800) } }
      if(pv.stun<=0){ pv.tired=false; const spd=PSPD*s.width; pv.vx+=(Math.cos(pv.ang||0)*spd-pv.vx)*2.2*dt; pv.vy+=(Math.sin(pv.ang||0)*spd-pv.vy)*2.2*dt }
      else { pv.vx*=Math.pow(.3,dt); pv.vy*=Math.pow(.3,dt) }
      pv.x=Math.max(sw*.4,Math.min(s.width-sw*.4,pv.x+pv.vx*dt)); pv.y=Math.max(sw*.4,Math.min(s.height-sw*.3,pv.y+pv.vy*dt));
      // подобрать украшение
      if(item&&!carry&&Math.hypot(item.x-st.x,item.y-st.y)<sw*.6){ carry=item.w; item.el.remove(); item=null; sparkle(st.x,st.y,14); [988,1318].forEach((f,i)=>tone(f,.1,'sine',i*.07,.04));
        const c=document.createElement('span'); c.className='carry'; c.textContent=carry.e; S2.wrap.appendChild(c);
        if(wornN===0) talk2(S2,'Взял! Теперь догоняем Фиолетового!',1800) }
      const near=Math.hypot(pv.x-st.x,pv.y-st.y)<sw*.6;
      // догнал без украшения — он дразнится
      if(near&&!carry&&pv.immune<=0&&st.t>teaseT){ teaseT=st.t+3; talk2(P,pick(['Сначала найди подарок!','А где мой подарок?','Без подарка не считается!']),1300) }
      if(near&&carry&&pv.immune<=0){
        // надели — мигает и сразу удирает, пару секунд его не поймать
        pv.tired=false; pv.stun=.25; pv.immune=1.8; pv.slipT=2.5; pv.vx=(pv.x-st.x)*6; pv.vy=(pv.y-st.y)*6;
        sparkle(pv.x,pv.y,26); restart(P.btn,'shake'); sfx.pop();
        S2.wrap.querySelector('.carry')?.remove(); { const r=rr(); burst(r.left+pv.x,r.top+pv.y,30,6,['#ff9ab8','#ffe27a','#fff','#c77dff']) }
        const said=carry.say; carry=null; wornN++; add2(1,false);
        if(wornN<WEAR.length){ talk2(P,said,1600); later(()=>alive()&&spawnItem(),1200) }
        else { talk2(P,'Я самый нарядный на катке! Сдаюсь, ты победил!',2200); st.part='wait'; P.dots=false; later(()=>alive()&&friend('red'),2400) } }

      look(P,Math.atan2(st.y-pv.y,st.x-pv.x)); P.btn.style.rotate=Math.max(-20,Math.min(20,pv.vx*.06)).toFixed(1)+'deg'; P.wrap.style.transform=`translate(${(pv.x-sw*.45).toFixed(1)}px,${(pv.y-sw*.45).toFixed(1)}px)`;
      P.wrap.style.opacity=pv.immune>0?.55+.45*Math.round(st.t*8%1):1 }
    // рисуем: следы коньков, звёзды, точки сердечка
    g.clearRect(0,0,s.width,s.height);
    g.strokeStyle='rgb(255 255 255/.85)'; g.lineWidth=2; g.lineCap='round';
    for(let i=1;i<st.trail.length;i++){ const a=st.trail[i-1], b=st.trail[i]; if(Math.hypot(a.x-b.x,a.y-b.y)>40) continue; g.beginPath(); g.moveTo(a.x,a.y); g.lineTo(b.x,b.y); g.stroke() }
    if(st.trail.length>700) st.trail.splice(0,st.trail.length-700);
    if(st.part!=='stars') st.stars.length=0;
    for(const z of st.stars){ const r=12+3*Math.sin(z.k*5); g.save(); g.translate(z.x,z.y); g.rotate(z.k); g.fillStyle='#ffd23a'; g.shadowColor='#fff3a0'; g.shadowBlur=14; g.beginPath();
      for(let j=0;j<10;j++){ const r2=j%2?r*.45:r, an=j*Math.PI/5-Math.PI/2; g.lineTo(Math.cos(an)*r2,Math.sin(an)*r2) } g.closePath(); g.fill(); g.restore() }
    if(st.part==='heart'||(st.part!=='stars'&&hi>=HEART.length)){
      if(hi>=HEART.length){ g.strokeStyle='#ff5a8a'; g.lineWidth=4; g.shadowColor='#ff9ab8'; g.shadowBlur=12; g.beginPath(); HEART.forEach((h,i)=>i?g.lineTo(h.x,h.y):g.moveTo(h.x,h.y)); g.closePath(); g.stroke(); g.shadowBlur=0 }
      HEART.forEach((h,i)=>{ const next=i===hi, r=next?9+3*Math.sin(st.t*8):6; g.fillStyle=h.on?'#ff5a8a':next?'#ffd23a':'rgb(255 255 255/.9)'; g.beginPath(); g.arc(h.x,h.y,r,0,7); g.fill();
        if(next){ g.strokeStyle='#ffd23a'; g.lineWidth=2; g.beginPath(); g.arc(h.x,h.y,r+6,0,7); g.stroke() } }) }
    // глаза смотрят на палец, а если палец убран — туда, куда едем
    { const ax=st.tx!==null?st.tx-st.x:st.vx, ay=st.tx!==null?st.ty-st.y:st.vy;
      if(Math.hypot(ax,ay)>4) look(S2,Math.atan2(ay,ax)) }
    if(F&&F.on){ const a=F.kind==='green'?Math.atan2(st.y-F.y,st.x-F.x):Math.atan2(F.vy,F.vx); look(F.w,a); runFriend(dt) }
    const tilt=Math.max(-20,Math.min(20,st.vx*.06));
    S2.btn.style.rotate=tilt.toFixed(1)+'deg'; S2.wrap.style.transform=`translate(${(st.x-sw/2).toFixed(1)}px,${(st.y-sw*.5).toFixed(1)}px)`;
    requestAnimationFrame(frame);
  })(last);
};
