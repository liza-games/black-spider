
/* ---- День 15. Морозные узоры: окно замёрзло — потри пальцем и посмотри, что там ---- */
SCENES.adv15=function(alive){
  room.className='room advkitchen';
  room.innerHTML=`<div class="win15"><div class="view15" id="r-view"></div><canvas id="r-frost" width="240" height="300"></canvas></div>`;
  advSpider(.14,.84,false);
  const VIEWS=[{h:'<span style="left:22%;top:18%;font-size:2.4em">🌙</span><span style="left:62%;top:40%;font-size:2.6em">🛷</span><span style="left:40%;top:44%;font-size:2em">🦌</span><span style="left:20%;top:48%;font-size:2em">🦌</span>',bg:'linear-gradient(#1d2b55,#3d5a8c)',say:'Ой! Это олени мчат сани по небу!'},
    {h:'<span style="left:30%;top:58%;font-size:3.4em">⛄</span><span style="left:70%;top:72%;font-size:2em">🐇</span><span style="left:72%;top:22%;font-size:2em">☀️</span>',bg:'linear-gradient(#bfe3f5,#fff 70%)',say:'Там снеговик и зайчик!'},
    {h:'<span style="left:72%;top:50%;font-size:3.6em">🎄</span><span style="left:22%;top:66%;font-size:2em">🎁</span><span style="left:34%;top:78%;font-size:1.7em">🎁</span><span style="left:30%;top:18%;font-size:1.4em">✨</span><span style="left:72%;top:20%;font-size:1.4em">⭐</span>',bg:'linear-gradient(#22335c,#4a3d7c)',say:'Там большая ёлка с подарками!'}];
  const cv=$('r-frost'), g=cv.getContext('2d',{willReadFrequently:true}), view=$('r-view');
  let w=0, cleared=false, last=null, cnt=0;
  function frost(){
    // сначала мгновенно замораживаем стекло, и только потом меняем картинку за ним — чтобы её не было видно заранее
    const V=VIEWS[w]; cleared=false; cv.style.transition='none'; cv.style.opacity=1;
    g.globalCompositeOperation='source-over'; g.fillStyle='#e9f4fb'; g.fillRect(0,0,240,300);
    g.strokeStyle='#ffffff'; g.lineWidth=2;
    for(let k=0;k<26;k++){ const x=rand(0,240), y=rand(0,300), L=rand(14,40); for(let a=0;a<6;a++){ const an=a*Math.PI/3; g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(an)*L,y+Math.sin(an)*L); g.stroke();
      g.beginPath(); g.moveTo(x+Math.cos(an)*L*.55,y+Math.sin(an)*L*.55); g.lineTo(x+Math.cos(an+.5)*L*.8,y+Math.sin(an+.5)*L*.8); g.stroke() } }
    g.globalCompositeOperation='destination-out';
    void cv.offsetWidth; view.innerHTML=V.h; view.style.background=V.bg; requestAnimationFrame(()=>{ cv.style.transition='' });
  }
  const toC=e=>{ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*240,y:(e.clientY-r.top)/r.height*300} };
  function rub(e){ const q=toC(e); g.lineCap='round'; g.lineWidth=34; g.beginPath(); g.moveTo((last||q).x,(last||q).y); g.lineTo(q.x,q.y); g.stroke(); last=q;
    if(Math.random()<.3) noise(.06,4000,2500,.02,0,'highpass',.8);
    if(++cnt%8===0) check() }
  function check(){ if(cleared) return; const d=g.getImageData(0,0,240,300).data; let c=0; for(let k=3;k<d.length;k+=64) if(d[k]<40) c++;
    if(c/(d.length/64)>.6) done() }
  async function done(){ cleared=true; cv.style.opacity=0; sfx.magic(); talk2(S2,VIEWS[w].say,2000); add2(1,false);
    await wait(2600); if(!alive()) return; if(++w<VIEWS.length) frost(); else add2(0) }
  handlers2={down(e){ last=null; if(!cleared) rub(e) }, move(e){ if(!cleared&&(e.buttons&1)) rub(e) }, up(){ last=null }};
  setHint('Три пальцем по замёрзшему окну');
  talk2(S2,'Окошко замёрзло! Потри — что там за окном?',2400);
  frost();
};
