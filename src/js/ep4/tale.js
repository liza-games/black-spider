
/* =====================================================================
   ЭПИЗОД 4 — СКАЗКА НА НОЧЬ «ПАУЧОК И ЗВЁЗДОЧКА»
   ===================================================================== */
const T={ // кирпичики для картинок, поле 160 × 90
  night:(dark)=>`<rect width="160" height="90" fill="${dark?'#1b2452':'#31428a'}"/>`+[[14,12],[40,26],[66,8],[92,20],[120,10],[146,24],[30,50],[150,54],[8,74]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?1:1.4}" fill="#fff" opacity=".8"/>`).join(''),
  star:(cx,cy,R,mood)=>{let d='';for(let i=0;i<10;i++){const r=i%2?R*.46:R,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}
    const e=R*.2, m=mood==='sad'?`M${cx-e} ${cy+R*.36} Q${cx} ${cy+R*.18} ${cx+e} ${cy+R*.36}`:`M${cx-e} ${cy+R*.22} Q${cx} ${cy+R*.42} ${cx+e} ${cy+R*.22}`;
    return `<circle cx="${cx}" cy="${cy}" r="${R*1.5}" fill="#ffe27a" opacity=".18"/><path d="${d}Z" fill="#ffe27a" stroke="#f5b83a" stroke-width="${Math.max(.8,R*.08)}" stroke-linejoin="round"/>`+
      (R>5?`<circle cx="${cx-e}" cy="${cy}" r="${R*.09}" fill="#5a4a1a"/><circle cx="${cx+e}" cy="${cy}" r="${R*.09}" fill="#5a4a1a"/><path d="${m}" stroke="#5a4a1a" stroke-width="${R*.08}" fill="none" stroke-linecap="round"/>`:'')+
      (mood==='sad'?`<path d="M${cx-e} ${cy+R*.14} q-${R*.1} ${R*.2} 0 ${R*.28} q${R*.1} -${R*.08} 0 -${R*.28}Z" fill="#9fd3ff"/>`:'')},
  web:(x,y,r)=>{let d='';for(let i=0;i<8;i++){const a=i*Math.PI/4;d+=`M${x} ${y} L${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)} `}
    for(const k of [.4,.7,1]){for(let i=0;i<=8;i++){const a=i*Math.PI/4;d+=(i?'L':'M')+(x+r*k*Math.cos(a)).toFixed(1)+' '+(y+r*k*Math.sin(a)).toFixed(1)+' '}}
    return `<path d="${d}" stroke="#cfd6e8" stroke-width=".9" fill="none" opacity=".9"/>`},
  roof:()=>`<path d="M0 0 H160 V10 L0 30Z" fill="#6b4a32"/><path d="M0 30 L160 10" stroke="#8a6444" stroke-width="3"/>`,
  sp:(x,y,s=.5,sleep)=>mini(x,y,s)+(sleep?`<path d="M${x-6*s} ${y-6*s} q${2*s} ${3*s} ${4*s} 0 M${x+2*s} ${y-6*s} q${2*s} ${3*s} ${4*s} 0" stroke="#141412" stroke-width="${5*s}" fill="none"/><path d="M${x-6*s} ${y-5*s} q${2*s} ${3*s} ${4*s} 0 M${x+2*s} ${y-5*s} q${2*s} ${3*s} ${4*s} 0" stroke="#fff" stroke-width="${1.6*s}" fill="none"/>`:''),
  thread:(x,y1,y2,bend=0)=>`<path d="M${x} ${y1} Q${x+bend} ${(y1+y2)/2} ${x} ${y2}" stroke="#e8ecf5" stroke-width="1.2" fill="none"/>`,
  fly:(x,y,s=1)=>`<circle cx="${x}" cy="${y+3*s}" r="${11*s}" fill="#fff27a" opacity=".3"/><ellipse cx="${x-4*s}" cy="${y-4*s}" rx="${5*s}" ry="${3*s}" fill="#dfeaff" opacity=".8"/><ellipse cx="${x+4*s}" cy="${y-4*s}" rx="${5*s}" ry="${3*s}" fill="#dfeaff" opacity=".8"/>
    <ellipse cx="${x}" cy="${y}" rx="${3.2*s}" ry="${4*s}" fill="#4a3a2a"/><ellipse cx="${x}" cy="${y+4.5*s}" rx="${3.4*s}" ry="${3.6*s}" fill="#fff27a"/>`,
  moth:(x,y,s=1)=>`<path d="M${x} ${y} Q${x-22*s} ${y-22*s} ${x-30*s} ${y-4*s} Q${x-24*s} ${y+8*s} ${x} ${y+4*s}Z M${x} ${y} Q${x+22*s} ${y-22*s} ${x+30*s} ${y-4*s} Q${x+24*s} ${y+8*s} ${x} ${y+4*s}Z" fill="#d9cdb8"/>
    <path d="M${x} ${y+3*s} Q${x-16*s} ${y+18*s} ${x-18*s} ${y+6*s}Z M${x} ${y+3*s} Q${x+16*s} ${y+18*s} ${x+18*s} ${y+6*s}Z" fill="#c2b29a"/><circle cx="${x-16*s}" cy="${y-6*s}" r="${3*s}" fill="#a8957a"/><circle cx="${x+16*s}" cy="${y-6*s}" r="${3*s}" fill="#a8957a"/>
    <ellipse cx="${x}" cy="${y+3*s}" rx="${3.5*s}" ry="${11*s}" fill="#7a6a55"/><path d="M${x-1*s} ${y-7*s} q-${4*s} -${7*s} -${8*s} -${6*s} M${x+1*s} ${y-7*s} q${4*s} -${7*s} ${8*s} -${6*s}" stroke="#7a6a55" stroke-width="${1.2*s}" fill="none"/>`,
  moon:(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*1.35}" fill="#f5e7a1" opacity=".2"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f5e7a1"/><circle cx="${x-r*.3}" cy="${y-r*.4}" r="${r*.12}" fill="#e2d184"/><circle cx="${x+r*.45}" cy="${y+r*.35}" r="${r*.16}" fill="#e2d184"/>
    <circle cx="${x-r*.28}" cy="${y-r*.05}" r="${r*.07}" fill="#5a4a1a"/><circle cx="${x+r*.22}" cy="${y-r*.05}" r="${r*.07}" fill="#5a4a1a"/><path d="M${x-r*.3} ${y+r*.28} Q${x} ${y+r*.55} ${x+r*.28} ${y+r*.28}" stroke="#5a4a1a" stroke-width="${r*.07}" fill="none" stroke-linecap="round"/>`,
  town:()=>`<path d="M0 90 V76 l8 -12 l8 12 l6 -16 l8 16 l7 -11 l8 11 V90Z" fill="#16331f"/><path d="M52 90 Q80 74 104 90Z" fill="#3d6fb5" opacity=".7"/>
    <path d="M106 90 V70 h10 V60 h12 v14 h9 V66 h12 V90Z" fill="#0f1533"/>`+[[109,74],[119,64],[124,72],[140,70],[145,78],[130,80]].map(([x,y])=>`<rect x="${x}" y="${y}" width="3" height="3" fill="#ffd166"/>`).join(''),
  house:()=>`<path d="M0 90 V70 L26 52 L52 70 V90Z" fill="#6b4a32"/><rect x="36" y="48" width="7" height="14" fill="#8a6444"/><path d="M64 90 V78 q8 -22 16 0 V90Z" fill="#16331f"/><rect x="18" y="74" width="9" height="9" fill="#ffd166"/>`,
  wind:()=>`<path d="M10 30 q30 -12 54 0 q10 5 4 10 q-6 4 -9 -2 M70 62 q34 -10 60 2 q10 5 4 10 q-6 3 -8 -3 M20 70 q16 -6 30 0" stroke="#aebbe6" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>`,
  wrap:g=>`<svg viewBox="0 0 160 90">${g}</svg>`
};
// всё, что нарисовано кирпичиками, можно потрогать
for(const k of ['star','web','sp','thread','fly','moth','moon','town','house','wind'])
  T[k]=(f=>(...a)=>`<g class="tp" data-k="${k}">${f(...a)}</g>`)(T[k]);
const POKES={
  star:{say:['Дзынь!','Звёздочка мигает!','Как блестит!'],snd:()=>sfx.magic()},
  sp:{say:['Это паучок!','Хи-хи, щекотно!','Паучок прыгает!'],snd:()=>sfx.jump()},
  fly:{say:['Светлячок светит!','Огонёк!'],snd:()=>{tone(1200,.12,'sine',0,.06);tone(1600,.2,'sine',.1,.05)}},
  moth:{say:['Мотылёк машет крыльями!','Вжух!'],snd:()=>sfx.whoosh()},
  moon:{say:['Луна улыбается!','Привет, луна!'],snd:()=>sfx.love()},
  web:{say:['Паутинка звенит!','Дзынь-дзынь!'],snd:()=>[880,660,990].forEach((f,i)=>tone(f,.25,'triangle',i*.06,.04))},
  thread:{say:['Ниточка качается!'],snd:()=>tone(500,.3,'triangle',0,.05,900)},
  wind:{say:['У-у-у! Ветер!'],snd:()=>{sfx.whoosh();setTimeout(()=>sfx.whoosh(),250)}},
  town:{say:['Тсс! Город спит.','В окошках горит свет.'],snd:()=>sfx.click()},
  house:{say:['Тук-тук! Все спят.','Это дом паучка.'],snd:()=>{sfx.click();setTimeout(()=>sfx.click(),160)}}
};
const TALE=[
  // Глава 1
  {t:'Под крышей старого дома жил маленький паучок. Каждый вечер он плёл паутинку и смотрел на звёзды.',
   p:()=>T.night()+T.roof()+T.web(64,50,30)+T.sp(64,50)+T.star(132,30,5)+T.star(112,52,3.5)},
  {t:'Однажды ночью с неба что-то упало. Дзынь! Прямо в его паутинку.',
   p:()=>T.night()+T.roof()+T.web(64,54,30)+T.sp(40,70,.4)+`<path d="M150 6 L84 44" stroke="#ffe27a" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round" opacity=".8"/>`+T.star(78,48,9,'sad')},
  {t:'Это была маленькая звёздочка. Она светилась, как фонарик, и тихонько плакала.',
   p:()=>T.night()+T.web(80,46,40)+T.star(80,46,17,'sad')+T.sp(126,66,.42)},
  {t:'«Я засмотрелась на твою паутинку и упала, — сказала звёздочка. — Как же мне теперь вернуться домой?»',
   p:()=>T.night()+T.web(52,50,34)+T.star(52,50,14,'sad')+T.sp(112,54,.55)+`<path d="M52 30 L52 6" stroke="#ffe27a" stroke-width="1.5" stroke-dasharray="2 4"/><text x="60" y="14" fill="#ffe27a" font-size="12" font-family="Nunito,sans-serif" font-weight="800">?</text>`},
  {t:'Паучок подумал, почесал лапкой затылок и сказал: «Не плачь. Я сплету ниточку до самого неба!»',
   p:()=>T.night()+T.web(40,58,26)+T.star(40,58,11)+T.sp(104,52,.7)+T.thread(104,0,40)+`<circle cx="128" cy="26" r="9" fill="#fff" opacity=".9"/><circle cx="118" cy="38" r="3" fill="#fff" opacity=".9"/><path d="M128 31 V21" stroke="#31428a" stroke-width="1.5"/>`+T.star(128,21,3)},
  {t:'И он принялся за работу. Плёл, плёл, плёл… Ниточка становилась всё длиннее и длиннее.',
   p:()=>T.night()+T.house()+T.thread(96,0,62,10)+T.sp(96,66,.5)+T.star(122,74,7)+T.star(96,6,3)},
  // Глава 2
  {t:'Паучок посадил звёздочку себе на спину и полез вверх. Выше крыши, выше трубы, выше деревьев.',
   p:()=>T.night()+T.house()+T.thread(100,0,90)+T.sp(100,40,.5)+T.star(100,28,7)},
  {t:'Вдруг подул ветер. У-у-у! Ниточка закачалась, и стало совсем темно.',
   p:()=>T.night(true)+T.wind()+T.thread(90,0,90,26)+T.sp(102,46,.5)+T.star(102,34,6,'sad')},
  {t:'«Кто тут качается в темноте?» — спросил светлячок. «Это я, паучок. Я несу звёздочку домой».',
   p:()=>T.night(true)+T.thread(52,0,90,8)+T.sp(56,48,.5)+T.star(56,36,6)+T.fly(118,42,1.5)},
  {t:'«Я посвечу вам!» — сказал светлячок и полетел рядом. Стало светло и совсем не страшно.',
   p:()=>T.night()+`<circle cx="92" cy="44" r="46" fill="#fff27a" opacity=".14"/>`+T.thread(70,0,90)+T.sp(70,46,.55)+T.star(70,33,6.5)+T.fly(104,36,1.3)},
  {t:'Но ниточка кончилась. А до неба было ещё далеко. Паучок очень устал.',
   p:()=>T.night()+T.moon(134,18,9)+T.thread(70,52,90)+`<path d="M70 52 l-3 -5 M70 52 l1 -6 M70 52 l4 -4" stroke="#e8ecf5" stroke-width="1"/>`+T.sp(70,62,.5)+T.star(70,50,6,'sad')+T.fly(98,58,1)},
  {t:'Тут прилетел большой ночной мотылёк. «Садитесь ко мне на спину, — сказал он. — Я лечу к луне».',
   p:()=>T.night()+T.moon(140,16,8)+T.moth(96,40,1.5)+T.thread(36,56,90)+T.sp(36,62,.45)+T.star(36,51,5.5)+T.fly(58,74,.9)},
  // Глава 3
  {t:'Они летели над тёмным лесом, над речкой, над спящим городом. Выше и выше.',
   p:()=>T.night()+T.town()+T.moth(74,36,1.2)+T.sp(74,30,.3)+T.star(74,22,4.5)+T.fly(108,44,.9)},
  {t:'Луна увидела их и улыбнулась: «Вот ты где, малышка! А мы тебя обыскались».',
   p:()=>T.night()+T.moon(112,40,30)+T.moth(42,58,.9)+T.sp(42,53,.26)+T.star(42,46,4)},
  {t:'Луна протянула свой серебряный лучик, и звёздочка взбежала по нему на небо.',
   p:()=>T.night()+`<path d="M122 26 L36 84 L52 86Z" fill="#f5e7a1" opacity=".35"/>`+T.moon(130,22,16)+T.star(84,46,8)+T.moth(34,74,.8)+T.sp(34,70,.24)},
  {t:'«Спасибо, паучок! — крикнула она. — Я буду светить над твоей паутинкой каждую ночь».',
   p:()=>T.night()+T.moon(22,18,10)+`<g stroke="#ffe27a" stroke-width="1.5" stroke-linecap="round" opacity=".8"><path d="M96 4 v6 M96 52 v6 M70 31 h6 M116 31 h6 M78 13 l4 4 M110 45 l4 4 M114 13 l-4 4 M82 45 l-4 4"/></g>`+T.star(96,31,15)+T.moth(52,72,.9)+T.sp(52,67,.28)},
  {t:'Мотылёк отнёс паучка домой, под крышу. Светлячок помахал им огоньком.',
   p:()=>T.night()+T.roof()+T.web(56,56,26)+T.moth(104,50,1)+T.sp(104,45,.3)+T.fly(140,66,1.1)+T.star(132,22,5)},
  {t:'Паучок лёг в свою паутинку, посмотрел на звёздочку и уснул. Спокойной ночи, паучок.',
   p:()=>T.night()+T.roof()+T.web(70,56,30)+T.sp(70,56,.55,true)+T.star(124,28,9)+`<text x="88" y="42" fill="#fff" font-size="10" font-family="Rubik Mono One,Arial Black,sans-serif">z Z</text>`}
];
/* Сказка «Паучок и звёздочка»: на каждой странице спрятана маленькая звёздочка,
   а в четырёх местах сказка останавливается и игрок помогает героям (мини-игры) */
