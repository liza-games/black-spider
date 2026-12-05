
// реплика любого паука маленьким облачком рядом с ним (чтобы большие облачка не закрывали сцену)
function advChip(P,txt,ms=1600,col='#222'){ P._chip?.remove(); const s=rr(), c=document.createElement('div'); c.className='chip9'; c.style.setProperty('--wc',col); c.innerHTML=bold(txt);
  const x=parseFloat(P.wrap.style.left), y=parseFloat(P.wrap.style.top); c.style.top=Math.max(4,y-74)+'px';
  if(x<s.width/2) c.style.left=Math.max(4,x-36)+'px'; else c.style.right=Math.max(4,s.width-x-36)+'px';
  room.appendChild(c); P._chip=c; speak(txt,P.pitch,P.rate,P.who,P.voice); setTimeout(()=>c.remove(),ms) }

/* ---- День 17. Мандаринка: почистить и поделить дольки поровну — сначала на двоих, потом на четверых ---- */
SCENES.adv17=function(alive){
  room.className='room advkitchen';
  const seg=(a0,a1,r)=>{ const p=a=>[100+Math.cos(a)*r,100+Math.sin(a)*r]; const [x0,y0]=p(a0),[x1,y1]=p(a1); return `M100 100 L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z` };
  const TAU=Math.PI*2;
  room.innerHTML=`<svg class="mand17" viewBox="0 0 200 200" id="r-mand"></svg><div id="r-plates"></div>`;
  const s=rr(), svg=$('r-mand'), platesBox=$('r-plates');
  S2=makeMain('small'); wearAll(S2,['santa']);
  const FR=[{P:S2,col:'#222'}];
  [['purple','#8a3fe0',1.7],['red','#d62a1e',1.05],['blue','#2f7fd6',.9]].forEach(([cls,col,pitch])=>{ const P=makeWalker(cls+' small',{pitch,rate:1.15,who:cls,voice:1,label:''}); wearAll(P,['santa']); P.wrap.style.display='none'; FR.push({P,col}) });
  let round=0, peel=0, stage='', cnt=[];
  function fresh(){ svg.innerHTML=`<g>${Array.from({length:8},(_,k)=>`<path class="sl17" d="${seg(k*TAU/8+.03,(k+1)*TAU/8-.03,74)}"/>`).join('')}</g>
    <g>${Array.from({length:6},(_,k)=>`<path class="pe17" d="${seg(k*TAU/6,(k+1)*TAU/6+.01,82)}"/>`).join('')}</g><path d="M100 18 q8 -14 22 -12 q-8 12 -22 12" fill="#4fae5a"/>`; peel=6 }
  function setup(){
    round++; fresh(); stage='peel'; const n=round===1?2:4, xs=n===2?[.3,.7]:[.13,.38,.62,.87];
    cnt=Array(n).fill(0); platesBox.innerHTML='';
    FR.forEach((f,i)=>{ if(i<n){ f.P.wrap.style.display=''; put(f.P,{x:s.width*xs[i],y:s.height*.66});
        const pl=document.createElement('div'); pl.className='plate17'; pl.dataset.i=i; pl.style.left=(s.width*xs[i])+'px'; pl.style.top=(s.height*.79)+'px'; platesBox.appendChild(pl) }
      else f.P.wrap.style.display='none' });
    setHint('Нажимай на кожуру — чисти мандаринку');
    if(round===1) talk2(S2,'Мандаринка! Почистим и поделимся с Фиолетовым — поровну!',2600);
    else { talk2(S2,'Ещё одна! Теперь нас четверо — дели поровну!',2400); restart(FR[2].P.btn,'jump'); restart(FR[3].P.btn,'jump') }
  }
  svg.addEventListener('pointerdown',e=>{
    const t=e.target; if(stage!=='peel'||!t.classList.contains('pe17')||t.classList.contains('off')) return;
    t.classList.add('off'); t.style.setProperty('--dx',rand(-60,60)+'px'); noise(.12,3000,1200,.05); burst(e.clientX,e.clientY,8,3,['#ff9a2e','#ffd28a']);
    if(--peel===0){ stage='share'; add2(1,false); setHint('Нажимай на тарелку — клади туда дольку. Раздели поровну!'); talk2(S2,'Теперь дели дольки: нажимай на тарелки!',2200) }
  });
  platesBox.addEventListener('pointerdown',e=>{
    if(stage!=='share') return; const pl=e.target.closest('.plate17'); if(!pl) return; const i=+pl.dataset.i;
    // нажали на дольку на тарелке — она возвращается в мандаринку
    if(e.target.classList.contains('sl')){ e.target.remove(); cnt[i]--; const off=[...svg.querySelectorAll('.sl17.off')].pop(); off?.classList.remove('off'); tone(500,.06,'sine',0,.03); return }
    const sl=svg.querySelector('.sl17:not(.off)'); if(!sl) return;
    sl.classList.add('off'); cnt[i]++; pl.insertAdjacentHTML('beforeend','<i class="sl"></i>'); tone(700+cnt[i]*60,.07,'sine',0,.04);
    if(!svg.querySelector('.sl17:not(.off)')) check();
  });
  async function check(){
    const mn=Math.min(...cnt), mx=Math.max(...cnt);
    if(mn!==mx){ const who=cnt.indexOf(mn); advChip(FR[who].P,pick(['Нечестно! У меня меньше!','Эй, мне мало!','А мне?']),1800,FR[who].col); restart(FR[who].P.btn,'shake');
      setHint('Нажми на дольку на тарелке — она вернётся. Сделай поровну!'); return }
    stage='eat'; sfx.magic(); talk2(S2,`Поровну! Каждому по ${mx}!`,1800);
    for(let i=0;i<cnt.length;i++){ await wait(420); if(!alive()) return; restart(FR[i].P.btn,'jump'); sfx.chomp(1); platesBox.children[i].innerHTML='' }
    add2(1,false); await wait(1200); if(!alive()) return;
    if(round<2) setup(); else { talk2(S2,'Вкусно и честно!',1600); add2(0) }
  }
  setup();
};
