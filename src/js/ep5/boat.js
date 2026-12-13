/* ---- Книжка «Паучок и кораблик»: плывут по речке на остров ---- */
const BOAT5={walnut:{acc:'половинку ореховой скорлупки',ans:'Из ореховой скорлупки'},bark:{acc:'кусочек сосновой коры',ans:'Из сосновой коры'},leaf:{acc:'большой кленовый лист',ans:'Из кленового листа'}};
const SAIL5={poppy:{gen:'мака',adj:'красный',hex:'#e8483c',ans:'Красный'},daisy:{gen:'ромашки',adj:'белый',hex:'#ffffff',ans:'Белый'},dand:{gen:'одуванчика',adj:'жёлтый',hex:'#f5c63a',ans:'Жёлтый'}};
const FISH5={gold:{pl:'золотых',hex:'#f5b83a',ans:'Золотые'},silver:{pl:'серебристых',hex:'#b9c6d6',ans:'Серебристые'},stripe:{pl:'полосатых',hex:'#5fb0e0',ans:'Полосатые'}};
const ISLE5={straw:{gen:'земляники',ins:'земляникой',ans:'Земляника',hex:'#e8343a'},nuts:{gen:'орешков',ins:'орешками',ans:'Орешки',hex:'#b5803a'},cherry:{gen:'вишни',ins:'вишней',ans:'Вишня',hex:'#a3122a'}};

