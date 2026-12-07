
/* =====================================================================
   ЭПИЗОД 8 — АДВЕНТ-КАЛЕНДАРЬ
   24 окошка: открыть можно сегодняшнее и все прошедшие (пропущенные — позже), будущие на замочке.
   За каждый день — игрушка на ёлку. Секрет для нас: 7 раз нажать на луну — «волшебный режим»
   (все окошки открыты и можно подменить сегодняшнюю дату). Ещё 7 нажатий — выключить.
   ===================================================================== */
// игрушка 5-го дня — маленький Фиолетовый на ниточке
const ORN_PURPLE=`<svg class="ornsvg" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 0 V9" stroke="#d9b54a" stroke-width="1.6"/><circle cx="20" cy="10" r="2.4" fill="none" stroke="#d9b54a" stroke-width="1.4"/>
  <g stroke="#7a3cc9" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M14 22 L6 15 L2 20 M13 26 L4 26 L1 32 M14 30 L7 36 L6 42 M26 22 L34 15 L38 20 M27 26 L36 26 L39 32 M26 30 L33 36 L34 42"/></g>
  <circle cx="20" cy="29" r="9" fill="#8b4fd6"/><circle cx="20" cy="18" r="6.5" fill="#8b4fd6"/><circle cx="17.6" cy="17.5" r="2.2" fill="#fff"/><circle cx="22.4" cy="17.5" r="2.2" fill="#fff"/>
  <circle cx="17.9" cy="17.9" r="1" fill="#222"/><circle cx="22.7" cy="17.9" r="1" fill="#222"/><path d="M17.5 21.5 Q20 23.5 22.5 21.5" stroke="#222" stroke-width="1" fill="none" stroke-linecap="round"/>
  <circle cx="16" cy="27" r="2" fill="#fff" opacity=".35"/></svg>`;
const ADV=[null,
  {t:'Горячий шоколад',    o:'☕', goal:5,  unit:'кружки',   done:'Всем хватило шоколада!'},
  {t:'Слепи снеговика',    o:'⛄', goal:9,  unit:'',         done:'Привет, снеговик!'},
  {t:'Найди пары варежкам',o:'🧤', goal:4,  unit:'пары',     done:'Все лапки в тепле!'},
  {t:'Печём пряники',      o:'🍪', goal:9,  unit:'',         done:'Вкусные пряники!'},
  {t:'Снежная битва',     o:ORN_PURPLE, goal:1,  unit:'', done:'Вот это меткость!', ownBar:true},
  {t:'Волшебная гирлянда', o:'💡', goal:7,  unit:'',         done:'Гирлянда сияет!'},
  {t:'Снегопад',           o:'❄️', goal:20, unit:'снежинок', done:'Ням! Холодненько и вкусно!'},
  {t:'Каток',              o:'⛸️', goal:24, unit:'',          done:'Чемпион катка!'},
  {t:'Кормушка',           o:'🐦', goal:8,  unit:'птичек',   done:'Все птички сыты!'},
  {t:'Ёжик в сугробе',     o:'🦔', goal:5,  unit:'раз',      done:'Ёжик нашёлся!'},
  {t:'Снежинки из бумаги', o:'❄️', goal:3,  unit:'снежинки',         done:'Какие красивые снежинки!'},
  {t:'Колокольчики',       o:'🔔', goal:5,  unit:'',         done:'Вот это концерт!'},
  {t:'С горки на санках',  o:'🛷', goal:10, unit:'',         done:'Ух, как здорово прокатились!'},
  {t:'Снежный пинг-понг', o:'🔴', goal:5,  unit:'очков',   done:'Победа! Пять очков!'},
  {t:'Морозные узоры',     o:'🌬️', goal:3,  unit:'окошка',   done:'Какие чудеса за окном!'},
  {t:'Письмо Санте', o:'✉️', goal:8,  unit:'',         done:'Письмо улетело!'},
  {t:'Мандаринка',         o:'🍊', goal:4,  unit:'',         done:'Вкусно и поровну!'},
  {t:'Подарки друзьям',    o:'🎁', goal:3,  unit:'подарка',         done:'Все друзья с подарками!'},
  {t:'Снежная крепость',   o:'🏰', goal:8,  unit:'кирпичей', done:'Неприступная крепость!'},
  {t:'Олени Санты',  o:'🦌', goal:8,  unit:'оленей',   done:'Упряжка готова!'},
  {t:'Фонарики на ветру',  o:'🏮', goal:8,  unit:'фонариков', done:'Как светло и красиво!'},
  {t:'Угощение для Санты',o:'🍪',goal:6,unit:'пар',     done:'Санта будет рад!'},
  {t:'Хлопушки',           o:'🎉', goal:5,  unit:'хлопушек', done:'Бах! Бах! Ура!'},
  {t:'Рождественская звезда',o:'⭐',goal:24, unit:'',         done:'С Рождеством!'}
];
var EP8=[{key:'cal',title:'Адвент-календарь',goal:1,unit:'',done:''},...ADV.slice(1).map((d,i)=>({key:'adv'+(i+1),title:d.t,goal:d.goal,unit:d.unit,done:d.done,ownBar:d.ownBar}))];
// Прогресс календаря — это только номера пройденных дней. Поэтому дни можно переделывать, менять им цели и содержимое —
// прогресс не сломается. НЕ переименовывать ключи и не менять номера дней!
// Настоящий прогресс — в своём ключе на каждый год (старый 'spider-adv-done' мог содержать записи ранних проверок).
// В волшебном режиме прогресс отдельный ('-test') и стирается при включении/выключении — настоящий не трогаем.
// Год календаря — год его декабря: с ноября — текущий, с января по октябрь — прошлый (после праздников
// видно, что успели открыть). В следующем декабре прогресс начинается заново.
const advYear=()=>{const d=new Date(); return d.getMonth()>=10?d.getFullYear():d.getFullYear()-1};
const advMagic=()=>lsGet('spider-adv-magic',0)===1;
const advKey=()=>advMagic()?'spider-adv-done-test':'spider-adv-done-'+advYear();
// настоящий прогресс не может опережать дату: дни «из будущего» (остались от проверок) не считаем
const advDone=()=>{const m=advMagic(), t=m?24:advToday(); return new Set(lsStr(advKey(),'').split(',').filter(Boolean).map(Number).filter(d=>d<=t))};
const advMark=d=>{const s=advDone(); s.add(d); lsSet(advKey(),[...s].join(','))};
// какой сегодня день календаря: 0 — декабрь ещё не начался, 1…24 — декабрь, после праздников — все 24
function advToday(){
  const fake=lsGet('spider-adv-fake',-1); if(advMagic()&&fake>=0) return fake;
  if(advMagic()) return 24;
  const d=new Date(), m=d.getMonth(); if(m===11) return Math.min(24,d.getDate()); if(m===10) return 0; return 24;
}
const advDaysLeft=()=>{const d=new Date(), dec1=new Date(d.getFullYear(),11,1); return Math.max(1,Math.ceil((dec1-d)/864e5))};
let advJust=0;
// окошки разного размера и не по порядку, как в настоящем календаре: [число, ряд, колонка, высота, ширина] в сетке 6×6
const ADV_LAYOUT=[[24,1,1,2,2],[7,1,3,1,1],[15,1,4,1,1],[3,1,5,1,2],[11,2,3,1,1],[20,2,4,2,1],[1,2,5,1,1],[9,2,6,1,1],
  [17,3,1,1,1],[5,3,2,1,2],[12,3,5,2,2],[22,4,1,2,1],[2,4,2,1,1],[14,4,3,1,1],[8,4,4,1,1],[19,5,2,1,2],[4,5,4,1,1],[23,5,5,1,1],
  [10,5,6,2,1],[13,6,1,1,1],[6,6,2,1,1],[21,6,3,1,1],[16,6,4,1,1],[18,6,5,1,1]];
