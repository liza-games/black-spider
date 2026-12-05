/* 1. Раздевалка: очки, шапочка, нарукавники */
SCENES.gear=function(alive){
  stars6=0; lsSet('spider-ep6-stars-run',0);
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="bench"></div>
    <div class="shelf">${['goggles','cap','arms'].map(k=>`<button class="item" data-k="${k}" aria-label="${k==='goggles'?'Очки':k==='cap'?'Шапочка':'Нарукавники'}">${GEAR[k]}</button>`).join('')}</div>`;
  const s=rr(); const C=coachAt(s.width*.2,s.height*.5);
  S2=makeMain(); put(S2,{x:s.width*.48,y:s.height*.66});
  setHint('Нажми на очки, шапочку и нарукавники, чтобы паук их надел');
  room.querySelectorAll('.item').forEach(b=>tapme(b,true));
  later(()=>alive()&&talk2(C,'Привет! Я тренер Ква. Чтобы плавать, нужны очки, шапочка и нарукавники!',3400),400);
  const lines={goggles:'Ой, всё синее! А, это очки!',cap:'Шапочка! Немножко тесновата.',arms:'Нарукавники! Теперь я не утону!'};
  room.querySelectorAll('.item').forEach(b=>b.onclick=async()=>{
    if(b.classList.contains('used')||busy2) return;
    const k=b.dataset.k; tapme(b,false); b.classList.add('used');
    const br=b.getBoundingClientRect(), sr=S2.wrap.getBoundingClientRect();
    b.style.translate=`${sr.left+sr.width/2-br.left-br.width/2}px ${sr.top+sr.height*.35-br.top-br.height/2}px`; b.style.scale='.5'; sfx.whoosh();
    await wait(650); if(!alive())return;
    S2.wrap.classList.add('w-'+k); restart(S2.btn,'jump'); sfx.magic(); talk2(S2,lines[k]); add2(1,false);
    if(p2>=3){await wait(1500); if(!alive())return; talk2(C,'Отлично! Бежим к бассейну!'); await wait(1300); if(alive()) celebrate2()}
  });
};

