/* ================= пауки ================= */
const spiders=[];
function makeSpider(cls,anchor,label){
  const node=$('spiderTpl').content.firstElementChild.cloneNode(true);
  if(cls) node.classList.add(cls);
  node.querySelector('.sp').setAttribute('aria-label',label);
  stage.appendChild(node);
  const line=document.createElementNS('http://www.w3.org/2000/svg','line'); threads.appendChild(line);
  const s={wrap:node,btn:node.querySelector('.sp'),bubble:node.querySelector('.bubble'),line,
    mouth:node.querySelector('.mouth'),pl:node.querySelector('.pl'),pr:node.querySelector('.pr'),
    anchor,anchorT:anchor,x:0,y:0,state:'home',target:null,hideT:0,timer:0,init:false};
  spiders.push(s); return s;
}
function destroy(s){clearTimeout(s.timer);s.wrap.remove();s.line.remove();spiders.splice(spiders.indexOf(s),1)}
const B=makeSpider('',.5,'Чёрный паук');
const H=()=>B.wrap.offsetWidth*170/200;
function home(s){const r=rect();return{x:r.width*s.anchor,y:Math.max(H()*.35+54,r.height*.2)}}
function restart(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function say(s,html,ms=1800,force=false){
  // в сценах, где пауки быстро ездят (каток), вместо текста — облачко с бегущими точками, и только пока реально звучит голос
  if(s.dots&&!force) return;
  s.bubble.innerHTML=s.dots?'<span class="tdots"><i></i><i></i><i></i></span>':html;
  s.bubble.classList.toggle('dotty',!!s.dots);
  if(s.stageEl){ // эпизод 2: позиция из разметки
    const st=s.stageEl.getBoundingClientRect(), wr=s.wrap.getBoundingClientRect();
    s.bubble.classList.toggle('flip',wr.left+wr.width/2-st.left>st.width*.5);
  } else s.bubble.classList.toggle('flip',s.x>rect().width*.5);
  restart(s.bubble,'show');
  if(s.mouth){s.mouth.setAttribute('d','M90 96 Q100 112 110 96 Z');s.mouth.setAttribute('fill','#fff')}
  clearTimeout(s.hideT);
  s.hideT=setTimeout(()=>{s.bubble.classList.remove('show');
    if(s.mouth){s.mouth.setAttribute('d','M92 98 Q100 104 108 98');s.mouth.setAttribute('fill','none')}},ms);
}
const bold=t=>t.replace(/^([^!?…]+[!?…])/,'<b>$1</b>');
function talk(s,text,pitch,ms){if(episode!==1)return;say(s,bold(text),ms);speak(text,pitch??(s===B?.4:s.cfg.pitch),s===B?1.1:1.2,s===B?'B':s.cfg.cls,s===B?0:1)}
/* облачко не вылезает за края сцены */
function clampBubble(s,W){
  const bb=s.bubble; if(!bb.classList.contains('show')) return;
  const left=s.x-s.wrap.offsetWidth/2+bb.offsetLeft, w=bb.offsetWidth;
  let shift=0;
  if(left+w>W-6) shift=W-6-(left+w);
  if(left+shift<6) shift=6-left;
  bb.style.translate=`${shift}px 0`;
}
function spiderCenter(s){const r=s.btn.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height*.55}}

/* Фиолетовый-хвастун: иногда останавливается показать трюк и пару секунд ничего не ловит */
const TRICKS7=[
  {t:'Смотри, как я умею! Сальто!',c:'flip7',ms:1100},
  {t:'А я умею танцевать! Ля-ля-ля!',c:'dance7',ms:2200},
  {t:'Смотри! Я кручусь, как волчок!',c:'spin7',ms:1600},
  {t:'А я могу стоять на голове!',c:'head7',ms:1800},
  {t:'Смотри, какие у меня мускулы!',c:'flex7',ms:1500},
  {t:'Я прыгаю выше всех! Опа!',c:'hop7',ms:1200},
  {t:'Смотри, я невидимка! Ууу!',c:'ghost7',ms:1700},
  {t:'А я умею пускать сердечки!',c:'jump',ms:1000,hearts:true},
  {t:'Смотри, я на одной ножке!',c:'wobble7',ms:1800}
];
