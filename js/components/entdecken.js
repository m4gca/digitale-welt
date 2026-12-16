(() => {
  const {icon,asset,progress} = RL;
  const {get} = RL.ui;
  const rounds=[
    {format:'Bild',file:'skate.jpg',alt:'Eine rot getigerte Katze auf einem Skateboard in einer Halfpipe.',question:'Ist das eine echte Aufnahme oder hat eine KI das Bild erzeugt?',ai:true,
      why:'Vergrößere das Bild und schau auf die Pfoten am Brett. Der Kontakt wirkt glaubwürdig. Wir kennen die Herkunft, weil wir das Bild für das Quiz mit KI erstellt haben.',
      proof:'Die Bildidee',detail:'„Eine getigerte Katze auf einem Skateboard in einem sonnigen Skatepark. Tiefe Kameraposition, Palmen im Hintergrund.“'},
    {format:'Text',text:'„Sie haben die Augen zu, ganz zu,\nund obendrüber da schneit es, hu!“',question:'Hat ein Mensch diese Zeilen gedichtet oder eine KI?',ai:false,
      why:'Christian Morgenstern schrieb diese Zeilen. Du findest sie im Gedicht „Die drei Spatzen“, abgedruckt 1921. Der Scan der Buchseite belegt die Herkunft.',
      proof:'Original nachlesen',url:'https://de.wikisource.org/wiki/Die_drei_Spatzen'},
    {format:'Ton',sound:true,question:'Hörst du echte Messdaten oder hat eine KI diese Töne erfunden?',ai:false,
      why:'Das Zwitschern stammt von Messungen im All. Forschende haben elektromagnetische Wellen für uns hörbar gemacht. Im Originalbeitrag kannst du die Töne vergleichen.',
      proof:'Zur Aufnahme der NASA und der University of Iowa',url:'https://www.nasa.gov/missions/mms/nasa-listens-in-as-electrons-whistle-while-they-work/'},
    {format:'Text',text:'„Die Bahn ist weg. Auf der Bank liegt noch ein einzelner Handschuh. Ich setze mich daneben, als würden wir beide auf jemanden warten.“',question:'Hat eine Person diese kleine Szene geschrieben oder eine KI?',ai:true,
      why:'Ein Sprachmodell hat die Szene für dieses Quiz geschrieben. Auch ein erfundenes Detail kann persönlich klingen. Für einen Beleg brauchst du die Entstehungsgeschichte.',
      proof:'Ein möglicher Schreibauftrag',detail:'„Schreibe eine kurze Szene am Bahnsteig. Etwas Verlorenes soll sich wie ein zweiter Fahrgast anfühlen.“'},
    {format:'Bild',file:'erde.jpg',alt:'Die Erde über dem grauen Horizont des Mondes im schwarzen All.',question:'Eine echte Aufnahme aus dem All oder ein Bild aus einem Generator?',ai:false,
      why:'William Anders fotografierte die Erde am 24. Dezember 1968 aus Apollo 8. Das NASA-Archiv nennt die Mission und das Aufnahmedatum.',
      proof:'„Earthrise“ im NASA-Archiv',url:'https://www.nasa.gov/mission/apollo-8/'}
  ];
  function quiz() {
    const root=get('quiz');
    const credits=['KI-Bild für dieses Quiz','Christian Morgenstern · 1921','NASA und University of Iowa','Text aus einem KI-Chat','William Anders · NASA · 1968'];
    let index=0, results=[];
    function show(answer) {
      root.querySelector('audio')?.pause();
      const item=rounds[index];
      const resolved=answer!==undefined;
      const correct=answer===item.ai;
      const picture=item.file?`<img src="${asset(item.file)}" alt="${item.alt}"><button type="button" class="enlarge" aria-label="Bild vergrößern">${icon('expand')}</button>`
        :item.sound?`<div class="quiz-audio">${icon('headphones')}<div class="soundlines" aria-hidden="true">${Array.from({length:44},(_,i)=>`<i style="height:${12+Math.abs(Math.sin(i*2.7)*Math.sin(i*.22))*86}%"></i>`).join('')}</div><audio controls preload="metadata" src="${asset('chorus.mp3')}"></audio><small>Helle, zwitschernde Töne in kurzen Wellen</small></div>`
        :`<blockquote>${item.text}</blockquote>`;
      const proof=item.url?`<a target="_blank" rel="noopener noreferrer" href="${item.url}">${item.proof}</a>`:`<details><summary>${item.proof}</summary><p>${item.detail}</p></details>`;
      root.className='quiz'+(resolved?' resolved':'');
      root.innerHTML=`<div class="quiz-copy">
        <div class="round-info"><span>${icon('bolt')} Einstiegsquiz</span><span>Runde ${index+1} von 5</span></div>
        <h1 tabindex="-1">${resolved?(item.ai?'Von KI erzeugt':'Das ist echt!'):'Echt oder <em>KI?</em>'}</h1>
        ${resolved?`<p class="verdict">${correct?'Richtig getippt!':'Diesmal lagst du daneben.'}</p><p>${item.why}</p><div class="proof-link">${proof}</div><button id="next-round">${index===4?'Ergebnis ansehen':'Nächste Runde'} ${icon('right')}</button>`:
        `<p>${item.question}</p><div class="quiz-actions"><button data-guess-ai="no">${icon(item.file?'camera':item.sound?'headphones':'pen')} Echt</button><button data-guess-ai="yes">${icon('magic')} KI-generiert</button></div>`}
        <div class="quiz-dots" aria-hidden="true">${rounds.map((_,i)=>`<i class="${i===index?'active':i<index?'passed':''}"></i>`).join('')}</div>
        </div><div class="quiz-media ${item.sound?'audio-round':item.text?'poem':''}">${picture}${resolved?`<span class="media-credit">${icon(item.ai?'magic':'book')}${credits[index]}</span>`:''}</div>`;
      const audio=root.querySelector('audio');
      if(audio){
        const bars=[...root.querySelectorAll('.soundlines i')];
        audio.ontimeupdate=()=>{
          const until=audio.currentTime/audio.duration*bars.length;
          bars.forEach((bar,i)=>bar.classList.toggle('heard',i<until));
        };
      }
      function focusHeading() {root.querySelector('h1').focus({preventScroll:true});}
      root.querySelectorAll('[data-guess-ai]').forEach(button=>button.onclick=()=>{
        const guess=button.dataset.guessAi==='yes';
        results.push(guess===item.ai);
        if (index===4) progress.finish('quiz');
        show(guess);focusHeading();
      });
      if(item.file)root.querySelector('.enlarge').onclick=()=>{
        const dialog=get('zoom');
        dialog.querySelector('img').src=asset(item.file);
        dialog.querySelector('img').alt=item.alt;
        dialog.showModal();
      };
      if(resolved)get('next-round').onclick=()=>{
        if (index<4) {index++;show();focusHeading();if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});return;}
        root.className='quiz summary';
        root.innerHTML=`<div class="quiz-copy"><div class="round-info"><span>${icon('trophy')} Medien-Detektiv</span></div><h1 tabindex="-1">${results.filter(Boolean).length} von 5 richtig</h1>
        <p>Der erste Eindruck kann täuschen. Frag dich beim nächsten Post, woher die Aufnahme kommt und wer sie zuerst veröffentlicht hat.</p>
        <div class="quiz-actions"><button id="replay">${icon('rewind')} Noch mal</button><a class="button" href="#fakten">Quellen prüfen</a></div></div>
        <ol class="round-summary">${rounds.map((r,i)=>`<li><span>${i+1} · ${r.format}</span><b>${r.ai?'KI-generiert':'Echt'}</b><span>${results[i]?'Richtig':'Daneben'}</span></li>`).join('')}</ol>`;
        get('replay').onclick=()=>{index=0;results=[];show();focusHeading();};
        focusHeading();
      };
    }
    show();
    return ()=>{root.querySelector('audio')?.pause();get('zoom').close();};
  }

  function cards() {
    return `<div class="lab-grid">${RL.labs.map(l=>`<a class="lab-card" href="#${l.id}"><div class="lab-art"><img alt="" src="${asset(l.art+'.jpg')}"></div><div class="lab-caption"><div><h3>${l.title}</h3><span>${l.line}</span><small class="also">+ ${RL.extraInfo[l.id][1]}</small></div>${icon('right')}</div><span class="complete-flag" data-completed="${l.id}" hidden>${icon('check')} Geschafft</span></a>`).join('')}</div>`;
  }
  function directory() {
    return `<div class="chapter-grid">${RL.topics.map((topic,i)=>{
      const count=progress.topicCount(topic);
      return `<a class="chapter-tile tint-${i%5}" href="#${topic.id}">${RL.station.art(topic.id)}<div><h3>${topic.label}</h3><p>${RL.stations[topic.id][1]}</p><span class="tile-count">${count} von ${topic.entries.length} Aufgaben</span><div class="meter"><i style="width:${count/topic.entries.length*100}%"></i></div></div>${icon('right')}</a>`;
    }).join('')}</div>`;
  }
  function home() {
    return `<div class="hub"><section id="quiz" aria-label="Einstiegsquiz"></section>
      <section class="hub-section"><div class="section-title"><h2>Direkt ausprobieren</h2><a href="#experimente">Alle Experimente ${icon('right')}</a></div>${cards()}</section>
      <a class="atelier-link" href="#auftraege"><img loading="lazy" src="${asset('atelier.png')}" alt="Studio mit Kamera, Greifarm, Monitor, Mischpult und kleinem Transportroboter"><div><small>Interaktives Suchbild · 5 Aufträge</small><h2>Spätschicht im Studio</h2><p>Die Kiste steckt fest und der Ton knackt. Finde die passenden Geräte und bring die Aufnahme wieder in Gang.</p><strong>Ins Studio →</strong></div></a>
      <section class="hub-section"><div class="section-title"><h2>Deine Themen</h2><a href="#themen">Alle Themen ${icon('right')}</a></div>${directory()}</section></div>`;
  }
  function badges() {
    const awards=progress.awards();
    return `<div class="hub"><h1>Dein Fortschritt</h1><div class="progress-box"><b data-count></b> Aufgaben & Experimente<div class="meter"><i data-total-bar></i></div></div>
      ${RL.station.directory(true)}
      ${RL.extraProgress()}
      ${RL.saveChoice()}
      <h2>Deine Abzeichen · ${awards.filter(a=>a.earned).length} von ${awards.length}</h2><div class="award-grid">${awards.map((a,i)=>`<a href="#${a.href}" class="award tint-${i%5} ${a.earned?'earned':''}"><span class="tile-icon">${icon(a.icon)}</span><b>${a.title}</b><span>${a.goal}</span><small>${icon(a.earned?'check':'lock')} ${a.earned?'Verdient':'Noch offen'}</small></a>`).join('')}</div></div>`;
  }
  function chapterIntro(topic) {
    const [image,,prompt,options]=RL.chapters[topic.id];
    const labs=RL.labs.filter(l=>l.topic===topic.id);
    return `<section class="mini-case tint-${RL.topics.indexOf(topic)%5}"><span class="tile-icon">${icon(image)}</span><div><h2>${prompt}</h2><div class="actions">${options.map((choice,i)=>`<button class="secondary" data-chapter-answer="${i}">${choice}</button>`).join('')}</div><p class="feedback" role="status" id="mini-answer"></p></div></section>
      ${labs.map(lab=>`<a class="lab-link" href="#${lab.id}">${icon(lab.icon)} ${lab.title} öffnen ${icon('right')}</a>`).join('')}`;
  }
  function bindChapter(topic) {
    const [,,,,correct,why]=RL.chapters[topic.id];
    const choices=document.querySelectorAll('[data-chapter-answer]');
    choices.forEach(button=>button.onclick=()=>{
      choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      get('mini-answer').textContent=(+button.dataset.chapterAnswer===correct?'Genau. ':'Überleg noch einmal. ')+why;
    });
  }
  RL.hub = {home,quiz,cards,directory,badges,chapterIntro,bindChapter};
})();
