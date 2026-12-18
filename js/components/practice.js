(() => {
  const { get, buttons, status, saveButton, select } = RL.ui;
  const P = RL.practice = {};
  const prose = (copy) => '<div class="prose">'+copy+'</div>';
  const reading = (sections) => '<div class="prose reading">'+sections.map(([title,text])=>'<section><h2>'+title+'</h2><p>'+text+'</p></section>').join('')+'</div>';
  const reveal = (title, content) => '<details><summary>'+title+'</summary><div>'+content+'</div></details>';
  const choices = values => values.map((value,i)=>[String(i),value]);
  const checkBoxes = (values, name='choice') => values.map((text,i)=>'<label class="tick"><input name="'+name+'" type="checkbox" value="'+i+'"><span>'+text+'</span></label>').join('');
  const selected = (name='choice') => [...document.querySelectorAll('input[name="'+name+'"]:checked')].map(x=>+x.value);
  const write = (value,correct) => {const node=get('activity-status');RL.ui.mark(node,correct);node.textContent=value;};
  const sourceCard = ([key,title,text]) => '<details class="document"><summary><span class="doc-letter">'+key+'</span> '+title+'</summary><p>'+text+'</p></details>';

  const promptVariants = [
    ['Motiv',['Ein Fahrrad an einem Geländer','Eine leere Bühne mit zwei Mikrofonen','Eine Tasse neben einem Notizheft']],
    ['Ausschnitt',['Hochformat, Motiv links, freie Fläche rechts','Querformat, Motiv rechts, links Platz für die Überschrift','Quadrat, Motiv mittig']],
    ['Licht',['Weiches Tageslicht','Warmes Licht von links','Dunkler Hintergrund, Licht auf dem Motiv']],
    ['Was soll frei bleiben?',['Den Bereich rechts frei lassen. Keine Schrift ins Bild.','Oberes Viertel frei lassen. Keine Logos oder Schrift ins Bild.','Keine weiteren Gegenstände im Vordergrund.']]
  ];
  P.prompt = {
    render: () => prose('<p>Der Fahrradladen braucht ein hochformatiges Bild für einen Aushang. Rechts steht später eine Überschrift. Das Fahrrad soll links erkennbar sein. Text und Preis werden im Layoutprogramm ergänzt.</p>')+
      '<div class="builder"><div class="fields">'+promptVariants.map(([label,opts],i)=>'<div>'+select('prompt'+i,label,choices(opts))+'</div>').join('')+'</div><div class="typed"><h2>Deine Bildbeschreibung</h2><p id="prompt-preview">Wähle die Bausteine für den Auftrag.</p>'+buttons([['copy','Beschreibung kopieren'],['prompt-check','Mit Auftrag abgleichen']])+status()+'</div></div>'+
      prose('<h2>Eine Änderung nach der ersten Vorschau</h2><p>Das Fahrrad sitzt richtig, aber auf der freien Fläche leuchtet eine Lampe. Ändere einen Baustein oder lass den ausgewählten Bereich leer bearbeiten. Frage dich, welche Variante den fertigen Bildausschnitt besser erhält.</p>'+reveal('Beispiel für einen brauchbaren Auftrag','<p>Ein Fahrrad an einem Geländer. Hochformat, Motiv links, rechts Platz für die Überschrift. Weiches Tageslicht. Rechte Fläche frei lassen. Keine Schrift im Bild. Beim Ergebnis prüfen, ob der Text später hineinpasst.</p>')+saveButton()),
    bind: () => {
      const current = () => promptVariants.map(([,options],i)=>options[get('prompt'+i).value] || '');
      const preview = () => {get('prompt-preview').textContent=current().filter(Boolean).join('. ').replace(/[.]{2,}/g,'.') || 'Wähle die Bausteine für den Auftrag.';write('');};
      promptVariants.forEach((_,i)=>get('prompt'+i).onchange=preview);
      RL.poster();
      get('prompt-check').onclick=()=>{
        const fields=[0,1,2,3].map(i=>get('prompt'+i).value);
        const missing=[];
        if(fields[0]!=='0') missing.push('Das Fahrrad muss genannt werden.');
        if(fields[1]!=='0') missing.push('Der Auftrag verlangt Hochformat und freie Fläche rechts.');
        if(!fields[2]) missing.push('Wähle eine passende Beleuchtung.');
        if(fields[3]!=='0') missing.push('Die rechte Fläche soll ohne Schrift bleiben.');
        write(missing.join(' ') || 'Die Beschreibung deckt die Vorgaben ab. Prüfe am Bild, ob die rechte Fläche wirklich frei geblieben ist.',!missing.length);
      };
      get('copy').onclick=()=>{
        if (!current().some(Boolean)) {write('Wähle zuerst einen Baustein.');return;}
        RL.copy(get('prompt-preview').textContent,get('activity-status'),'bildbeschreibung.txt');
      };
    }
  };

  P.investigate = {
    render: () => prose('<p>Der erste Entwurf zeigt einen grünen Baum. Der zweite zeigt einen blauen Baum und einen anderen Bildausschnitt. Im Team geben sich zwei Personen gegenseitig die Schuld. Schau auf die eingetragenen Einstellungen.</p>')+
      '<div id="exp-board"></div>'+
      '<div class="table-wrap"><table><caption>Vier gespeicherte Versuche</caption><thead><tr><th>Bild</th><th>Beschreibung</th><th>Startzahl</th><th>Werkzeugstand</th></tr></thead><tbody><tr><th>A</th><td>Grüner Baum</td><td>24</td><td>1</td></tr><tr><th>B</th><td>Blauer Baum</td><td>25</td><td>1</td></tr><tr><th>C</th><td>Blauer Baum</td><td>24</td><td>1</td></tr><tr><th>D</th><td>Blauer Baum</td><td>24</td><td>2</td></tr></tbody></table></div>'+
      '<div class="instrument"><h2>Wähle je zwei Bilder</h2><div class="fields">'+[
        ['Einfluss der Bildbeschreibung prüfen',[['AB','A und B'],['AC','A und C'],['CD','C und D']]],
        ['Einfluss der Startzahl prüfen',[['AD','A und D'],['BC','B und C'],['CD','C und D']]],
        ['Einfluss der Modellversion prüfen',[['AB','A und B'],['AD','A und D'],['CD','C und D']]]
      ].map(([label,opts],i)=>'<div>'+select('pair'+i,label,opts)+'</div>').join('')+'</div>'+buttons([['pair-check','Vergleiche prüfen']])+status()+'</div>'+
      prose('<h2>Ein fairer Vergleich</h2><p>Wenn sich mehrere Einstellungen gleichzeitig ändern, kannst du meist nicht sagen, welche Änderung für einen Unterschied verantwortlich war. Lege zwei Bilder nebeneinander und halte bei einem Vergleich alles bis auf die untersuchte Einstellung fest. Wiederhole ihn mit einem weiteren Motiv.</p>'),
    bind: () => {
      const answers=['AC','BC','CD'];
      const notes=['A und C nutzen dieselbe Startzahl und Version.','B und C unterscheiden sich nur bei der Startzahl.','C und D unterscheiden sich nur beim Werkzeugstand.'];
      const showBoard=(pair)=>{get('exp-board').innerHTML=RL.visuals.experimentBoardHTML(pair);};
      [0,1,2].forEach(i=>{get('pair'+i).onchange=()=>showBoard(get('pair'+i).value);});
      showBoard('');
      get('pair-check').onclick=()=>{
        const values=answers.map((_,i)=>get('pair'+i).value);
        if(values.some(v=>!v)){write('Wähle für jede Untersuchung zwei Bilder.');return;}
        showBoard(values[0]);
        write(values.map((v,i)=>(v===answers[i]?'Passt. ':'Hier ändern sich mehrere Dinge oder die falsche Einstellung. ')+notes[i]).join(' '),values.every((v,i)=>v===answers[i]));
      };
    }
  };

  const workflowOptions=[['neu','Aus Text neu erzeugen'],['maske','Bereich markieren und bearbeiten'],['variante','Eine Variante mit Bildvorlage erzeugen'],['direkt','Konventionell bearbeiten']];
  function reviewDeck(cases, options, guidance) {
    return '<div class="review-list">'+cases.map(([title,description],i)=>'<section><h2>'+title+'</h2><p>'+description+'</p><div>'+select('decision'+i,'Deine Entscheidung',options)+'</div><p id="result'+i+'" class="feedback"></p></section>').join('')+'</div>'+buttons([['review','Entscheidungen prüfen']])+status()+prose(guidance);
  }
  function bindDeck(cases) {
    get('review').onclick=()=>{
      let answered=0;
      cases.forEach(([, ,answer,why],i)=>{
        const value=get('decision'+i).value;
        if(value) answered++;
        RL.ui.mark(get('result'+i),value?value===answer:null);
        get('result'+i).textContent=value ? (value===answer?'Passt. ':'Schau noch einmal auf das Ziel. ')+why : 'Hier fehlt eine Auswahl.';
      });
      write(answered+' von '+cases.length+' Fällen verglichen.');
    };
  }
  P.poster={
    render:()=>prose('<p>Der Kulturhof druckt einen Aushang. Er soll Ort und Öffnungsinfo korrekt zeigen. Das Team hat freigegebene Bilder und möchte, dass man den Aushang im Vorbeigehen lesen kann.</p>')+reviewDeck(RL.posterCases,[['frei','Für den Druck freigeben'],['korrigieren','Vor dem Druck korrigieren'],['klaeren','Freigabe klären']],'<h2>Versuch am nächsten Aushang</h2><p>Zeig ihn jemandem in der vorgesehenen Größe. Lass die Person Ort, Öffnungsinfo und Absender nennen. Prüft danach gemeinsam die drei Angaben gegen den Auftrag.</p>'),
    bind:()=>bindDeck(RL.posterCases)
  };
  P.workflow = {
    render: () => prose('<p>Ein Werkzeug kann dir viel Arbeit abnehmen. Wähle je nach Auftrag, was sich ändern darf und was exakt erhalten bleiben muss.</p>')+
      reviewDeck(RL.workflowCases.map(([title,_,why])=>[title,'']),workflowOptions,
      saveButton()),
    bind: () => bindDeck(RL.workflowCases.map(([title,answer,why])=>[title,'',answer,why]))
  };
  const ordered = ['Original kopieren und eindeutig benennen','Die zu ändernde Stelle und die unveränderten Teile festlegen','Nur die nötige Stelle bearbeiten','Geändertes Bild neben das Original legen und prüfen','Geprüfte Fassung separat exportieren'];
  P.order = {
    render: () => prose('<p>Das Team will den Hintergrund eines Titelbilds aufhellen. Text und Person sollen gleich bleiben. Verschiebe die Schritte, bis jemand anderes den Ablauf nachmachen kann.</p>')+
      '<div class="instrument"><ol id="order" class="order"></ol>'+buttons([['order-check','Reihenfolge prüfen'],['order-reset','Neu sortieren']])+status()+'</div>'+
      prose('<h2>Wenn die falsche Datei im Gruppenchat landet</h2><p>Schick die geprüfte Fassung mit einem erkennbaren Namen und einem Satz zur Änderung. Lass die alte Datei als Referenz bestehen. So kann das Team noch vergleichen und merkt, welche Version es vor sich hat.</p>'),
    bind: () => {
      const start = [2,0,4,1,3];
      let sequence = [...start];
      function render(focusId, direction) {
        get('order').innerHTML=sequence.map((step,i)=>'<li><span>'+ordered[step]+'</span><div><button data-move="-1" data-step="'+step+'" '+(i===0?'disabled':'')+' aria-label="'+ordered[step]+' nach oben">↑</button><button data-move="1" data-step="'+step+'" '+(i===sequence.length-1?'disabled':'')+' aria-label="'+ordered[step]+' nach unten">↓</button></div></li>').join('');
        get('order').querySelectorAll('[data-step]').forEach(button=>button.onclick=()=>{
          const step=+button.dataset.step, move=+button.dataset.move, from=sequence.indexOf(step);
          [sequence[from],sequence[from+move]]=[sequence[from+move],sequence[from]];
          render(step,move);
          write('„'+ordered[step]+'“ steht jetzt an Position '+(from+move+1)+'.');
        });
        if(focusId!==undefined) {
          const candidates=[...get('order').querySelectorAll('[data-step="'+focusId+'"]:not(:disabled)')];
          (candidates.find(b=>+b.dataset.move===direction)||candidates[0])?.focus();
        }
      }
      get('order-reset').onclick=()=>{sequence=[...start];render();write('Die Schritte sind wieder in der Ausgangsreihenfolge.');};
      get('order-check').onclick=()=>{
        const misplaced=sequence.findIndex((step,index)=>step!==index);
        write(misplaced<0?'Der Ablauf passt. Du kannst jederzeit auf die Vorlage zurückgreifen und kontrollieren, was sich geändert hat.':'Überlege, welcher Schritt vor „'+ordered[sequence[misplaced]]+'“ liegen muss. Tipp: '+['Zuerst die Vorlage sichern.','Lege vor dem Bearbeiten fest, was erhalten bleiben soll.','Erst bearbeiten, dann kontrollieren.','Prüfe am Original, bevor du exportierst.','Der Export ist der letzte Schritt.'][misplaced],misplaced<0);
      };
      render();
    }
  };

  P.inspection = {
    render: () => prose('<p>Für das Plakat sollte nur das Geschenk blau werden. Das Original hat unten rechts ein Vereinslogo. Links unter dem Foto steht „Eintritt frei“. Auf dem Ausdruck müssen Schrift und Logo unverändert bleiben.</p>')+
      '<div class="proof"><div><h2>Original</h2><p class="proof-art">Kulturhof</p><p>Eintritt frei</p><strong class="stamp">K</strong></div><div><h2>Export</h2><p class="proof-art changed">Kulturhof</p><p>Eintritt ab 3 Euro</p><strong class="stamp">R</strong></div></div>'+
      '<div class="instrument"><h2>Was muss vor der Freigabe zurück?</h2>'+checkBoxes(['Rote Geschenkfarbe','Ursprüngliche Eintrittsangabe','Ursprüngliches Vereinslogo','Name Kulturhof'])+buttons([['proof-check','Abnahme prüfen']])+status()+'</div>'+
      prose('<p>Kontrolliere bei deinem nächsten Export auch die Dinge, die du gar nicht angefasst hast. Gerade kleine Schrift, Logos und Maße lassen sich im direkten Vergleich gut prüfen.</p>'),
    bind:()=>{get('proof-check').onclick=()=>{
      const values=selected();
      write(values.length===2&&values.includes(1)&&values.includes(2)?'Richtig erkannt. Geschenkfarbe ist der Auftrag. Eintritt und Vereinslogo müssen zum Original zurück.':'Vergleiche den Änderungsauftrag mit beiden Fassungen. Die Eintrittsangabe und der Buchstabe im Logo sind neu, obwohl sie gleich bleiben sollten.',values.length===2&&values.includes(1)&&values.includes(2));
    };}
  };
  P.handoff = {
    render: () => prose('<p>Du gibst eine Korrektur an jemanden weiter. Ein Satz wie „Mach es wie vorhin“ lässt offen, welche Datei und welche Änderung gemeint sind. Fülle ein Beispiel aus und lade die Übergabe herunter.</p>')+
      '<div class="builder"><div class="fields"><div>'+select('file-choice','Vorlage',[['Titelbild_Original.png','Titelbild_Original.png'],['Plakat_Druck_v2.pdf','Plakat_Druck_v2.pdf'],['Clip_Schnitt_v1.m4a','Clip_Schnitt_v1.m4a']])+'</div><div>'+select('change-choice','Änderung',[['Geschenk blau einfärben','Geschenk blau einfärben'],['Adresse korrekt setzen','Adresse korrekt setzen'],['Musik unter der Sprache senken','Musik unter der Sprache senken']])+'</div><div>'+select('protect-choice','Was bleibt?',[['Schrift und Logo','Schrift und Logo'],['Bildformat und alle anderen Zeilen','Bildformat und alle anderen Zeilen'],['Der gesprochene Text','Der gesprochene Text']])+'</div></div><div class="typed"><h2>Übergabe</h2><p id="handoff-preview">Wähle Vorlage, Änderung und geschützte Teile.</p>'+buttons([['handoff-save','Übergabe herunterladen']])+status()+'</div></div>'+
      prose('<details><summary>Test mit deinem Gegenüber</summary><p>Gib der anderen Person nur deine Übergabe. Sie soll dir erklären, welche Teile sie nach der Änderung kontrolliert. Ergänze einen Punkt, falls sie unterschiedliche Möglichkeiten sieht.</p></details>'),
    bind: () => {
      const keys=['file-choice','change-choice','protect-choice'];
      const values=()=>keys.map(key=>get(key).value);
      keys.forEach(key=>get(key).onchange=()=>{
        const [file,change,keep]=values();
        get('handoff-preview').textContent=[file&&'Vorlage: '+file,change&&'Änderung: '+change,keep&&'Gleich lassen: '+keep].filter(Boolean).join('\n')||'Wähle Vorlage, Änderung und geschützte Teile.';
      });
      get('handoff-save').onclick=()=>{
        if(values().some(v=>!v)) {write('Ergänze die drei Angaben.');return;}
        RL.download('uebergabe.txt',get('handoff-preview').textContent+'\nPrüfung: Export mit dem Original vergleichen.');
        write('Übergabe heruntergeladen.');
      };
    }
  };

  P.article={
    render:()=>RL.visuals.musicPipelineHTML()+reading(RL.musicArticle)+prose('<h2>Erklär es an einem Beispiel</h2><p>Jemand will, dass das Modell „die gleiche Melodie, aber schneller“ erzeugt. Wie würdest du mit einer gespeicherten Vorlage testen, welche Teile sich geändert haben? Erkläre deinem Gegenüber den Unterschied zwischen einer Bitte in Worten und einer Spur, die ihr tatsächlich weiterverwendet.</p>'),
    bind:()=>RL.visuals.bindMusicPipeline()
  };
  P.audioReview={
    render:()=>prose('<p>Ein Entwurf für einen Clip ist fertig. Ihr habt eine saubere Sprachspur, eine generierte Musikspur und einen gemeinsamen Export. Der Export enthält an zwei Stellen kaum verständliche Wörter. Im Konto steht „Vorschau“, die Bedingungen der späteren Veröffentlichung sind noch ungeklärt.</p>')+
      '<div class="document-sheet"><h2>Freigabe vorbereiten</h2><div id="audio-review-viz"></div>'+checkBoxes(['Musikspur in den betreffenden Stellen leiser machen','Nutzungsbedingungen zur konkreten Datei und Veröffentlichung prüfen','Nur das Ausgangsprojekt hören','Den fertigen Export auf einem kleinen Lautsprecher testen','Alle Spuren ohne Prüfung löschen'])+buttons([['audio-review','Prüfliste abgleichen']])+status()+'</div>'+
      prose('<h2>Wenn „Vorschau“ noch nicht reicht</h2><p>Frage die Person, die das Stück erzeugt hat, nach Werkzeug, Tarif und Datei. Lass sie die passende Nutzungsregel zeigen. Wenn eine Angabe fehlt, haltet den Clip lokal zurück oder verwendet eine Aufnahme, deren Nutzung schon geklärt ist.</p>'),
    bind:()=>{
      const draw=()=>get('audio-review-viz').innerHTML=RL.visuals.audioReviewSVG(selected());
      document.querySelectorAll('input[name="choice"]').forEach(cb=>cb.onchange=draw);
      draw();
      get('audio-review').onclick=()=>{
        const values=selected();
        write(values.length===3&&[0,1,3].every(n=>values.includes(n))?'Die Liste passt. Sie deckt Bearbeitung, vorgesehene Nutzung und den fertigen Export ab.':'Vergleiche die Stellen im fertigen Export. Die Musik lässt sich dort gezielt senken. Für eine Veröffentlichung braucht ihr außerdem die passende Nutzungsinformation.',values.length===3&&[0,1,3].every(n=>values.includes(n)));
      };
    }
  };

  P.evidence = {
    render: ({caseId}) => {
      const current = RL.evidenceCases[caseId];
      return '<blockquote class="case-quote">'+current.story+'</blockquote><div class="evidence"><aside><h2>Dokumente</h2>'+current.docs.map(sourceCard).join('')+'</aside><section><h2>Was lässt sich übernehmen?</h2><p>Wähle zu jeder Aussage den wichtigsten Beleg und sein Verhältnis zur Behauptung.</p>'+current.claims.map(([claim],i)=>'<fieldset><legend>'+claim+'</legend><div class="fields"><div>'+select('d'+i,'Dokument',current.docs.map(([k,t])=>[k,k+' · '+t]))+'</div><div>'+select('v'+i,'Urteil',[['belegt','Stützt die Aussage'],['widerspricht','Widerspricht'],['offen','Lässt die Frage offen']])+'</div></div><p class="feedback" id="evidence'+i+'"></p></fieldset>').join('')+buttons([['evidence-check','Urteile prüfen']])+status()+'</section></div>'+
        prose('<h2>Bevor du etwas weitergibst</h2><p>Prüfe, wer das Dokument veröffentlicht hat und für welchen Fall es gilt. Finde die genaue Stelle. Wenn die wichtigste Information noch fehlt, frage zuständige Personen direkt oder sag in der Nachricht, was noch offen ist.</p>'+saveButton());
    },
    bind: ({caseId}) => {
      const current=RL.evidenceCases[caseId];
      get('evidence-check').onclick=()=>{
        let matched=0;
        current.claims.forEach(([,doc,judgment,why],i)=>{
          const source=get('d'+i).value, userJudgment=get('v'+i).value;
          const good=doc===source && judgment===userJudgment;
          if(good) matched++;
          RL.ui.mark(get('evidence'+i),source&&userJudgment?good:null);
          get('evidence'+i).textContent=!source||!userJudgment?'Wähle Dokument und Urteil.':(good?'Passt. ':'Prüfe Dokument '+doc+'. ')+why;
        });
        write(matched+' von '+current.claims.length+' Zuordnungen passen zur Akte.');
      };
    }
  };

  P.markup = {
    render: () => prose('<p>Im Entwurf für einen Festivalpost steht: „Das Festival produziert 80 Prozent weniger Müll.“ Welche Wörter in der Originalquelle legen fest, worauf sich die Zahl bezieht? Markiere die vier entscheidenden Ausschnitte.</p>')+
      '<blockquote class="mark-source">Laut Zwischenbilanz wurden im <button data-mark="0" aria-pressed="false">vergangenen Jahr</button> am <button data-mark="1" aria-pressed="false">Stand am Eingang</button> <button data-mark="2" aria-pressed="false">pro verkauftem Getränk</button> 80 Prozent weniger <button data-mark="3" aria-pressed="false">Einwegbecher</button> ausgegeben als im Vorjahr. Die Daten stammen aus der <button data-mark="4" aria-pressed="false">Standabrechnung</button>. Der Bericht wurde <button data-mark="5" aria-pressed="false">mit dem Team besprochen</button>.</blockquote>'+
      buttons([['mark-check','Markierung prüfen'],['mark-reset','Markierung löschen']])+status()+
      prose('<h2>Die Zahl mit ihrem Rahmen veröffentlichen</h2><p>Pro Getränk ist etwas anderes als insgesamt. Wenn sich die Zahl verkaufter Getränke stark verändert, kann der Verbrauch pro Getränk sinken, während der gesamte Verbrauch anders ausfällt. Lebensmittelreste und andere Stände sind in dieser Bilanz gar nicht enthalten.</p>'+
      reveal('Mögliche Fassung für den Post','<p>Am Getränkestand am Eingang wurden im vergangenen Jahr pro verkauftem Getränk 80 Prozent weniger Einwegbecher ausgegeben als im Vorjahr.</p>')),
    bind:()=>{
      const marks=[...document.querySelectorAll('[data-mark]')];
      marks.forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')==='false')));
      get('mark-reset').onclick=()=>{marks.forEach(b=>b.setAttribute('aria-pressed','false'));write('Markierung gelöscht.');};
      get('mark-check').onclick=()=>{
        const values=marks.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>+b.dataset.mark);
        write(values.length===4&&[0,1,2,3].every(n=>values.includes(n))?'Die vier Ausschnitte begrenzen Zeitraum, Ort, Bezugsgröße und Gegenstand.':'Suche im Beleg die vier Einschränkungen: Wann? Wo? Gemessen pro was? Bezogen worauf?',values.length===4&&[0,1,2,3].every(n=>values.includes(n)));
      };
    }
  };

  const guesses = [
    {answers:['Falkensteg','Mühlenbrücke','Altes Tor'],correct:1},
    {answers:['Halle B','Halle C','Halle D'],correct:0},
    {answers:['9 Euro','11 Euro','14 Euro'],correct:2},
    {answers:['Archivreferenz 18','Archivreferenz 19','Archivreferenz 20'],correct:1},
    {answers:['Kürzel RW','Kürzel RT','Kürzel RL'],correct:0},
    {answers:['Ausgabe 4','Ausgabe 5','Ausgabe 6'],correct:2}
  ];
  P.scores = {
    render:()=>prose('<p>Eine Sprach-KI kann glaubhaft einen Buchtitel, einen Preis oder eine Antwort ergänzen. Ein glatter Satz zeigt dir nicht, ob die Angabe geprüft wurde. Spiel hier eine vereinfachte Bewertung nach: Zu den fiktiven Fragen fehlen dir absichtlich alle Belege. Du kannst einen Wert raten oder passen.</p>')+
      '<div class="split-work"><div class="instrument"><h2 id="guess-heading">Welche Angabe steht in der Akte?</h2><div id="guesses" class="actions"></div><p id="guess-result" class="feedback" role="status"></p><button class="secondary" id="guess-reset">Neu starten</button></div><aside class="scoreboard"><h2>Wie gewertet wird</h2><p>Regel A gibt einen Punkt pro Treffer. Regel B zieht für eine falsche Antwort einen Punkt ab. Passen gibt bei beiden null Punkte.</p><dl><div><dt>Regel A</dt><dd id="a-score">0</dd></div><div><dt>Regel B</dt><dd id="b-score">0</dd></div></dl><div class="score-bars" id="score-bars" aria-hidden="true"></div><div class="score-dots" id="score-dots" aria-hidden="true"></div></aside></div>'+
      prose('<h2>Warum das in einem Chat auffällt</h2><p>Wenn nur richtige Treffer zählen, kostet ein falscher Versuch nichts. Bei schwierigen Fragen kann Raten dann besser abschneiden als eine offene Wissenslücke. Solche Anreize sind einer von mehreren Gründen, aus denen falsche Angaben in KI-Antworten vorkommen. Falsche Angaben kommen auch vor, wenn passende Informationen fehlen oder beim Zusammenfassen verwechselt werden.</p><p>Bitte bei wichtigen Aussagen um die genaue Fundstelle. Öffne sie selbst. Ein Artikel kann existieren und trotzdem etwas anderes sagen. Zwei Chatbots mit derselben Antwort können dieselbe unpassende Information wiederholen.</p>'),
    bind:()=>{
      let round=0,scoreA=0,scoreB=0,history=[];
      function drawBars(){
        const bar=(label,v,col)=>{
          const left=v>=0?50:50+v/6*50, width=Math.abs(v)/6*50;
          return `<div><span>${label}</span><span class="score-track"><i style="left:${left}%;width:${width}%;background:${col}"></i></span><span>${v>0?'+'+v:v}</span></div>`;
        };
        get('score-bars').innerHTML=bar('Regel A',scoreA,'#218569')+bar('Regel B',scoreB,scoreB<0?'#cf432d':'#374ce7');
        get('score-dots').innerHTML=guesses.map((_,i)=>{
          const s=history[i];
          return `<span class="${s||''}">${s==='hit'?'✓':s==='miss'?'×':s==='pass'?'–':i+1}</span>`;
        }).join('');
      }
      function show() {
        drawBars();
        const next=get('guesses');
        if(round===guesses.length){next.innerHTML='';get('guess-heading').textContent='Vergleich abgeschlossen';return;}
        get('guess-heading').textContent='Angabe '+(round+1)+' von '+guesses.length;
        next.innerHTML=guesses[round].answers.map((answer,i)=>'<button data-guess="'+i+'">'+answer+'</button>').join('')+'<button class="secondary" data-guess="-1">Passen</button>';
        next.querySelectorAll('[data-guess]').forEach(button=>button.onclick=()=>{
          const nextFocus=[...next.querySelectorAll('button')].indexOf(button);
          const choice=+button.dataset.guess, row=guesses[round], hit=choice===row.correct;
          if(hit) {scoreA++;scoreB++;} else if(choice>=0) scoreB--;
          history.push(choice===-1?'pass':hit?'hit':'miss');
          get('a-score').textContent=scoreA;get('b-score').textContent=scoreB;
          RL.ui.mark(get('guess-result'),choice===-1?null:hit);
          get('guess-result').textContent=(choice===-1?'Du hast gepasst. ':hit?'Treffer. ':'Danebengelegen. ')+'In der Akte stand „'+row.answers[row.correct]+'“.';
          round++;show();
          (next.querySelectorAll('button')[nextFocus]||get('guess-reset')).focus();
        });
      }
      get('guess-reset').onclick=()=>{round=scoreA=scoreB=0;history=[];get('a-score').textContent='0';get('b-score').textContent='0';get('guess-result').textContent='';show();};
      show();
    }
  };

  const corrections = [
    ['Was schreibst du zuerst?',['Kurze Korrektur: Das Training findet in Halle B statt.','Alle bisherigen Beiträge sind falsch.','Die KI sagt, es könnte Halle B sein.']],
    ['Welche Grundlage nennst du?',['Der aktuelle Plan des Vereins nennt Halle B als Ausweichort.','In einem alten Screenshot steht Halle A.','Zwei Chats klingen sich ziemlich ähnlich.']],
    ['Was bleibt offen?',['Ob Zuschauende durch denselben Eingang kommen, kläre ich noch.','Alle Eingänge sind frei zugänglich.','Den Rest lasse ich ohne Hinweis weg.']]
  ];
  P.correction = {
    render:()=>prose('<p>Im Gruppenchat kursiert ein alter Screenshot mit „Halle A“. Der aktuelle Vereinsplan nennt Halle B als Ausweichort. Er sagt nichts über den Eingang für Zuschauende. Formuliere eine Nachricht, die jemand im Chat leicht weitergeben kann.</p>')+
      '<div class="builder"><div class="fields">'+corrections.map(([label,opts],i)=>'<div>'+select('message'+i,label,choices(opts))+'</div>').join('')+'</div><div class="typed"><h2>Deine Nachricht</h2><p id="message-text">Wähle je einen Satz.</p>'+buttons([['message-check','Nachricht prüfen'],['message-copy','Nachricht kopieren']])+status()+'</div></div>'+
      prose(saveButton()),
    bind:()=>{
      const fields=corrections.map((_,i)=>get('message'+i));
      const preview=()=>fields.map((field,i)=>corrections[i][1][field.value]).filter(Boolean).join(' ');
      fields.forEach(x=>x.onchange=()=>{get('message-text').textContent=preview()||'Wähle je einen Satz.';write('');});
      get('message-check').onclick=()=>{
        if(fields.some(x=>x.value==='')){write('Ergänze alle drei Sätze.');return;}
        const feedback=['Der Chat braucht die korrigierte, konkrete Ortsangabe.','Nenne den aktuellen Vereinsplan, damit andere die Stelle finden.','Die Eingangsfrage bleibt offen.'];
        write(fields.every(x=>x.value==='0')?'Die Nachricht trennt die korrigierte Angabe, ihre Quelle und die offene Frage.':fields.map((x,i)=>x.value==='0'?'':feedback[i]).filter(Boolean).join(' '),fields.every(x=>x.value==="0"));
      };
      get('message-copy').onclick=()=>preview()?RL.copy(preview(),get('activity-status'),'nachricht.txt'):write('Wähle zuerst einen Satz.');
    }
  };

  P.checkout = {
    render:()=>prose('<p>Du möchtest eine Eintrittskarte für dich. Dein Budget liegt bei 18 Euro. Du möchtest weder ein zusätzliches Paket noch Werbung. Geh bis zum Warenkorb und prüfe, ob deine Auswahl zum Auftrag passt.</p>')+
      '<div class="shop"><header><strong>Tonhalle West</strong><span>Probekauf</span></header><div class="shop-body" id="shop-body"></div></div>'+status()+
      prose('<h2>Wenn der Preis nach dem Klick steigt</h2><p>Ein zusätzlicher Service kann sinnvoll sein, wenn du ihn selbst wählst. In diesem Beispiel ist ein kostenpflichtiges Extra vorausgewählt und der Einstieg zeigt nur den Grundpreis. Solche Anordnungen können als <strong>Dark Patterns</strong> die Wahl in Richtung des Anbieters schieben. Schau vor dem Bestätigen auf den Gesamtpreis und die Liste der Positionen.</p>'+saveButton()),
    bind:()=>{
      let extra=true, ads=true;
      const body=get('shop-body');
      function offer(focus=false){
        body.innerHTML='<h2>Ticket für die Show</h2><p class="cost-big">16,00 €</p><p>Ein Platz im Saal.</p><button id="cart-go">Auswahl ansehen</button>';
        get('cart-go').onclick=()=>options(true);
        if(focus) get('cart-go').focus();
      }
      function options(focus=false){
        body.innerHTML='<h2>Optionen zum Ticket</h2><label class="tick"><input id="extra" type="checkbox" '+(extra?'checked':'')+'>Flexpaket dazu · 5,00 €</label><label class="tick"><input id="ads" type="checkbox" '+(ads?'checked':'')+'>Neuigkeiten per E-Mail erhalten</label><p class="muted">Bearbeitungsgebühr pro Ticket: 2,00 €.</p>'+buttons([['view-cart','Zum Warenkorb'],['shop-back','Zurück zum Angebot']]);
        get('extra').onchange=event=>{extra=event.target.checked;};
        get('ads').onchange=event=>{ads=event.target.checked;};
        get('view-cart').onclick=cart;
        get('shop-back').onclick=()=>offer(true);
        if(focus) get('extra').focus();
      }
      function cart(){
        const amount=18+(extra?5:0);
        body.innerHTML='<h2>Warenkorb</h2><dl class="receipt"><div><dt>Eintrittskarte</dt><dd>16,00 €</dd></div><div><dt>Bearbeitungsgebühr</dt><dd>2,00 €</dd></div>'+(extra?'<div><dt>Flexpaket</dt><dd>5,00 €</dd></div>':'')+'<div><dt>Werbe-E-Mails</dt><dd>'+(ads?'Ausgewählt':'Abgelehnt')+'</dd></div><div class="total"><dt>Gesamt</dt><dd>'+amount+',00 €</dd></div></dl><button id="cart-edit">Auswahl bearbeiten</button>';
        get('cart-edit').onclick=()=>options(true);
        get('cart-edit').focus();
        write(!extra&&!ads?'Der Warenkorb passt: 18 Euro, kein Zusatzpaket, keine Werbung.':(extra?'Das Flexpaket sprengt dein Budget. ':'Das Budget passt. ')+(ads?'Werbe-E-Mails sind noch eingeschaltet. ':'Werbe-E-Mails sind aus.'),!extra&&!ads);
      }
      offer();
    }
  };
  P.cost = {
    render:()=>prose('<p>Du brauchst einen Musikdienst für ein Projekt. Tarif A startet gratis und verlängert sich danach für 9 Euro im Monat. Das Zusatzpaket kostet 4 Euro in jedem bezahlten Monat. Tarif B kostet von Beginn an 7 Euro pro Monat, ohne Zusatzpaket.</p>')+
      '<div class="split-work"><div class="instrument"><h2>Angebote einstellen</h2><div class="fields"><label>Monate insgesamt <output id="months-out">3</output><input id="months" type="range" min="1" max="12" value="3"></label></div><label class="tick"><input id="bundle" type="checkbox" checked> Zusatzpaket bei Tarif A dazurechnen</label><p>Rechne erst im Kopf. Danach kannst du deine Rechnung prüfen.</p>'+buttons([['calculate','Gesamtpreis berechnen']])+status()+'</div><aside class="scoreboard"><h2>Gesamtpreis</h2><dl><div><dt>Tarif A</dt><dd id="cost-a">—</dd></div><div><dt>Tarif B</dt><dd id="cost-b">—</dd></div></dl><div id="cost-chart"></div></aside></div>'+
      prose('<h2>Wann kippt der Vergleich?</h2><p>Stell drei Monate ein. Vergleiche A mit und ohne Paket. Finde danach zwei Laufzeiten, bei denen jeweils ein anderer Tarif günstiger ist. Erkläre, wieso die Gratisphase bei längerer Nutzung weniger ins Gewicht fällt.</p>'+reveal('Rechenweg','<p>Bei A gilt: bezahlte Monate × Monatsgebühr mit oder ohne Extra. Die bezahlten Monate sind die gewählte Laufzeit minus den Gratis-Monat. Bei B: gewählte Monate × 7 Euro.</p>')),
    bind:()=>{
      const drawChart=()=>{get('cost-chart').innerHTML=RL.visuals.costChartSVG(+get('months').value,get('bundle').checked);};
      function changed(){get('months-out').textContent=get('months').value;get('cost-a').textContent='—';get('cost-b').textContent='—';drawChart();write('Neue Auswahl. Berechne die Gesamtpreise erneut.');}
      get('months').oninput=changed;get('bundle').onchange=changed;
      get('calculate').onclick=()=>{
        const month=+get('months').value, price=9+(get('bundle').checked?4:0);
        const a=(month-1)*price, b=month*7;
        get('cost-a').textContent=a+' €';get('cost-b').textContent=b+' €';
        drawChart();
        write('A: '+(month-1)+' × '+price+' €. B: '+month+' × 7 €. '+(a===b?'Beide kosten in diesem Fall gleich viel.':(a<b?'A':'B')+' ist '+Math.abs(a-b)+' € günstiger.'));
      };
      drawChart();
    }
  };

  P.cancel = {
    render:()=>prose('<p>Du testest einen fiktiven Streamingdienst. Stell dir vor, du möchtest eine Mitgliedschaft ausprobieren und später wieder beenden. Folge jeweils dem passenden Weg und achte darauf, an welchen Stellen du Zeit oder Aufmerksamkeit verlierst.</p>')+
      '<div class="split-work"><section class="shop"><header><strong>Tonpost</strong><span>Testoberfläche</span></header><div class="shop-body" id="cancel-body"></div></section><aside class="scoreboard"><h2>Schritte vergleichen</h2><dl><div><dt>Beitreten</dt><dd id="join-count">—</dd></div><div><dt>Beenden</dt><dd id="leave-count">—</dd></div></dl>'+buttons([['join-start','Beitritt testen'],['leave-start','Ausstieg testen']])+status()+'</aside></div>'+
      prose('<h2>Welcher Schritt ist nötig?</h2><p>Eine kurze Bestätigung kann versehentliches Beenden verhindern. Mehrere Angebote, Abfragen und versteckte Links können dich dagegen von einer Entscheidung abbringen, die du schon getroffen hast. Prüfe bei einem echten Abo, ob du eine Bestätigung bekommen hast und wo sie gespeichert ist.</p>'),
    bind:()=>{
      const join=[['Willkommen','Mitglied werden'],['Auswahl bestätigen','Mitgliedschaft bestätigen']];
      const leave=[['Dein Konto','Einstellungen'],['Einstellungen','Mitgliedschaft verwalten'],['Unser neues Angebot','Ohne Angebot fortfahren'],['Warum gehst du?','Ohne Begründung weiter'],['Ausstieg bestätigen','Mitgliedschaft beenden']];
      function flow(path, type, i, moveFocus) {
        const panel=get('cancel-body');
        if(i===path.length){
          panel.innerHTML='<h2>'+(type==='join'?'Beitritt erreicht':'Ausstieg erreicht')+'</h2><p>Der Testweg ist abgeschlossen.</p>';
          get(type+'-count').textContent=String(i);
          write('Du hast den Testweg in '+i+' Schritten abgeschlossen.');
          get(type+'-start').focus();
          return;
        }
        panel.innerHTML='<h2>'+path[i][0]+'</h2>'+(type==='leave'&&i===2?'<p>Du kannst auf Premium wechseln. Möchtest du das Angebot sehen?</p>':'')+'<button id="next-panel" class="'+(type==='leave'&&i>1?'secondary':'primary')+'">'+path[i][1]+'</button>';
        get('next-panel').onclick=()=>flow(path,type,i+1,true);
        if(moveFocus) get('next-panel').focus();
      }
      get('join-start').onclick=()=>flow(join,'join',0,true);
      get('leave-start').onclick=()=>flow(leave,'leave',0,true);
      flow(join,'join',0,false);
    }
  };

  P.fair = {
    render:()=>prose('<p>Ein App-Team fragt nach deiner Zustimmung zu personalisierter Werbung. Du kannst drei Teile der Abfrage umbauen. Prüfe danach, ob dein Gegenüber auf Anhieb erklären kann, was beide Knöpfe bewirken.</p>')+
      '<div class="builder"><div class="fields"><div>'+select('purpose','Erklärung',[['vague','„App verbessern“'],['clear','Zweck und verwendete Daten nennen']])+'</div><div>'+select('default-choice','Voreinstellung',[['on','Optionales Häkchen bereits gesetzt'],['off','Option bewusst auswählen lassen']])+'</div><div>'+select('buttons-choice','Entscheidung',[['hide','„Weiter“ groß, Ablehnung in Einstellungen'],['equal','Beide Wege direkt und verständlich anbieten']])+'</div>'+buttons([['fair-check','Gestaltung prüfen']])+status()+'</div><section class="consent" aria-label="Vorschau der Testabfrage" id="consent"></section></div>'+
      prose('<h2>Woran würdet ihr die neue Fassung messen?</h2><p>Fragt nach dem Klick erst, was sich an der Werbung und den optionalen Daten ändert. Prüft dann, wie leicht Ablehnen und Zustimmen zu finden sind. Eine hohe Zustimmungsrate allein genügt für diesen Vergleich nicht.</p>'+saveButton()),
    bind:()=>{
      const fields=['purpose','default-choice','buttons-choice'];
      fields.forEach((id,i)=>get(id).selectedIndex=1);
      const values=()=>fields.map(id=>get(id).value);
      const render=()=>{
        const [purpose,setting,layout]=values();
        get('consent').innerHTML='<h2>Werbung in der App</h2><p>'+(purpose==='clear'?'Wenn du zustimmst, verwendet die App deine angesehenen Inhalte, um Werbung auszuwählen. Du kannst die App auch ohne diese Einstellung nutzen.':'Hilf uns, deine App zu verbessern.')+'</p><label class="tick"><input type="checkbox" '+(setting==='on'?'checked':'')+'> Personalisierte Werbung</label><div class="actions"><button id="mock-yes" class="'+(layout==='equal'?'secondary':'primary')+'">'+(layout==='equal'?'Auswahl speichern':'Weiter')+'</button><button id="mock-no" class="'+(layout==='equal'?'secondary':'quiet')+'">'+(layout==='equal'?'Ohne Personalisierung verwenden':'Weitere Einstellungen')+'</button></div>';
        get('mock-yes').onclick=()=>write('Vorschau: '+(get('consent').querySelector('input').checked?'Personalisierung wäre aktiviert.':'Personalisierung wäre aus.'));
        get('mock-no').onclick=()=>write(layout==='equal'?'Vorschau: Personalisierung wäre aus.':'Vorschau: Du müsstest die Ablehnung in einem weiteren Menü suchen.');
      };
      fields.forEach((id,i)=>get(id).onchange=()=>{
        if(!get(id).value)get(id).selectedIndex=1;
        render();write('');
      });
      get('fair-check').onclick=()=>{
        const [purpose,setting,layout]=values();
        const problems=[];
        if(purpose!=='clear')problems.push('„Verbessern“ sagt nicht, welche Daten genutzt werden.');
        if(setting!=='off')problems.push('Das vorausgewählte Häkchen kann übersehen werden.');
        if(layout!=='equal')problems.push('Der Weg zur Ablehnung ist weniger sichtbar und erfordert einen Umweg.');
        write(problems.join(' ') || 'Die Abfrage erklärt Zweck und Auswahl. Beide Wege sind direkt erreichbar.',!problems.length);
      };
      render();
    }
  };
  P.metrics = {
    render:()=>prose('<p>Ein Musikdienst probiert zwei Abfragen. In A sind Zusatzkosten und Ablehnung deutlich zu sehen. In B steht der Preis im nächsten Fenster. Beide Fassungen wurden jeweils 100 Personen gezeigt.</p>')+
      RL.visuals.abMetricsHTML()+
      '<div class="table-wrap"><table><caption>Ergebnisse aus dem fiktiven Test</caption><thead><tr><th>Messwert</th><th>Fassung A</th><th>Fassung B</th></tr></thead><tbody><tr><th>Zusatzpaket gewählt</th><td>32</td><td>48</td></tr><tr><th>Preis richtig genannt</th><td>73</td><td>45</td></tr><tr><th>Später Kosten beanstandet</th><td>3</td><td>14</td></tr></tbody></table></div>'+
      '<div class="instrument"><h2>Welche Aussagen trägt die Tabelle?</h2>'+checkBoxes(['In B wurde das Paket häufiger gewählt.','Die Teilnehmenden in B fanden das Paket nachweislich attraktiver.','In A konnten mehr Teilnehmende den Preis nennen.','Die Tabelle allein beweist, welches Detail welche Wirkung hatte.','Wer die Zahl der Käufe betrachtet, übersieht den Unterschied beim Preisverständnis.'])+buttons([['metrics-check','Aussagen prüfen']])+status()+'</div>'+
      prose('<h2>Entwirf den nächsten Vergleich</h2><p>Ändere im nächsten Test nur, wann der Preis sichtbar ist. Lass Beschriftung und Reihenfolge gleich. Frage direkt danach: „Was kostet das gewählte Paket?“ Was würdest du zusätzlich beobachten, wenn eine Testperson den Preis versteht und trotzdem aus Versehen bestellt?</p>'),
    bind:()=>{get('metrics-check').onclick=()=>{
      const values=selected();
      write(values.length===3&&[0,2,4].every(n=>values.includes(n))?'Die drei Aussagen beschreiben beobachtete Unterschiede. Die Tabelle erklärt noch nicht, welches Detail sie verursacht hat.':'Lies die Werte zu Entscheidung, Verständnis und Beschwerden getrennt. „Häufiger gewählt“ lässt offen, ob das Angebot attraktiver war.',values.length===3&&[0,2,4].every(n=>values.includes(n)));
    };}
  };

  P.project = {
    render: ({caseId}) => {
      const current=RL.projectCases[caseId];
      const taskInput=current.tasks.map(([label,opts],i)=>'<fieldset><legend>'+label+'</legend>'+select('project-'+i,'Dein nächster Schritt',choices(opts))+'<p class="feedback" id="project-feedback-'+i+'"></p></fieldset>').join('');
      const notesInput=(current.prompts||['Kurzer Hinweis für die Übergabe (optional)']).map((label,i)=>'<label>'+label+'<textarea id="project-note-'+i+'" rows="2" maxlength="400"></textarea></label>').join('');
      return '<blockquote class="case-quote">'+current.brief+'</blockquote><div class="evidence"><aside><h2>Unterlagen</h2>'+current.documents.map(([title,text],i)=>sourceCard([String.fromCharCode(65+i),title,text])).join('')+'</aside><section><h2>Dein Vorschlag</h2>'+taskInput+notesInput+buttons(current.tasks.length?[['project-check','Vorschlag abgleichen'],['project-save','Vorschlag herunterladen']]:[['project-save','Prüfnotiz herunterladen']])+status()+'</section></div>'+
        prose('<h2>Gegenprobe</h2><p>'+current.extra+'</p>');
    },
    bind: ({caseId}) => {
      const current=RL.projectCases[caseId];
      const values=()=>current.tasks.map((_,i)=>get('project-'+i).value);
      if(current.tasks.length) get('project-check').onclick=()=>{
        const picked=values();
        let correct=0;
        current.tasks.forEach(([, ,answer,why],i)=>{
          const pass=picked[i]!==''&&+picked[i]===answer;
          if(pass)correct++;
          RL.ui.mark(get('project-feedback-'+i),picked[i]===''?null:pass);
          get('project-feedback-'+i).textContent=picked[i]===''?'Wähle einen Schritt.':(pass?'Passt. ':'Hier fehlt etwas. ')+why;
        });
        write(correct+' von '+current.tasks.length+' Vorschlägen passen zu den Unterlagen.');
      };
      get('project-save').onclick=()=>{
        const picked=values(), labels=current.prompts||['Hinweis'];
        const notes=labels.map((label,i)=>[label,get('project-note-'+i).value.trim()]);
        if(!picked.some(Boolean)&&!notes.some(([,note])=>note)){write('Wähle einen Schritt oder schreibe einen Stichpunkt.');return;}
        const decisions=current.tasks.map(([label,opts],i)=>label+': '+(opts[picked[i]]||'Offen'));
        RL.download('meine-pruefnotiz.txt',[current.brief,...decisions,...notes.filter(([,note])=>note).map(([label,note])=>label+': '+note)].join('\n\n'));
        write('Deine Prüfnotiz wurde heruntergeladen.');
      };
    }
  };
})();
