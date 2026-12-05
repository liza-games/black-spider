
/* ---- День 21. Фонарики на ветру: зажигай фонарики, а ветер их задувает. Нужно, чтобы загорелись все сразу ---- */
SCENES.adv21=function(alive){
  room.className='room advnight';
  const pos=[[16,26],[50,20],[84,28],[30,44],[70,42],[14,62],[50,58],[86,64]];
  room.innerHTML=`<div class="snowground"></div><div class="wind21" id="r-wind"></div>${pos.map(([x,y],k)=>`<button class="lan21" data-k="${k}" style="left:${x}%;top:${y}%" aria-label="Фонарик"><i></i></button>`).join('')}`;
  const s=advSpider(.5,.86,false), L=[...room.querySelectorAll('.lan21')], wind=$('r-wind');
  let lit=0, done=false, gustT=0, gap=2600;
  const sync=()=>{ lit=L.filter(b=>b.classList.contains('on')).length; p2=lit; render2() };
  setHint('Зажигай фонарики! Ветер их задувает — нужно, чтобы горели все сразу');
  talk2(S2,'Зажжём фонарики! Только ветер сильный — не дай им погаснуть!',2600);
  room.addEventListener('click',e=>{
    const b=e.target.closest('.lan21'); if(!b||done||b.classList.contains('on')) return;
    b.classList.add('on'); restart(b,'pop'); jingle9(lit); const c=center(b); burst(c.cx,c.cy,8,3,['#ffe27a','#fff']); sync();
    if(lit===L.length) win();
  });
  // порыв ветра: проносится полоса, один-два горящих фонарика гаснут
  function gust(){
    if(!alive()||done) return;
    const on=L.filter(b=>b.classList.contains('on'));
    if(on.length>=2){ const dir=Math.random()<.5?1:-1; wind.className='wind21 go'+(dir<0?' rev':''); void wind.offsetWidth; noise(.9,800,300,.08,0,'bandpass',.7);
      const k=on.length>=5?2:1; [...on].sort(()=>Math.random()-.5).slice(0,k).forEach((b,i)=>setTimeout(()=>{ if(done) return; b.classList.remove('on'); restart(b,'shake'); sync() },300+i*200));
      if(Math.random()<.4) talk2(S2,pick(['Ой, ветер!','Скорее, зажигай!','Не гасни, фонарик!']),1100) }
    gap=Math.max(1500,gap-90); gustT=setTimeout(gust,gap+rand(-300,300));
  }
  gustT=setTimeout(gust,4200);
  async function win(){ done=true; clearTimeout(gustT); room.classList.add('lit21'); sfx.magic(); talk2(S2,'Ура! Ветер стих — все фонарики горят!',2400); await wait(1800); if(alive()) add2(0) }
};
