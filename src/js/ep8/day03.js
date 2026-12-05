
/* ---- День 3. Варежки: найти пары (одинаковый цвет и узор) ---- */
const MITT=(c1,c2,pat)=>`<svg viewBox="0 0 60 80" aria-hidden="true"><path d="M14 72 V34 Q14 8 32 8 Q48 8 48 30 V72 Z" fill="${c1}" stroke="#0003" stroke-width="2"/>
  <path d="M14 40 Q2 38 4 26 Q6 16 16 22" fill="${c1}" stroke="#0003" stroke-width="2"/><rect x="12" y="62" width="38" height="14" rx="4" fill="${c2}"/>
  ${pat==='dots'?`<g fill="${c2}"><circle cx="26" cy="28" r="4"/><circle cx="38" cy="40" r="4"/><circle cx="26" cy="50" r="4"/></g>`:pat==='stripe'?`<path d="M14 36 H48 M14 46 H48" stroke="${c2}" stroke-width="5"/>`:pat==='heart'?`<path d="M31 50 C20 42 22 30 31 36 C40 30 42 42 31 50Z" fill="${c2}"/>`:`<path d="M31 26 l3 7 h7 l-6 5 l2 7 l-6 -4 l-6 4 l2 -7 l-6 -5 h7Z" fill="${c2}"/>`}</svg>`;
SCENES.adv3=function(alive){
  // 4 пары (как раз на 8 лапок) и 4 «почти такие же» одиночки: у каждой отличается что-то одно —
  // цвет, резинка или узор. Надо внимательно сравнивать. Ошибёшься — паук скажет, что именно не так
  room.className='room advday';
  const C1=['#e8483c','#3d8fe0','#4fae5a','#b56be0'], C2=['#fff','#ffe27a','#ff9ab8'], PAT=['dots','stripe','star','heart'];
  const key=p=>p.join('|'), used=new Set(), pairs=[], singles=[];
  // пары подбираем так, чтобы цвета повторялись: две пары одного цвета, но с разным узором
  const base=[pick(C1),pick(C1)];
  while(pairs.length<4){ const p=[pairs.length<2?base[0]:pairs.length<3?base[1]:pick(C1),pick(C2),pick(PAT)]; if(!used.has(key(p))){ used.add(key(p)); pairs.push(p) } }
  // к каждой паре — одиночка, отличающаяся ровно одним признаком
  pairs.forEach(p=>{ for(let t=0;t<40;t++){ const k=Math.floor(Math.random()*3), L=[C1,C2,PAT][k], q=[...p]; q[k]=pick(L.filter(v=>v!==p[k]));
    if(!used.has(key(q))){ used.add(key(q)); singles.push(q); break } } });
  const items=[...pairs.flatMap((p,i)=>[{i,p,flip:false},{i,p,flip:true}]),...singles.map((p,j)=>({i:'s'+j,p,flip:Math.random()<.5}))].sort(()=>Math.random()-.5);
  room.innerHTML=`<div class="snowground"></div><div class="mitts mitts12" id="r-mitts">${items.map((m,j)=>`<button class="mitt${m.flip?' flip':''}" data-i="${m.i}" data-p="${m.p.join('|')}" aria-label="Варежка" style="--r:${rand(-14,14).toFixed(0)}deg">${MITT(...m.p)}</button>`).join('')}</div>`;
  S2=makeMain('small'); wearAll(S2,['santa']); const s=rr(); S2.wrap.style.width=Math.min(s.width*.42,s.height*.26)+'px'; put(S2,{x:s.width*.5,y:s.height*.8});   // покрупнее, чтобы варежки на лапках было видно
  setHint('Найди одинаковые варежки. Смотри на цвет, резинку и узор — некоторые только похожи!');
  talk2(S2,'Ой, все варежки перепутались! Помоги найти пары! Только смотри внимательно — есть лишние!',3000);
  let sel=null, lock=false, worn=0;
  // найденная пара надевается на две лапки (сверху вниз, слева и справа) и шевелится вместе с ними
  const TIPS=[[[18,84],[182,84]],[[8,112],[192,112]],[[16,148],[184,148]],[[40,166],[160,166]]];
  function wearMitts([c1,c2]){
    const [L,R]=TIPS[worn++]; const svg=S2.btn.querySelector('svg');
    [[L,'.legs-l',1],[R,'.legs-r',-1]].forEach(([[x,y],g,flip])=>{
      svg.querySelector(g).insertAdjacentHTML('beforeend',`<g class="mitton" transform="translate(${x} ${y}) scale(${.55*flip} .55) translate(-31 -40)"><path d="M14 72 V34 Q14 8 32 8 Q48 8 48 30 V72 Z" fill="${c1}" stroke="#0004" stroke-width="3"/><path d="M14 40 Q2 38 4 26 Q6 16 16 22" fill="${c1}" stroke="#0004" stroke-width="3"/><rect x="12" y="62" width="38" height="14" rx="4" fill="${c2}"/></g>`) });
    const r=S2.wrap.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,18,4,[c1,c2,'#fff']); tone(880,.12,'sine',0,.04); tone(1320,.15,'sine',.1,.04);
  }
  $('r-mitts').addEventListener('click',async e=>{
    const b=e.target.closest('.mitt'); if(!b||lock||b.classList.contains('gone')) return;
    if(!sel){ sel=b; b.classList.add('sel'); tone(700,.06,'sine',0,.04); return }
    if(sel===b){ b.classList.remove('sel'); sel=null; return }
    if(sel.dataset.i===b.dataset.i){ lock=true; const a=sel; sel=null; b.classList.add('sel'); sfx.magic();
      const m=anchor(S2.btn,.5,.5), st=rr();
      [a,b].forEach(x=>{ const r=x.getBoundingClientRect(); x.style.setProperty('--tx',`${m.x+st.left-(r.left+r.width/2)}px`); x.style.setProperty('--ty',`${m.y+st.top-(r.top+r.height/2)}px`); x.classList.add('gone') });
      await wait(700); if(!alive())return; wearMitts(pairs[+a.dataset.i]); restart(S2.btn,'jump'); lock=false; if(p2<3) say(S2,pick(['<b>Пара!</b>','<b>Тёпленько!</b>','<b>Ура!</b>']),900);
      if(p2===3){ room.querySelectorAll('.mitt:not(.gone)').forEach((x,k)=>setTimeout(()=>{ x.style.setProperty('--tx','0px'); x.style.setProperty('--ty','-120%'); x.classList.add('gone') },k*120)); say(S2,'<b>Все лапки в варежках!</b> А эти — без пары',1500) }
      add2(1) }
    else { const a=sel; sel=null; [a,b].forEach(x=>{x.classList.remove('sel'); restart(x,'shake')}); tone(260,.15,'triangle',0,.04,200);
      // подсказываем, чем отличаются (если отличие одно)
      const pa=a.dataset.p.split('|'), pb=b.dataset.p.split('|'), d=[0,1,2].filter(k=>pa[k]!==pb[k]);
      say(S2,d.length===1?['<b>Не пара!</b> Цвет другой','<b>Не пара!</b> Резинка другая','<b>Не пара!</b> Узор другой'][d[0]]:'<b>Не пара!</b>',1300) }
  });
};
