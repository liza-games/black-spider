/* =====================================================================
   ЭПИЗОД 6 — ПАУК УЧИТСЯ ПЛАВАТЬ
   ===================================================================== */
const EP6=[
  {key:'gear',   title:'Раздевалка',            goal:3,  unit:'',       done:'Я готов плавать!'},
  {key:'run',    title:'Беги к бассейну',       goal:100,unit:'%',      done:'Вот он, бассейн!'},
  {key:'strokes',title:'Первые гребки',         goal:12, unit:'гребков',done:'Ура, я плыву!'},
  {key:'swim',   title:'Заплыв на 25 метров',   goal:25, unit:'м',      done:'Я доплыл!'},
  {key:'back',   title:'Плавание на спине',     goal:25, unit:'м',      done:'На спине плавать здорово!'},
  {key:'race',   title:'Гонка с Фиолетовым',    goal:25, unit:'м',      done:''},
  {key:'race2',  title:'Гонка с Красным',       goal:25, unit:'м',      done:''},
  {key:'medal',  title:'Награждение',           goal:1,  unit:'',       done:''}
];
STORIES[6]={n:6,levels:EP6,store:'spider-ep6',fin:['Паук научился плавать!',''],
  status(){ const f6=lsGet('spider-ep6',0), st6=lsGet('spider-ep6-stars',-1);
    return f6>=EP6.length?`Пройден ✓${st6>=0?` · ⭐ ${st6}`:''}`:f6>0?`Этап ${f6+1} из ${EP6.length}`:'Начать' }
};
const FROG=`<svg viewBox="0 0 120 120"><ellipse cx="60" cy="86" rx="40" ry="30" fill="#5cbf4f"/><ellipse cx="60" cy="92" rx="24" ry="18" fill="#c8ec9a"/>
  <circle cx="38" cy="44" r="17" fill="#5cbf4f"/><circle cx="82" cy="44" r="17" fill="#5cbf4f"/><circle cx="38" cy="42" r="11" fill="#fff"/><circle cx="82" cy="42" r="11" fill="#fff"/>
  <circle cx="40" cy="44" r="5.5" fill="#222"/><circle cx="80" cy="44" r="5.5" fill="#222"/><ellipse cx="60" cy="66" rx="34" ry="20" fill="#5cbf4f"/>
  <path d="M42 70 Q60 82 78 70" stroke="#2f7a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 26 Q60 8 84 26 L80 32 Q60 20 40 32Z" fill="#e8483c"/>
  <path d="M60 78 L60 96" stroke="#3d6fe0" stroke-width="2"/><rect x="54" y="96" width="14" height="8" rx="3" fill="#f5c03a" stroke="#c98f12" stroke-width="1.5"/></svg>`;
const GEAR={
  goggles:`<svg viewBox="0 0 60 30"><path d="M2 15 H10 M50 15 H58" stroke="#2f7de0" stroke-width="4"/><circle cx="20" cy="15" r="10" fill="#bfe6ff" stroke="#2f7de0" stroke-width="4"/><circle cx="40" cy="15" r="10" fill="#bfe6ff" stroke="#2f7de0" stroke-width="4"/></svg>`,
  cap:`<svg viewBox="0 0 60 36"><path d="M4 34 A26 26 0 0 1 56 34 Q30 26 4 34Z" fill="#2f7de0"/><path d="M12 22 Q30 12 48 22" stroke="#fff" stroke-width="3" fill="none"/></svg>`,
  arms:`<svg viewBox="0 0 60 30"><rect x="2" y="6" width="24" height="18" rx="9" fill="#f39a2e" stroke="#c96f12" stroke-width="2"/><rect x="34" y="6" width="24" height="18" rx="9" fill="#f39a2e" stroke="#c96f12" stroke-width="2"/></svg>`
};
function coachAt(x,y){
  const el=document.createElement('div'); el.className='coach'; el.innerHTML=`<div class="bubble"></div>${FROG}`;
  el.style.left=x+'px'; el.style.top=y+'px'; room.appendChild(el);
  return talkerFor(el,{pitch:1.25,rate:1.05,who:'coach',voice:1});
}
let stars6=0;