const TALE_MINI={5:'weave',7:'wind',9:'light',14:'beam'};
let HID=null; // {pos:[[x,y]…18], found:[номера страниц]}
function ensureHid(fresh){
  if(!fresh){try{HID=JSON.parse(localStorage.getItem('spider-ep4-hid'))}catch(e){}}
  if(fresh||!HID||!HID.pos){HID={pos:TALE.map(()=>[Math.round(rand(10,150)),Math.round(rand(8,80))]),found:[]}}
  try{localStorage.setItem('spider-ep4-hid',JSON.stringify(HID))}catch(e){}
}
function taleScene(alive,from,count,book=TALE,opts={}){
  room.className='room bedroom';
  room.innerHTML=BED_ROOM+`<button class="storybook" id="r-sb" aria-label="Книжка со сказкой. Нажми, чтобы перевернуть страницу"><div class="pgin" id="r-pg" aria-live="polite"></div></button>`;
  const sb=$('r-sb'); let idx=0, lock=true, miniDone=true, miniStop=null;
  const hidOn=!!opts.hidden;
  const render=i=>{const gi=from+i, P=book[gi];
    const hid=hidOn&&!HID.found.includes(gi)?`<g class="hid" data-p="${gi}"><circle cx="${HID.pos[gi][0]}" cy="${HID.pos[gi][1]}" r="7" fill="transparent"/><path transform="translate(${HID.pos[gi][0]} ${HID.pos[gi][1]})" d="M0 -4 L1.1 -1.1 L4 0 L1.1 1.1 L0 4 L-1.1 1.1 L-4 0 L-1.1 -1.1Z" fill="#fff8c0"/></g>`:'';
    const svg=T.wrap(P.p()).replace('</svg>',hid+'</svg>');
    const found=hidOn?`<span class="hidc">⭐ ${HID.found.length} / ${book.length}</span>`:'';
    $('r-pg').innerHTML=`<div class="pic">${svg}<div class="mini" id="r-mini" hidden></div></div><div class="tx">${P.t}</div><div class="pn"><span class="nx">${i<count-1?'Дальше ›':'Конец главы ›'}</span>${found}<span>${gi+1} / ${book.length}</span></div>`;
    if(miniStop){miniStop();miniStop=null}
    miniDone=true;
    if(opts.minis&&TALE_MINI[gi]){ miniDone=false; $('r-pg').querySelector('.nx').classList.add('off');
      setTimeout(()=>{ if(alive()&&idx===i) miniStop=MINI[TALE_MINI[gi]]($('r-mini'),()=>{ miniDone=true; const nx=$('r-pg').querySelector('.nx'); if(nx) nx.classList.remove('off') }) },2600) }
  };
  const read=i=>{speak(book[from+i].t,.5,.92,'B',0); lock=true; setTimeout(()=>{lock=false},900)};
  render(0);
  S2=makeMain('small'); S2.wrap.style.zIndex=8; const p=anchor(sb,.82,0); p.y-=S2.wrap.offsetWidth*.32;
  { const rt=rr(); p.y=Math.max(p.y,S2.wrap.offsetWidth*.45) }   // сидит на краю книжки поверх неё; если книжка у самого верха — опускаем, чтобы голова не обрезалась
  put(S2,p); // сидит на верхнем краю книжки
  setHint(hidOn?'На каждой странице спрятана звёздочка — найди её! Чтобы читать дальше, нажми на текст'
               :'Нажимай на картинку, там всё живое. Чтобы читать дальше, нажми на текст');
  setTimeout(()=>alive()&&read(0),600);
  function poke(g){
    const P=POKES[g.dataset.k]; if(!P) return;
    restart(g,'boing'); P.snd();
    const text=pick(typeof P.say==='function'?P.say():P.say); say(S2,bold(text),1400); speak(text,.75,1.1,'poke',0);
  }
  function sparkle(svg,e){ // нажали мимо всех: на небе вспыхивает искорка
    const r=svg.getBoundingClientRect(), x=(e.clientX-r.left)/r.width*160, y=(e.clientY-r.top)/r.height*90;
    const g=document.createElementNS('http://www.w3.org/2000/svg','g'); g.setAttribute('class','spark');
    g.innerHTML=`<path d="M${x} ${y-6} L${x+1.5} ${y-1.5} L${x+6} ${y} L${x+1.5} ${y+1.5} L${x} ${y+6} L${x-1.5} ${y+1.5} L${x-6} ${y} L${x-1.5} ${y-1.5}Z" fill="#fff"/>`;
    svg.appendChild(g); setTimeout(()=>g.remove(),700); tone(rand(1400,2000),.1,'sine',0,.04);
  }
  function findHidden(h){
    const gi=+h.dataset.p; if(HID.found.includes(gi)) return;
    HID.found.push(gi); try{localStorage.setItem('spider-ep4-hid',JSON.stringify(HID))}catch(e){}
    const r=h.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,18,5); sfx.magic();
    h.remove(); const c=$('r-pg').querySelector('.hidc'); if(c) c.textContent=`⭐ ${HID.found.length} / ${book.length}`;
    say(S2,bold(pick(['Нашла звёздочку!','Ура, звёздочка!','Вот она где!'])).replace('Нашла','Нашли'),1200);
  }
  sb.onclick=e=>{
    if(e.target.closest('.mini')) return;            // мини-игра ловит нажатия сама
    const h=e.target.closest('.hid'); if(h){findHidden(h);return}
    const g=e.target.closest('.tp'), svg=e.target.closest('svg');
    if(g){poke(g);return}
    if(svg&&e.clientX){sparkle(svg,e);return}   // по картинке страницы не листаются
    if(lock||busy2) return;
    if(!miniDone){ restart(S2.btn,'shake'); say(S2,'<b>Сначала помоги паучку!</b>',1200); return }
    sfx.page();
    if(idx<count-1){idx++; add2(1,false); render(idx); restart(sb,'turn'); read(idx)}
    else add2(1);
  };
}

