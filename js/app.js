(() => {
  const { get } = RL.ui;
  const main = get('main');
  const topics = RL.topics;
  const siteName = 'Digitale Welt';
  const entries = topics.flatMap(topic => topic.entries.map(entry => ({...entry, topic})));
  const aliases = {bild:'bilder/bildpaar',editing:'bearbeiten/maske',musik:'ton/melodie',muster:'online/kasse',transfer:'auftraege/jugendhaus'};
  let dispose = () => {};

  function savedCount() {
    const count = RL.saved.items.length;
    get('saved-count').textContent = count ? ' · '+count : '';
  }
  get('trophy').innerHTML=RL.icon('trophy');
  function navigation(current) {
    document.querySelectorAll('.major a').forEach(link=>{
      if (link.hash==='#'+current) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    RL.progress.update();
  }
  function entryLink(topic, entry) {
    return '#'+topic.id+'/'+entry.id;
  }
  function topicRows(topic) {
    const nextIdx = topic.entries.findIndex(entry => !RL.progress.has(topic.id+'/'+entry.id));
    return '<ul class="topic-rows">'+topic.entries.map((entry,i)=>{
      const done = RL.progress.has(topic.id+'/'+entry.id);
      const isNext = i === nextIdx;
      return '<li class="'+(isNext?'is-next':done?'is-done':'')+'"><a href="'+entryLink(topic,entry)+'"><span class="row-num" aria-hidden="true">'+(done?'✓':i+1)+'</span><span><strong>'+entry.title+'</strong><span>'+entry.description+'</span></span><small class="'+(isNext?'next-pill':done?'done-pill':'')+'">'+(done?'✓ Erledigt':isNext?'Als Nächstes':entry.kind)+'</small><span aria-hidden="true">→</span></a></li>';
    }).join('')+'</ul>';
  }
  function allTopics() {
    return '<div class="hub"><h1>Alle Themen</h1>'+RL.hub.directory('h2')+'</div>';
  }
  function experiments() {
    return '<div class="hub"><h1>Experimente</h1>'+RL.hub.cards('h2')+RL.station.directory()+'<a class="challenge-link" href="#start">'+RL.icon('bolt')+' Echt oder KI? · Zum Einstiegsquiz</a></div>';
  }
  function stepLink(item, direction, unit, compact = false) {
    const arrow = direction === 'prev' ? '←' : '→';
    const caption = compact ? (direction === 'prev' ? 'Vorige Aufgabe' : 'Nächste Aufgabe') : (direction === 'prev' ? 'Zurück' : 'Weiter');
    if (!item) return '<span class="step-empty" aria-hidden="true"></span>';
    return '<a class="step-link '+direction+'" rel="'+direction+'" href="'+item.href+'"><span aria-hidden="true" class="step-arrow">'+arrow+'</span><span class="step-text">'+
      (compact ? '<span aria-hidden="true">'+caption+'</span><span class="sr-only">'+caption+' · '+item.title+'</span>'
        : '<small>'+caption+'</small><strong>'+item.title+'</strong>')+'</span></a>';
  }
  function stepNavigation(previous, next, unit, compact = false) {
    return '<nav class="'+(compact?'step-top':'step-nav')+'" aria-label="'+(compact?'Schnellnavigation':unit === 'Aufgabe' ? 'Vorherige und nächste Aufgabe' : 'Vorheriges und nächstes Thema')+'">'+
      stepLink(previous,'prev',unit,compact)+stepLink(next,'next',unit,compact)+'</nav>';
  }
  function topicDestination(topic) {
    return topic ? {href:'#'+topic.id,title:topic.label} : null;
  }
  function taskDestination(entry) {
    return entry ? {href:entryLink(entry.topic,entry),title:entry.title} : null;
  }
  function chapter(topic) {
    const position = topics.indexOf(topic);
    const before = topicDestination(topics[position-1]);
    const after = topicDestination(topics[position+1]);
    const done = RL.progress.topicCount(topic);
    const total = topic.entries.length;
    const nextIdx = topic.entries.findIndex(e => !RL.progress.has(topic.id+'/'+e.id));
    const nextEntry = nextIdx >= 0 ? topic.entries[nextIdx] : null;
    const ctaHref = nextEntry ? entryLink(topic, nextEntry) : (after ? after.href : '#themen');
    const ctaText = nextEntry
      ? (done ? 'Weiter mit Aufgabe '+(nextIdx+1)+': '+nextEntry.title : 'Mit Aufgabe 1 starten: '+nextEntry.title)
      : (after ? 'Nächstes Thema: '+after.title : 'Alle Themen ansehen');
    return '<article class="hub chapter-page"><p class="crumb"><a href="#themen">Alle Themen</a> / '+topic.label+'</p><h1>'+topic.title+'</h1>'+
      '<section class="chapter-path tint-'+(position%5)+'" aria-label="Dein Weg durch dieses Thema"><div class="chapter-path-info"><span class="path-kicker">'+(done===total?'✓ Thema abgeschlossen':'Dein roter Faden · Thema '+(position+1)+' von '+topics.length)+'</span><div class="chapter-path-meter"><div class="meter"><i style="width:'+Math.round(done/total*100)+'%"></i></div><span>'+done+' von '+total+' erledigt</span></div></div><a class="button chapter-cta" href="'+ctaHref+'">'+ctaText+' <span aria-hidden="true">→</span></a></section>'+
      '<section class="chapter-list" id="aufgaben-liste"><div class="section-title"><h2>1 · Deine Aufgaben Schritt für Schritt</h2><span>'+done+' von '+total+' erledigt</span></div>'+topicRows(topic)+'</section>'+
      '<section class="chapter-block" id="kapitel-station"><div class="section-title"><h2>2 · Direkt ausprobieren</h2><span>Interaktive Station</span></div>'+RL.station.stage(topic)+'</section>'+
      '<section class="chapter-block" id="kapitel-check"><div class="section-title"><h2>3 · Kurz-Check & passendes Experiment</h2><span>Optional zum Festigen</span></div>'+RL.hub.chapterIntro(topic)+'</section>'+
      stepNavigation(before || {href:'#themen',title:'Alle Themen'},after || {href:'#themen',title:'Alle Themen'},'Thema')+'</article>';
  }
  function sourceLinks(ids) {
    return ids.map(id=>RL.sources.find(s=>s.id===id)).filter(Boolean).map(s=>'<li><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">'+s.title+'</a></li>').join('');
  }
  function taskPage(entry, component) {
    const topic = entry.topic;
    const index = entries.indexOf(entry);
    const previous = taskDestination(entries[index-1]);
    const next = taskDestination(entries[index+1]);
    const topicIndex = topics.indexOf(topic);
    const beforeTopic = topicDestination(topics[topicIndex-1]);
    const afterTopic = topicDestination(topics[topicIndex+1]);
    const explanation = RL.explanations[entry.id];
    return '<article class="task-page '+topic.id+'" data-next-href="'+(next?next.href:'#'+topic.id)+'" data-next-title="'+RL.escape(next?next.title:topic.label)+'"><header class="task-head"><div class="task-toolbar"><p class="crumb"><a href="#themen">Alle Themen</a> / <a href="#'+topic.id+'">'+topic.label+'</a> · Aufgabe '+(topic.entries.findIndex(e=>e.id===entry.id)+1)+' von '+topic.entries.length+'</p>'+
      stepNavigation(previous,next,'Aufgabe',true)+'</div><h1>'+entry.title+'</h1><p>'+entry.description+'</p>'+
      '<nav class="task-sections" aria-label="Lernschritte"></nav><div class="step-guide" id="step-guide" aria-live="polite"></div></header>'+
      '<div class="main-task-divider" id="main-task-divider"><span>Teil 2 · Hauptaufgabe</span><small>Hier probierst du das eigentliche Werkzeug aus</small></div>'+
      '<div class="task-body" id="aufgabe" tabindex="-1">'+component.render(entry)+RL.mainPractice.plan(entry)+RL.mainPractice.review(entry)+'</div>'+
      (explanation ? '<aside class="concept-note"><h2>'+explanation[0]+'</h2><p>'+explanation[1]+'</p></aside>' : '')+
      RL.depth.render(entry)+RL.workshop.render(entry)+
      '<div class="lesson-nav"></div>'+
      '<div class="task-footer-wrap">'+
      (entry.sources?.length?'<details class="task-sources"><summary>Quellen zu dieser Seite</summary><ul>'+sourceLinks(entry.sources)+'</ul></details>':'')+
      stepNavigation(previous || {href:'#'+topic.id,title:topic.label},next || {href:'#themen',title:'Alle Themen'},'Aufgabe')+
      '<nav class="topic-jumps" aria-label="Thema wechseln">'+
      (beforeTopic?'<a rel="prev" href="'+beforeTopic.href+'"><span aria-hidden="true">←</span> Vorheriges Thema: '+beforeTopic.title+'</a>':'<a href="#themen">Alle Themen</a>')+
      (afterTopic?'<a rel="next" href="'+afterTopic.href+'">Nächstes Thema: '+afterTopic.title+' <span aria-hidden="true">→</span></a>':'<a href="#themen">Alle Themen</a>')+'</nav></div></article>';
  }
  function pocket() {
    const items = RL.saved.items;
    return '<div class="plain-page"><h1>Werkzeugkasten</h1><p>Hier findest du deine gemerkten Prüfschritte. Du kannst sie als Textdatei mitnehmen.</p>'+
      (items.length ? '<ul class="pocket-items">'+items.map(([id,item])=>'<li><div><h2>'+RL.escape(item.title)+'</h2><p>'+RL.escape(item.text)+'</p><a href="#'+RL.escape(id)+'">Zur Aufgabe</a></div><button class="secondary" data-remove="'+RL.escape(id)+'">Entfernen</button></li>').join('')+'</ul><button id="export-pocket">Werkzeugkasten herunterladen</button>' : '<div class="empty"><p>Du hast noch keinen Prüfschritt gemerkt. Du findest die Funktion zum Beispiel nach einem Bildvergleich.</p><a href="#bilder/bildpaar">Zum Bildvergleich</a></div>')+
      RL.saveChoice()+'</div>';
  }
  function glossary() {
    const examples={Prompt:'bildstudio',Seed:'bilder/bildpaar',Diffusion:'bilder/rauschen',Rauschen:'bilder/rauschen',Maske:'bearbeiten/maske',Inpainting:'bearbeiten/maske',Token:'wortspiel',Feed:'feed',Filterblase:'feed',Tonspur:'musikstudio',BPM:'musikstudio',Trainingsdaten:'ki/lernen',Klassifikation:'ki/alltag',Sensor:'technik/sensor',Aktor:'technik/bauteile',Berechtigung:'arbeit/rechte',Halluzination:'fakten/chat','Dark Pattern':'online/kasse',Voreinstellung:'online/zustimmung'};
    for(const [id,spec] of Object.entries(RL.stations))examples[spec[2]]=id;
    return '<div class="plain-page glossary-page"><h1>Begriffe nachschlagen</h1><label class="find-term">'+RL.icon('search')+'<input type="search" id="term" placeholder="Wort suchen" aria-label="Begriffe und Erklärungen durchsuchen"></label><p role="status" id="term-status"></p><dl class="glossary">'+[...RL.glossary].sort(([a],[b])=>a.localeCompare(b,'de')).map(([name,definition])=>'<div><dt>'+name+'</dt><dd>'+definition+(examples[name]?'<a href="#'+examples[name]+'" aria-label="Beispiel für '+name+'">Zum Beispiel '+RL.icon('right')+'</a>':'')+'</dd></div>').join('')+'</dl></div>';
  }
  function bindGlossary(){
    const terms=[...main.querySelectorAll('.glossary>div')];
    const search=get('term'),result=get('term-status');
    search.oninput=()=>{
      const query=search.value.toLocaleLowerCase('de').trim();
      let found=0;
      terms.forEach(term=>{
        term.hidden=!term.textContent.toLocaleLowerCase('de').includes(query);
        if(!term.hidden)found++;
      });
      result.textContent=found?found+(found===1?' Begriff':' Begriffe'):'Kein Treffer. Probiere einen kürzeren Suchbegriff.';
    };
    search.oninput();
  }
  function sources() {
    const groups = [
      ['Technik zum Ausprobieren',['threshold','context','abtest','median','ocr','bildlogik']],
      ['Echt oder KI? · Archivaufnahmen und Texte',RL.quizSources],
      ['Experimente und Mediennachweise',['tokens','sampling','recs','deepfake','pitch','sequencer','piper','earthrise','chorus','spatzen']],
      ['KI verstehen und nutzen',['oecd','dartmouth','training','bias','classification-metrics','bsi']],
      ['Technik, Robotik und Berufe',['ifr','mechatronik','automation','bibb','iab']],
      ['Bilder und Musik',['ddpm','ldm','ddim','seed','edit','img','music']],
      ['Quellenprüfung und manipulative Gestaltung',['blm','hall','vz','types','edpb']]
    ];
    return '<div class="plain-page"><h1>Quellen</h1><p>Die Fälle und Belege in den Übungsaufgaben sind erfunden. Hier findest du Fachtexte und die Originalquellen zum Einstiegsquiz.</p>'+groups.map(([title,ids])=>'<section><h2>'+title+'</h2><ul class="source-list">'+sourceLinks(ids)+'</ul></section>').join('')+
      '</div>';
  }
  function bindSaved(route) {
    main.querySelectorAll('[data-note]').forEach(button=>{
      const id=route;
      const sync=()=>{
        button.textContent=RL.saved.has(id)?'Im Werkzeugkasten gemerkt':'In den Werkzeugkasten legen';
        button.setAttribute('aria-pressed',String(RL.saved.has(id)));
      };
      button.onclick=()=>{
        RL.saved.toggle(id);
        sync();
      };
      sync();
    });
    main.querySelectorAll('[data-remove]').forEach(button=>button.onclick=()=>{
      RL.saved.toggle(button.dataset.remove);
      render(true);
    });
    get('export-pocket')?.addEventListener('click',()=>RL.download('werkzeugkasten.txt',RL.saved.items.map(([,item])=>item.title+'\n'+item.text).join('\n\n')));
  }
  function render(focus=false) {
    dispose();dispose=()=>{};
    get('reward').hidden=true;
    const raw = location.hash.slice(1) || 'start';
    const route = Object.hasOwn(aliases,raw) ? aliases[raw] : (/^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(raw) ? raw : 'start');
    const [group,sub] = route.split('/');
    const topic = topics.find(item=>item.id===group);
    const entry = entries.find(item=>item.id===sub&&item.topic.id===group);
    const component = entry && (RL.media[entry.component] || RL.practice[entry.component]);
    const lab = RL.labs.find(l=>l.id===group);
    const pages = {themen:allTopics,experimente:experiments,fortschritt:RL.hub.badges,werkzeugkasten:pocket,begriffe:glossary,quellen:sources};
    let label = siteName;
    if(component) {
      main.innerHTML=taskPage(entry,component);
      dispose=component.bind(entry)||(()=>{});
      RL.mainPractice.bind(entry);
      RL.depth.bind(entry);
      RL.workshop.bind(entry);
      RL.steps(entry);RL.contactSheet(entry);RL.printExamples(entry);
      const stop=dispose;
      const cleanup=RL.tryExample(entry);
      dispose=()=>{cleanup?.();stop();};
      label=entry.title;
    } else if(topic) {
      main.innerHTML=chapter(topic);
      RL.hub.bindChapter(topic);
      dispose=RL.station.start(topic);
      label=topic.label;
    } else if(lab) {
      main.innerHTML=RL.labPage(lab);
      dispose=RL.runLab(group,sub==='plus');
      label=lab.title;
    } else if(Object.hasOwn(pages,group)) {
      main.innerHTML=pages[group]();
      if(group==='begriffe')bindGlossary();
      label=main.querySelector('h1').textContent;
    } else {
      main.innerHTML=RL.hub.home();
      dispose=RL.hub.quiz();
    }
    document.title = label===siteName ? 'Digitale Welt – KI und Medien ausprobieren' : label+' · '+siteName;
    navigation(topic?'themen':lab?'experimente':group);
    bindSaved(route);
    main.dataset.route = route;
    RL.hub.loadPreviews(main);
    RL.motion?.(main);
    if(focus){window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});}
  }
  document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();main.scrollIntoView();};
  window.addEventListener('hashchange',()=>render(true));
  document.addEventListener('saved-change',savedCount);
  RL.storage.init(()=>{
    savedCount();
    RL.progress.update();
    if(document.getElementById('keep-progress')) render();
  });
  document.addEventListener('click',event=>{
    if(event.target.closest('#skip-cookie')){
      const row=event.target.parentElement;
      row.previousElementSibling.textContent='Du lernst ohne Cookie. Du kannst deine Wahl hier jederzeit ändern.';
      event.target.hidden=true;
      get('keep-progress').focus({preventScroll:true});
      return;
    }
    if(!event.target.closest('#keep-progress')) return;
    RL.storage.toggle();
    render();
    document.getElementById('keep-progress')?.focus({preventScroll:true});
  });
  savedCount();
  RL.progress.update();
  render();
})();
