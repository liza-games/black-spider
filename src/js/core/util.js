const cap=w=>w[0].toUpperCase()+w.slice(1);
const plural=(n,one,few,many)=>{if(LANG==='en') return n===1?one:many; const a=n%10,b=n%100;return a===1&&b!==11?one:a>=2&&a<=4&&(b<12||b>14)?few:many};

/* ---- сохранения (localStorage; в приватном режиме его может не быть — тогда просто не сохраняем) ----
   Все ключи начинаются с 'spider-':
     lang, music                     — язык и музыка;  sessionStorage 'spider-awake' — меню уже «проснулось»
     level                           — эпизод 1: этап
     ep2 … ep9                       — эпизоды 2–9: этап (STORIES[n].store)
     ep4-hid, ep4-best               — сказка: спрятанные звёздочки, лучший результат
     ep5-v / ep5-v-en, quiz-best-pct — книжки паучка: какая книжка и её вариант, лучший результат квиза
     skill-<op>                      — эпизод 3: уровень в сложении/вычитании/умножении
     ep6-stars, ep6-stars-run        — бассейн: звёзды за эпизод и в текущем прохождении
     ep7-bank, ep7-items, ep7-medals — олимпиада: копилка, покупки, медали
     adv-done[-test], adv-magic, adv-fake — адвент-календарь: открытые дни, волшебный режим, подменённая дата */
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:+v}catch(e){return d}};      // число
const lsStr=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};       // строка
const lsJSON=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lsSetJSON=(k,v)=>lsSet(k,JSON.stringify(v));
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};

function mix(a,b,t){t=Math.max(0,Math.min(1,t));const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);
  return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