// места игрушек на ёлке (в процентах контейнера ёлки), перемешаны, чтобы ёлка наряжалась равномерно
const ORN_POS=(()=>{const rows=[2,3,4,4,5,6], out=[]; rows.forEach((n,r)=>{const y=27+r*11.2, hw=(y-6)/84*40*.82;
  for(let i=0;i<n;i++) out.push({x:50-hw+(n===1?hw:2*hw*i/(n-1)),y:y+(i%2?2:0)})});
  const order=[11,3,18,0,22,7,14,1,20,9,16,5,23,12,2,19,8,15,4,21,10,17,6,13]; return order.map(i=>out[i])})();
const TREE_SVG=`<svg viewBox="0 0 200 230" aria-hidden="true"><rect x="88" y="198" width="24" height="26" rx="3" fill="#7a5230"/>
  <path d="M100 18 L162 92 H136 L178 150 H148 L192 206 H8 L52 150 H22 L64 92 H38 Z" fill="#2f8f4a" stroke="#1f6e36" stroke-width="4" stroke-linejoin="round"/>
  <path d="M60 100 Q100 120 140 100 M44 158 Q100 182 156 158" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="2 7" stroke-linecap="round" opacity=".7"/></svg>`;
const STAR_SVG=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 L25 15 L39 15 L28 24 L32 38 L20 29 L8 38 L12 24 L1 15 L15 15 Z" fill="var(--starc,#c9c9c9)" stroke="#a07a12" stroke-width="2" stroke-linejoin="round"/></svg>`;

function advSeason(){ const d=new Date(), m=d.getMonth(), day=d.getDate(); return advMagic()||(m===10&&day>=15)||(m===11&&day<=26) }
function advStatus(){
  const t=advToday(), dn=advDone().size;
  if(t===0&&!advMagic()) return `Откроется 1 декабря · ещё ${advDaysLeft()} ${plural(advDaysLeft(),'день','дня','дней')}`;
  return (advMagic()?'🪄 ':'')+(dn>=24?'Ёлка наряжена ✓':`Открыто ${dn} из 24`);
}

STORIES[8]={n:8,levels:EP8,store:'spider-ep8',hub:true,fin:['Ёлка наряжена!',''],
  status:()=>advStatus(),
  // календарь: из дня возвращаемся на ёлку, и игрушка дня прилетает на неё
  afterStage(i){ advMark(i); advJust=i; enter2(0) },
  hud(){ $('steps').innerHTML=''; $('eyebrow').textContent=l2===0?`Эпизод 8 · открыто ${advDone().size} из 24${advMagic()?' · 🪄':''}`:`Адвент-календарь · ${l2} декабря`;
    $('bars').style.visibility=$('count').style.visibility=(l2===0||EPX[l2].ownBar)?'hidden':'' },
  // сезонный эпизод: с середины ноября до Рождества (и в волшебном режиме) — первым в меню, с лентой; иначе — в конце
  onMenu(){ const c=$('m8'), box=c.parentElement, on=advSeason();
    c.classList.toggle('season',on); c.dataset.rib='❄ Только в декабре ❄'; if(on){ if(box.firstElementChild!==c) box.prepend(c) } else if(box.lastElementChild!==c) box.append(c) }
};
