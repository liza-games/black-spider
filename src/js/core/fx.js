/* ================= конфетти ================= */
const fx=$('fx'), ctx=fx.getContext('2d'); let parts=[];
const CONF=['#d8432f','#7a3cc9','#e8a816','#4fae5a','#3d8fe0','#ff7ab0'];
function burst(x,y,n=60,power=9,cols){
  for(let i=0;i<n;i++){const a=rand(0,TAU),p=rand(power*.3,power);
    parts.push({x,y,vx:Math.cos(a)*p,vy:Math.sin(a)*p-power*.5,r:rand(0,TAU),vr:rand(-.3,.3),w:rand(6,11)*(cols?.6:1),h:rand(4,7)*(cols?.6:1),c:pick(cols||CONF),life:cols?rand(25,45):rand(60,110)})}
  fxDirty=true;
}
// кольцо-«вспышка» на месте поимки и лёгкая тряска сцены при ударе
function ringFx(x,y,col){ const d=document.createElement('div'); d.className='ringfx'; d.style.left=x+'px'; d.style.top=y+'px'; if(col) d.style.borderColor=col; document.body.appendChild(d); setTimeout(()=>d.remove(),500) }
function jolt(el){ el=el||document.querySelector('.stage:not([hidden])')||document.body; restart(el,'jolt') }
const CRUMBS={fly:['#3d4048','#9fb8cc'],ladybug:['#e23b2e','#141412'],mosquito:['#7a5a3c','#cfd8e0'],butterfly:['#f39a2e','#e85d9a','#ffd23a'],bluebug:['#2f6fe0','#8fb3ff'],wasp:['#ffd23a','#141412'],stinkbug:['#8fc45a','#5f8f2e']};
let fxDirty=true;
function drawFx(){
  if(!parts.length&&!fxDirty) return; fxDirty=parts.length>0;
  const dpr=Math.min(2,devicePixelRatio||1);
  if(fx.width!==innerWidth*dpr||fx.height!==innerHeight*dpr){fx.width=innerWidth*dpr;fx.height=innerHeight*dpr}
  ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,innerWidth,innerHeight);
  parts=parts.filter(p=>p.life-->0);
  for(const p of parts){p.vy+=p.g??.25;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.globalAlpha=Math.min(1,p.life/30);
    ctx.fillStyle=p.c;
    if(p.heart){const s=p.w/20;ctx.beginPath();ctx.moveTo(0,6*s);ctx.bezierCurveTo(-14*s,-4*s,-6*s,-14*s,0,-6*s);
      ctx.bezierCurveTo(6*s,-14*s,14*s,-4*s,0,6*s);ctx.fill()}
    else ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
    ctx.restore()}
}
function hearts(x,y,n=16){
  for(let i=0;i<n;i++) parts.push({x,y,vx:rand(-2.5,2.5),vy:rand(-4,-1.5),g:-.03,r:rand(-.3,.3),vr:rand(-.02,.02),
    w:rand(16,26),h:0,c:pick(['#ff5a8a','#ff86b0','#e8436f']),life:rand(70,110),heart:true});
}
function banner(text){const b=$('banner');b.textContent=text;b.classList.remove('show');void b.offsetWidth;b.classList.add('show')}
// этап пройден: салют вокруг паука и по бокам, фанфары и «Молодец!» (общее для всех эпизодов)
function cheer(x,y){
  burst(x,y,70,10);
  setTimeout(()=>{burst(innerWidth*.2,innerHeight*.35,40,8);burst(innerWidth*.8,innerHeight*.35,40,8)},250);
  sfx.fanfare(); banner(pick(['Отлично!','Супер!','Молодец!','Класс!','Ура!']));
}
