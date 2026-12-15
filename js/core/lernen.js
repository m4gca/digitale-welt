(() => {
  const paths = {
    star:'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z',
    magic:'M9 5l1.8 6.2L17 13l-6.2 1.8L9 21l-1.8-6.2L1 13l6.2-1.8z M18 2v6 M15 5h6 M20 16v4 M18 18h4',
    camera:'M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    trophy:'M6 3h12v5c0 5-2 8-6 8S6 13 6 8z M6 5H2v2q0 5 5.2 5 M18 5h4v2q0 5-5.2 5 M12 16v5 M7 21h10',
    bag:'M3 7h18v13H3z M9 7V4h6v3 M3 12h18 M12 11v3',
    flag:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
    music:'M9 17V5l12-2v12 M9 17a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0 M21 15a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
    photo:'M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5 M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
    chat:'M3 4h18v13H9l-6 4z M7 9h10 M7 12h6',
    heart:'M12 21L3.8 13C-2 7.2 5.5-.3 12 6.3 18.5-.3 26 7.2 20.2 13z',
    search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6',
    pen:'M3 21l1-6L17 2l5 5L9 20z M14 5l5 5',
    check:'M4 13l5 5L20 6',
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    bolt:'M14 2L4 14h7l-1 8 10-13h-7z',
    robot:'M3 7h18v13H3z M12 7V3 M10 3h4 M8 12v2 M16 12v2 M10 17h4',
    cursor:'M4 3l6 18 2-7 7-3z M14 3v3 M19 6l2-2 M18 16l3 3',
    book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
    right:'M4 12h16 M13 5l7 7-7 7',
    expand:'M9 3H3v6 M15 3h6v6 M3 15v6h6 M21 15v6h-6',
    close:'M5 5l14 14M19 5L5 19',
    rewind:'M3 10A9 9 0 1 1 5 18 M3 4v6h6',
    headphones:'M3 15V11a9 9 0 1 1 18 0v4 M3 13h5v8H5a2 2 0 0 1-2-2z M21 13h-5v8h3a2 2 0 0 0 2-2z',
    play:'M6 3l15 9-15 9z', pause:'M8 4v16 M16 4v16',
    lock:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3'
  };
  RL.icon = key => `<svg class="ico ico-${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
  RL.asset = name => RL.labAssets?.[name] || 'assets/lab/'+name;
  RL.labs = [
    {id:'bildstudio',title:'Bildstudio',art:'bild',line:'Bau dein Bild aus Wörtern.',icon:'camera',award:'Prompt-Profi',topic:'bilder'},
    {id:'musikstudio',title:'Musikstudio',art:'musik',line:'Misch deinen eigenen Track.',icon:'headphones',award:'Beat-Baumeister',topic:'ton'},
    {id:'wortspiel',title:'Wortvorhersage',art:'wort',line:'Was kommt als Nächstes?',icon:'chat',award:'Wortakrobat',topic:'ki'},
    {id:'feed',title:'Dein Feed',art:'feed',line:'Was machen drei Likes aus?',icon:'heart',award:'Feed-Forscher',topic:'online'},
    {id:'quellencheck',title:'Faktencheck',art:'lupe',line:'Was hat der Chat erfunden?',icon:'search',award:'Spurensucher',topic:'fakten'},
    {id:'stimmen',title:'Stimmencheck',art:'mikro',line:'Wer steckt hinter der Nachricht?',icon:'headphones',award:'Deepfake-Detektiv',topic:'fakten'},
    {id:'lerncoach',title:'Lerncoach',art:'buch',line:'Hol dir einen Tipp und löse selbst.',icon:'book',award:'Lernstratege',topic:'ki-nutzen'},
    {id:'ranking',title:'Video-Ranking',art:'clips',line:'Welcher Clip landet ganz oben?',icon:'play',award:'Regisseur',topic:'online'}
  ];
  RL.chapters = {
    ki:['magic','Musterfinder','Ein Mailfilter hat aus Nachrichten gelernt. Was tut er mit einer neuen Mail?',['Er ordnet sie ein.','Er schreibt eine Antwort.'],0,'Der Filter vergleicht Merkmale und entscheidet, ob die Mail zu Spam passt.'],
    'ki-nutzen':['chat','KI-Coach','Ein Chat soll dich auf ein Vorstellungsgespräch vorbereiten. Womit fängst du an?',['Schreib meine Bewerbung.','Stell mir eine Frage und warte auf meine Antwort.'],1,'Eine einzelne Frage gibt dir Gelegenheit, selbst zu antworten. Danach kannst du um gezieltes Feedback bitten.'],
    bilder:['photo','Bildgestalter','Du willst sehen, wie sich nur die Lichtstimmung ändert. Was hältst du fest?',['Motiv, Stil und Startzahl','Nur das Bildformat'],0,'So kannst du die Bilder besser vergleichen. Eine neue Startzahl könnte auch den Bildaufbau verändern.'],
    bearbeiten:['pen','Pixel-Profi','Nur die Farbe der Tasche soll sich ändern. Das Logo muss exakt bleiben. Was wählst du?',['Ein ganz neues Plakat','Eine Markierung um die Tasche'],1,'Eine Maske grenzt den Bereich ein. Vergleiche danach Logo und Ränder mit dem Original.'],
    ton:['music','Klangforscher','Das Intro ist fertig. Wie bleibt es beim neuen Schluss sicher erhalten?',['Den Anfang als eigene Spur sichern.','Den Stil neu beschreiben.'],0,'Die Aufnahme enthält die genauen Töne. Eine Beschreibung lässt Spielraum.'],
    fakten:['search','Quellenprofi','Ein Foto vom letzten Jahr nennt eine andere Halle als der aktuelle Plan. Was prüfst du zuerst?',['Wie oft das Foto geteilt wurde','Für welches Fest der Plan gilt'],1,'Beim Termin zählen die Ausgabe und die zuständige Quelle. Wie oft jemand das Foto teilt, sagt wenig darüber aus.'],
    online:['cursor','Klickprofi','Das Ticket kostet 16 €. Im Warenkorb stehen 23 €. Was prüfst du zuerst?',['Gebühren und vorausgewählte Extras','Die Farbe des Kaufen-Knopfs'],0,'Prüfe, welche Positionen Pflicht sind und welche du entfernen kannst.'],
    technik:['robot','Roboterpilot','Ein Sensor meldet eine Kiste. Der Roboter fährt weiter. Welche Info fehlt für die Fehlersuche?',['Die Farbe der Kiste','Der Befehl der Steuerung'],1,'Der Sensor liefert den Messwert. Das Programm entscheidet, wie das Fahrzeug darauf reagiert.'],
    arbeit:['bag','Teamplaner','Im Lager liegen drei Kopien einer Bestellung. Wo ist die aktuelle Menge am leichtesten zu finden?',['In einer gemeinsamen Liste mit Verlauf','Im ältesten Scan'],0,'In der Liste siehst du die Änderung und kannst nachvollziehen, zu welcher Bestellung sie gehört.'],
    auftraege:['flag','Projektprofi','Für den Flohmarkt sind 28 Stände bestätigt. Sechs weitere stehen auf der Warteliste. Was schreibst du?',['34 feste Stände','28 bestätigte Stände'],1,'Die Warteliste enthält Interessierte. Ob sie tatsächlich einen Platz bekommen, ist noch offen.']
  };

  const key = 'digitale-welt:fortschritt:1';
  const allTasks = RL.topics.flatMap(t=>t.entries.map(e=>t.id+'/'+e.id));
  const units = [...allTasks,...RL.labs.map(l=>l.id),'quiz'];
  let available = true;
  function read() {
    try {
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(list) ? list.filter(id=>units.includes(id)) : []);
    } catch { available=false; return new Set(); }
  }
  let done = read();
  const topicCount = topic => topic.entries.filter(e=>done.has(topic.id+'/'+e.id)).length;
  function awards() {
    return [
      {id:'quiz',icon:'search',title:'Medien-Detektiv',href:'start',earned:done.has('quiz'),goal:'Echt oder KI?'},
      ...RL.labs.map(l=>({id:l.id,icon:l.icon,title:l.award,href:l.id,earned:done.has(l.id),goal:l.title})),
      ...RL.topics.map(t=>({id:t.id,icon:RL.chapters[t.id][0],title:RL.chapters[t.id][1],href:t.id,earned:topicCount(t)===t.entries.length,goal:t.label}))
    ];
  }
  function update() {
    const pct = Math.round(done.size/units.length*100);
    document.querySelectorAll('[data-total]').forEach(el=>el.textContent=pct+' %');
    document.querySelectorAll('[data-total-bar]').forEach(el=>el.style.width=pct+'%');
    const link=document.querySelector('#progress-link');
    link.setAttribute('aria-label',`Fortschritt: ${done.size} von ${units.length}. Abzeichen ansehen`);
    document.querySelectorAll('[data-count]').forEach(el=>el.textContent=done.size+' von '+units.length);
    document.querySelectorAll('[data-completed]').forEach(el=>el.hidden=!done.has(el.dataset.completed));
    document.querySelectorAll('[data-local-warning]').forEach(el=>el.hidden=available);
  }
  function finish(id) {
    if (done.has(id)||!units.includes(id)) return;
    if (available) read().forEach(x=>done.add(x));
    const before=awards().filter(x=>x.earned).map(x=>x.id);
    done.add(id);
    try {localStorage.setItem(key,JSON.stringify([...done]));} catch {available=false;}
    update();
    const prize=awards().find(x=>x.earned&&!before.includes(x.id));
    RL.celebrate?.(document.getElementById('progress-link'));
    const toast=document.getElementById('reward');
    toast.innerHTML=RL.icon(prize?'trophy':'check')+(prize?'Abzeichen verdient · '+prize.title:'Aufgabe geschafft!');
    toast.hidden=false;
    clearTimeout(finish.timer);
    finish.timer=setTimeout(()=>toast.hidden=true,2650);
  }
  window.addEventListener('storage',event=>{
    if(event.key===key||event.key===null) {done=read();update();}
  });
  RL.progress={finish,topicCount,awards,update,has:id=>done.has(id)};
})();
