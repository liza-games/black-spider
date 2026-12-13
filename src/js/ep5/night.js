/* ---- Книжка «Паучок и светлячки»: ночью ищут потерявшуюся божью коровку ---- */
const MOON5={full:{txt:'На небе засветилась круглая луна.',ans:'Круглая луна'},crescent:{txt:'На небе засветился тонкий месяц.',ans:'Тонкий месяц'}};
const GLOW5={yellow:{ins:'жёлтым',hex:'#fff27a',ans:'Жёлтым'},green:{ins:'зелёным',hex:'#a8ff7a',ans:'Зелёным'},blue:{ins:'голубым',hex:'#8ae0ff',ans:'Голубым'}};
const PLACE5={bell:{loc:'в колокольчике',gen:'колокольчика',ans:'В колокольчике'},daisy:{loc:'на ромашке',gen:'ромашки',ans:'На ромашке'},burdock:{loc:'под листом лопуха',gen:'лопуха',ans:'Под листом лопуха'}};

const N5={
  sky:(k=0)=>`<rect width="160" height="90" fill="${['#2a3570','#1b2452','#5a4a8a'][k]}"/>`+[[14,12],[40,26],[66,8],[92,20],[120,10],[146,24],[30,44],[150,50]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?.8:1.1}" fill="#fff" opacity=".8"/>`).join('')+
    `<rect y="76" width="160" height="14" fill="#1f3a2a"/><path d="M0 76 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="#1f3a2a"/>`,
  crescent:(x,y,r)=>tap('moon',`<circle cx="${x}" cy="${y}" r="${r*1.4}" fill="#f5e7a1" opacity=".18"/><path d="M${x} ${y-r} A${r} ${r} 0 1 0 ${x} ${y+r} A${r*.72} ${r} 0 1 1 ${x} ${y-r}Z" fill="#f5e7a1"/>`),
  // светлячки своего цвета; n штук вокруг точки
  flies:(n,col,cx=80,cy=40,sp=1)=>tap('glow',Array.from({length:n},(_,i)=>{ const a=i*2.4, r=(10+i*5)*sp, x=cx+Math.cos(a)*r*1.6, y=cy+Math.sin(a)*r*.8;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${col}" opacity=".28"/><ellipse cx="${(x-1.6).toFixed(1)}" cy="${(y-2.2).toFixed(1)}" rx="2" ry="1.2" fill="#dfeaff" opacity=".8"/><ellipse cx="${(x+1.6).toFixed(1)}" cy="${(y-2.2).toFixed(1)}" rx="2" ry="1.2" fill="#dfeaff" opacity=".8"/><circle cx="${x.toFixed(1)}" cy="${(y+1).toFixed(1)}" r="1.9" fill="${col}"/><circle cx="${x.toFixed(1)}" cy="${(y-1.2).toFixed(1)}" r="1.2" fill="#4a3a2a"/>` }).join('')),
  owl:(x,y,s=1)=>tap('owl',`<ellipse cx="${x}" cy="${y}" rx="${11*s}" ry="${14*s}" fill="#8a6a4a"/><ellipse cx="${x}" cy="${y+4*s}" rx="${7*s}" ry="${8*s}" fill="#c9a77a"/><path d="M${x-10*s} ${y-10*s} l-${2*s} -${6*s} l${6*s} ${3*s} M${x+10*s} ${y-10*s} l${2*s} -${6*s} l-${6*s} ${3*s}" fill="#8a6a4a" stroke="#8a6a4a" stroke-width="${2*s}"/>
    <circle cx="${x-4.5*s}" cy="${y-5*s}" r="${4*s}" fill="#fff6d0"/><circle cx="${x+4.5*s}" cy="${y-5*s}" r="${4*s}" fill="#fff6d0"/><circle cx="${x-4.5*s}" cy="${y-5*s}" r="${2*s}" fill="#222"/><circle cx="${x+4.5*s}" cy="${y-5*s}" r="${2*s}" fill="#222"/><path d="M${x-1.5*s} ${y-1*s} L${x} ${y+2*s} L${x+1.5*s} ${y-1*s}Z" fill="#f5b83a"/>`),
  // где спала коровка
  place:(x,y,k,s=1)=>tap('place',k==='bell'?`<path d="M${x} ${y+30*s} V${y-4*s} Q${x+2*s} ${y-10*s} ${x+8*s} ${y-12*s}" stroke="#4f8a4a" stroke-width="${1.6*s}" fill="none"/><path d="M${x-2*s} ${y+10*s} Q${x-12*s} ${y-16*s} ${x+8*s} ${y-14*s} Q${x+26*s} ${y-10*s} ${x+18*s} ${y+12*s} l-${4*s} -${3*s} l-${4*s} ${3*s} l-${4*s} -${3*s} l-${4*s} ${3*s} l-${4*s} -${3*s}Z" fill="#7a8fe8"/>`
    : k==='daisy'?`<path d="M${x} ${y} V${y+30*s}" stroke="#4f8a4a" stroke-width="${1.6*s}"/>`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6, px=x+Math.cos(a)*11*s, py=y+Math.sin(a)*4*s; return `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${6*s}" ry="${2.2*s}" transform="rotate(${(i*30)%180>90?-12:12} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#fff"/>`}).join('')+`<ellipse cx="${x}" cy="${y}" rx="${6*s}" ry="${2.6*s}" fill="#f5c63a"/>`
    : `<path d="M${x} ${y+30*s} V${y}" stroke="#3f7a3a" stroke-width="${2*s}"/><path d="M${x-34*s} ${y+6*s} Q${x-30*s} ${y-22*s} ${x} ${y-20*s} Q${x+30*s} ${y-22*s} ${x+34*s} ${y+6*s} Q${x} ${y-2*s} ${x-34*s} ${y+6*s}Z" fill="#3f8a3a"/><path d="M${x} ${y-18*s} V${y+2*s} M${x} ${y-8*s} l-${14*s} ${8*s} M${x} ${y-8*s} l${14*s} ${8*s}" stroke="#2c6a2a" stroke-width="${1*s}"/>`),
  zzz:(x,y)=>`<g fill="#dfe6ff" font-family="sans-serif" font-weight="700"><text x="${x}" y="${y}" font-size="6">z</text><text x="${x+5}" y="${y-5}" font-size="8">z</text><text x="${x+11}" y="${y-11}" font-size="10">z</text></g>`,
  stars:(n)=>Array.from({length:n},(_,i)=>T.star(16+((i*53)%128),14+((i*29)%38),i%3?4:5.5)).join('')
};
Object.assign(POKES,{
  glow:{say:()=>[`${cap(NUMQ[V5.flies])} ${plural(V5.flies,'светлячок','светлячка','светлячков')}!`,'Светлячки светят!'],snd:()=>{tone(1200,.12,'sine',0,.05);tone(1600,.2,'sine',.1,.04)}},
  owl:{say:()=>[`Это сова ${V5.owl}!`,'Ух-ух!'],snd:()=>{tone(320,.25,'sine',0,.05,280);tone(320,.3,'sine',.35,.05,260)}},
  place:{say:['Тут тихо и уютно.','Шшш…'],snd:()=>sfx.love()}
});
TALES5.night={title:'Паучок и светлячки',ch:['Темнота','Звёзды'],done:['Скорее искать коровку!','А теперь вопросы!'],
  newV:()=>({...friends5(),moon:rnd5(Object.keys(MOON5)),flies:rint5(3,7),glow:rnd5(Object.keys(GLOW5)),owl:rnd5(['Ухуша','Бусинка','Тиша']),
    place:rnd5(Object.keys(PLACE5)),stars:rint5(5,9)}),
  book(v){
    const M=MOON5[v.moon], G=GLOW5[v.glow], P=PLACE5[v.place], I=INSTR[v.instr], fl=v.flies;
    const moon=(x,y,r)=>v.moon==='full'?T.moon(x,y,r):N5.crescent(x,y,r);
    return [
      {t:`Вечером паучок заметил, что божья коровка ${v.lady} не вернулась домой.`,
       p:()=>N5.sky(2)+R5.branch()+R5.web(52,44,26)+R5.sp(52,44,.5)+R5.snail(120,70,.8)},
      {t:`Стало совсем темно. ${M.txt}`,
       p:()=>N5.sky()+moon(112,46,14)+R5.branch()+R5.thread(46,12,26)+R5.sp(46,30,.42)},
      {t:`«Как же найти её в темноте?» — подумал паучок. И тут прилетели светлячки — целых ${NUMQ[fl]}!`,
       p:()=>N5.sky()+moon(140,16,8)+N5.flies(fl,G.hex,96,42)+R5.sp(34,62,.45)},
      {t:`Светлячки светились ${G.ins} светом. «Мы поможем искать!» — сказали они.`,
       p:()=>N5.sky(1)+N5.flies(fl,G.hex,80,40,1.2)},
      {t:`Улитка ${v.snail} тоже пошла искать. Она ползла медленно, но очень старалась.`,
       p:()=>N5.sky()+N5.flies(Math.min(fl,4),G.hex,90,30,.8)+R5.snail(70,70,1.2)+R5.sp(120,68,.4)},
      {t:`По дороге друзья встретили сову по имени ${v.owl}. «Ух! Я видела коровку возле ${P.gen}», — сказала сова.`,
       p:()=>N5.sky()+moon(30,40,9)+R5.branch()+N5.owl(100,30,1.3)+R5.sp(46,66,.4)},
      {t:`Друзья поспешили туда. И правда: ${v.lady} спала ${P.loc}!`,
       p:()=>N5.sky()+N5.place(80,42,v.place,1.3)+R5.lady(v.place==='burdock'?98:86,v.place==='bell'?48:v.place==='daisy'?34:60,.8)+N5.zzz(94,30)+N5.flies(3,G.hex,40,30,.6)},
      {t:'«Я заблудилась и устала», — сказала коровка. Паучок обнял её: «Пойдём домой!»',
       p:()=>N5.sky()+R5.sp(64,64,.55)+R5.lady(92,64,.9)+N5.flies(3,G.hex,80,26,.6)},
      {t:'Светлячки освещали дорожку, и друзья пошли домой.',
       p:()=>N5.sky()+`<path d="M0 84 Q80 70 160 82" stroke="#c9b98a" stroke-width="6" fill="none" opacity=".6"/>`+N5.flies(fl,G.hex,80,52,1.1)+R5.sp(40,72,.35)+R5.snail(70,76,.5)+R5.lady(96,72,.5)},
      {t:`Дома их ждал кузнечик ${v.hopper}. Он тихо сыграл колыбельную ${I.on}.`,
       p:()=>N5.sky()+moon(132,18,9)+R5.hopper(68,60,1.5,true)+R5.notes(118,40)},
      {t:`Перед сном друзья посчитали звёзды на небе. Их было ${NUMF[v.stars]}.`,
       p:()=>N5.sky(1)+N5.stars(v.stars)+R5.sp(40,72,.35)+R5.snail(74,76,.5)+R5.lady(104,74,.5)+R5.hopper(132,76,.5)},
      {t:'«Спасибо, светлячки!» — сказал паучок. И все сладко уснули.',
       p:()=>N5.sky(1)+moon(132,40,10)+R5.branch()+R5.web(60,44,24)+T.sp(60,44,.5,true)+N5.zzz(70,34)+N5.flies(fl,G.hex,100,50,.7)}
    ];
  },
  quiz(v){
    const M=MOON5[v.moon], G=GLOW5[v.glow], P=PLACE5[v.place], I=INSTR[v.instr];
    return [
      {q:'Кто не вернулся вечером домой?',a:`Божья коровка ${v.lady}`,w:[`Улитка ${v.snail}`,`Кузнечик ${v.hopper}`],pg:0},
      {q:'Что засветилось на небе?',a:M.ans,w:others5(['Круглая луна','Тонкий месяц','Солнышко','Радуга'],M.ans),pg:1},
      {q:'Сколько прилетело светлячков?',a:cap(NUMQ[v.flies]),w:nums5(v.flies,1,9,NUMQ),pg:2},
      {q:'Каким светом светились светлячки?',a:G.ans,w:others5(['Жёлтым','Зелёным','Голубым','Красным'],G.ans),pg:3},
      {q:'Как ползла улитка?',a:'Медленно',w:['Очень быстро','Задом наперёд'],pg:4},
      {q:'Кого друзья встретили по дороге?',a:'Сову',w:['Лису','Ёжика'],pg:5},
      {q:'Как звали сову?',a:v.owl,w:others5(['Ухуша','Бусинка','Тиша','Филя'],v.owl),pg:5},
      {q:'Где спала божья коровка?',a:P.ans,w:others5([...Object.values(PLACE5).map(x=>x.ans),'В норке'],P.ans),pg:6},
      {q:'Почему коровка не вернулась домой?',a:'Заблудилась и устала',w:['Ушла в гости','Испугалась дождя'],pg:7},
      {q:'Кто освещал дорожку?',a:'Светлячки',w:['Луна','Фонарик'],pg:8},
      {q:'Что сыграл кузнечик?',a:'Колыбельную',w:['Марш','Плясовую'],pg:9},
      {q:'На чём играл кузнечик?',a:I.ans,w:others5(instrAns5(),I.ans),pg:9},
      {q:'Сколько звёзд посчитали друзья?',a:cap(NUMF[v.stars]),w:nums5(v.stars,1,12,NUMF),pg:10},
      {q:'Кому паучок сказал «спасибо»?',a:'Светлячкам',w:['Сове','Луне'],pg:11}
    ];
  }
};