/* звёздочки, найденные в сказке, складываются на небе в созвездие паучка */
function constellation(){
  ensureHid(false); const n=HID.found.length;
  const P=[[80,27],[80,50],[64,36],[50,20],[96,36],[110,20],[60,46],[40,40],[100,46],[120,40],[60,56],[40,66],[100,56],[120,66],[66,66],[54,82],[94,66],[106,82]];
  const E=[[2,3],[4,5],[6,7],[8,9],[10,11],[12,13],[14,15],[16,17]];
  const LEG=[[2,73,44],[4,87,44],[6,71,49],[8,89,49],[10,71,54],[12,89,54],[14,73,58],[16,87,58]]; // от края брюшка к колену
  const lit=i=>i<n, d=document.createElement('div'); d.className='constel';
  d.innerHTML=`<svg viewBox="0 0 160 90"><rect width="160" height="90" rx="10" fill="#0c1030"/>
    <circle cx="80" cy="27" r="6" fill="none" stroke="#ffe27a" stroke-width="1" opacity="${lit(0)?.75:.12}"/><ellipse cx="80" cy="50" rx="10" ry="12" fill="none" stroke="#ffe27a" stroke-width="1" opacity="${lit(1)?.75:.12}"/>
    ${LEG.map(([k,x,y])=>`<path d="M${x} ${y} L${P[k][0]} ${P[k][1]}" stroke="#ffe27a" stroke-width="1" opacity="${lit(k)?.75:.12}"/>`).join('')}${E.map(([a,b])=>`<path d="M${P[a][0]} ${P[a][1]} L${P[b][0]} ${P[b][1]}" stroke="#ffe27a" stroke-width="1" opacity="${lit(a)&&lit(b)?.75:.12}"/>`).join('')}
    ${P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${lit(i)?2.4:1.3}" fill="${lit(i)?'#fff3b0':'#56608f'}" class="${lit(i)?'star':''}"/>`).join('')}</svg>
    <div class="ctext">Звёздочек найдено: ${n} из 18${n>=18?' — целый паучок на небе!':''}</div>`;
  room.appendChild(d); sfx.magic();
  setTimeout(()=>{ if(S2) speak(n>=9?'Смотри, звёздочки сложились в паучка!':'Смотри, на небе появляется паучок из звёздочек!',.5,.9,'B',0) },600);
  try{ if(n>lsGet('spider-ep4-best',-1)) lsSet('spider-ep4-best',n) }catch(e){}
}

/* ---- мини-игры внутри сказки: каждая рисует свою сцену поверх картинки и зовёт done() ---- */
const MINI={};
function miniBase(el,label){
  el.hidden=false; el.innerHTML=`<svg viewBox="0 0 160 90"></svg><div class="mlabel">${label}</div><div class="mbar"><i></i></div>`;
  const svg=el.querySelector('svg'), bar=el.querySelector('.mbar i');
  speak(label.replace(/ — /,', '),.75,1,'B',0);
  const pt=e=>{const r=svg.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*160,y:(e.clientY-r.top)/r.height*90}};
  return {svg,bar,pt,label:t=>{el.querySelector('.mlabel').textContent=t}};
}
function miniWin(el,m,done,text){
  m.label(text); m.bar.style.width='100%'; sfx.fanfare(); const r=el.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,30,7);
  say(S2,bold(text),1500); done(); setTimeout(()=>{el.classList.add('fade');setTimeout(()=>{el.hidden=true;el.classList.remove('fade')},600)},1500);
}
// 1) плетём ниточку до неба: вести пальцем вверх
MINI.weave=(el,done)=>{
  const m=miniBase(el,'Веди пальцем вверх — плети ниточку до неба!'); let p=0, last=null, fin=false;
  const draw=()=>{ const top=62-60*p; m.svg.innerHTML=T.night()+T.house()+T.star(122,74,7)+`<path d="M96 62 L96 ${top}" stroke="#e8ecf5" stroke-width="1.6"/>`+T.sp(96,66,.5)+(p<1?`<path d="M96 ${top-4} l-3 5 h6z" fill="#ffe27a"/>`:''); m.bar.style.width=(p*100)+'%' };
  draw();
  el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();last=m.pt(e)};
  el.onpointermove=e=>{ if(fin||!last||!(e.buttons&1)) return; const q=m.pt(e), dy=last.y-q.y; last=q;
    if(dy>0){ p=Math.min(1,p+dy/120); draw(); if(Math.random()<.25) tone(800+p*800,.04,'sine',0,.03);
      if(p>=1){fin=true; miniWin(el,m,done,'Ниточка до самого неба!')} } };
  el.onpointerup=()=>{last=null};
  return ()=>{fin=true};
};
// 2) ветер качает ниточку: нажимать, чтобы удержать паучка посередине
MINI.wind=(el,done)=>{
  const m=miniBase(el,'Ветер! Нажимай, чтобы паучок не раскачивался'); let d=0,v=0,p=0,t=0,fin=false,last=performance.now();
  el.onpointerdown=e=>{e.preventDefault();e.stopPropagation(); if(fin) return; v*=.2; d*=.45; tone(500,.06,'sine',0,.05)};
  (function f(){ if(fin||!document.body.contains(el)) return;
    const now=performance.now(), dt=Math.min(.05,(now-last)/1000); last=now; t+=dt;
    v+=(Math.sin(t*1.3)*.9+Math.sin(t*2.7+1)*.6)*dt*60; v*=Math.exp(-.8*dt); d=Math.max(-50,Math.min(50,d+v*dt));
    const calm=Math.abs(d)<16; p=Math.max(0,Math.min(1,p+(calm?dt/5:-dt/14)));
    const x=80+d;
    m.svg.innerHTML=T.night(true)+`<g opacity="${.4+Math.min(.6,Math.abs(v)/40)}">${T.wind()}</g><rect x="64" y="0" width="32" height="90" fill="#7fd07a" opacity=".12"/>`+`<path d="M80 0 Q${80+d*.4} 25 ${x} 46" stroke="#e8ecf5" stroke-width="1.2" fill="none"/>`+T.sp(x,50,.5)+T.star(x,38,6,calm?'':'sad');
    m.bar.style.width=(p*100)+'%';
    if(p>=1){fin=true; miniWin(el,m,done,'Удержали! Ветер стих.'); return}
    requestAnimationFrame(f) })();
  return ()=>{fin=true};
};
// 3) светлячок светит: водить пальцем-фонариком и найти паучка в темноте
MINI.light=(el,done)=>{
  const m=miniBase(el,'Темно! Води пальцем, как фонариком, и нажми на паучка'); let fin=false, lx=80, ly=45;
  const tx=Math.round(rand(20,140)), ty=Math.round(rand(26,70));
  const draw=()=>{ m.svg.innerHTML=`<defs><mask id="mk"><rect width="160" height="90" fill="#fff"/><circle cx="${lx}" cy="${ly}" r="18" fill="#000"/></mask></defs>`+
      T.night(true)+T.thread(tx,0,ty)+T.sp(tx,ty+4,.45)+T.star(tx,ty-7,5)+
      (fin?'':`<rect width="160" height="90" fill="#05070f" mask="url(#mk)"/>`)+T.fly(lx+12,ly-10,.8); m.bar.style.width=fin?'100%':'0%' };
  draw();
  const move=e=>{const q=m.pt(e); lx=q.x; ly=q.y; draw()};
  el.onpointermove=e=>{ if(!fin) move(e) };
  el.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(fin) return; move(e);
    if(Math.hypot(lx-tx,ly-ty)<14){ fin=true; draw(); miniWin(el,m,done,'Нашли паучка и звёздочку!') } };
  return ()=>{fin=true};
};
// 4) звёздочка бежит по лучику: вести её пальцем к луне
MINI.beam=(el,done)=>{
  const m=miniBase(el,'Веди звёздочку пальцем по лучику к луне'); let t=0, fin=false, drag=false;
  const A={x:40,y:80}, B={x:122,y:28};
  const draw=()=>{ const x=A.x+(B.x-A.x)*t, y=A.y+(B.y-A.y)*t;
    m.svg.innerHTML=T.night()+`<path d="M${A.x} ${A.y} L${B.x} ${B.y}" stroke="#f5e7a1" stroke-width="10" stroke-linecap="round" opacity=".35"/><path d="M${A.x} ${A.y} L${B.x} ${B.y}" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 4" opacity=".8"/>`+
      T.moon(130,20,13)+T.star(x,y,7.5)+T.moth(30,80,.6); m.bar.style.width=(t*100)+'%' };
  draw();
  const follow=e=>{ const q=m.pt(e), dx=B.x-A.x, dy=B.y-A.y, L2=dx*dx+dy*dy, k=Math.max(0,Math.min(1,((q.x-A.x)*dx+(q.y-A.y)*dy)/L2));
    const px=A.x+dx*k, py=A.y+dy*k; if(Math.hypot(q.x-px,q.y-py)<16&&k<t+.25){ if(k>t){t=k; if(Math.random()<.3) tone(900+t*700,.05,'sine',0,.03)} draw();
      if(t>=.96){fin=true; t=1; draw(); miniWin(el,m,done,'Звёздочка дома, на небе!')} } };
  el.onpointerdown=e=>{e.preventDefault();e.stopPropagation(); if(fin) return; drag=true; follow(e)};
  el.onpointermove=e=>{ if(drag&&!fin&&(e.buttons&1)) follow(e) };
  el.onpointerup=()=>{drag=false};
  return ()=>{fin=true};
};
SCENES.tale1=alive=>{ensureHid(true); taleScene(alive,0,6,TALE,{minis:true,hidden:true})};
SCENES.tale2=alive=>{ensureHid(false); taleScene(alive,6,6,TALE,{minis:true,hidden:true})};
SCENES.tale3=alive=>{ensureHid(false); taleScene(alive,12,6,TALE,{minis:true,hidden:true})};

