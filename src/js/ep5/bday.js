/* ---- Книжка «Паучок и день рождения»: друзья готовят праздник улитке ---- */
const GIFT5={beads:{acc:'бусы из росинок',ans:'Бусы из росинок'},scarf:{acc:'шарфик из паутинки',ans:'Шарфик из паутинки'},hammock:{acc:'гамак из паутинки',ans:'Гамак из паутинки'}};
const FLOWER5={daisy:{acc:'ромашку',ans:'Ромашку'},bell:{acc:'колокольчик',ans:'Колокольчик'},dand:{acc:'одуванчик',ans:'Одуванчик'}};
const BALL5={red:{hex:'#e8483c',pl:'красные',ans:'Красные'},blue:{hex:'#3d7fe0',pl:'синие',ans:'Синие'},yellow:{hex:'#f5c63a',pl:'жёлтые',ans:'Жёлтые'}};
const CAKE5={straw:{adj:'клубничный',ans:'Клубничный',top:'#f39ab0'},choc:{adj:'шоколадный',ans:'Шоколадный',top:'#7a4a2a'},carrot:{adj:'морковный',ans:'Морковный',top:'#f39a2e'}};
const GAME5={hide:{acc:'прятки',ans:'В прятки'},tag:{acc:'догонялки',ans:'В догонялки'},blind:{acc:'жмурки',ans:'В жмурки'}};

