/* ---- Книжка «Паучок и первый снег»: следы, норка и снеговик ---- */
const ANIM5={mouse:{nom:'мышонок',names:['Пик','Шуршик','Тишка']},hare:{nom:'зайчонок',names:['Пушок','Ушастик','Прыгун']}};
const NOSE5={carrot:{acc:'морковку',ans:'Морковку'},cone:{acc:'шишку',ans:'Шишку'},berry:{acc:'ягодку рябины',ans:'Ягодку рябины'}};
const HAT5={bucket:{acc:'маленькое ведёрко',ans:'Ведёрко'},leaf:{acc:'сухой листик',ans:'Листик'},acorn:{acc:'шапочку от жёлудя',ans:'Шапочку от жёлудя'}};
const SCARF5={red:{adj:'красные',hex:'#e8483c',ans:'Красные'},blue:{adj:'синие',hex:'#3d7fe0',ans:'Синие'},green:{adj:'зелёные',hex:'#3fae4a',ans:'Зелёные'}};
const JAM5={rasp:{adj:'малиновым',ans:'С малиновым'},straw:{adj:'клубничным',ans:'С клубничным'},cherry:{adj:'вишнёвым',ans:'С вишнёвым'}};

const S5={
  sky:(dusk)=>`<rect width="160" height="90" fill="${dusk?'#5a6aa8':'#cfe3f2'}"/><path d="M0 72 Q40 64 80 72 T160 70 V90 H0Z" fill="#fbfdff"/>`,
  falling:()=>[[12,10],[36,30],[58,14],[84,34],[108,8],[132,28],[150,12],[24,52],[70,50],[120,54]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join(''),
  branch:()=>tap('sbranch',`<path d="M0 10 Q60 4 160 14" stroke="#6b4a2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 6 Q60 0 160 10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
  flake:(x,y,r)=>tap('flake',`<g stroke="#5a9ad6" stroke-width="${r*.16}" stroke-linecap="round">`+[0,60,120].map(a=>`<path d="M${x} ${y-r} V${y+r}" transform="rotate(${a} ${x} ${y})"/>`).join('')+`</g>`),
  bird:(x,y,s=1)=>tap('bird',`<ellipse cx="${x}" cy="${y}" rx="${9*s}" ry="${7*s}" fill="#f5d33a"/><circle cx="${x+6*s}" cy="${y-6*s}" r="${5*s}" fill="#222"/><circle cx="${x+7*s}" cy="${y-6*s}" r="${2.4*s}" fill="#fff"/><circle cx="${x+8*s}" cy="${y-6.4*s}" r="${.9*s}" fill="#222"/>
    <path d="M${x+11*s} ${y-6*s} l${4*s} ${1*s} l-${4*s} ${1.4*s}Z" fill="#555"/><path d="M${x-6*s} ${y-4*s} Q${x-2*s} ${y+6*s} ${x+4*s} ${y+2*s}" fill="#5a8fc8"/><path d="M${x-8*s} ${y} l-${8*s} -${3*s} l${2*s} ${5*s}Z" fill="#5a8fc8"/><path d="M${x+1*s} ${y+7*s} v${3*s} M${x+4*s} ${y+7*s} v${3*s}" stroke="#555" stroke-width="${.8*s}"/>`),
  tracks:(x0,y0)=>tap('tracks',Array.from({length:7},(_,i)=>`<ellipse cx="${x0+i*14}" cy="${y0+(i%2)*5-i*1.2}" rx="1.8" ry="1.2" fill="#b8c8d8"/><ellipse cx="${x0+i*14+4}" cy="${y0+(i%2)*5-i*1.2-1}" rx="1.4" ry="1" fill="#b8c8d8"/>`).join('')),
  burrow:(x,y,s=1)=>`<path d="M${x-22*s} ${y} Q${x} ${y-24*s} ${x+22*s} ${y}Z" fill="#fbfdff"/><ellipse cx="${x}" cy="${y-3*s}" rx="${11*s}" ry="${8*s}" fill="#3a2a2a"/>`,
  animal:(x,y,k,s=1)=>tap('animal',k==='mouse'?`<ellipse cx="${x}" cy="${y}" rx="${10*s}" ry="${7*s}" fill="#9a8f88"/><circle cx="${x-6*s}" cy="${y-8*s}" r="${4.4*s}" fill="#9a8f88"/><circle cx="${x+5*s}" cy="${y-8*s}" r="${4.4*s}" fill="#9a8f88"/><circle cx="${x-6*s}" cy="${y-8*s}" r="${2.6*s}" fill="#e8b0b0"/><circle cx="${x+5*s}" cy="${y-8*s}" r="${2.6*s}" fill="#e8b0b0"/>
      <circle cx="${x-3*s}" cy="${y-2*s}" r="${1.2*s}" fill="#222"/><circle cx="${x+3*s}" cy="${y-2*s}" r="${1.2*s}" fill="#222"/><circle cx="${x}" cy="${y+1.4*s}" r="${1.3*s}" fill="#d06a7a"/><path d="M${x+10*s} ${y+2*s} q${8*s} ${2*s} ${10*s} -${6*s}" stroke="#9a8f88" stroke-width="${1.2*s}" fill="none"/>`
    : `<ellipse cx="${x}" cy="${y+2*s}" rx="${10*s}" ry="${8*s}" fill="#f2f2f2" stroke="#d8dde4" stroke-width=".6"/><ellipse cx="${x-4*s}" cy="${y-14*s}" rx="${2.6*s}" ry="${9*s}" fill="#f2f2f2" stroke="#d8dde4" stroke-width=".6"/><ellipse cx="${x+4*s}" cy="${y-14*s}" rx="${2.6*s}" ry="${9*s}" fill="#f2f2f2" stroke="#d8dde4" stroke-width=".6"/>
      <ellipse cx="${x-4*s}" cy="${y-14*s}" rx="${1.2*s}" ry="${6*s}" fill="#f4c4cc"/><ellipse cx="${x+4*s}" cy="${y-14*s}" rx="${1.2*s}" ry="${6*s}" fill="#f4c4cc"/><circle cx="${x-3*s}" cy="${y-1*s}" r="${1.2*s}" fill="#222"/><circle cx="${x+3*s}" cy="${y-1*s}" r="${1.2*s}" fill="#222"/><circle cx="${x}" cy="${y+2*s}" r="${1.2*s}" fill="#d06a7a"/>`),
  // снеговик: b комов, нос/шапка по ходу книжки (null — ещё нет)
  snowman:(x,y,s,b,nose,hat)=>{ const R=b===3?[13,10,7.5]:[14,9.5], ys=[]; let cy=y; R.forEach((r,i)=>{ cy-=r*s*(i?1.7:1); ys.push(cy) });
    const hy=ys[ys.length-1], hr=R[R.length-1]*s;
    return tap('snowman',R.map((r,i)=>`<circle cx="${x}" cy="${ys[i].toFixed(1)}" r="${r*s}" fill="#fff" stroke="#d8e2ec" stroke-width=".8"/>`).join('')+
      `<path d="M${x-R[1]*s} ${(ys[1]+2*s).toFixed(1)} l-${10*s} -${6*s} M${x+R[1]*s} ${(ys[1]+2*s).toFixed(1)} l${10*s} -${6*s}" stroke="#6b4a2a" stroke-width="${1.2*s}"/>`+
      `<circle cx="${x-hr*.35}" cy="${(hy-hr*.2).toFixed(1)}" r="${hr*.12}" fill="#222"/><circle cx="${x+hr*.35}" cy="${(hy-hr*.2).toFixed(1)}" r="${hr*.12}" fill="#222"/>`+
      (nose==='carrot'?`<path d="M${x} ${hy.toFixed(1)} l${hr*.9} ${hr*.15} l-${hr*.9} ${hr*.2}Z" fill="#f08a24"/>`:nose==='cone'?`<ellipse cx="${x+hr*.2}" cy="${(hy+hr*.1).toFixed(1)}" rx="${hr*.32}" ry="${hr*.2}" fill="#8a5a2a"/>`:nose==='berry'?`<circle cx="${x}" cy="${(hy+hr*.08).toFixed(1)}" r="${hr*.18}" fill="#e2502a"/>`:'')+
      (hat==='bucket'?`<path d="M${x-hr*.7} ${(hy-hr*.8).toFixed(1)} L${x-hr*.5} ${(hy-hr*1.7).toFixed(1)} H${x+hr*.5} L${x+hr*.7} ${(hy-hr*.8).toFixed(1)}Z" fill="#5fb0e0"/>`
       : hat==='leaf'?`<path d="M${x-hr} ${(hy-hr*.7).toFixed(1)} Q${x} ${(hy-hr*2.2).toFixed(1)} ${x+hr} ${(hy-hr*.7).toFixed(1)} Q${x} ${(hy-hr*1.1).toFixed(1)} ${x-hr} ${(hy-hr*.7).toFixed(1)}Z" fill="#d98a2e"/>`
       : hat==='acorn'?`<path d="M${x-hr*.8} ${(hy-hr*.7).toFixed(1)} Q${x} ${(hy-hr*1.9).toFixed(1)} ${x+hr*.8} ${(hy-hr*.7).toFixed(1)}Z" fill="#8a5a2a"/><path d="M${x} ${(hy-hr*1.4).toFixed(1)} v-${hr*.4}" stroke="#6b4426" stroke-width="${hr*.15}"/>`:'')) },
  scarf:(x,y,col,s=1)=>`<path d="M${x-6*s} ${y} H${x+6*s}" stroke="${col}" stroke-width="${3*s}" stroke-linecap="round"/><path d="M${x+3*s} ${y} l${2*s} ${6*s}" stroke="${col}" stroke-width="${2.4*s}" stroke-linecap="round"/>`,
  cups:()=>tap('cup',[[52,66],[82,68],[112,66]].map(([x,y])=>`<path d="M${x-6} ${y-6} H${x+6} V${y+2} Q${x} ${y+7} ${x-6} ${y+2}Z" fill="#fff"/><path d="M${x+6} ${y-3} q4 1 0 4" stroke="#fff" stroke-width="1.2" fill="none"/><path d="M${x-2} ${y-9} q2 -3 0 -6 M${x+2} ${y-9} q2 -3 0 -6" stroke="#fff" stroke-width=".8" fill="none" opacity=".7"/>`).join('')),
  window:()=>`<rect x="20" y="8" width="120" height="50" rx="4" fill="#2c3a6a"/><path d="M80 8 V58 M20 33 H140" stroke="#b07a4a" stroke-width="3"/><rect x="20" y="8" width="120" height="50" rx="4" fill="none" stroke="#b07a4a" stroke-width="4"/>`+
    [[34,16],[52,28],[70,18],[96,24],[116,14],[128,40],[44,46],[106,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join('')+`<rect y="62" width="160" height="28" fill="#c9905a"/>`
};
Object.assign(POKES,{
  flake:{say:['Снежинка!','Холодная!'],snd:()=>sfx.magic()},
  sbranch:{say:['Ветка в снегу!','Снег на ветке!'],snd:()=>tone(900,.3,'sine',0,.03,400)},
  bird:{say:()=>[`Это синичка ${V5.bird}!`,'Тинь-тинь!'],snd:()=>{tone(2400,.06,'sine',0,.04);tone(2000,.08,'sine',.1,.04)}},
  tracks:{say:['Чьи это следы?','Топ-топ!'],snd:()=>sfx.click()},
  animal:{say:()=>[`Это ${ANIM5[V5.anim].nom} ${V5.an}!`,'Привет!'],snd:()=>sfx.boing()},
  snowman:{say:['Снеговик!','Какой красивый!'],snd:()=>sfx.love()},
  cup:{say:['Горячий чай!','Ммм, вкусно!'],snd:()=>sfx.chomp()}
});
TALES5.snow={title:'Паучок и первый снег',ch:['Следы','Снеговик'],done:['Сейчас будем лепить!','А теперь вопросы!'],
  newV(){ const anim=rnd5(Object.keys(ANIM5)); return {flakes:rint5(3,8),bird:rnd5(['Чика','Тинька','Зинька']),anim,an:rnd5(ANIM5[anim].names),
    balls:rnd5([2,3]),nose:rnd5(Object.keys(NOSE5)),hat:rnd5(Object.keys(HAT5)),scarf:rnd5(Object.keys(SCARF5)),jam:rnd5(Object.keys(JAM5))} },
  book(v){
    const A=ANIM5[v.anim], N=NOSE5[v.nose], H=HAT5[v.hat], SC=SCARF5[v.scarf], k=v.flakes, b=v.balls;
    const web=R5.web(60,44,28)+Array.from({length:k},(_,i)=>{ const a=i*2*Math.PI/k; return S5.flake(60+Math.cos(a)*18,44+Math.sin(a)*18,3) }).join('');
    return [
      {t:'Однажды утром паучок выглянул из своей щёлочки и ахнул: всё вокруг стало белым!',
       p:()=>S5.sky()+S5.falling()+S5.branch()+R5.thread(60,12,26)+R5.sp(60,30,.5)},
      {t:`С неба падали снежинки. Паучок поймал на паутинку ${NUMF[k]} ${plural(k,'снежинку','снежинки','снежинок')}.`,
       p:()=>S5.sky()+S5.falling()+S5.branch()+web+R5.sp(124,60,.4)},
      {t:`«Это первый снег!» — прочирикала синичка ${v.bird}.`,
       p:()=>S5.sky()+S5.falling()+S5.branch()+S5.bird(110,62,1.4)+R5.thread(40,12,36)+R5.sp(40,40,.42)},
      {t:'На снегу паучок увидел маленькие следы. «Интересно, чьи это?»',
       p:()=>S5.sky()+S5.tracks(36,82)+R5.sp(22,74,.42)},
      {t:`Следы привели к норке. Оттуда выглянул ${A.nom} ${v.an}.`,
       p:()=>S5.sky()+S5.tracks(4,82)+S5.burrow(112,78,1.6)+S5.animal(112,68,v.anim,1.1)+R5.sp(56,66,.4)},
      {t:`«Давайте слепим снеговика!» — предложил ${A.nom}. Все обрадовались.`,
       p:()=>S5.sky()+S5.falling()+S5.animal(70,70,v.anim,1.2)+S5.bird(112,56,1)+R5.sp(34,66,.42)},
      {t:`Друзья скатали ${NUMQ[b]} ${plural(b,'снежный ком','снежных кома','снежных комьев')} и поставили их друг на друга.`,
       p:()=>S5.sky()+S5.snowman(80,80,1.4,b,null,null)+R5.sp(36,70,.4)+S5.animal(128,74,v.anim,.8)},
      {t:`Вместо носа снеговику дали ${N.acc}.`,
       p:()=>S5.sky()+S5.snowman(80,80,1.4,b,v.nose,null)+S5.animal(128,74,v.anim,.8)},
      {t:`А на голову ему надели ${H.acc}.`,
       p:()=>S5.sky()+S5.snowman(80,80,1.4,b,v.nose,v.hat)+R5.sp(36,70,.4)},
      {t:`Синичка ${v.bird} села снеговику на руку-веточку и весело запела.`,
       p:()=>S5.sky()+S5.falling()+S5.snowman(80,80,1.4,b,v.nose,v.hat)+S5.bird(110,b===3?36:42,.7)+R5.notes(124,22)},
      {t:`Стало холодно, и паучок сплёл всем тёплые шарфики из паутинки. Шарфики были ${SC.adj}.`,
       p:()=>S5.sky()+S5.falling()+R5.sp(40,66,.5)+S5.scarf(40,74,SC.hex,1.2)+S5.animal(82,70,v.anim,1.1)+S5.scarf(82,77,SC.hex)+S5.bird(124,64,1)+S5.scarf(126,70,SC.hex,.8)},
      {t:`Вечером друзья пили горячий чай с ${JAM5[v.jam].adj} вареньем и смотрели, как падает снег.`,
       p:()=>S5.window()+S5.cups()+R5.sp(28,74,.4)+S5.animal(138,78,v.anim,.8)}
    ];
  },
  quiz(v){
    const A=ANIM5[v.anim], N=NOSE5[v.nose], H=HAT5[v.hat], SC=SCARF5[v.scarf], J=JAM5[v.jam];
    return [
      {q:'Что увидел паучок утром?',a:'Всё стало белым',w:['Пошёл дождик','Вышла радуга'],pg:0},
      {q:'Сколько снежинок поймал паучок?',a:cap(NUMF[v.flakes]),w:nums5(v.flakes,1,9,NUMF),pg:1},
      {q:'Кто сказал «Это первый снег!»?',a:`Синичка ${v.bird}`,w:['Снеговик','Сова'],pg:2},
      {q:'Как звали синичку?',a:v.bird,w:others5(['Чика','Тинька','Зинька','Чирик'],v.bird),pg:2},
      {q:'Что паучок увидел на снегу?',a:'Маленькие следы',w:['Шишку','Варежку'],pg:3},
      {q:'Кто жил в норке?',a:cap(A.nom),w:others5(['Мышонок','Зайчонок','Ёжик','Лисёнок'],cap(A.nom)),pg:4},
      {q:'Что решили слепить друзья?',a:'Снеговика',w:['Снежную крепость','Ёлочку'],pg:5},
      {q:'Сколько снежных комов скатали друзья?',a:cap(NUMQ[v.balls]),w:others5(['Один','Два','Три','Четыре'],cap(NUMQ[v.balls])),pg:6},
      {q:'Что дали снеговику вместо носа?',a:N.ans,w:others5([...Object.values(NOSE5).map(x=>x.ans),'Пуговку'],N.ans),pg:7},
      {q:'Что надели снеговику на голову?',a:H.ans,w:others5([...Object.values(HAT5).map(x=>x.ans),'Кастрюлю'],H.ans),pg:8},
      {q:'Куда села синичка?',a:'Снеговику на руку-веточку',w:['На ёлку','На крышу'],pg:9},
      {q:'Из чего паучок сплёл шарфики?',a:'Из паутинки',w:['Из ниток','Из листиков'],pg:10},
      {q:'Какого цвета были шарфики?',a:SC.ans,w:others5(['Красные','Синие','Зелёные','Жёлтые'],SC.ans),pg:10},
      {q:'С каким вареньем пили чай?',a:J.ans,w:others5([...Object.values(JAM5).map(x=>x.ans),'С яблочным'],J.ans),pg:11}
    ];
  }
};
// заголовки глав в списке — по книжке, которую сейчас читают (без записи в хранилище)
{ const v=lsJSON(V5KEY,null), T5=TALES5[v?.tale||'rain']; if(T5){ EP5[0].title=`Глава 1. ${T5.ch[0]}`; EP5[1].title=`Глава 2. ${T5.ch[1]}`; EP5[0].done=T5.done[0]; EP5[1].done=T5.done[1] } }
