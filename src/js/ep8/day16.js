
/* ---- День 16. Письмо Санте: выбери три желания, запечатай и отправь ---- */
SCENES.adv16=function(alive){
  // письмо пишется по шагам: приветствие → спросить, как дела → три подарка → пожелание → подпись → отправить
  room.className='room advkitchen';
  const W={'🧸':'Мишка!','🚂':'Паровозик!','🎨':'Краски!','🛷':'Санки!','📚':'Книжка!','⚽':'Мячик!'};
  room.innerHTML=`<div class="letter16" id="r-letter"><p class="ln16 big" id="r-l0"></p><p class="ln16" id="r-l1"></p>
      <span class="want16">Я хочу:</span><div class="slots16"><i></i><i></i><i></i></div><p class="ln16" id="r-l3"></p><p class="ln16 sign" id="r-l4"></p></div>
    <div class="pick16" id="r-pick"></div>`;
  advSpider(.9,.2,true);
  const say2v=t=>{ speak(t,S2.pitch,S2.rate,S2.who,S2.voice); restart(S2.btn,'jump') };
  const pick=$('r-pick'), letter=$('r-letter'), slots=room.querySelectorAll('.slots16 i');
  // печатаем строку по буквам
  async function type(el,t){ el.classList.add('on'); for(let k=1;k<=t.length;k++){ if(!alive()) return; el.textContent=t.slice(0,k); if(k%2) tone(1800+Math.random()*400,.02,'square',0,.008); await wait(32) } }
  // на низких экранах письмо чуть уменьшается, чтобы кнопки выбора его не закрывали
  function fit(){ letter.style.scale=''; const lb=letter.getBoundingClientRect(), pt=pick.getBoundingClientRect(); if(!pick.children.length) return;
    const k=Math.min(1,(pt.top-8-lb.top)/lb.height); if(k<1){ letter.style.transformOrigin='0 0'; letter.style.scale=Math.max(.62,k) } }
  function choose(opts){ return new Promise(res=>{ pick.className='pick16 txt'; pick.innerHTML=opts.map(o=>`<button>${o}</button>`).join(''); restart(pick,'pop'); fit();
    pick.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; pick.onclick=null; pick.innerHTML=''; sfx.page(); res(b.textContent) } }) }
  (async()=>{
    say2v('Напишем письмо Санте! Как начнём?'); setHint('Выбери, как начать письмо');
    let t=await choose(['Здравствуй, Санта!','Привет, Санта!','Дорогой Санта!']); if(!alive()) return;
    speak(t,S2.pitch,S2.rate,S2.who,S2.voice); await type($('r-l0'),t); add2(1,false); await wait(500); if(!alive()) return;
    say2v('Спросим, как у него дела!'); setHint('Выбери вопрос Санте');
    t=await choose(['Как у тебя дела?','Как поживают твои олени?','Тебе не холодно на севере?']); if(!alive()) return;
    speak(t,S2.pitch,S2.rate,S2.who,S2.voice); await type($('r-l1'),t); add2(1,false); await wait(500); if(!alive()) return;
    // подарки
    say2v('Что попросим в подарок? Выбери три!'); setHint('Выбери три подарка');
    letter.classList.add('gifts');
    await new Promise(res=>{ let n=0; pick.className='pick16 emo'; pick.innerHTML=Object.keys(W).map(k=>`<button>${k}</button>`).join(''); restart(pick,'pop'); fit();
      pick.onclick=e=>{ const b=e.target.closest('button'); if(!b||b.disabled||n>=3) return; b.disabled=true;
        const em=b.textContent, sl=slots[n++]; sl.textContent=em; restart(sl,'stamp'); sfx.page(); speak(W[em],S2.pitch,S2.rate,S2.who,S2.voice); add2(1,false);
        if(n===3){ pick.onclick=null; setTimeout(()=>{ pick.innerHTML=''; res() },600) } } });
    if(!alive()) return; await wait(400);
    say2v('А теперь пожелаем что-нибудь Санте!'); setHint('Выбери пожелание');
    t=await choose(['Желаю тебе тёплых варежек!','Счастливого Рождества!','Пусть олени не устают!']); if(!alive()) return;
    speak(t,S2.pitch,S2.rate,S2.who,S2.voice); await type($('r-l3'),t); add2(1,false); await wait(500); if(!alive()) return;
    say2v('Осталось подписаться!'); setHint('Нажми «Подписать»');
    await choose(['Подписать 🐾']); if(!alive()) return;
    await type($('r-l4'),'Твой Чёрный паук 🐾'); restart($('r-l4'),'stamp'); noise(.08,900,400,.08); add2(1,false); await wait(900); if(!alive()) return;
    // складываем и отправляем
    letter.style.scale=''; letter.classList.add('fold'); sfx.page(); await wait(700); if(!alive()) return;
    letter.innerHTML='<span class="env16">✉️</span>'; letter.classList.remove('fold','gifts'); letter.classList.add('env'); setHint('Нажми на конверт — отправим письмо!'); talk2(S2,'Готово! Отправляем!',1400);
    letter.addEventListener('click',async ()=>{ if(letter.classList.contains('fly')) return; letter.classList.add('fly'); sfx.whoosh();
      await wait(1200); if(!alive()) return; talk2(S2,'Полетело к Санте!',1600); add2(1) },{once:true});
  })();
};