// картинки: поле 160 × 90
const B5={
  // шарики на ниточках, собранных в одной точке (x, y)
  balloons:(x,y,n,col,s=1)=>tap('balloon',Array.from({length:n},(_,i)=>{ const a=(i-(n-1)/2)*.42, bx=x+Math.sin(a)*30*s, by=y-Math.cos(a)*34*s-(i%2)*6*s;
    return `<path d="M${x} ${y} Q${(x+bx)/2+3} ${(y+by)/2} ${bx.toFixed(1)} ${(by+8*s).toFixed(1)}" stroke="#666" stroke-width=".6" fill="none"/><ellipse cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" rx="${6.5*s}" ry="${8*s}" fill="${col}"/><ellipse cx="${(bx-2*s).toFixed(1)}" cy="${(by-3*s).toFixed(1)}" rx="${1.6*s}" ry="${2.4*s}" fill="#fff" opacity=".6"/>` }).join('')),
  // торт со свечками; lit — горят ли
  cake:(x,y,s,c,n,lit)=>tap('cake',`<rect x="${x-24*s}" y="${y-14*s}" width="${48*s}" height="${16*s}" rx="${3*s}" fill="#f6e2c0"/><rect x="${x-18*s}" y="${y-26*s}" width="${36*s}" height="${13*s}" rx="${3*s}" fill="#f6e2c0"/>
    <path d="M${x-24*s} ${y-12*s} q${6*s} ${5*s} ${12*s} 0 t${12*s} 0 t${12*s} 0 t${12*s} 0 V${y-14*s} H${x-24*s}Z M${x-18*s} ${y-24*s} q${4.5*s} ${4*s} ${9*s} 0 t${9*s} 0 t${9*s} 0 t${9*s} 0 V${y-26*s} H${x-18*s}Z" fill="${c.top}"/>
    <ellipse cx="${x}" cy="${y+3*s}" rx="${30*s}" ry="${3*s}" fill="#d9d2c4"/>`+
    Array.from({length:n},(_,i)=>{ const cx=x+(i-(n-1)/2)*(32*s/Math.max(n,2)); return `<rect x="${(cx-1.2*s).toFixed(1)}" y="${y-34*s}" width="${2.4*s}" height="${8*s}" fill="${['#5fb0e0','#f39ab0','#9bd14f'][i%3]}"/>`+
      (lit?`<ellipse cx="${cx.toFixed(1)}" cy="${y-36.5*s}" rx="${1.6*s}" ry="${2.6*s}" fill="#ffb020"/><ellipse cx="${cx.toFixed(1)}" cy="${y-36*s}" rx="${.7*s}" ry="${1.2*s}" fill="#fff6b0"/>`
          :`<path d="M${cx.toFixed(1)} ${y-35*s} q${2*s} -${3*s} 0 -${6*s} q-${2*s} -${3*s} 0 -${6*s}" stroke="#bbb" stroke-width="${.8*s}" fill="none" opacity=".8"/>`) }).join('')),
  gift:(x,y,s=1)=>tap('gift',`<rect x="${x-10*s}" y="${y-14*s}" width="${20*s}" height="${16*s}" rx="${1.5*s}" fill="#5fb0e0"/><rect x="${x-12*s}" y="${y-18*s}" width="${24*s}" height="${5*s}" rx="${1.5*s}" fill="#7cc4ec"/>
    <rect x="${x-2*s}" y="${y-18*s}" width="${4*s}" height="${20*s}" fill="#e8483c"/><path d="M${x} ${y-18*s} q-${8*s} -${8*s} -${9*s} -${2*s} q${1*s} ${3*s} ${9*s} ${2*s} q${8*s} -${8*s} ${9*s} -${2*s} q-${1*s} ${3*s} -${9*s} ${2*s}" fill="#e8483c"/>`),
  present:(x,y,k,s=1)=>tap('gift',k==='beads'?Array.from({length:11},(_,i)=>{ const a=Math.PI*(.1+i*.08); return `<circle cx="${(x+Math.cos(a)*16*s).toFixed(1)}" cy="${(y+Math.sin(a)*10*s).toFixed(1)}" r="${2.4*s}" fill="#bfe8ff" stroke="#fff" stroke-width=".6"/>` }).join('')
    : k==='scarf'?`<path d="M${x-24*s} ${y} q${12*s} -${8*s} ${24*s} 0 t${24*s} 0" stroke="#fff" stroke-width="${7*s}" fill="none" stroke-linecap="round"/><path d="M${x-24*s} ${y} q${12*s} -${8*s} ${24*s} 0 t${24*s} 0" stroke="#cfd6e8" stroke-width="${1*s}" fill="none" stroke-dasharray="2 3"/><path d="M${x+22*s} ${y+2*s} l${2*s} ${10*s} M${x+25*s} ${y+1*s} l${3*s} ${10*s}" stroke="#fff" stroke-width="${1.4*s}"/>`
    : `<path d="M${x-28*s} ${y-12*s} Q${x} ${y+12*s} ${x+28*s} ${y-12*s}" stroke="#fff" stroke-width="${1.2*s}" fill="none"/>`+[-18,-9,0,9,18].map(d=>`<path d="M${x+d*s} ${y-6*s+Math.abs(d)*.3*s} l${-4*s} ${5*s} M${x+d*s} ${y-6*s+Math.abs(d)*.3*s} l${4*s} ${5*s}" stroke="#fff" stroke-width=".7"/>`).join('')+`<path d="M${x-26*s} ${y-9*s} Q${x} ${y+8*s} ${x+26*s} ${y-9*s}" stroke="#fff" stroke-width="${2*s}" fill="none" opacity=".7"/>`),
  flower:(x,y,k,s=1)=>tap('flower',`<path d="M${x} ${y} V${y+22*s}" stroke="#4fae5a" stroke-width="${1.6*s}"/><path d="M${x} ${y+14*s} q${6*s} -${6*s} ${10*s} -${2*s}" stroke="#4fae5a" stroke-width="${1.4*s}" fill="none"/>`+
    (k==='daisy'?Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<ellipse cx="${(x+Math.cos(a)*5.5*s).toFixed(1)}" cy="${(y+Math.sin(a)*5.5*s).toFixed(1)}" rx="${3.4*s}" ry="${1.6*s}" transform="rotate(${i*36} ${(x+Math.cos(a)*5.5*s).toFixed(1)} ${(y+Math.sin(a)*5.5*s).toFixed(1)})" fill="#fff"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${3*s}" fill="#f5c63a"/>`
     : k==='bell'?`<path d="M${x-6*s} ${y+4*s} Q${x-6*s} ${y-8*s} ${x} ${y-8*s} Q${x+6*s} ${y-8*s} ${x+6*s} ${y+4*s} l-${2*s} -${2*s} l-${2*s} ${2*s} l-${2*s} -${2*s} l-${2*s} ${2*s} l-${2*s} -${2*s}Z" fill="#7a8fe8"/>`
     : Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return `<path d="M${x} ${y} L${(x+Math.cos(a)*7*s).toFixed(1)} ${(y+Math.sin(a)*7*s).toFixed(1)}" stroke="#f5c63a" stroke-width="${1.6*s}" stroke-linecap="round"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${3*s}" fill="#f0a820"/>`)),
  confetti:()=>[[12,10,'#e8483c'],[34,22,'#5fb0e0'],[58,8,'#f5c63a'],[88,16,'#9bd14f'],[112,6,'#f39ab0'],[136,20,'#5fb0e0'],[150,8,'#f5c63a'],[24,40,'#9bd14f'],[148,42,'#e8483c']].map(([x,y,c],i)=>`<rect x="${x}" y="${y}" width="3" height="1.6" fill="${c}" transform="rotate(${i*40} ${x} ${y})"/>`).join(''),
  dusk:()=>`<defs><linearGradient id="dusk5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb77a"/><stop offset="1" stop-color="#ffe2a8"/></linearGradient></defs><rect width="160" height="90" fill="url(#dusk5)"/><rect y="76" width="160" height="14" fill="#8fb85a"/>`
};
Object.assign(POKES,{
  balloon:{say:()=>[`${cap(NUMQ[V5.balls])} ${plural(V5.balls,'шарик','шарика','шариков')}!`,'Шарики летят!'],snd:()=>tone(700,.15,'sine',0,.04,1100)},
  cake:{say:['Какой вкусный торт!','Ням-ням!'],snd:()=>sfx.chomp()},
  gift:{say:['Подарок!','Что же там?'],snd:()=>sfx.magic()},
  flower:{say:['Цветочек!','Как пахнет!'],snd:()=>sfx.love()}
});
TALES5.bday={title:'Паучок и день рождения',ch:['Подарки','Праздник'],done:['Сейчас будет праздник!','А теперь вопросы!'],
  newV:()=>({...friends5(),gift:rnd5(Object.keys(GIFT5)),flower:rnd5(Object.keys(FLOWER5)),ball:rnd5(Object.keys(BALL5)),balls:rint5(3,6),
    cake:rnd5(Object.keys(CAKE5)),candles:rint5(3,7),game:rnd5(Object.keys(GAME5))}),
  book(v){
    const G=GIFT5[v.gift], F=FLOWER5[v.flower], B=BALL5[v.ball], C=CAKE5[v.cake], I=INSTR[v.instr], n=v.balls, c=v.candles;
    return [
      {t:`Однажды утром паучок вспомнил: сегодня день рождения у улитки по имени ${v.snail}!`,
       p:()=>R5.sky()+R5.sun(132,22,10)+R5.branch()+R5.web(52,44,26)+R5.sp(52,44,.5)+B5.gift(110,72,1.2)},
      {t:`Паучок решил сделать подарок и сплёл ${G.acc}.`,
       p:()=>R5.sky()+R5.branch()+R5.thread(40,12,44)+R5.sp(40,48,.45)+B5.present(100,54,v.gift,1.4)},
      {t:`Божья коровка ${v.lady} собрала на лугу ${F.acc}.`,
       p:()=>R5.sky()+R5.lady(62,40,1.6,true)+B5.flower(112,50,v.flower,1.5)+B5.flower(136,60,v.flower,.9)},
      {t:`Кузнечик ${v.hopper} надул ${NUMQ[n]} ${plural(n,'шарик','шарика','шариков')}. Все шарики были ${B.pl}.`,
       p:()=>R5.sky()+R5.hopper(58,66,1.3)+B5.balloons(100,64,n,B.hex,1.2)},
      {t:`А ещё друзья испекли большой ${C.adj} торт.`,
       p:()=>R5.sky()+B5.cake(80,70,1.2,C,c,false)+R5.sp(34,66,.4)+R5.lady(128,64,.8)},
      {t:`Улитка ${v.snail} приползла в гости и очень удивилась: «Это всё для меня?!»`,
       p:()=>R5.sky()+B5.confetti()+B5.balloons(40,62,n,B.hex,.8)+R5.snail(90,68,1.3)+B5.gift(132,74,.9)},
      {t:`На торте горели свечки — ${NUMF[c]} ${plural(c,'свечка','свечки','свечек')}. Улитке исполнилось ${NUMQ[c]} ${plural(c,'год','года','лет')}!`,
       p:()=>R5.sky()+B5.cake(80,74,1.5,C,c,true)},
      {t:'Улитка задумала желание и задула все свечки: фу-у-у!',
       p:()=>R5.sky()+B5.cake(100,74,1.2,C,c,false)+R5.snail(40,70,1.1)+R5.wind()},
      {t:`Кузнечик ${v.hopper} сыграл ${I.on} песенку «С днём рождения!».`,
       p:()=>R5.sky()+B5.confetti()+R5.hopper(68,58,1.6,true)+R5.notes(118,36)},
      {t:`Потом все играли в ${GAME5[v.game].acc}. Было очень весело!`,
       p:()=>R5.sky()+R5.mushroom(124,60,.6)+R5.sp(30,66,.4)+R5.lady(62,56,.8,true)+R5.hopper(92,68,.8)+R5.snail(138,76,.6)},
      {t:'Вдруг один шарик вырвался и полетел в небо! Паучок поймал его ниточкой паутинки.',
       p:()=>R5.sky()+R5.branch()+B5.balloons(108,78,1,B.hex,1.3)+`<path d="M108 66 Q86 44 62 30" stroke="#fff" stroke-width="1.2" fill="none"/>`+R5.thread(60,12,24)+R5.sp(60,28,.4)},
      {t:'Вечером улитка сказала: «Спасибо, друзья! Это самый лучший день рождения!»',
       p:()=>B5.dusk()+B5.balloons(130,60,n,B.hex,.8)+R5.sp(30,68,.42)+R5.snail(62,72,.8)+R5.lady(92,66,.7)+R5.hopper(112,70,.6)}
    ];
  },
  quiz(v){
    const G=GIFT5[v.gift], F=FLOWER5[v.flower], B=BALL5[v.ball], C=CAKE5[v.cake], I=INSTR[v.instr], Gm=GAME5[v.game];
    return [
      {q:'Кто праздновал день рождения?',a:`Улитка ${v.snail}`,w:[`Божья коровка ${v.lady}`,`Кузнечик ${v.hopper}`],pg:0},
      {q:'Что подарил паучок?',a:G.ans,w:others5([...Object.values(GIFT5).map(x=>x.ans),'Шапочку из листика'],G.ans),pg:1},
      {q:'Какой цветок собрала божья коровка?',a:F.ans,w:others5([...Object.values(FLOWER5).map(x=>x.ans),'Розу'],F.ans),pg:2},
      {q:'Как звали божью коровку?',a:v.lady,w:others5(['Мила','Ника','Тася','Даша'],v.lady),pg:2},
      {q:'Сколько шариков надул кузнечик?',a:cap(NUMQ[v.balls]),w:nums5(v.balls,1,9,NUMQ),pg:3},
      {q:'Какого цвета были шарики?',a:B.ans,w:others5(['Красные','Синие','Жёлтые','Зелёные'],B.ans),pg:3},
      {q:'Какой торт испекли друзья?',a:C.ans,w:others5(['Клубничный','Шоколадный','Морковный','Банановый'],C.ans),pg:4},
      {q:'Что сказала улитка, когда пришла?',a:'«Это всё для меня?!»',w:['«Я хочу спать!»','«Где мой домик?»'],pg:5},
      {q:'Сколько свечек было на торте?',a:cap(NUMF[v.candles]),w:nums5(v.candles,1,9,NUMF),pg:6},
      {q:'Что сделала улитка со свечками?',a:'Задула',w:['Съела','Спрятала'],pg:7},
      {q:'На чём играл кузнечик?',a:I.ans,w:others5(instrAns5(),I.ans),pg:8},
      {q:'Во что играли друзья?',a:Gm.ans,w:others5([...Object.values(GAME5).map(x=>x.ans),'В мяч'],Gm.ans),pg:9},
      {q:'Что случилось с одним шариком?',a:'Улетел в небо',w:['Лопнул','Упал в речку'],pg:10},
      {q:'Как паучок поймал шарик?',a:'Ниточкой паутинки',w:['Сачком','Зонтиком'],pg:10},
      {q:'Каким был этот день рождения?',a:'Самым лучшим',w:['Скучным','Грустным'],pg:11}
    ];
  }
};
