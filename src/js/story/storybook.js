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
// opts.hid — спрятанные звёздочки {pos,found} (+ opts.saveHid()), opts.minis — {страница: мини-игра} и opts.games — сами мини-игры
function taleScene(alive,from,count,book,opts={}){
  room.className='room bedroom';
  room.innerHTML=BED_ROOM+`<button class="storybook" id="r-sb" aria-label="Книжка со сказкой. Нажми, чтобы перевернуть страницу"><div class="pgin" id="r-pg" aria-live="polite"></div></button>`;
  const sb=$('r-sb'); let idx=0, lock=true, miniDone=true, miniStop=null;
  const HID=opts.hid, hidOn=!!HID;
  const render=i=>{const gi=from+i, P=book[gi];
    const hid=hidOn&&!HID.found.includes(gi)?`<g class="hid" data-p="${gi}"><circle cx="${HID.pos[gi][0]}" cy="${HID.pos[gi][1]}" r="7" fill="transparent"/><path transform="translate(${HID.pos[gi][0]} ${HID.pos[gi][1]})" d="M0 -4 L1.1 -1.1 L4 0 L1.1 1.1 L0 4 L-1.1 1.1 L-4 0 L-1.1 -1.1Z" fill="#fff8c0"/></g>`:'';
    const svg=T.wrap(P.p()).replace('</svg>',hid+'</svg>');
    const found=hidOn?`<span class="hidc">⭐ ${HID.found.length} / ${book.length}</span>`:'';
    $('r-pg').innerHTML=`<div class="pic">${svg}<div class="mini" id="r-mini" hidden></div></div><div class="tx">${P.t}</div><div class="pn"><span class="nx">${i<count-1?'Дальше ›':'Конец главы ›'}</span>${found}<span>${gi+1} / ${book.length}</span></div>`;
    if(miniStop){miniStop();miniStop=null}
    miniDone=true;
    if(opts.minis&&opts.minis[gi]){ miniDone=false; $('r-pg').querySelector('.nx').classList.add('off');
      setTimeout(()=>{ if(alive()&&idx===i) miniStop=opts.games[opts.minis[gi]]($('r-mini'),()=>{ miniDone=true; const nx=$('r-pg').querySelector('.nx'); if(nx) nx.classList.remove('off') }) },2600) }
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
    HID.found.push(gi); opts.saveHid?.();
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
