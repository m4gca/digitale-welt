(() => {
  const {asset,icon,progress}=RL;
  const type=item=>item.file?'Bild':item.sound?'Ton':'Text';
  const label=ai=>ai?'KI-generiert':'Echt';
  const formatTitle={Bild:'Bilder',Ton:'Hörbeispiele',Text:'Texte'};
  // Keep the current round while navigating in this tab. The cookie only records completion.
  let deck=RL.quizItems.slice(), answers=[], index=0, review=false;
  function restart(){
    deck=RL.quizItems.slice();
    for(let i=deck.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [deck[i],deck[j]]=[deck[j],deck[i]];
    }
    answers=[];index=0;review=false;
  }
  function evidence(item){
    const ref=RL.sources.find(s=>s.id===item.source);
    return ref?`<a target="_blank" rel="noopener noreferrer" href="${ref.url}">${item.proof} ↗</a>`:`<details><summary>${item.proof}</summary><p>${item.detail}</p></details>`;
  }
  function media(item){
    if(item.file)return `<img fetchpriority="high" src="${asset(item.file)}" alt="${item.alt}"><button type="button" class="enlarge" aria-label="Bild vergrößern">${icon('expand')}</button>`;
    if(item.sound)return `<div class="quiz-audio">${icon('headphones')}<div class="soundlines" aria-hidden="true">${Array.from({length:44},(_,i)=>`<i style="height:${12+Math.abs(Math.sin(i*2.7)*Math.sin(i*.22))*86}%"></i>`).join('')}</div>
      <audio controls preload="metadata" aria-label="Hörbeispiel" src="${asset(item.sound)}"></audio><small>${item.alt}</small></div>`;
    return `<blockquote>${item.text}</blockquote>`;
  }
  function listen(root,item){
    const audio=root.querySelector('audio');
    if(audio){
      const bars=[...root.querySelectorAll('.soundlines i')];
      audio.ontimeupdate=()=>bars.forEach((bar,i)=>bar.classList.toggle('heard',i<audio.currentTime/audio.duration*bars.length));
    }
    if(item.file)root.querySelector('.enlarge').onclick=()=>{
      const dialog=document.getElementById('zoom'), image=dialog.querySelector('img');
      image.src=asset(item.file);image.alt=item.alt;
      dialog.showModal();
    };
  }
  RL.quiz=()=>{
    const root=document.getElementById('quiz');
    const hit=i=>answers[i]===deck[i].ai;
    const stop=()=>root.querySelector('audio')?.pause();
    function focus(){
      root.querySelector('h1').focus({preventScroll:true});
      if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start',behavior:RL.gentle()});
    }
    function summary(){
      stop();
      review=false;index=deck.length;
      document.getElementById('reward').hidden=true;
      const score=deck.filter((_,i)=>hit(i)).length;
      const stats=Object.keys(formatTitle).map(kind=>{
        const count=deck.filter(r=>type(r)===kind).length;
        const right=deck.filter((r,i)=>type(r)===kind&&hit(i)).length;
        return `<div><span>${formatTitle[kind]}</span><b>${right} / ${count}</b><div class="meter"><i style="width:${right/count*100}%"></i></div></div>`;
      }).join('');
      root.className='quiz summary';
      root.innerHTML=`<div class="quiz-copy"><div class="round-info"><span>${icon('trophy')} Medien-Detektiv</span></div><h1 tabindex="-1">${score} von ${deck.length} richtig</h1>
        <div class="quiz-stats">${stats}</div>
        <p>${score===deck.length?'Alles richtig!':'Wo hat dich dein erster Eindruck getäuscht?'} Wähle eine Nummer, um deinen Tipp mit der Quelle zu vergleichen.</p>
        <div class="quiz-actions"><button id="replay">${icon('rewind')} Neu mischen</button><a class="button" href="#fakten">Quellen prüfen</a></div></div>
        <div class="quiz-history"><h2>Deine Runden</h2><div class="quiz-grid">${deck.map((r,i)=>`<button data-review="${i}" class="${hit(i)?'hit':'miss'}" aria-label="Runde ${i+1}, ${r.name}, ${hit(i)?'richtig':'daneben'}"><span>${i+1}</span>${icon(hit(i)?'check':'close')}</button>`).join('')}</div><small>✓ Richtig &nbsp; × Daneben</small></div>`;
      root.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{index=+b.dataset.review;review=true;show();focus();});
      root.querySelector('#replay').onclick=()=>{restart();show();focus();};
    }
    function show(){
      stop();
      if(index===deck.length)return summary();
      const item=deck[index],resolved=index<answers.length,last=index===deck.length-1;
      const title=resolved?(item.ai?'Von KI erzeugt':'Das ist echt!'):'Echt oder <em>KI?</em>';
      const text=review?'Zur Auswertung':last?'Ergebnis ansehen':'Nächste Runde';
      root.className='quiz'+(resolved?' resolved':'');
      root.innerHTML=`<div class="quiz-copy">
        <div class="round-info"><span>${icon('bolt')} Einstiegsquiz</span><span>Runde ${index+1} von ${deck.length}</span></div>
        <h1 tabindex="-1">${title}</h1>
        ${resolved?`${review?'<p>'+item.question+'</p>':''}<p class="verdict" data-result="${hit(index)?'right':'wrong'}">${icon(hit(index)?'check':'close')} ${hit(index)?'Richtig getippt!':'Diesmal lagst du daneben.'} <span>Dein Tipp · ${label(answers[index])}</span></p><p>${item.why}</p><div class="proof-link">${evidence(item)}</div><button id="next-round">${text} ${icon('right')}</button>`:
        `<p>${item.question}</p><div class="quiz-actions"><button data-guess-ai="no">${icon(item.file?'camera':item.sound?'headphones':'pen')} Echt</button><button data-guess-ai="yes">${icon('magic')} KI-generiert</button></div>`}
        <div class="quiz-dots" aria-hidden="true">${deck.map((_,i)=>`<i class="${i===index?'active ':''}${i<answers.length?(hit(i)?'hit':'miss'):''}"></i>`).join('')}</div>
        </div><div class="quiz-media ${item.sound?'audio-round':item.text?'poem':item.fit?'uncropped':''}">${media(item)}${resolved?`<span class="media-credit">${icon(item.ai?'magic':'book')}${item.credit}</span>`:''}</div>`;
      listen(root,item);
      root.querySelectorAll('[data-guess-ai]').forEach(button=>button.onclick=()=>{
        if(answers.length!==index)return;
        answers.push(button.dataset.guessAi==='yes');
        if(last)progress.finish('quiz');
        show();focus();
      });
      if(resolved)root.querySelector('#next-round').onclick=()=>{
        if(review)summary();else {index++;show();}
        focus();
      };
    }
    show();
    return ()=>{stop();document.getElementById('zoom').close();};
  };
})();
