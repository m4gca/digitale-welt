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
  function navigation(current) {
    get('topics').innerHTML = topics.map(topic =>
      '<a href="#'+topic.id+'"'+(current===topic.id?' aria-current="true"':'')+'>'+topic.label+'</a>'
    ).join('');
    get('current-topic').textContent = topics.find(topic=>topic.id===current)?.label || '';
  }
  function entryLink(topic, entry) {
    return '#'+topic.id+'/'+entry.id;
  }
  function topicRows(topic) {
    return '<ul class="topic-rows">'+topic.entries.map(entry=>
      '<li><a href="'+entryLink(topic,entry)+'"><span><strong>'+entry.title+'</strong><span>'+entry.description+'</span></span><small>'+entry.kind+'</small><span aria-hidden="true">→</span></a></li>'
    ).join('')+'</ul>';
  }
  function topicDirectory() {
    return '<ul class="topic-rows directory">'+topics.map(topic=>
      '<li><a href="#'+topic.id+'"><span><strong>'+topic.label+'</strong><span>'+topic.description+'</span></span><small>'+topic.entries.length+' Aufgaben</small><span aria-hidden="true">→</span></a></li>'
    ).join('')+'</ul>';
  }
  function home() {
    return `<div class="home"><div class="front">
      <section class="front-copy"><h1>${siteName}</h1><p>Probier aus, wie KI Bilder und Musik erzeugt, wie Roboter auf ihre Umgebung reagieren und was sich durch digitale Technik im Alltag verändert.</p><a class="button" href="#themen">Thema auswählen</a></section>
      <figure class="contact-sheet"><div class="contact-meta"><strong>Gleicher Text, zwei Bilder</strong><span>Grüner Baum, rotes Geschenk</span></div><div class="image-pair"><canvas id="cover-a" role="img" aria-label="Erster Entwurf eines Weihnachtsbildes"></canvas><canvas id="cover-b" role="img" aria-label="Zweiter Entwurf mit anders platziertem Baum"></canvas></div><figcaption><a href="#bilder/bildpaar">Den Unterschied ausprobieren <span aria-hidden="true">→</span></a></figcaption></figure>
    </div><section class="home-index"><h2>Was möchtest du ausprobieren?</h2>${topicDirectory()}</section></div>`;
  }
  function allTopics() {
    return '<div class="plain-page"><h1>Alle Themen</h1>'+topicDirectory()+'</div>';
  }
  function drawCover() {
    const model = RL.imageModel;
    const a = model.sample(24,0,4).at(-1);
    let b = model.sample(25,0,4).at(-1);
    for(let i=26;model.difference(a,b,[]).changed<150&&i<35;i++) b=model.sample(i,0,4).at(-1);
    model.draw(get('cover-a'),a);
    model.draw(get('cover-b'),b);
  }
  function stepLink(item, direction, unit, compact = false) {
    const arrow = direction === 'prev' ? '←' : '→';
    const caption = direction === 'prev' ? 'Zurück' : 'Weiter';
    if (!item) return '<span class="step-empty" aria-hidden="true"></span>';
    return '<a class="step-link '+direction+'" rel="'+direction+'" href="'+item.href+'"><span aria-hidden="true" class="step-arrow">'+arrow+'</span><span class="step-text">'+
      (compact ? '<span aria-hidden="true">'+caption+'</span><span class="sr-only">'+caption+' zur '+unit+': '+item.title+'</span>'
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
    const start = topic.entries.find(entry=>entry.id===topic.start);
    const open = topic.startLabel || {bilder:'Bildvergleich öffnen',bearbeiten:'Bild bearbeiten',ton:'Melodie öffnen',fakten:'Quellenakte öffnen',online:'Probekauf starten',auftraege:'Fall öffnen'}[topic.id] || 'Aufgabe öffnen';
    const position = topics.indexOf(topic);
    const before = topicDestination(topics[position-1]);
    const after = topicDestination(topics[position+1]);
    return '<header class="chapter '+topic.id+'"><p class="crumb"><a href="#themen">Alle Themen</a> / '+topic.label+'</p><h1>'+topic.title+'</h1><p>'+topic.description+'</p><a class="button" href="'+entryLink(topic,start)+'">'+open+'</a></header><section class="chapter-list"><h2>In diesem Thema</h2>'+topicRows(topic)+'</section>'+
      stepNavigation(before || {href:'#themen',title:'Alle Themen'},after || {href:'#themen',title:'Alle Themen'},'Thema');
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
    return '<article class="task-page '+topic.id+'"><header class="task-head"><div class="task-toolbar"><p class="crumb"><a href="#themen">Alle Themen</a> / <a href="#'+topic.id+'">'+topic.label+'</a></p>'+
      stepNavigation(previous,next,'Aufgabe',true)+'</div><h1>'+entry.title+'</h1><p>'+entry.description+'</p>'+
      '<nav class="task-sections" aria-label="Auf dieser Seite"><button type="button" class="depth-jump" data-page-jump="aufgabe">Aufgabe</button>'+
      (RL.depth.pages[entry.id]?'<button type="button" class="depth-jump" data-page-jump="vertiefung">Vertiefung und weitere Übungen</button>':'')+
      (RL.workshop.has(entry.id)?'<button type="button" class="depth-jump" data-page-jump="werkstatt">Praxisfall mit Unterlagen</button>':'')+'</nav></header>'+
      '<div class="task-body" id="aufgabe" tabindex="-1">'+RL.mainPractice.plan(entry)+component.render(entry)+RL.mainPractice.review(entry)+'</div>'+
      (explanation ? '<aside class="concept-note"><h2>'+explanation[0]+'</h2><p>'+explanation[1]+'</p></aside>' : '')+
      RL.depth.render(entry)+
      RL.workshop.render(entry)+
      (entry.sources?.length?'<details class="task-sources"><summary>Quellen zu dieser Seite</summary><ul>'+sourceLinks(entry.sources)+'</ul></details>':'')+
      stepNavigation(previous || {href:'#'+topic.id,title:topic.label},next || {href:'#themen',title:'Alle Themen'},'Aufgabe')+
      '<nav class="topic-jumps" aria-label="Thema wechseln">'+
      (beforeTopic?'<a rel="prev" href="'+beforeTopic.href+'"><span aria-hidden="true">←</span> Vorheriges Thema: '+beforeTopic.title+'</a>':'<a href="#themen">Alle Themen</a>')+
      (afterTopic?'<a rel="next" href="'+afterTopic.href+'">Nächstes Thema: '+afterTopic.title+' <span aria-hidden="true">→</span></a>':'<a href="#themen">Alle Themen</a>')+'</nav></article>';
  }
  function pocket() {
    const items = RL.saved.items;
    return '<div class="plain-page"><h1>Werkzeugkasten</h1><p>Hier findest du gemerkte Prüfschritte. Du kannst sie in diesem Browser wieder öffnen oder als Textdatei mitnehmen.</p>'+
      (items.length ? '<ul class="pocket-items">'+items.map(([id,item])=>'<li><div><h2>'+RL.escape(item.title)+'</h2><p>'+RL.escape(item.text)+'</p><a href="#'+RL.escape(item.route)+'">Zur Aufgabe</a></div><button class="secondary" data-remove="'+RL.escape(id)+'">Entfernen</button></li>').join('')+'</ul><button id="export-pocket">Werkzeugkasten herunterladen</button>' : '<div class="empty"><p>Du hast noch keinen Prüfschritt gemerkt. Du findest die Funktion zum Beispiel nach einem Bildvergleich.</p><a href="#bilder/bildpaar">Zum Bildvergleich</a></div>')+
      (RL.saved.available?'':'<p>Speichern ist in diesem Browser gerade gesperrt. Lade den Werkzeugkasten herunter, bevor du die Seite schließt.</p>')+'</div>';
  }
  function glossary() {
    return '<div class="plain-page"><h1>Begriffe nachschlagen</h1><dl class="glossary">'+RL.glossary.map(([name,definition])=>'<div><dt>'+name+'</dt><dd>'+definition+'</dd></div>').join('')+'</dl></div>';
  }
  function sources() {
    const groups = [
      ['KI verstehen und nutzen',['oecd','dartmouth','training','bias','classification-metrics','bsi']],
      ['Technik, Robotik und Berufe',['ifr','mechatronik','automation','bibb','iab']],
      ['Bilder und Musik',['ddpm','ldm','ddim','seed','edit','img','music']],
      ['Quellenprüfung und manipulative Gestaltung',['blm','hall','vz','types','edpb']]
    ];
    return '<div class="plain-page"><h1>Quellen</h1><p>Die Dokumente und Anbieter in den Übungen sind erfunden. Hier kannst du die fachlichen Grundlagen nachlesen.</p>'+groups.map(([title,ids])=>'<section><h2>'+title+'</h2><ul class="source-list">'+sourceLinks(ids)+'</ul></section>').join('')+
      '<section><h2>Lesematerial</h2><ul class="source-list"><li><a href="assets/material/grundlagen.pdf" target="_blank" rel="noopener">KI-Halluzinationen und Dark Patterns (PDF)</a></li></ul></section>'+
      '<section><h2>Lokal gespeicherte Notizen</h2><p>Gemerkte Prüfschritte bleiben in deinem Browser. Beim Öffnen externer Quellen wechselst du auf die Website des jeweiligen Anbieters.</p></section></div>';
  }
  function bindSaved(route) {
    main.querySelectorAll('[data-note-title]').forEach(button=>{
      const id=route+'-'+button.dataset.noteTitle;
      const sync=()=>{
        button.textContent=RL.saved.has(id)?'Im Werkzeugkasten gespeichert':'In den Werkzeugkasten legen';
        button.setAttribute('aria-pressed',String(RL.saved.has(id)));
      };
      button.onclick=()=>{
        if(RL.saved.has(id))RL.saved.remove(id);
        else RL.saved.set(id,{title:button.dataset.noteTitle,text:button.dataset.note,route});
        sync();
      };
      sync();
    });
    main.querySelectorAll('[data-remove]').forEach(button=>button.onclick=()=>{
      RL.saved.remove(button.dataset.remove);
      render(true);
    });
    get('export-pocket')?.addEventListener('click',()=>RL.download('werkzeugkasten.txt',RL.saved.items.map(([,item])=>item.title+'\n'+item.text).join('\n\n')));
  }
  function render(focus=false) {
    dispose();dispose=()=>{};
    const raw = location.hash.slice(1) || 'start';
    const route = aliases[raw] || raw;
    const [group,sub] = route.split('/');
    const topic = topics.find(item=>item.id===group);
    const entry = entries.find(item=>item.id===sub&&item.topic.id===group);
    const component = entry && (RL.media[entry.component] || RL.practice[entry.component]);
    const pages = {themen:allTopics,werkzeugkasten:pocket,begriffe:glossary,quellen:sources};
    let label = siteName;
    if(component) {
      main.innerHTML=taskPage(entry,component);
      dispose=component.bind(entry)||(()=>{});
      RL.mainPractice.bind(entry);
      RL.depth.bind(entry);
      RL.workshop.bind(entry);
      label=entry.title;
    } else if(topic) {
      main.innerHTML=chapter(topic);
      label=topic.label;
    } else if(pages[group]) {
      main.innerHTML=pages[group]();
      label=main.querySelector('h1').textContent;
    } else {
      main.innerHTML=home();
      drawCover();
    }
    document.title = label===siteName ? siteName : label+' · '+siteName;
    navigation(topic?.id);
    bindSaved(route);
    main.dataset.route = route;
    if(focus){window.scrollTo(0,0);main.focus({preventScroll:true});}
  }
  document.querySelector('.skip').onclick=event=>{event.preventDefault();main.focus();main.scrollIntoView();};
  window.addEventListener('hashchange',()=>render(true));
  document.addEventListener('saved-change',savedCount);
  savedCount();
  render();
})();
