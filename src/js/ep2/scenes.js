const EP2=[
  {key:'toilet', title:'Сходи в туалет',        goal:4, unit:'',        done:'Чистые лапки!'},
  {key:'teeth',  title:'Почисти зубы',          goal:6, unit:'пятнышек', done:'Зубки блестят!'},
  {key:'shower', title:'Помойся в душе',        goal:15,unit:'пузырей', done:'Брр! Чистый-пречистый!'},
  {key:'doors',  title:'Найди спальню',         goal:1, unit:'',        done:'Вот моя спальня!'},
  {key:'blanket',title:'Говорящее одеяло',      goal:3, unit:'прыжка',  done:'Какое весёлое одеяло!'},
  {key:'book',   title:'Почитай книжку',        goal:6, unit:'стр.',    done:'Ха-ха! Смешная сказка!'},
  {key:'hugs',   title:'Обними маму и папу',    goal:2, unit:'',        done:'Я вас люблю!'},
  {key:'sleep',  title:'Спокойной ночи',        goal:1, unit:'',        done:''}
];
STORIES[2]={n:2,levels:EP2,store:'spider-ep2',fin:['Спокойной ночи!','Чёрный паук сладко спит']};

const SCENES={
  /* 1. Туалет */
  toilet(alive){
    room.className='room bath';
    room.innerHTML=`<div class="wall"></div><div class="floor"></div>
      <button class="obj toilet" id="r-toilet" style="left:28%" aria-label="Унитаз">${SVG.toilet}</button>
      <button class="obj sink" id="r-sink" style="left:76%" aria-label="Раковина">${SVG.sink}</button>
      <div class="paper" id="r-paper"><div class="roll"></div><div class="strip" id="r-strip"></div></div>`;
    const toilet=$('r-toilet'), sink=$('r-sink'), paper=$('r-paper'), strip=$('r-strip');
    S2=makeMain(); put(S2,standPos(.53,S2));
    let step=0; setHint('Нажми на унитаз'); tapme(toilet,true);
    setTimeout(()=>alive()&&talk2(S2,'Ой, мне срочно надо!'),300);
    toilet.onclick=async()=>{
      if(step===0){
        step=-1; tapme(toilet,false); toilet.classList.add('open'); sfx.click();
        await walk(S2,anchor(toilet,.5,.36)); if(!alive())return;
        S2.wrap.classList.add('sitting'); talk2(S2,'Так… Пш-ш-ш…');
        await wait(1900); if(!alive())return;
        talk2(S2,'Фух! Готово!'); add2(1);
        paperPull();
      } else if(step===1){
        step=-1; tapme(toilet,false); S2.wrap.classList.remove('sitting');
        await walk(S2,standPos(.52,S2),700); if(!alive())return;
        toilet.classList.add('flush'); sfx.flush(); talk2(S2,'Буль-буль! Смыто!');
        await wait(1300); if(!alive())return;
        toilet.classList.remove('flush','open'); add2(1);
        step=2; setHint('Помой лапки — нажми на раковину'); tapme(sink,true);
      }
    };
    // бумажка: тянуть пальцем вниз; если тянуть слишком долго — паук запутывается
    // паук сидит/стоит поверх унитаза или раковины — тап по нему считается тапом по предмету под ним
    const under=(el,p)=>{ const r=el.getBoundingClientRect(), st=rr(), x=p.x+st.left, y=p.y+st.top; return x>r.left&&x<r.right&&y>r.top&&y<r.bottom };
    const tapThrough=()=>({move(){}, down(e,p){ if(step===1&&under(toilet,p)) toilet.onclick() }});
    function paperPull(){
      step=1.5; setHint('Потяни бумажку пальцем вниз — как будто отматываешь'); paper.classList.add('teach');
      talk2(S2,'Ой, а бумажка где? Потяни её вниз!',2200);
      let len=14, lastY=null, y0=0, tangled=false, nudges=0; strip.style.height=len+'px';
      handlers2={
        down(e,p){ lastY=y0=p.y; paper.classList.remove('teach') },
        move(e,p){ if(step!==1.5||lastY===null||!(e.buttons&1)) return; const dy=p.y-lastY; lastY=p.y; if(dy<=0) return;
          len+=dy; strip.style.height=Math.min(len,rr().height*.55)+'px'; if(Math.random()<.35) noise(.06,3000,1800,.03,0,'bandpass',.8);
          if(len>260&&!tangled){ tangled=true; restart(S2.btn,'laugh'); S2.wrap.classList.add('wrapped'); sfx.laugh(); talk2(S2,'Ой, я запутался! Хи-хи!',1800) } },
        up(){ const moved=lastY!==null?lastY-y0:0; lastY=null; if(step!==1.5) return;
          if(len<110){   // просто нажали — показываем, что надо тянуть
            if(moved<25){ restart(strip,'nudge'); paper.classList.add('teach'); if(nudges++%2===0) talk2(S2,'Не нажимай — тяни вниз, пальчиком!',1800) }
            return }
          step=-1; paper.classList.remove('teach'); handlers2=tapThrough(); noise(.08,4000,2500,.07); strip.classList.add('tear');
          talk2(S2,tangled?'Хи-хи! Вот это бумажка!':'Чик! Готово!',1500); add2(1,false);
          setTimeout(()=>{ if(!alive())return; S2.wrap.classList.remove('wrapped'); strip.classList.remove('tear'); strip.style.height='14px';
            step=1; setHint('Смой воду — нажми на унитаз ещё раз'); tapme(toilet,true) },1300) }
      };
    }
    // мыло прыгает по раковине — первый раз выскальзывает, со второго ловится, и паук сам моет лапки
    let soap=null, soapT=0, slips=0;
    sink.onclick=async()=>{
      if(step!==2) return; step=-1; tapme(sink,false);
      await walk(S2,anchor(sink,.5,.12)); if(!alive())return;
      step=2.5; setHint('Поймай мыло — нажми на него'); talk2(S2,'Где же мыло?',1500);
      soap=document.createElement('button'); soap.className='soapbar'; soap.setAttribute('aria-label','Мыло'); room.appendChild(soap);
      const hop=()=>{ if(!alive()||step!==2.5) return; const r=sink.getBoundingClientRect(), st=rr();
        soap.style.left=(r.left-st.left+r.width*rand(.15,.85))+'px'; soap.style.top=(r.top-st.top+r.height*rand(.0,.18))+'px'; restart(soap,'hopsoap'); tone(rand(500,700),.06,'sine',0,.03,900);
        soapT=setTimeout(hop,rand(700,1100)) };
      hop();
      soap.onpointerdown=async e=>{ e.preventDefault(); e.stopPropagation(); if(step!==2.5) return;
        if(slips<1){ slips++; sfx.boing(); talk2(S2,'Ой, скользкое!',1100); clearTimeout(soapT); soapT=setTimeout(hop,80); return }
        clearTimeout(soapT); step=3; soap.classList.add('got'); sfx.pop(); talk2(S2,'Поймал!',1100); setHint('');
        await wait(900); if(!alive())return; soap.remove();
        sink.classList.add('on'); sfx.water(); talk2(S2,'Мою лапки! Все восемь!');
        const r=S2.wrap.getBoundingClientRect(), st=rr();
        for(let i=0;i<8;i++){ const b=document.createElement('div'); b.className='soap'; b.style.setProperty('--s',rand(14,26)+'px');
          b.style.left=(r.left-st.left+r.width*rand(.2,.8))+'px'; b.style.top=(r.top-st.top+r.height*rand(.3,.8))+'px'; b.style.animationDelay=i*.12+'s'; room.appendChild(b); setTimeout(()=>b.remove(),2200) }
        await wait(2000); if(!alive())return; sink.classList.remove('on'); add2(1);
      };
    };
  },

  /* 2. Зубы */
  teeth(alive){
    room.className='room bath';
    room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="mirror"></div><div class="brush" id="r-brush">${SVG.brush}</div>`;
    const s=rr(); S2=makeMain('big grin'); put(S2,{x:s.width*.5,y:s.height*.42});
    S2.wrap.style.setProperty('--teeth','#e9dca0');
    // на зубах жёлтые пятнышки — каждый мазок щёткой стирает одно
    const SPOTS=[[91,98],[97,100],[103,98.5],[109,98],[95,103],[104,104]];
    const sg=document.createElementNS('http://www.w3.org/2000/svg','g'); sg.setAttribute('class','spots');
    sg.innerHTML=SPOTS.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#b88f1a"/>`).join(''); S2.btn.querySelector('.teeth').appendChild(sg);
    const brush=$('r-brush'), rest={x:s.width*.8,y:s.height*.74};
    // палец держит щётку за ручку (правый конец), щетина — левее пальца и не закрыта им
    const bw=()=>brush.offsetWidth;
    const moveBrush=p=>{const w=bw(); brush.style.translate=`${p.x-w*.843}px ${p.y-w*.15}px`};
    const head=p=>{const w=bw(); return {x:p.x-w*.686,y:p.y-w*.093}};
    moveBrush(rest);
    setHint('Возьми щётку за ручку и води по зубам туда-сюда');
    setTimeout(()=>alive()&&talk2(S2,'Ааа! Почисти мне зубки!'),300);
    let lastX=null,dir=0,turnX=0,done=false;
    const foam=p=>{const f=document.createElement('div');f.className='foam';f.style.translate=`${p.x+rand(-10,10)}px ${p.y+rand(-6,6)}px`;room.appendChild(f);setTimeout(()=>f.remove(),1200)};
    handlers2={
      down(e,p){if(!done)moveBrush(p)},
      move(e,p){
        if(done||!(e.buttons&1)) return; moveBrush(p); p=head(p);
        const r=S2.wrap.getBoundingClientRect(), st=rr(), mx=r.left-st.left+r.width*.5, my=r.top-st.top+r.height*.6;
        if(Math.abs(p.x-mx)>r.width*.38||Math.abs(p.y-my)>r.height*.28){lastX=null;return}
        if(Math.random()<.2) foam(p);
        if(lastX!==null){
          const d=p.x-lastX;
          if(Math.abs(d)>2){const nd=Math.sign(d);
            if(nd!==dir){ if(dir!==0&&Math.abs(p.x-turnX)>14) stroke(p); dir=nd; turnX=p.x }}
        }
        lastX=p.x;
      },
      up(){lastX=null;dir=0;if(!done)moveBrush(rest)}
    };
    function stroke(p){
      foam(p);foam(p); add2(1,false);
      const sp=[...sg.children].find(c=>!c.classList.contains('clean')); if(sp){ sp.classList.add('clean'); tone(1400+p2*90,.08,'sine',0,.05); tone(2100+p2*90,.06,'sine',.05,.03) }   // «дзынь» — пятнышко исчезло
      S2.wrap.style.setProperty('--teeth',mix('#e9dca0','#ffffff',p2/EPX[l2].goal));
      if(p2===3) talk2(S2,'Щекотно!'); if(p2===5) talk2(S2,'Ещё одно пятнышко!');
      if(p2>=EPX[l2].goal){done=true;moveBrush(rest);
        const r=S2.wrap.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height*.6,24,5,['#ffffff','#e6f6ff','#bfe6ff']);
        celebrate2()}
    }
  },

  /* 3. Душ */
  shower(alive){
    room.className='room bath';
    room.innerHTML=`<div class="wall"></div><div class="floor"></div>
      <div class="showerhead">${SVG.shower}</div><div class="water" id="r-water"></div><div class="tub" id="r-tub"></div>
      <button class="valve" id="r-valve" aria-label="Кран">${SVG.valve}</button>`;
    const water=$('r-water'), valve=$('r-valve'), tub=$('r-tub');
    for(let i=0;i<14;i++){const d=document.createElement('i');d.className='drop';d.style.left=rand(4,94)+'%';d.style.animationDelay=rand(0,.55)+'s';water.appendChild(d)}
    S2=makeMain(); put(S2,anchor(tub,.5,-.5));
    let step=0,last=null; setHint('Включи воду — нажми на кран'); tapme(valve,true);
    setTimeout(()=>alive()&&talk2(S2,'Пора мыться!'),300);
    valve.onclick=async()=>{
      if(step===0){step=1;tapme(valve,false);valve.classList.add('on');water.classList.add('on');sfx.water();
        talk2(S2,'Ой, водичка тёплая!'); setHint('Намыль паука — води пальцем по нему')}
      else if(step===2){step=3;tapme(valve,false);
        room.querySelectorAll('.soap').forEach((b,i)=>setTimeout(()=>b.classList.add('rinse'),i*30)); sfx.water();
        await wait(1500); if(!alive())return;
        valve.classList.remove('on'); water.classList.remove('on'); restart(S2.btn,'shake'); celebrate2()}
    };
    handlers2={move(e,p){
      if(step!==1||!(e.buttons&1)) return;
      const r=S2.wrap.getBoundingClientRect(), st=rr(), L=r.left-st.left, T=r.top-st.top;
      if(p.x<L||p.x>L+r.width||p.y<T||p.y>T+r.height) return;
      if(last&&Math.hypot(p.x-last.x,p.y-last.y)<18) return; last=p;
      const b=document.createElement('div'); b.className='soap'; b.style.setProperty('--s',rand(16,30)+'px');
      b.style.left=p.x+'px'; b.style.top=p.y+'px'; room.appendChild(b);
      tone(rand(900,1500),.04,'sine',0,.03); add2(1,false);
      if(p2===8) talk2(S2,'Хи-хи! Пена!');
      if(p2>=EPX[l2].goal) bubbles();
    }};
    // из пены вылетают мыльные пузыри — их можно лопать пальцем: «чпок!»
    function bubbles(){
      step=1.5; setHint('Мыльные пузыри! Лопай их пальцем'); talk2(S2,'Ой, сколько пузырей! Лопай!');
      let popped=0, made=0; const need=10;
      const spawn=()=>{
        if(!alive()||step!==1.5) return;
        const b=document.createElement('button'), sz=rand(38,70), sp=S2.wrap.getBoundingClientRect(), st=rr();
        b.className='bub'; b.setAttribute('aria-label','Пузырь'); b.style.setProperty('--s',sz+'px'); b.style.setProperty('--dx',rand(-60,60)+'px'); b.style.setProperty('--t',rand(3.8,5.5)+'s');
        b.style.left=(sp.left-st.left+sp.width*rand(.2,.8))+'px'; b.style.top=(sp.top-st.top+sp.height*rand(.3,.7))+'px';
        b.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(b.dataset.p) return; b.dataset.p=1; b.style.transform=getComputedStyle(b).transform; b.classList.add('pop'); sfx.pop();   // лопается там, где летел
          const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,10,4,['#ffffff','#bfe6ff','#ffc8f0','#c8ffe8']);
          setTimeout(()=>b.remove(),260); popped++; if(popped===5) talk2(S2,'Чпок-чпок! Ещё!');
          if(popped>=need){ step=2; room.querySelectorAll('.bub').forEach(x=>x.remove()); setHint('Смой пену — нажми на кран'); tapme(valve,true); talk2(S2,'Сколько пены! Смывай!') } };
        b.addEventListener('animationend',e=>{ if(e.animationName==='bubrise') b.remove() });
        room.appendChild(b); made++;
        setTimeout(spawn,made<3?250:rand(380,700));
      };
      spawn();
    }
  },

  /* 4. Двери */
  doors(alive){
    room.className='room hall';
    const kinds=[{k:'kitchen',say:'Это кухня! Тут вкусно, но спать нельзя.',who:'🐱',line:'Мяу! Тут только для котов!',snd:'meow',hear:'Дзынь! Бряк!',think:'Там гремят кастрюли…'},
                 {k:'bath',say:'Это ванная! Я уже помылся.',who:'🦆',line:'Кря-кря! Тут купаются!',snd:'quack',hear:'Буль-буль!',think:'Там плещется вода…'},
                 {k:'bed',hear:'Ля-ля… Хррр…',think:'Там тихая колыбельная…'}].sort(()=>Math.random()-.5);
    room.innerHTML=`<div class="wall"></div><div class="floor"></div>`+kinds.map((d,i)=>
      `<button class="door" data-k="${d.k}" style="left:${20+i*30}%" aria-label="Дверь"><span class="inside"></span><span class="panel"><i class="knob"></i></span><span class="sign broken">?</span></button>`).join('');
    S2=makeMain(); put(S2,standPos(.5,S2));
    setHint('Нажми на дверь — послушай, что за ней');
    setTimeout(()=>alive()&&talk2(S2,'Ой, таблички упали! Где же моя спальня? Давай послушаем!',3000),300);
    // звуки из-за двери
    const HEAR={
      kitchen(){ [0,.18,.3,.55,.7,.95].forEach(t=>{tone(rand(1700,2600),.09,'square',t,.025);tone(rand(600,900),.25,'triangle',t,.03)}); noise(.9,5000,3500,.02,.1,'bandpass',1) },
      bath(){ for(let i=0;i<9;i++) tone(rand(350,700),.08,'sine',i*.13,.05,rand(900,1500)); noise(1,1500,900,.03,0,'bandpass',.6) },
      bed(){ [784,659,523,659,784].forEach((f,i)=>tone(f*2,.4,'sine',i*.3,.03)); noise(.7,300,160,.05,.2,'lowpass',1); noise(.7,300,160,.05,1.2,'lowpass',1) }
    };
    let lock=false, heard=null;
    room.querySelectorAll('.door').forEach(door=>door.onclick=async()=>{
      if(lock) return; lock=true; const d=kinds.find(x=>x.k===door.dataset.k);
      await walk(S2,{x:anchor(door,.5,0).x,y:standPos(0,S2).y},800); if(!alive())return;
      if(heard!==door){   // первое нажатие — прислушаться
        heard=door; say(S2,'<b>Тсс…</b> 👂',1200); await wait(500); if(!alive())return;
        HEAR[d.k](); const sg=door.querySelector('.sign'); sg.classList.remove('broken'); sg.classList.add('heard'); sg.textContent=d.hear; restart(sg,'wob');
        await wait(1300); if(!alive())return; talk2(S2,d.think,1800);
        setHint('Там спальня? Нажми на эту дверь ещё раз. Или послушай другую'); lock=false; return }
      // тук-тук — и дверь открывается
      say(S2,'<b>Тук-тук!</b>',900); sfx.thud(); setTimeout(()=>sfx.thud(),220); restart(door,'knock');
      await wait(800); if(!alive())return;
      door.classList.add('open'); sfx.door();
      if(d.k!=='bed'){
        // за неправильной дверью смешной жилец
        const pk=document.createElement('div'); pk.className='peek'; pk.innerHTML=`<span>${d.who}</span><div class="pkb">${d.line}</div>`; door.appendChild(pk); S2.wrap.style.zIndex=10;   // дверь с жильцом поверх табличек, паук поверх двери
        { const r=door.getBoundingClientRect(), st=rr(), c=(r.left+r.width/2-st.left)/st.width; pk.style.setProperty('--pkx',c<.3?'-20%':c>.7?'-80%':'-50%') }
        if(d.snd==='meow'){ tone(750,.35,'sawtooth',0,.035,520); tone(520,.3,'sawtooth',.33,.03,650); [0,.15,.3].forEach(t=>tone(rand(1800,2600),.08,'square',.6+t,.02)) }   // мяу и кастрюли
        else { [0,.22].forEach(t=>{tone(1100,.12,'square',t,.03,800)}) }                                                             // кря-кря
        speak(d.line,1.6,1.1,'peek',1);
        await wait(1900); if(!alive())return; talk2(S2,d.say); await wait(1900); if(!alive())return;
        pk.remove(); S2.wrap.style.zIndex=''; door.classList.remove('open'); sfx.door(); heard=null; setHint('Послушай другую дверь'); lock=false; return }
      talk2(S2,'Ура, нашёл!'); S2.wrap.classList.add('vanish');
      await wait(700); if(!alive())return; add2(1);
    });
  },

  /* 5. Говорящее одеяло */
  blanket(alive){
    room.className='room bedroom';
    room.innerHTML=BED_ROOM+`<div class="bed" id="r-bed">${SVG.bed}</div>
      <button class="blanket" id="r-blanket" aria-label="Говорящее одеяло"><div class="bubble"></div>${SVG.blanket(false)}</button>`;
    const bed=$('r-bed'), bl=$('r-blanket');
    const BL=talkerFor(bl,{pitch:1.35,rate:1.05,who:'blanket',voice:1});
    const onBed=()=>anchor(bed,.6,.48);
    placeEl(bl,onBed(),true);
    S2=makeMain(); put(S2,standPos(.2,S2));
    let step=0; setHint('Поздоровайся с одеялом — нажми на него'); tapme(bl,true);
    setTimeout(()=>alive()&&talk2(S2,'Пора в кроватку!'),300);
    bl.onclick=async()=>{
      if(step===0){
        step=-1; tapme(bl,false); restart(bl,'morph');
        talk2(BL,'Привет, паучок! Я говорящее одеяло!',2400);
        await wait(1600); if(!alive())return;
        restart(S2.btn,'jump'); talk2(S2,'Ой! Одеяло разговаривает!');
        await wait(2300); if(!alive())return;
        bl.classList.add('chair'); restart(bl,'morph'); sfx.magic();
        const s=rr(); placeEl(bl,{x:s.width*.52,y:s.height*.8-bl.offsetHeight*.46});
        await wait(900); if(!alive())return;
        talk2(BL,'Садись на этот стул!'); step=1; setHint('Посади паука на стул — нажми на стул'); tapme(bl,true);
      } else if(step===1){
        step=-1; tapme(bl,false);
        await walk(S2,anchor(bl,.5,.4)); if(!alive())return;
        S2.wrap.classList.add('sitting'); await wait(450); if(!alive())return;
        restart(bl,'squash'); S2.wrap.classList.remove('sitting'); restart(S2.wrap,'fly'); sfx.boing();
        talk2(BL,pick(['Опля!','Ха-ха! Лети!','Подбросило!']));
        await wait(1250); if(!alive())return;
        talk2(S2,pick(['Ух ты! Ещё!','Вот это прыжок!','Ха-ха, щекотно!'])); add2(1,false);
        if(p2>=EPX[l2].goal){
          await wait(1300); if(!alive())return;
          talk2(BL,'Всё-всё, пора спать!'); bl.classList.remove('chair'); restart(bl,'morph'); placeEl(bl,onBed());
          await walk(S2,standPos(.2,S2)); if(!alive())return;
          celebrate2();
        } else {step=1; tapme(bl,true)}
      }
    };
  },

  /* 6. Книжка */
  book(alive){
    room.className='room bedroom';
    room.innerHTML=BED_ROOM+`<div class="bed" id="r-bed">${SVG.bed}</div>
      <button class="book" id="r-book" style="left:36%;width:min(62vw,270px)" aria-label="Книжка"><span class="pg" id="r-pl"></span><span class="pg" id="r-pr"></span><span class="flipper" id="r-flip"></span></button>`;
    const bed=$('r-bed'), book=$('r-book');
    S2=makeMain(); put(S2,anchor(bed,.74,.1));
    let idx=0,lock=false;
    const show=i=>{const P=PAGES[i];$('r-pl').innerHTML=P.pic||PAGES[i-1]?.pic||'';$('r-pr').textContent=P.text};
    show(0);
    setHint('Нажми на книжку — переверни страницу'); tapme(book,true);
    setTimeout(()=>alive()&&talk2(S2,'Почитаем сказку?'),300);
    book.onclick=async()=>{
      if(lock||idx>=PAGES.length-1) return; lock=true;
      restart($('r-flip'),'go'); sfx.page(); await wait(300); if(!alive())return;
      idx++; show(idx); talk2(S2,PAGES[idx].text,2600);
      if(idx>=PAGES.length-1) tapme(book,false);
      add2(1); await wait(900); lock=false;
    };
  },

  /* 7. Обнимашки */
  hugs(alive){
    room.className='room bedroom';
    room.innerHTML=BED_ROOM+`<div class="bed" id="r-bed">${SVG.bed}</div>`;
    const mom=makeWalker('mom parent',{pitch:1.5,rate:1,who:'mom',voice:1,label:'Мама'});
    const dad=makeWalker('dad parent',{pitch:.15,rate:.75,who:'dad',voice:'male',label:'Папа'});
    S2=makeMain();
    put(mom,standPos(.17,mom)); put(dad,standPos(.83,dad)); put(S2,standPos(.5,S2));
    setHint('Нажми на маму и на папу'); tapme(mom.btn,true); tapme(dad.btn,true);
    setTimeout(()=>alive()&&talk2(S2,'Мама! Папа! Я иду спать!'),300);
    const done={}; let lock=false;
    async function hug(p,key,line,reply){
      if(done[key]||lock) return; lock=true; done[key]=true; tapme(p.btn,false);
      const pr=p.wrap.getBoundingClientRect(), st=rr(), side=key==='mom'?1:-1;
      await walk(S2,{x:pr.left-st.left+pr.width/2+side*pr.width*.55,y:standPos(0,S2).y}); if(!alive())return;
      restart(p.btn,'hug'); restart(S2.btn,'hug'); sfx.love();
      const c=S2.wrap.getBoundingClientRect(); hearts(c.left+c.width/2-side*c.width*.3,c.top+c.height*.3,18);
      talk2(p,line,2400); await wait(2000); if(!alive())return;
      talk2(S2,reply); await wait(1300); if(!alive())return;
      lock=false; add2(1);
    }
    const bind=(p,...a)=>{p.btn.addEventListener('pointerdown',e=>{e.preventDefault();hug(p,...a)});p.btn.addEventListener('click',e=>{if(e.detail===0)hug(p,...a)})};
    bind(mom,'mom','Спокойной ночи, сыночек! Люблю тебя!','И я тебя, мама!');
    bind(dad,'dad','Сладких снов, паучок!','Спокойной ночи, папа!');
  },

  /* 8. Спать */
  sleep(alive){
    room.className='room bedroom';
    room.innerHTML=BED_ROOM+`<div class="bed" id="r-bed">${SVG.bed}</div>
      <button class="lamp" id="r-lamp" aria-label="Лампа">${SVG.lamp}</button>
      <div class="cover" id="r-cover"><div class="bubble"></div>${SVG.blanket(true)}</div>`;
    const bed=$('r-bed'), lamp=$('r-lamp'), cover=$('r-cover');
    S2=makeMain('inbed'); put(S2,anchor(bed,.26,.3)); placeEl(cover,anchor(bed,.55,.46),true);
    const CV=talkerFor(cover,{pitch:1.35,rate:.9,who:'blanket',voice:1});
    setHint('Выключи свет — нажми на лампу'); tapme(lamp,true);
    setTimeout(()=>alive()&&talk2(S2,'Как хорошо в кроватке…'),300);
    let off=false;
    // не спится — считаем овечек: нажатие, и овечка прыгает через заборчик
    function countSheep(){ return new Promise(res=>{
      restart(S2.btn,'shake'); talk2(S2,'Ой… Не спится… Давай посчитаем овечек!',2600);
      const fence=document.createElement('div'); fence.className='fence'; setTimeout(()=>alive()&&room.appendChild(fence),2700);   // после того как паук договорит
      const big=document.createElement('div'); big.className='sheepnum';
      const NUM=['Одна овечка…','Две овечки…','Три овечки…','Четыре овечки…','Пять овечек…'];
      let n=0;
      const next=()=>{ if(!alive()) return;
        const sh=document.createElement('button'); sh.className='sheep'; sh.setAttribute('aria-label','Овечка'); sh.innerHTML=SVG.sheep; room.appendChild(sh); tapme(sh,true);
        setHint(`Нажми на овечку — пусть прыгнет через заборчик (${n} из 5)`);
        sh.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(sh.dataset.j) return; sh.dataset.j=1; tapme(sh,false); sh.classList.add('jumpover');
          tone(420,.25,'triangle',0,.05,380); tone(400,.25,'triangle',.18,.04,360);   // «бе-е»
          setTimeout(()=>{ speak(NUM[n],S2.pitch,S2.rate,S2.who,S2.voice); n++; big.textContent=n; room.appendChild(big); restart(big,'numin'); sfx.pop() },500);
          setTimeout(()=>{ sh.remove(); if(n<5) next(); else { fence.remove(); big.remove(); setHint(''); S2.wrap.classList.add('yawn'); talk2(S2,'Ааа… Глазки слипаются…',2000); setTimeout(res,2100) } },1300) };
      };
      setTimeout(next,3000);
    }) }
    lamp.onclick=async()=>{
      if(off) return; off=true; tapme(lamp,false); lamp.classList.add('off'); room.classList.add('dark'); sfx.click();
      add2(1,false);
      await wait(700); if(!alive())return;
      if(EPS.n===2){ await countSheep(); if(!alive())return }
      talk2(S2,'Спокойной ночи…',2000);
      await wait(2100); if(!alive())return;
      S2.wrap.classList.add('asleep'); sfx.lullaby();
      talk2(CV,'Сладких снов, паучок…',2800);
      await wait(2400); if(!alive())return;
      banner('Спокойной ночи!');
      EPS.onSleep?.();   // эпизод 4: созвездие из найденных звёздочек
      const w=room.querySelector('.window').getBoundingClientRect();
      for(let k=0;k<3;k++) setTimeout(()=>hearts(w.left+w.width/2,w.top+w.height,10),k*400);
      l2=EPX.length; lsSet(EPS.store,l2); render2();
    };
  }
};

