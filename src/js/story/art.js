
/* ---- картинки ---- */

const SVG={
  toilet:`<svg viewBox="0 0 120 150"><rect x="22" y="4" width="76" height="52" rx="8" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/>
    <circle cx="60" cy="18" r="7" fill="#bcd3e6" stroke="var(--line)" stroke-width="2"/>
    <rect class="lid-open" x="26" y="18" width="68" height="46" rx="20" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/>
    <path d="M10 70 H110 Q110 110 74 116 L78 146 H42 L46 116 Q10 110 10 70Z" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/>
    <ellipse cx="60" cy="70" rx="50" ry="10" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/>
    <ellipse cx="60" cy="71" rx="36" ry="6" fill="var(--water)" opacity=".45"/>
    <ellipse class="swirl" cx="60" cy="71" rx="30" ry="5" fill="none" stroke="var(--water)" stroke-width="3" stroke-dasharray="10 6"/>
    <ellipse class="lid-closed" cx="60" cy="66" rx="50" ry="11" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/></svg>`,
  sink:`<svg viewBox="0 0 110 150"><rect x="48" y="60" width="14" height="88" rx="4" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/>
    <path d="M6 40 H104 Q100 72 55 74 Q10 72 6 40Z" fill="var(--porcelain)" stroke="var(--line)" stroke-width="2"/>
    <path d="M50 40 V22 Q50 14 60 14 H74 V22" fill="none" stroke="#9aa7b2" stroke-width="6" stroke-linecap="round"/>
    <rect class="stream" x="71" y="24" width="5" height="26" rx="2" fill="var(--water)"/>
    <g class="suds" fill="#fff" stroke="#cfe3f0"><circle cx="40" cy="42" r="6"/><circle cx="52" cy="38" r="5"/><circle cx="64" cy="42" r="6"/><circle cx="30" cy="38" r="4"/></g></svg>`,
  brush:`<svg viewBox="0 0 140 40"><rect x="30" y="16" width="108" height="10" rx="5" fill="#3ab0a0"/><rect x="4" y="12" width="36" height="16" rx="5" fill="#dff1ee"/>
    <rect x="6" y="2" width="32" height="12" rx="3" fill="#fff" stroke="#9cc" stroke-width="1.5"/></svg>`,
  turtle:`<svg viewBox="0 0 140 80" aria-hidden="true"><ellipse cx="70" cy="62" rx="62" ry="10" fill="#2d6fb3" opacity=".35"/>
    <ellipse cx="34" cy="58" rx="14" ry="7" fill="#7cbf6a"/><ellipse cx="104" cy="58" rx="14" ry="7" fill="#7cbf6a"/>
    <path d="M28 52 Q30 18 70 16 Q110 18 112 52 Z" fill="#5a9e4a" stroke="#3f7a34" stroke-width="3"/>
    <path d="M48 50 L52 32 L70 26 L88 32 L92 50 M52 32 L70 40 L88 32 M70 40 V26" stroke="#3f7a34" stroke-width="2.5" fill="none"/>
    <ellipse cx="124" cy="40" rx="15" ry="13" fill="#8fd07a"/><circle cx="126" cy="36" r="3" fill="#222"/><circle cx="127" cy="35" r="1" fill="#fff"/>
    <circle cx="126" cy="36" r="6" fill="none" stroke="#a07a3a" stroke-width="1.8"/><path d="M120 34 h-3" stroke="#a07a3a" stroke-width="1.8"/>
    <path d="M128 45 q4 3 8 0" stroke="#2a4a22" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M112 30 Q118 22 126 26" stroke="#e85d9a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="114" cy="28" r="4" fill="#ff86b0"/></svg>`,
  sheep:`<svg viewBox="0 0 100 80" aria-hidden="true"><g fill="#fff"><circle cx="36" cy="38" r="15"/><circle cx="52" cy="32" r="16"/><circle cx="66" cy="40" r="14"/><circle cx="46" cy="48" r="14"/><circle cx="60" cy="50" r="12"/></g>
    <g stroke="#2a2a2a" stroke-width="4" stroke-linecap="round"><path d="M40 58 v14 M50 60 v14 M60 60 v14 M68 56 v14"/></g>
    <ellipse cx="80" cy="36" rx="11" ry="9" fill="#2a2a2a"/><circle cx="83" cy="34" r="2.2" fill="#fff"/><path d="M73 30 q-4 -6 2 -6" stroke="#2a2a2a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  shower:`<svg viewBox="0 0 120 64"><path d="M112 0 V18 Q112 28 102 28 H66" fill="none" stroke="#9aa7b2" stroke-width="8" stroke-linecap="round"/>
    <path d="M36 24 H84 L94 40 H26Z" fill="#b9c4cc"/><g fill="#7f8c96"><circle cx="40" cy="36" r="1.6"/><circle cx="52" cy="36" r="1.6"/><circle cx="64" cy="36" r="1.6"/><circle cx="76" cy="36" r="1.6"/></g></svg>`,
  valve:`<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" fill="#c9d3da" stroke="var(--line)" stroke-width="2"/>
    <rect x="26" y="4" width="8" height="52" rx="4" fill="#9aa7b2"/><rect x="4" y="26" width="52" height="8" rx="4" fill="#9aa7b2"/>
    <circle cx="30" cy="30" r="8" fill="#d8432f"/><circle cx="30" cy="30" r="3.5" fill="#3d8fe0"/></svg>`,
  window:`<svg viewBox="0 0 100 100"><path d="M64 14 a20 20 0 1 0 14 30 a16 16 0 1 1 -14 -30Z" fill="#f5e7a1"/>
    <circle class="star" cx="22" cy="24" r="2.2" fill="#fff"/><circle class="star" cx="36" cy="60" r="1.8" fill="#fff"/><circle class="star" cx="80" cy="74" r="2" fill="#fff"/><circle class="star" cx="18" cy="82" r="1.6" fill="#fff"/>
    <path d="M50 0 V100 M0 50 H100" stroke="var(--wood)" stroke-width="5"/></svg>`,
  bed:`<svg viewBox="0 0 220 130"><rect x="0" y="10" width="22" height="115" rx="6" fill="var(--wood)"/><rect x="198" y="50" width="18" height="75" rx="5" fill="var(--wood)"/>
    <rect x="10" y="78" width="200" height="22" rx="6" fill="var(--wood)"/><rect x="14" y="58" width="192" height="26" rx="10" fill="var(--sheet)"/>
    <ellipse cx="50" cy="56" rx="28" ry="11" fill="var(--sheet)" stroke="var(--line)" stroke-width="1.5"/>
    <rect x="16" y="100" width="10" height="25" fill="var(--wood)"/><rect x="194" y="100" width="10" height="25" fill="var(--wood)"/></svg>`,
  blanket:(sleepy)=>`<svg viewBox="0 0 200 130"><g class="flat-g">
    <path d="M8 50 Q28 40 48 50 T88 50 T128 50 T168 50 T196 48 L192 108 Q172 118 152 108 T112 108 T72 108 T32 108 T10 106Z" fill="var(--blanket)"/>
    <path d="M20 79 H186 M60 54 V106 M110 54 V106 M150 54 V106" stroke="rgb(255 255 255/.35)" stroke-width="2" stroke-dasharray="5 5"/>
    ${sleepy?`<path d="M80 74 q8 6 16 0 M108 74 q8 6 16 0" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`
      :`<ellipse cx="88" cy="73" rx="7" ry="8" fill="#fff"/><ellipse cx="116" cy="73" rx="7" ry="8" fill="#fff"/><circle cx="89" cy="75" r="3.5" fill="#222"/><circle cx="117" cy="75" r="3.5" fill="#222"/>`}
    <path d="M92 90 Q102 99 112 90" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/></g>
    <g class="chair-g"><rect x="50" y="4" width="100" height="80" rx="24" fill="var(--blanket)"/>
    <rect x="22" y="56" width="30" height="62" rx="14" fill="var(--blanket2)"/><rect x="148" y="56" width="30" height="62" rx="14" fill="var(--blanket2)"/>
    <rect x="40" y="78" width="120" height="40" rx="14" fill="var(--blanket)"/>
    <path d="M60 64 H140 M100 10 V78" stroke="rgb(255 255 255/.35)" stroke-width="2" stroke-dasharray="5 5"/>
    <ellipse cx="88" cy="34" rx="7" ry="8" fill="#fff"/><ellipse cx="112" cy="34" rx="7" ry="8" fill="#fff"/><circle cx="89" cy="36" r="3.5" fill="#222"/><circle cx="113" cy="36" r="3.5" fill="#222"/>
    <path d="M86 50 Q100 62 114 50" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`,
  lamp:`<svg viewBox="0 0 80 140"><circle class="glow" cx="40" cy="44" r="38" fill="#ffe28a" opacity=".35"/>
    <rect x="0" y="82" width="80" height="58" rx="6" fill="var(--wood)"/><path d="M8 108 H72" stroke="rgb(0 0 0/.2)" stroke-width="2"/><circle cx="40" cy="98" r="3" fill="var(--gold)"/>
    <rect x="35" y="58" width="10" height="26" fill="#8f8a80"/><path class="shade" d="M16 60 H64 L54 28 H26Z" fill="#f2c46b"/></svg>`,
  sign_kitchen:`<svg viewBox="0 0 100 100"><path d="M38 30 q6 -10 0 -20 M56 30 q6 -10 0 -20" stroke="#999" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="20" y="42" width="60" height="38" rx="8" fill="#d8432f"/><rect x="14" y="36" width="72" height="9" rx="4" fill="#a83322"/></svg>`,
  sign_bath:`<svg viewBox="0 0 100 100"><path d="M50 10 C30 40 22 52 22 64 a28 28 0 0 0 56 0 C78 52 70 40 50 10Z" fill="#3d8fe0"/><ellipse cx="40" cy="62" rx="5" ry="9" fill="#fff" opacity=".5"/></svg>`,
  sign_bed:`<svg viewBox="0 0 100 100"><path d="M60 14 a36 36 0 1 0 24 54 a29 29 0 1 1 -24 -54Z" fill="#f2c046"/>
    <path d="M26 18 l3.5 8 8.5 1 -6 6 1.5 8.5 -7.5 -4 -7.5 4 1.5 -8.5 -6 -6 8.5 -1z" fill="#f2c046"/></svg>`
};
const mini=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><g stroke="#141412" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-6 0 L-22 -12 L-32 -2 M-6 6 L-26 6 L-34 18 M6 0 L22 -12 L32 -2 M6 6 L26 6 L34 18"/></g><ellipse cx="0" cy="10" rx="13" ry="12" fill="#141412"/><circle cx="0" cy="-5" r="10" fill="#141412"/><circle cx="-4" cy="-6" r="3.5" fill="#fff"/><circle cx="4" cy="-6" r="3.5" fill="#fff"/></g>`;
const PAGES=[
  {pic:`<svg viewBox="0 0 100 80">${mini(50,38)}</svg>`,text:'Сказка про паука'},
  {pic:`<svg viewBox="0 0 100 80">${mini(50,38)}</svg>`,text:'Жил-был когда-то паук.'},
  {pic:`<svg viewBox="0 0 100 80"><rect x="8" y="34" width="46" height="44" fill="#e9c58f"/><path d="M2 36 L31 10 L60 36Z" fill="#c8553d"/><rect x="24" y="52" width="14" height="26" fill="#a8794f"/><rect x="40" y="42" width="9" height="9" fill="#9fd3ef"/>
    <path d="M54 36 L98 36 M54 36 L96 60 M54 36 L80 78 M54 36 L54 78 M68 36 Q70 46 62 52 Q58 56 54 54 M84 36 Q86 54 72 66 Q62 72 54 70" stroke="#8f958a" stroke-width="1.5" fill="none"/>${mini(78,48,.4)}</svg>`,
   text:'Однажды он сплёл паутину возле дома.'},
  {pic:`<svg viewBox="0 0 100 80"><rect x="52" y="52" width="30" height="28" rx="10" fill="#e86b9a"/><circle cx="48" cy="26" r="7" fill="#7a4a2a"/><circle cx="86" cy="26" r="7" fill="#7a4a2a"/><circle cx="67" cy="34" r="19" fill="#7a4a2a"/><circle cx="67" cy="38" r="15" fill="#f4c9a0"/><circle cx="61" cy="36" r="2.2" fill="#222"/><circle cx="73" cy="36" r="2.2" fill="#222"/><path d="M61 44 Q67 49 73 44" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M54 60 L30 54" stroke="#f4c9a0" stroke-width="7" stroke-linecap="round"/>${mini(18,50,.45)}</svg>`,
   text:'Какая-то девочка его потрогала.'},
  {pic:`<svg viewBox="0 0 100 80"><path d="M100 62 H52 Q40 62 40 52 Q40 46 48 46 H74" stroke="#f4c9a0" stroke-width="16" stroke-linecap="round" fill="none"/><rect x="84" y="50" width="16" height="26" fill="#e86b9a"/>${mini(58,34,.6)}</svg>`,
   text:'Он сразу же запрыгнул ей на ручку!'},
  {pic:`<svg viewBox="0 0 100 80"><path d="M100 26 H70" stroke="#f4c9a0" stroke-width="14" stroke-linecap="round"/><path d="M62 22 Q40 4 28 44" stroke="#8f958a" stroke-width="2" stroke-dasharray="4 4" fill="none"/>${mini(28,58,.55)}</svg>`,
   text:'А потом спрыгнул.'},
  {pic:`<svg viewBox="0 0 100 80"><rect x="52" y="52" width="30" height="28" rx="10" fill="#e86b9a"/><circle cx="48" cy="26" r="7" fill="#7a4a2a"/><circle cx="86" cy="26" r="7" fill="#7a4a2a"/><circle cx="67" cy="34" r="19" fill="#7a4a2a"/><circle cx="67" cy="38" r="15" fill="#f4c9a0"/><circle cx="61" cy="36" r="2.2" fill="#222"/><circle cx="73" cy="36" r="2.2" fill="#222"/><ellipse cx="67" cy="46" rx="5" ry="6" fill="#7a1f1f"/><path d="M52 58 L40 40 M82 58 L94 40" stroke="#f4c9a0" stroke-width="7" stroke-linecap="round"/>${mini(18,62,.4)}<text x="4" y="20" fill="#d8432f" font-family="Rubik Mono One, Arial Black, sans-serif" font-size="12">А-а-а!</text></svg>`,
   text:'Девочка заметила: «А-а-а! Пауки!»'}
];

/* ---- сцены ---- */
const BED_ROOM=`<div class="wall"></div><div class="floor"></div><div class="window">${SVG.window}</div>`;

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

const tap=(k,g)=>`<g class="tp" data-k="${k}">${g}</g>`;

/* Кубок чемпиона после финала */
const CUP7=`<svg viewBox="0 0 120 140"><path d="M30 10 H90 V40 Q90 78 60 82 Q30 78 30 40Z" fill="#f5c03a" stroke="#c98f12" stroke-width="4"/>
  <path d="M30 22 H14 Q10 50 34 56 M90 22 H106 Q110 50 86 56" fill="none" stroke="#c98f12" stroke-width="6"/>
  <rect x="52" y="82" width="16" height="22" fill="#e0a412"/><rect x="34" y="104" width="52" height="14" rx="3" fill="#c98f12"/><rect x="28" y="118" width="64" height="14" rx="3" fill="#8a5a12"/>
  <path d="M60 24 l5 10 11 1.5 -8 7.5 2 11 -10 -5.5 -10 5.5 2 -11 -8 -7.5 11 -1.5z" fill="#fff6"/><path d="M40 18 Q44 40 52 52" stroke="#fff8" stroke-width="4" fill="none"/></svg>`;

function ball9(c){ return `<svg viewBox="0 0 40 48"><rect x="15" y="0" width="10" height="7" rx="2" fill="#c9a24a"/><circle cx="20" cy="27" r="18" fill="${c}" stroke="#0002" stroke-width="1.5"/>
  <path d="M5 24 Q20 32 35 24" stroke="#fff8" stroke-width="3" fill="none"/><ellipse cx="13" cy="19" rx="5" ry="3.5" fill="#fff" opacity=".7" transform="rotate(-30 13 19)"/></svg>` }

function splash2(p){const c=document.createElement('div');c.className='cloud';c.style.left=p.x+'px';c.style.top=p.y+'px';c.style.transform='scale(.6)';room.appendChild(c);later(()=>c.remove(),1500)}
