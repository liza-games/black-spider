/* Сердечки: сколько раз можно врезаться. После неудачной попытки в следующий раз даётся на одно больше (до пяти) */
const fails6={};
function livesFor(key){return 3+Math.min(2,fails6[key]||0)}
// Сердечки в углу. st.sc — сколько звёздочек собрано: каждая вторая даёт сердечко (всего до шести),
// а после первой следующее сердечко уже заполнено наполовину
function heartPath(g,x,y,s){g.beginPath(); g.moveTo(x,y+s*.9); g.bezierCurveTo(x-s*1.6,y-s*.2,x-s*.7,y-s*1.3,x,y-s*.45); g.bezierCurveTo(x+s*.7,y-s*1.3,x+s*1.6,y-s*.2,x,y+s*.9)}
const heartSlot=(W,i)=>({x:14+W*.032+i*W*.032*2.3,y:W*.06});
function drawHearts(g,W,lives,max,st){
  const s=W*.032, half=st&&st.sc%2===1&&lives<6, slots=Math.max(max,lives+(half?1:0));
  for(let i=0;i<slots;i++){
    const {x,y}=heartSlot(W,i), pulse=st&&st.pulse>0&&i===lives-1?1+Math.sin(st.pulse/.4*Math.PI)*.45:1, q=s*pulse;
    heartPath(g,x,y,q); g.fillStyle='rgb(255 255 255/.55)'; g.fill();
    if(i<lives){heartPath(g,x,y,q); g.fillStyle='#e8436f'; g.fill()}
    else if(i===lives&&half){ g.save(); g.beginPath(); g.rect(x-s*2,y,s*4,s*2); g.clip(); heartPath(g,x,y,s); g.fillStyle='#f39ab4'; g.fill(); g.restore() }
    heartPath(g,x,y,q); g.strokeStyle='rgb(0 0 0/.25)'; g.lineWidth=1.5; g.stroke();
  }
}
function starHeart(st,x,y){
  st.sc=(st.sc||0)+1; st.fly=st.fly||[];
  if(st.sc%2===0&&st.lives+st.fly.length<6) st.fly.push({x0:x,y0:y,k:0});
}
// сердечко летит от места звёздочки в ряд в углу и только там добавляется
function flyHearts(g,st,W,dt){
  st.pulse=Math.max(0,(st.pulse||0)-dt);
  if(!st.fly||!st.fly.length) return;
  for(const f of st.fly){
    f.k=Math.min(1,f.k+dt/.7); const t=f.k, e=1-(1-t)*(1-t), to=heartSlot(W,st.lives);
    const x=f.x0+(to.x-f.x0)*e, y=f.y0+(to.y-f.y0)*e-Math.sin(t*Math.PI)*W*.12, s=W*.032*(1.6-.6*t);
    heartPath(g,x,y,s); g.fillStyle='#e8436f'; g.fill(); g.strokeStyle='#fff'; g.lineWidth=2; g.stroke();
    if(f.k>=1&&!f.done){ f.done=true; st.lives=Math.min(6,st.lives+1); st.maxH=Math.max(st.maxH||0,st.lives); st.pulse=.4; sfx.love() }
  }
  st.fly=st.fly.filter(f=>!f.done);
}
function hitSay(t,lives){ // облачко про оставшиеся сердечки
  say(t,lives>0?`<b>Ой!</b> ${lives===1?'Осталось последнее сердечко!':`Осталось ${lives} ${plural(lives,'сердечко','сердечка','сердечек')}`}`:'<b>Ой-ой!</b>',1300)}
function failStage(st,stars0){
  // слишком много столкновений: попытка заканчивается, этап можно начать заново
  st.done=true; st.failed=true; stars6=stars0; const key=EPX[l2].key; fails6[key]=(fails6[key]||0)+1;
  S2.btn.classList.remove('crawl'); restart(S2.btn,'sad'); sfx.yuck();
  later(()=>{ if(!st.failed||S2==null) return;
    talk2(S2,`Слишком много ударов… Ничего! Начнём сначала, и сердечек будет ${livesFor(key)}!`,3000);
    setHint('Сердечки закончились. Нажми, чтобы начать этап сначала');
    const z=$('r-tz'); if(z){z.textContent='Нажми — начать сначала'; z.style.opacity=1}
    st.canRetry=true },700);
}

