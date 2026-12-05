
/* ---- День 18. Подарки друзьям: угадай подарок и любимый цвет. Понравилось ли — узнаём только по реакции ---- */
SCENES.adv18=function(alive){
  room.className='room advkitchen';
  const P=[['#e8483c','#fff'],['#3d8fe0','#fff'],['#4fae5a','#fff'],['#ffd23a','#fff'],['#8a3fe0','#fff']];
  room.innerHTML=`<div class="hearts18" id="r-hearts">${'<i>❤</i>'.repeat(6)}</div><div class="gift18" id="r-gift"><span id="r-in"></span><i class="bow18"></i></div>
    <div class="items18" id="r-items"></div>
    <div class="papers18" id="r-papers" hidden>${P.map(([a,b],k)=>`<button data-k="${k}" style="--a:${a};--b:${b}" aria-label="Бумага"></button>`).join('')}<button class="rib18" aria-label="Бантик">🎀</button></div>`;
  const s=advSpider(.12,.14,true);
  const REC=[{cls:'purple',col:'#8a3fe0',pitch:1.7,want:'🧦',fav:2,ask:'Брр! У меня лапки мёрзнут… А люблю я всё зелёное, как ёлочка!'},
             {cls:'red',col:'#d62a1e',pitch:1.05,want:'🛷',fav:1,ask:'Я люблю быстро кататься с горки! И голубое небо!'},
             {cls:'blue',col:'#2f7fd6',pitch:.9,want:'📚',fav:3,ask:'Я люблю сказки перед сном… И всё жёлтое, как солнышко!'}];
  const RE={both:'Ура! Это то, что я хотел! И мой любимый цвет!',item:'Спасибо, подарок классный! Только упаковка… не мой цвет.',
            color:'Какая красивая упаковка! А внутри… ну… спасибо.',none:'Эм… спасибо…'};
  const ITEMS=['🧦','🛷','📚','🧸','⚽','🎨'];
  const gift=$('r-gift'), inn=$('r-in'), items=$('r-items'), papers=$('r-papers'), H=[...room.querySelectorAll('.hearts18 i')];
  let r=0, R=null, step='', item='', paper=-1, hearts=0;
  function guest(){
    const g=REC[r]; step='item'; gift.className='gift18'; inn.textContent='?'; gift.style.removeProperty('--a');
    R=makeWalker(g.cls+' small',{pitch:g.pitch,rate:1.15,who:g.cls,voice:1,label:''}); wearAll(R,['santa']); R.wrap.style.transition='top .8s cubic-bezier(.3,1.3,.5,1)';
    put(R,{x:s.width*.86,y:-60}); setTimeout(()=>{ put(R,{x:s.width*.86,y:s.height*.16}); setTimeout(()=>alive()&&advChip(R,g.ask,3600,g.col),700) },60);
    R.btn.addEventListener('click',()=>{ if(step==='item'||step==='paper') advChip(R,g.ask,3600,g.col) });
    items.hidden=false; papers.hidden=true; items.innerHTML=[...ITEMS].sort(()=>Math.random()-.5).map(e=>`<button aria-label="Подарок">${e}</button>`).join(''); restart(items,'pop');
    setHint('Слушай намёк и выбери подарок. Нажми на друга — он повторит');
  }
  items.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b||step!=='item') return;
    item=b.textContent; step='paper'; inn.textContent=item; restart(gift,'pop'); sfx.page(); items.hidden=true; papers.hidden=false; setHint('Какого цвета будет упаковка?');
  });
  papers.addEventListener('click',async e=>{
    const b=e.target.closest('button'); if(!b) return;
    if(b.classList.contains('rib18')){ if(step!=='bow'){ restart(b,'shake'); return }
      step='fly'; papers.hidden=true; setHint(''); gift.classList.add('tied'); sfx.magic(); await wait(800); if(!alive()) return;
      const g=REC[r], rg=gift.getBoundingClientRect(), rs=R.btn.getBoundingClientRect();
      gift.style.transition='transform .7s ease-in, opacity .7s'; gift.style.transform=`translate(${rs.left-rg.left}px,${rs.top-rg.top}px) scale(.3)`; gift.style.opacity='0';
      await wait(750); if(!alive()) return;
      const okI=item===g.want, okC=paper===g.fav, k=okI&&okC?'both':okI?'item':okC?'color':'none';
      advChip(R,RE[k],2600,g.col); add2(1,false);
      if(k==='both'){ restart(R.btn,'jump'); [880,1175,1318,1760].forEach((f,i)=>tone(f,.12,'sine',i*.08,.05)) }
      else if(k==='none'){ restart(R.btn,'shake'); tone(300,.25,'triangle',0,.04,220) }
      else { restart(R.btn,'jump'); [660,880].forEach((f,i)=>tone(f,.12,'sine',i*.1,.04)) }
      for(let i=0;i<okI+okC;i++){ setTimeout(()=>{ const h=H[hearts++]; h.classList.add('on'); const c=center(h); burst(c.cx,c.cy,6,3,['#e8483c','#ffb3c0']) },500+i*350) }
      await wait(2900); if(!alive()) return; put(R,{x:s.width*.86,y:-80}); const old=R; setTimeout(()=>old.wrap.remove(),900);
      gift.style.transition='none'; gift.style.transform=''; gift.style.opacity='';
      if(++r<REC.length){ await wait(500); if(alive()) guest() }
      else { papers.hidden=true; await wait(400);
        talk2(S2,hearts===6?'Все друзья счастливы! Ты всё угадал!':hearts>=3?`Друзья довольны: ${hearts} сердечек из 6!`:`${hearts} из 6… В следующий раз послушаем внимательнее!`,2600);
        await wait(1800); if(alive()) add2(0) }
      return }
    if(step!=='paper') return; step='bow'; paper=+b.dataset.k; gift.style.setProperty('--a',P[paper][0]); gift.style.setProperty('--b',P[paper][1]); gift.classList.add('wrapped'); sfx.page(); setHint('Теперь завяжи бантик 🎀');
  });
  talk2(S2,'Подарим друзьям подарки! Слушай: кто что любит и какой цвет.',2600);
  setTimeout(()=>alive()&&guest(),1600);
};
