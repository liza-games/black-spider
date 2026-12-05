
STORIES[8].levels=EP8;

/* ---- День 5. Снежки с друзьями: противник выглядывает из-за снежной крепости — нажми, и паук кинет снежок.
   Три раунда по очереди: Фиолетовый (хвастается трюками из «Знакомства» — сальто, танец, на голове… — и тогда в него легко попасть),
   Красный (самый быстрый: выглядывает на мгновение, часто кидается), Зелёный (щекотун: его снежок щекочет — паук хохочет
   и пару секунд не может кидать). Шкала-перетягивание до 5 в каждом раунде; проиграл раунд — реванш с тем же другом ---- */
SCENES.adv5=function(alive){
  room.className='room advday snow5';
  room.innerHTML=`<div class="snowground"></div><div class="fort far"><i></i><i></i><i></i></div><div class="fort near"></div>
    <div class="tug" aria-hidden="true"><b class="tp"></b><div class="tugtrack"><u id="r-tugf"></u><i id="r-tugm"></i></div><b class="tb"></b></div>
    <div class="rounds5" id="r-rounds"></div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); put(S2,{x:s.width*.2,y:s.height*.71});
  const FOES=[
    {cls:'purple',col:'#8a3fe0',pitch:1.3,who:'r7',name:'Фиолетовый',hello:'Сначала я! Смотри, какой я ловкий!',
      peek:['Попробуй попади!','Я тут!','Хи-хи!','А вот и я!'],stay:[1400,1800],gap:[450,1000],throwP:.65,acc:.6,tricks:true,
      hit:['Ой! Попал!','Бух! Прямо в лоб!','Ай! Трюк не удался!'],lose:'Сдаюсь! Ты меня победил!',win:'Я победил! Ура мне! Давай ещё разок?'},
    {cls:'red',col:'#d62a1e',pitch:1.05,who:'red',name:'Красный',hello:'Теперь я! Я самый быстрый — не успеешь!',
      peek:['Вжух!','Не догонишь!','Я молния!','Раз — и нету!'],stay:[1000,1200],gap:[250,550],throwP:.55,acc:.55,holes:[.25,.45,.65,.85],
      hit:['Ого, ты тоже быстрый!','Ай! Как ты успел?','Вжух… попал!'],lose:'Ты быстрее меня! Вот это да!',win:'Я быстрее! Давай ещё раз!'},
    {cls:'green',col:'#2f9e44',pitch:1.4,who:'green',name:'Зелёный',hello:'Хи-хи! А мои снежки — щекотные!',
      peek:['Хи-хи!','Щекотный снежок!','Щекочу-щекочу!','Ку-ку!'],stay:[1100,1400],gap:[350,800],throwP:.6,acc:.65,tickle:true,
      hit:['Хи-хи! Попал!','Ой, холодно! Хи-хи!','Ай! Сам щекотно!'],lose:'Хи-хи! Сдаюсь! Ты победил!',win:'Хи-хи-хи! Я победил! Ещё разок?'}];
  const WIN=5; let fi=0, F=FOES[0], m=0, over=true, up=false, hidingT=0, hits=0, giggling=0, P=null, PW=Math.min(s.width*.24,s.height*.15), trickN=0;
  const tug=()=>{ const k=m/WIN, mk=$('r-tugm'), f=$('r-tugf'); mk.style.left=(50+k*50)+'%'; f.style.left=(k<0?50+k*50:50)+'%'; f.style.width=Math.abs(k)*50+'%'; f.className=k<0?'p':'b'; restart(mk,'pop') };
  const rounds=()=>{ $('r-rounds').innerHTML=FOES.map((q,i)=>`<i class="${i<fi?'won':i===fi?'cur':''}" style="--c:${q.col}"></i>`).join('') };
  const posP=(x,shown)=>{ P.wrap.style.transform=`translate(${(x*s.width-PW/2).toFixed(0)}px,${(s.height*(shown?.36:.48)-PW*.5).toFixed(0)}px)`; P.wrap.style.opacity=shown?1:0 };
  function makeFoe(){
    P?.wrap.remove(); F=FOES[fi]; room.style.setProperty('--foe',F.col);
    P=makeWalker(F.cls+' small free',{pitch:F.pitch,rate:1.15,who:F.who,voice:1,label:F.name+' паук'}); wearAll(P,['santa']);
    P.wrap.classList.add('foe5'); P.wrap.style.width=PW+'px'; P.wrap.style.zIndex=2; P.wrap.style.opacity=0; posP(.55,false);
  }
  async function startRound(){
    makeFoe(); m=0; hits=0; trickN=0; tug(); rounds(); up=false;
    await wait(300); if(!alive()) return; P.x=.55; posP(.55,true); restart(P.btn,'jump'); talk2(P,F.hello,2200);
    await wait(2300); if(!alive()) return; posP(.55,false); over=false; setTimeout(popup,700);
  }
  async function popup(){
    if(!alive()||over) return;
    const x=pick(F.holes||[.3,.55,.8]); P.x=x; posP(x,false); await wait(60); if(!alive()||over) return; posP(x,true); up=true; tone(700,.08,'sine',0,.03,900);
    let stay=Math.max(F.stay[0],F.stay[1]-hits*60);
    // Фиолетовый иногда выпендривается: трюк, и он стоит дольше — лёгкая мишень
    if(F.tricks&&Math.random()<.25){ const tr=pick(TRICKS7.filter(t=>!t.hearts)); trickN++; talk2(P,tr.t,1600); setTimeout(()=>{ if(up&&alive()) restart(P.btn,tr.c) },300); stay+=tr.ms+300 }
    else if(Math.random()<F.throwP){ setTimeout(()=>{ if(up&&alive()&&!over) enemyThrow(x) },stay*.35) }
    else if(Math.random()<.4) say(P,'<b>'+pick(F.peek)+'</b>',800);
    hidingT=setTimeout(()=>{ up=false; posP(x,false); setTimeout(popup,rand(...F.gap)) },stay);
  }
  // снежок противника: летит к нашему пауку
  function enemyThrow(x){
    const from={x:x*s.width,y:s.height*.36}, me=anchor(S2.btn,.5,.4), hit=Math.random()<F.acc+(m>=1?.1:m<=-1?-.15:0);
    const to=hit?me:{x:me.x+rand(50,90)*(Math.random()<.5?-1:1),y:me.y+rand(10,30)};
    say(P,pick(['<b>Получай!</b>','<b>Лови!</b>','<b>Ап!</b>']),700); restart(P.btn,'jump');
    arc(from,to,F.cls==='red'?330:460,()=>{ if(!alive()) return; const st=rr(); burst(st.left+to.x,st.top+to.y,14,4,['#fff','#e6f6ff']); noise(.12,1500,500,.06);
      if(over) return;
      if(hit){ S2.wrap.classList.add('snowy'); setTimeout(()=>S2.wrap.classList.remove('snowy'),1600); m--; tug();
        if(F.tickle){ // щекотный снежок: паук хохочет и пару секунд не может кидать
          giggling=performance.now()+1800; restart(S2.btn,'dance7'); talk2(S2,pick(['Ха-ха-ха! Щекотно!','Хи-хи-хи! Не могу кидать!','Ой, не могу, хи-хи!']),1600);
          [900,1150,1000,1250].forEach((h,q)=>tone(h,.07,'square',q*.12,.02)) }
        else { restart(S2.btn,'shake'); tone(330,.18,'triangle',0,.04,220); talk2(S2,pick(['Ай! Прямо в нос!','Брр! Снег за шиворот!','Эй! Я теперь снеговик!','Ой! Холодно-холодно!']),1500) }
        if(m<=-WIN){ foeWins(); return }
        setTimeout(()=>alive()&&!over&&say(P,'<b>'+pick(['Ха-ха!','Попался!','Ага!'])+'</b>',900),900) }
      else say(P,'<b>'+pick(['Мимо!','Эх, промазал!'])+'</b>',900) });
  }
  // противник дотянул шкалу до своего края — радуется, реванш с ним же
  async function foeWins(){
    over=true; clearTimeout(hidingT); posP(P.x||.55,true); restart(P.btn,'laugh'); sfx.laugh(); talk2(P,F.win,2200);
    await wait(2400); if(!alive()) return; talk2(S2,'Нечестно! Реванш!',1500); await wait(1400); if(!alive()) return;
    m=0; tug(); over=false; up=false; posP(P.x||.55,false); setTimeout(popup,900);
  }
  function arc(a,b,D,done){
    const e=document.createElement('div'); e.className='snowball'; room.appendChild(e); const t0=performance.now();
    (function fl(now){ const k=Math.min(1,(now-t0)/D), x=a.x+(b.x-a.x)*k, y=a.y+(b.y-a.y)*k-Math.sin(Math.PI*k)*s.height*.18;
      e.style.transform=`translate(${x-9}px,${y-9}px)`; if(k<1) requestAnimationFrame(fl); else { e.remove(); done() } })(t0);
  }
  // снежок летит дугой от нашего паука к пальцу
  function throwTo(tx,ty,hit){
    const b=document.createElement('div'); b.className='snowball'; room.appendChild(b);
    const a=anchor(S2.btn,.5,.3), t0=performance.now(), D=380;
    sfx.whoosh();
    (function fl(now){ const k=Math.min(1,(now-t0)/D), x=a.x+(tx-a.x)*k, y=a.y+(ty-a.y)*k-Math.sin(Math.PI*k)*s.height*.18;
      b.style.transform=`translate(${x-9}px,${y-9}px)`; if(k<1) requestAnimationFrame(fl); else { b.remove(); hit() } })(t0);
  }
  handlers2={ down(e,p){
    if(over) return;
    if(performance.now()<giggling){ say(S2,'<b>Хи-хи… погоди…</b>',700); return }
    restart(S2.btn,'jump');
    const pr=P.wrap.getBoundingClientRect(), st=rr(), inP=up&&p.x>pr.left-st.left-10&&p.x<pr.right-st.left+10&&p.y>pr.top-st.top-10&&p.y<pr.bottom-st.top+10;
    // противник не ждёт снежка: если успел спрятаться, пока снежок летел, — промах (так задумано)
    throwTo(p.x,p.y,()=>{ if(!alive()) return;
      burst(st.left+p.x,st.top+p.y,14,4,['#fff','#e6f6ff']); noise(.12,1500,500,.06);
      if(inP&&up&&!over){ clearTimeout(hidingT); up=false; hits++; P.btn.getAnimations().forEach(a=>a.cancel()); restart(P.btn,'shake'); m++; tug(); [784,1046].forEach((f,i)=>tone(f,.1,'sine',i*.07,.04));
        if(m>=WIN){ over=true; talk2(P,F.lose,1800);
          setTimeout(async()=>{ if(!alive()) return;
            if(++fi<FOES.length){ rounds(); posP(P.x,false); await wait(700); if(!alive()) return; talk2(S2,['Ура! Кто следующий?','Ещё один! Давай, Зелёный!'][fi-1],1500); await wait(1500); if(alive()) startRound() }
            else { rounds(); talk2(S2,'Я всех победил! Вот это снежная битва!',2000); FOES.forEach((q,i)=>setTimeout(()=>sfx.pop(),i*200)); setTimeout(()=>alive()&&add2(1),1400) } },1500); return }
        talk2(P,pick(F.hit),1000);
        if(hits%2===1) setTimeout(()=>alive()&&!over&&talk2(S2,pick(['Есть!','Вот тебе!','Попал!','Ура!']),800),1100);
        setTimeout(()=>{ posP(P.x,false); setTimeout(popup,rand(...F.gap)+200) },500) } }) },
    move(){}, up(){} };
  setHint('Друг выглядывает из-за крепости — нажми на него, и паук кинет снежок!');
  talk2(S2,'Снежная битва! Сразимся со всеми по очереди!',2400);
  rounds(); setTimeout(()=>alive()&&startRound(),2400);
};
