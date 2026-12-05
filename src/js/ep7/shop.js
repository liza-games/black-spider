/* Магазин: покупки за деньги из копилки. Кроссовки и носочки помогают в забеге, остальное — для красоты */
function shop7(alive,last){
  let bank=lsGet('spider-ep7-bank',0); const own=items7();
  room.className='room locker';
  room.innerHTML=`<div class="wall"></div><div class="floor"></div><div class="sbank" id="r-sbank"></div>
    <div class="shop7">${SHOP7.map(it=>`<button class="sitem${own.includes(it.k)?' own':''}" data-k="${it.k}"><span class="se">${it.e}</span><span class="sn">${it.n}</span><span class="sdesc">${it.d}</span><span class="spr">${own.includes(it.k)?'✓ есть':it.p+' £'}</span></button>`).join('')}</div>
    <button class="sdone" id="r-sdone">Готово ›</button>`;
  const s=rr(); S2=makeMain(); wearAll(S2,own.filter(k=>LOOK7.includes(k))); put(S2,{x:s.width*.22,y:s.height*.82});
  const md=medals7(), mt=['spr7','sling7','climb7'].map(k=>md[k]?MED7[md[k]-1]:'').join('');
  const upd=()=>{$('r-sbank').textContent=`🐷 ${bank} £`+(mt?'  '+mt:'')}; upd();
  setHint('Нажми на вещь, чтобы купить её за деньги из копилки');
  setTimeout(()=>alive()&&talk2(S2,'Магазин! Что бы мне купить?',2200),400);
  room.querySelectorAll('.sitem').forEach(b=>b.onclick=()=>{
    if(busy2) return; const it=SHOP7.find(x=>x.k===b.dataset.k);
    if(own.includes(it.k)){ talk2(S2,'Это у меня уже есть!',1400); return }
    if(bank<it.p){ restart(b,'shake'); sfx.yuck(); const need=it.p-bank;
      talk2(S2,`Не хватает ${need} ${need%10===1&&need%100!==11?'фунта':'фунтов'}! Надо ещё медалей!`,2400); return }
    bank-=it.p; lsSet('spider-ep7-bank',bank); own.push(it.k); lsSet('spider-ep7-items',JSON.stringify(own)); upd();
    b.classList.add('own'); b.querySelector('.spr').textContent='✓ есть'; sfx.magic(); restart(S2.btn,'jump');
    const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,18,5);
    if(LOOK7.includes(it.k)) S2.wrap.classList.add('w-'+it.k);
    talk2(S2,it.say,2400);
  });
  $('r-sdone').textContent=last?'На финал ›':'Дальше ›';
  $('r-sdone').onclick=async()=>{ if(busy2||$('r-sdone').disabled) return; $('r-sdone').disabled=true; sfx.click();
    talk2(S2,last?'Теперь финал!':'Вперёд, к следующему виду спорта!',1600); await wait(1500); if(alive()) enter2(l2+1) };
}
SCENES.shop7a=alive=>shop7(alive,false);
SCENES.shop7b=alive=>shop7(alive,false);
SCENES.shop7c=alive=>shop7(alive,true);
