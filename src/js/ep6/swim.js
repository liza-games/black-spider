/* 4. Заплыв: как во Flappy Bird — паук тонет, нажатие = гребок вверх */
SCENES.swim=function(alive){
  stars6=lsGet('spider-ep6-stars-run',0)||stars6;
  setHint(`Нажимай, чтобы грести вверх, и проплывай между поплавками. Сердечек ${livesFor('swim')}, 2 звёздочки — ещё сердечко`);
  const top=st=>st.H*.1, bot=st=>st.H*.9;
  arcade(alive,{
    gear:['cap','goggles','arms'], tapHint:'Нажми, чтобы плыть',
    ouch:['Ой! Буль!','Ай, поплавок!','Ух! Чуть не врезался!'],
    init(st){st.y=st.H*.5; st.nextAt=st.W*.55},
    length:st=>st.W*.36*38, speed:st=>st.W*.36,
    gap:st=>st.W*(.62+Math.random()*.3),
    spawn(st,x){
      const H=st.H, k=Math.min(1,st.dist/(st.W*.36*30));            // чем дальше, тем труднее
      const t=Math.random()<.62?'gate':pick(['ball','fish']);
      const gapH=H*(.4-.08*k), mid=H*(.28+Math.random()*.44);
      const o={x,t,mid,gapH,amp:t==='gate'&&Math.random()<.25+.45*k?H*(.06+.06*Math.random()):0,ph:Math.random()*6,sp:1+Math.random()*.8};
      st.obs.push(o);
      if(Math.random()<.7) st.obs.push({x:x+(t==='gate'?0:st.W*.3),star:true,sy:t==='gate'?mid:H*(.25+Math.random()*.5),gate:o});
    },
    tap(st){ st.push=.18; sfx.water(); S2.btn.classList.add('crawl'); clearTimeout(st.pt); st.pt=later(()=>S2.btn.classList.remove('crawl'),350) },
    physics(st,dt){
      if(!st.tapped){st.y=st.H*.5+Math.sin(st.t*2)*6; return}
      // гребок разгоняет вверх не мгновенно, а за долю секунды
      if(st.push>0){const k=Math.min(dt,st.push); st.push-=dt; st.vy=Math.max(-st.H*.62,st.vy-st.H*4.6*k)}
      st.vy=Math.min(st.vy+st.H*1.15*dt,st.H*.55); st.y+=st.vy*dt;
      const r=st.sw*.3; if(st.y<top(st)+r){st.y=top(st)+r;st.vy=Math.max(0,st.vy)} if(st.y>bot(st)-r){st.y=bot(st)-r;st.vy=Math.min(0,st.vy)}
      for(const o of st.obs){ if(o.star&&o.gate) o.sy=o.gate.cy??o.sy; }
    },
    tilt:(st,dt)=>{const want=Math.max(-20,Math.min(20,st.vy/st.H*34)); st.tl=(st.tl||0)+(want-(st.tl||0))*Math.min(1,dt*6); return st.tl},   // наклон догоняет плавно
    drawBg(g,st,L){
      const W=st.W,H=st.H,t=top(st),b=bot(st);
      const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#5bb8f0'); gr.addColorStop(1,'#2a7cc4'); g.fillStyle=gr; g.fillRect(0,0,W,H);
      g.fillStyle='#d8eef2'; g.fillRect(0,0,W,t-4);
      g.strokeStyle='#bfe6ff'; g.lineWidth=3; g.beginPath(); for(let x=0;x<=W;x+=6) g.lineTo(x,t+Math.sin(x*.06+st.t*3)*3); g.stroke();
      // дорожка на дне и плитка
      g.fillStyle='#e9f6fb'; g.fillRect(0,b,W,H-b); g.fillStyle='#1d4f8a'; g.fillRect(0,b-H*.03,W,H*.012);
      g.strokeStyle='rgb(255 255 255/.15)'; g.lineWidth=1; const ts=W*.12, off=(st.dist*.6)%ts;
      for(let x=-off;x<W;x+=ts){g.beginPath();g.moveTo(x,t);g.lineTo(x,b);g.stroke()}
      // разметка метров
      g.fillStyle='rgb(255 255 255/.55)'; g.font=`800 ${Math.round(W*.04)}px Nunito,sans-serif`; g.textAlign='center';
      for(let m=5;m<25;m+=5){const x=m/25*L-st.dist+W*.24; if(x>-40&&x<W+40){g.fillRect(x-1,t,2,b-t); g.fillText(m+' м',x,b+H*.06)}}
      const fx=L-st.dist+W*.24+W*.06; if(fx<W){g.fillStyle='#f1e7d6'; g.fillRect(fx,t-H*.06,W,b-t+H*.12); g.fillStyle='#e8483c'; g.fillRect(fx,t,8,b-t)}
    },
    drawObs(g,o,st){
      const W=st.W,H=st.H,x=o.sx,t=top(st),b=bot(st);
      if(o.t==='gate'){
        o.cy=o.mid+(o.amp?Math.sin(st.t*1.6*o.sp+o.ph)*o.amp:0); o.cy=Math.max(t+o.gapH/2+10,Math.min(b-o.gapH/2-10,o.cy));
        const gt=o.cy-o.gapH/2, gb=o.cy+o.gapH/2, w=W*.07; o.w=w; o.gt=gt; o.gb=gb;
        g.strokeStyle='#fff'; g.lineWidth=2; g.beginPath(); g.moveTo(x,t); g.lineTo(x,gt); g.stroke();
        for(let y=t+w*.5,i=0;y<gt-2;y+=w*.95,i++){g.fillStyle=i%2?'#fff':'#e8483c'; g.beginPath(); g.ellipse(x,y,w*.5,w*.45,0,0,7); g.fill()}
        const ng=g.createLinearGradient(x-w/2,0,x+w/2,0); ng.addColorStop(0,'#2fbf6a'); ng.addColorStop(.5,'#7be08f'); ng.addColorStop(1,'#2fbf6a');
        g.fillStyle=ng; g.beginPath(); g.roundRect?g.roundRect(x-w/2,gb,w,b-gb+10,w/2):g.rect(x-w/2,gb,w,b-gb+10); g.fill();
      } else if(o.t==='ball'){ o.r=W*.05; o.cy=(t+b)/2+Math.sin(st.t*1.8*o.sp+o.ph)*(b-t)*.36;
        ['#e8483c','#fff','#3d6fe0','#fff','#f5c03a','#fff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,o.cy);g.arc(x,o.cy,o.r,i*Math.PI/3+st.t,(i+1)*Math.PI/3+st.t);g.fill()})
      } else { o.x-=W*.12*(1/60); o.cy=(t+b)/2+Math.sin(st.t*2.4*o.sp+o.ph)*(b-t)*.32; const s=W*.05;
        g.fillStyle='#f08a3c'; g.beginPath(); g.ellipse(x,o.cy,s,s*.6,0,0,7); g.fill(); g.beginPath(); g.moveTo(x+s*.8,o.cy); g.lineTo(x+s*1.5,o.cy-s*.5); g.lineTo(x+s*1.5,o.cy+s*.5); g.fill();
        g.fillStyle='#fff'; g.beginPath(); g.arc(x-s*.45,o.cy-s*.15,s*.18,0,7); g.fill(); g.fillStyle='#222'; g.beginPath(); g.arc(x-s*.5,o.cy-s*.15,s*.09,0,7); g.fill(); o.r=s*.7 }
    },
    hits(o,st,sx,r,hitRect){
      if(o.t==='gate') return hitRect(sx,st.y,r*.8,o.sx-o.w/2,top(st),o.w,o.gt-top(st))||hitRect(sx,st.y,r*.8,o.sx-o.w/2,o.gb,o.w,bot(st)-o.gb);
      return Math.hypot(o.sx-sx,o.cy-st.y)<r*.85+o.r;
    },
    async finish(st){ talk2(S2,'Я доплыл до бортика! Двадцать пять метров!',2400); sfx.fanfare(); lsSet('spider-ep6-stars-run',stars6);
      await wait(1400); if(alive()) celebrate2() }
  });
};