const W5={
  river:(dusk)=>`<rect width="160" height="90" fill="${dusk?'#ffc98f':'#bfe6f5'}"/><rect y="46" width="160" height="44" fill="${dusk?'#6f9fc8':'#5aa6d6'}"/>`+
    `<path d="M10 58 q6 -2 12 0 M60 70 q6 -2 12 0 M118 62 q6 -2 12 0 M30 82 q6 -2 12 0 M96 84 q6 -2 12 0" stroke="#d6efff" stroke-width="1" fill="none" opacity=".8"/>`,
  shore:(left=true)=>left?`<path d="M0 90 V44 Q26 40 44 50 Q50 70 40 90Z" fill="#8fc45a"/>`:`<path d="M160 90 V44 Q134 40 116 50 Q110 70 120 90Z" fill="#8fc45a"/>`,
  // кораблик: корпус по виду + парус-лепесток (если есть)
  boat:(x,y,s,k,sail)=>tap('boat',(k==='walnut'?`<path d="M${x-20*s} ${y-6*s} Q${x} ${y+14*s} ${x+20*s} ${y-6*s}Z" fill="#a8723a"/><path d="M${x-14*s} ${y-2*s} q${4*s} ${4*s} ${8*s} 0 m${6*s} ${2*s} q${4*s} ${4*s} ${8*s} 0" stroke="#7a4a1e" stroke-width=".8" fill="none"/>`
      : k==='bark'?`<path d="M${x-24*s} ${y-6*s} L${x+24*s} ${y-6*s} L${x+18*s} ${y+5*s} L${x-18*s} ${y+5*s}Z" fill="#9c6a42"/><path d="M${x-20*s} ${y-2*s} H${x+18*s} M${x-16*s} ${y+2*s} H${x+14*s}" stroke="#6b4426" stroke-width=".8"/>`
      : `<path d="M${x-24*s} ${y-6*s} Q${x} ${y+12*s} ${x+24*s} ${y-6*s} Q${x} ${y-2*s} ${x-24*s} ${y-6*s}Z" fill="#e8742e"/><path d="M${x-20*s} ${y-5*s} Q${x} ${y+6*s} ${x+20*s} ${y-5*s}" stroke="#b9541c" stroke-width=".8" fill="none"/>`)+
    (sail?`<path d="M${x} ${y-4*s} V${y-34*s}" stroke="#6b4426" stroke-width="${1.4*s}"/><path d="M${x+1*s} ${y-32*s} Q${x+18*s} ${y-22*s} ${x+1*s} ${y-8*s}Z" fill="${sail}" stroke="#0002" stroke-width=".6"/>`:'')),
  fish:(x,y,col,s=1,flip)=>tap('fish',`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><path d="M-8 0 Q0 -6 8 0 Q0 6 -8 0Z" fill="${col}"/><path d="M-8 0 L-13 -4 L-13 4Z" fill="${col}"/><circle cx="4" cy="-1" r="1" fill="#222"/>${col==='#5fb0e0'?'<path d="M-2 -4 V4 M2 -4.5 V4.5" stroke="#2a6fa0" stroke-width="1"/>':''}</g>`),
  fishes:(n,col,y0=66)=>Array.from({length:n},(_,i)=>W5.fish(16+i*(128/Math.max(n-1,1))+(i%2)*4,y0+(i%3)*7,col,1,i%2)).join(''),
  pad:(x,y,s=1)=>`<path d="M${x-16*s} ${y} A${16*s} ${5*s} 0 1 0 ${x+16*s} ${y} L${x} ${y}Z" fill="#4fae5a"/><ellipse cx="${x}" cy="${y}" rx="${16*s}" ry="${5*s}" fill="#5fbf62"/><path d="M${x} ${y} L${x+14*s} ${y-2*s}" stroke="#3f8f45" stroke-width="1"/>`,
  frog:(x,y,s=1)=>tap('frog',`<ellipse cx="${x}" cy="${y}" rx="${11*s}" ry="${8*s}" fill="#6cc04a"/><circle cx="${x-6*s}" cy="${y-7*s}" r="${4*s}" fill="#6cc04a"/><circle cx="${x+6*s}" cy="${y-7*s}" r="${4*s}" fill="#6cc04a"/>
    <circle cx="${x-6*s}" cy="${y-7.5*s}" r="${2.2*s}" fill="#fff"/><circle cx="${x+6*s}" cy="${y-7.5*s}" r="${2.2*s}" fill="#fff"/><circle cx="${x-5.6*s}" cy="${y-7.5*s}" r="${1.1*s}" fill="#222"/><circle cx="${x+6.4*s}" cy="${y-7.5*s}" r="${1.1*s}" fill="#222"/>
    <path d="M${x-5*s} ${y+1*s} Q${x} ${y+5*s} ${x+5*s} ${y+1*s}" stroke="#2f7a2a" stroke-width="${1*s}" fill="none"/><ellipse cx="${x-10*s}" cy="${y+6*s}" rx="${5*s}" ry="${2*s}" fill="#5aae3a"/><ellipse cx="${x+10*s}" cy="${y+6*s}" rx="${5*s}" ry="${2*s}" fill="#5aae3a"/>`),
  island:(x,y,s,col)=>tap('island',`<ellipse cx="${x}" cy="${y}" rx="${40*s}" ry="${9*s}" fill="#e9d29a"/><path d="M${x-32*s} ${y-2*s} Q${x} ${y-26*s} ${x+32*s} ${y-2*s}Z" fill="#8fc45a"/>`+
    [[-16,-10],[0,-16],[14,-9]].map(([a,b])=>`<circle cx="${x+a*s}" cy="${y+b*s}" r="${7*s}" fill="#4f9a45"/>`+[[-2,-2],[3,1],[-1,3]].map(([c,d])=>`<circle cx="${x+(a+c)*s}" cy="${y+(b+d)*s}" r="${1.6*s}" fill="${col}"/>`).join('')).join('')),
  basket:(x,y,s,col)=>tap('basket',`<path d="M${x-12*s} ${y-6*s} Q${x} ${y-22*s} ${x+12*s} ${y-6*s}" stroke="#a8723a" stroke-width="${1.6*s}" fill="none"/>`+[[-6,-8],[0,-10],[6,-8],[-3,-11],[3,-11]].map(([a,b])=>`<circle cx="${x+a*s}" cy="${y+b*s}" r="${2.6*s}" fill="${col}"/>`).join('')+
    `<path d="M${x-13*s} ${y-7*s} H${x+13*s} L${x+10*s} ${y+4*s} H${x-10*s}Z" fill="#c9924a"/><path d="M${x-12*s} ${y-3*s} H${x+12*s} M${x-11*s} ${y+1*s} H${x+11*s}" stroke="#a8723a" stroke-width=".8"/>`),
  bubbles:(x,y)=>[[0,0,2],[4,-6,1.4],[-2,-11,1.8],[3,-16,1.1]].map(([a,b,r])=>`<circle cx="${x+a}" cy="${y+b}" r="${r}" fill="none" stroke="#e6f6ff" stroke-width=".7"/>`).join('')
};
Object.assign(POKES,{
  boat:{say:['Кораблик плывёт!','Полный вперёд!'],snd:()=>sfx.splash()},
  fish:{say:()=>[`${cap(NUMF[V5.fish])} ${plural(V5.fish,'рыбка','рыбки','рыбок')}!`,'Буль-буль!'],snd:()=>{tone(500,.08,'sine',0,.04,800);tone(700,.08,'sine',.12,.04,1000)}},
  frog:{say:()=>[`Это лягушонок ${V5.frog}!`,'Ква-ква!'],snd:()=>{tone(180,.12,'square',0,.04);tone(150,.14,'square',.15,.04)}},
  island:{say:['Остров!','Там растёт что-то вкусное!'],snd:()=>sfx.magic()},
  basket:{say:['Полная корзинка!','Ням!'],snd:()=>sfx.chomp()}
});
TALES5.boat={title:'Паучок и кораблик',ch:['Речка','Остров'],done:['Поплыли на остров!','А теперь вопросы!'],
  newV:()=>({...friends5(),boat:rnd5(Object.keys(BOAT5)),sail:rnd5(Object.keys(SAIL5)),fish:rint5(2,7),fishk:rnd5(Object.keys(FISH5)),
    frog:rnd5(['Квакик','Пузырик','Шлёпа']),isle:rnd5(Object.keys(ISLE5))}),
  book(v){
    const BT=BOAT5[v.boat], S=SAIL5[v.sail], FS=FISH5[v.fishk], IS=ISLE5[v.isle], f=v.fish, sail=S.hex;
    return [
      {t:`Однажды паучок нашёл у речки ${BT.acc}. «Вот это будет кораблик!» — обрадовался он.`,
       p:()=>W5.river()+W5.shore()+W5.boat(22,52,1,v.boat)+R5.sp(28,38,.4)+R5.sun(134,18,9)},
      {t:`Божья коровка ${v.lady} принесла лепесток ${S.gen}, и получился ${S.adj} парус.`,
       p:()=>W5.river()+W5.shore()+W5.boat(80,58,1.4,v.boat,sail)+R5.lady(30,40,.9,true)},
      {t:`На кораблик сели паучок, улитка ${v.snail} и божья коровка ${v.lady}. А кузнечик ${v.hopper} остался на берегу и крикнул: «Плывите!»`,
       p:()=>W5.river()+W5.shore()+R5.hopper(22,46,.7)+W5.boat(92,60,1.4,v.boat,sail)+R5.sp(80,52,.3)+R5.snail(100,54,.45)+R5.lady(112,50,.45)},
      {t:`Кораблик поплыл по речке. Под водой плавали ${NUMF[f]} ${FS.pl} ${plural(f,'рыбка','рыбки','рыбок')}.`,
       p:()=>W5.river()+W5.boat(80,46,1.1,v.boat,sail)+W5.fishes(f,FS.hex)},
      {t:`На кувшинке сидел лягушонок ${v.frog}. «Ква! Куда плывёте?» — спросил он.`,
       p:()=>W5.river()+W5.pad(118,66,1.4)+W5.frog(118,58,1.2)+W5.boat(46,52,1.1,v.boat,sail)},
      {t:'«На остров!» — ответил паучок. И лягушонок поплыл рядом с корабликом.',
       p:()=>W5.river()+W5.island(136,46,.6,IS.hex)+W5.boat(60,56,1.2,v.boat,sail)+W5.frog(100,64,.8)+R5.sp(56,46,.3)},
      {t:`На острове росло много ${IS.gen}. Друзья собрали полную корзинку.`,
       p:()=>W5.river()+W5.island(80,62,1.6,IS.hex)+W5.basket(48,60,1.1,IS.hex)+R5.sp(108,56,.38)+R5.snail(128,62,.5)},
      {t:'Вдруг подул ветер, и пустой кораблик поплыл прочь от острова!',
       p:()=>W5.river()+R5.wind()+W5.island(30,60,1,IS.hex)+W5.boat(122,56,1.1,v.boat,sail)+R5.sp(40,46,.32)},
      {t:`Лягушонок ${v.frog} догнал кораблик и притащил его обратно за ниточку паутинки.`,
       p:()=>W5.river()+W5.island(26,58,.8,IS.hex)+W5.frog(70,62,1)+`<path d="M78 60 Q96 54 112 58" stroke="#fff" stroke-width="1.2" fill="none"/>`+W5.boat(122,58,1.1,v.boat,sail)},
      {t:'Друзья поплыли домой. Рыбки плыли рядом и пускали пузырики.',
       p:()=>W5.river()+W5.boat(80,48,1.3,v.boat,sail)+R5.sp(70,40,.3)+R5.snail(88,42,.4)+R5.lady(98,38,.4)+W5.fishes(Math.min(f,4),FS.hex,72)+W5.bubbles(40,64)+W5.bubbles(124,66)},
      {t:`На берегу их ждал кузнечик ${v.hopper}. «Ура, вернулись!» — кричал он и махал лапкой.`,
       p:()=>W5.river()+W5.shore(false)+R5.hopper(140,44,.8)+W5.boat(80,58,1.3,v.boat,sail)},
      {t:`Вечером все пили чай с ${IS.ins}, и паучок сказал: «Завтра снова поплывём!»`,
       p:()=>W5.river(true)+`<rect y="66" width="160" height="24" fill="#8fc45a"/>`+W5.boat(136,58,.7,v.boat,sail)+R5.sp(24,72,.4)+R5.snail(54,78,.6)+W5.basket(84,84,1,IS.hex)+R5.lady(110,76,.55)+R5.hopper(134,78,.55)}
    ];
  },
  quiz(v){
    const BT=BOAT5[v.boat], S=SAIL5[v.sail], FS=FISH5[v.fishk], IS=ISLE5[v.isle], sailA=`Из лепестка ${S.gen}`;
    return [
      {q:'Из чего паучок сделал кораблик?',a:BT.ans,w:others5([...Object.values(BOAT5).map(x=>x.ans),'Из бумаги'],BT.ans),pg:0},
      {q:'Из чего сделали парус?',a:sailA,w:others5([...Object.values(SAIL5).map(x=>`Из лепестка ${x.gen}`),'Из листика'],sailA),pg:1},
      {q:'Какого цвета был парус?',a:S.ans,w:others5(['Красный','Белый','Жёлтый','Синий'],S.ans),pg:1},
      {q:'Кто остался на берегу?',a:`Кузнечик ${v.hopper}`,w:[`Улитка ${v.snail}`,`Божья коровка ${v.lady}`],pg:2},
      {q:'Сколько рыбок плавало под водой?',a:cap(NUMF[v.fish]),w:nums5(v.fish,1,9,NUMF),pg:3},
      {q:'Какие были рыбки?',a:FS.ans,w:others5(['Золотые','Серебристые','Полосатые','Красные'],FS.ans),pg:3},
      {q:'Где сидел лягушонок?',a:'На кувшинке',w:['На пеньке','На камне'],pg:4},
      {q:'Как звали лягушонка?',a:v.frog,w:others5(['Квакик','Пузырик','Шлёпа','Тимка'],v.frog),pg:4},
      {q:'Куда плыли друзья?',a:'На остров',w:['К морю','В гости к рыбкам'],pg:5},
      {q:'Что росло на острове?',a:IS.ans,w:others5([...Object.values(ISLE5).map(x=>x.ans),'Грибы'],IS.ans),pg:6},
      {q:'Что случилось с корабликом у острова?',a:'Его унёс ветер',w:['Он утонул','Он сломался'],pg:7},
      {q:'Кто вернул кораблик?',a:`Лягушонок ${v.frog}`,w:[`Кузнечик ${v.hopper}`,'Рыбки'],pg:8},
      {q:'Что пускали рыбки?',a:'Пузырики',w:['Кораблики','Камешки'],pg:9},
      {q:'Что сказал паучок вечером?',a:'«Завтра снова поплывём!»',w:['«Больше не поплыву!»','«Пора спать!»'],pg:11}
    ];
  }
};
