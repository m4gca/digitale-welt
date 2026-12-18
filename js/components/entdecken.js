(() => {
  const {icon,asset,progress} = RL;
  const {get} = RL.ui;
  // Only attach a file URL as the visitor approaches the preview. The
  // reserved aspect ratios also work before the image has loaded.
  let previews;
  function loadPreviews(root){
    previews?.disconnect();
    const images=root.querySelectorAll('img[data-preview]');
    if(!images.length)return;
    const load=image=>{image.src=asset(image.dataset.preview);};
    if(!('IntersectionObserver' in window)){images.forEach(load);return;}
    previews=new IntersectionObserver((entries,observer)=>{
      for(const {isIntersecting,target} of entries){
        if(!isIntersecting||!target.isConnected)continue;
        observer.unobserve(target);
        load(target);
      }
    },{rootMargin:'80px 0px'});
    images.forEach(image=>previews.observe(image));
  }
  function cards(tag='h3') {
    return `<div class="lab-grid">${RL.labs.map(l=>`<a class="lab-card" href="#${l.id}"><div class="lab-art"><img loading="lazy" decoding="async" fetchpriority="low" alt="" data-preview="${l.art}.jpg"></div><div class="lab-caption"><div><${tag}>${l.title}</${tag}><span>${l.line}</span><small class="also">+ ${RL.extraInfo[l.id][1]}</small></div>${icon('right')}</div><span class="complete-flag" data-completed="${l.id}" hidden>${icon('check')} Geschafft</span></a>`).join('')}</div>`;
  }
  function directory(tag='h3') {
    return `<div class="chapter-grid">${RL.topics.map((topic,i)=>{
      const count=progress.topicCount(topic);
      return `<a class="chapter-tile tint-${i%5}" href="#${topic.id}">${RL.station.art(topic.id)}<div><${tag}>${topic.label}</${tag}><p>${RL.stations[topic.id][1]}</p><span class="tile-count">${count} von ${topic.entries.length} Aufgaben</span><div class="meter"><i style="width:${count/topic.entries.length*100}%"></i></div></div>${icon('right')}</a>`;
    }).join('')}</div>`;
  }
  function home() {
    return `<div class="hub"><section id="quiz" aria-label="Einstiegsquiz"></section>
      <section class="hub-section"><div class="section-title"><h2>Direkt ausprobieren</h2><a href="#experimente">Alle Experimente ${icon('right')}</a></div>${cards()}</section>
      <a class="atelier-link" href="#auftraege"><img loading="lazy" decoding="async" width="1200" height="800" data-preview="atelier.jpg" alt="Studio mit Kamera, Greifarm, Monitor, Mischpult und kleinem Transportroboter"><div><small>Interaktives Suchbild · 5 Aufträge</small><h2>Spätschicht im Studio</h2><p>Die Kiste steckt fest und der Ton knackt. Finde die passenden Geräte und bring die Aufnahme wieder in Gang.</p><strong>Ins Studio →</strong></div></a>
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
    const [,,prompt,options]=RL.chapters[topic.id];
    const labs=RL.labs.filter(l=>l.topic===topic.id);
    return `<section class="mini-case illustrated tint-${RL.topics.indexOf(topic)%5}"><div class="chapter-scene">${RL.chapterScene(topic.id)}</div><div><h2>${prompt}</h2><div class="actions">${options.map((choice,i)=>`<button class="secondary" data-chapter-answer="${i}">${choice}</button>`).join('')}</div><p class="feedback" role="status" id="mini-answer"></p></div></section>
      ${labs.map(lab=>`<a class="lab-link" href="#${lab.id}">${icon(lab.icon)} ${lab.title} öffnen ${icon('right')}</a>`).join('')}`;
  }
  function bindChapter(topic) {
    const [,,,,correct,why]=RL.chapters[topic.id];
    const choices=document.querySelectorAll('[data-chapter-answer]');
    choices.forEach(button=>button.onclick=()=>{
      choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      document.querySelector('.chapter-scene').innerHTML=RL.chapterScene(topic.id,Number(+button.dataset.chapterAnswer===correct));
      RL.ui.mark(get('mini-answer'), +button.dataset.chapterAnswer===correct);
      get('mini-answer').textContent=(+button.dataset.chapterAnswer===correct?'Genau. ':'Überleg noch einmal. ')+why;
    });
  }
  RL.hub = {loadPreviews,home,quiz:RL.quiz,cards,directory,badges,chapterIntro,bindChapter};
})();
