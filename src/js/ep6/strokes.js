/* 3. Первые гребки: левой, правой, по очереди */
SCENES.strokes=function(alive){
  stars6=lsGet('spider-ep6-stars-run',0)||stars6;
  room.className='room poolside';
  room.innerHTML=`<div class="waves"></div><div class="paddles"><button id="r-pl">◀ Левой лапкой</button><button id="r-pr">Правой лапкой ▶</button></div>`;
  const s=rr(); const C=coachAt(s.width*.86,s.height*.28);
  S2=makeMain('small'); wearAll(S2,['cap','goggles','arms']); put(S2,{x:s.width*.14,y:s.height*.52});
  setHint('Греби лапками по очереди: левой, правой, левой…');
  let last=null, lock=false;
  later(()=>alive()&&talk2(C,'Ква! Греби по очереди: левой, правой!',2800),400);
  const COUNT=['Раз!','Два!','Три!','Четыре!','Пять!','Шесть!','Семь!','Восемь!','Девять!','Десять!','Одиннадцать!','Двенадцать!'];
  const hintBtn=()=>{$('r-pl').classList.toggle('hint',last!=='L');$('r-pr').classList.toggle('hint',last!=='R')};
  hintBtn();
  function stroke(side){
    if(lock||busy2) return;
    const btn=$(side==='L'?'r-pl':'r-pr'); 
    if(side===last){ restart(S2.btn,'shake'); sfx.yuck(); talk2(C,'Теперь другой лапкой!',1300); return }
    last=side; hintBtn(); lock=true; later(()=>lock=false,260);
    const legs=S2.btn.querySelector(side==='L'?'.legs-l':'.legs-r'); legs.style.transition='rotate .15s'; legs.style.rotate=side==='L'?'-22deg':'22deg'; later(()=>{legs.style.rotate=''},170);
    const r=rr(); const x=r.width*(.14+.66*(p2+1)/EPX[l2].goal);
    const w=document.createElement('div'); w.className='ripple2'; w.style.left=S2.wrap.offsetLeft+'px'; w.style.top=(r.height*.56)+'px'; room.appendChild(w); later(()=>w.remove(),900);
    put(S2,{x,y:r.height*.52}); tone(side==='L'?520:620,.12,'sine',0,.06); sfx.water();
    add2(1,false); speak(COUNT[p2-1],1.25,1.1,'coach',1);
    if(p2>=EPX[l2].goal){ later(()=>{ if(!alive())return; talk2(C,'Молодец! Теперь настоящий заплыв!'); later(()=>alive()&&celebrate2(),1500)},500) }
  }
  $('r-pl').onclick=()=>stroke('L'); $('r-pr').onclick=()=>stroke('R');
};

