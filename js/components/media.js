(() => {
  const img = RL.imageModel;
  const { get, buttons, status, saveButton } = RL.ui;
  const prompts = ['Grüner Baum, rotes Geschenk','Blauer Baum, rotes Geschenk','Grüner Baum, blaues Geschenk','Blauer Baum, blaues Geschenk','Grüner Baum, goldenes Geschenk','Schwarz-Weiß-Foto'];
  const options=place=>img.seeds(place).map(n=>'<option>'+n+'</option>').join('');
  const seedSelect='<label>Startzahl<select id="seed">'+options(-1)+'</select></label>';
  const settings = seedSelect + '<label>Bildbeschreibung<select id="description">'+prompts.map((text,i)=>'<option value="'+i+'">'+text+'</option>').join('')+'</select></label><label>Szene<select id="location"><option value="-1">Offen lassen</option><option value="0">Am Waldrand</option><option value="1">Am Fenster</option><option value="2">Aus Papier</option></select></label>';
  function seedMenu(onChange){
    const menu=get('seed'),location=get('location');
    const refresh=(requested=+menu.value)=>{
      const available=img.seeds(+location.value);
      menu.innerHTML=options(+location.value);
      menu.value=available.includes(requested)?requested:available.find(n=>(n<30)===(requested<30));
      onChange?.();
    };
    location.onchange=()=>refresh();
    return refresh;
  }
  const advance=()=>{
    const menu=get('seed');
    menu.selectedIndex=(menu.selectedIndex+1)%menu.length;
  };
  const sample=(n,p)=>img.sample(n,p,+get('location').value);
  const finalImage=(n,p)=>sample(n,p).at(-1);
  const figures=labels=>'<div class="image-pair">'+labels.map(([id,label,alt],i)=>'<figure><div class="negative"><canvas id="'+id+'" role="img" aria-label="'+alt+'"></canvas><span>'+(i?'B · Versuch':'A · Vorlage')+'</span><button class="lens" data-full="'+id+'" aria-label="'+label+' vergrößern">'+RL.icon('expand')+'</button></div><figcaption id="'+id+'-caption">'+label+'</figcaption></figure>').join('')+'</div>';
  const mapTools='<div class="map-tools"><button class="secondary" id="difference" aria-pressed="false">Unterschiede zeigen</button><button class="secondary" id="save-photo">PNG sichern</button></div><div class="delta" hidden><canvas id="delta-map" role="img" aria-label="Gelb markiert veränderte Bildbereiche"></canvas><p>Gelb zeigt Änderungen. Je heller eine Stelle leuchtet, desto stärker weicht mindestens ein Farbkanal ab. Dunkelblau bedeutet unverändert.</p></div>';

  const seed = () => {
    const field = get('seed');
    if (!field.checkValidity() || field.value === '') {
      get('activity-status').textContent = field.type==='number' ?
        'Gib eine ganze Startzahl von 0 bis 999999 ein.' : 'Wähle eine Startzahl für diese Szene.';
      field.focus();
      return undefined;
    }
    return Number(field.value);
  };
  function draw(id, frame, caption) {
    img.draw(get(id), frame);
    if (caption) get(id+'-caption').textContent = caption;
  }
  RL.media = {
    imagePair: {
      render: () => `<div class="prose"><p>Zwei Abzüge, dieselbe Startzahl. Ändere zuerst nur die Geschenkfarbe. Woran würdest du erkennen, dass der Rest des Bildes exakt gleich geblieben ist?</p></div>
        <div class="instrument photo-machine"><div class="lab-cap"><b>Variantenstudio</b><span>Simulation · 24 Schritte</span></div>${figures([['reference','Fester Vergleich','Vergleichsmotiv mit Baum und Geschenk'],['result','Neuer Versuch','Erzeugtes Motiv mit Baum und Geschenk']])}
          <div class="render-track" hidden><i></i></div><div class="fields">${settings}</div>
          <p>Die <strong>Startzahl</strong>, auch <strong>Seed</strong> genannt, bestimmt das anfängliche Zufallsmuster. Die Beschreibung heißt <strong>Prompt</strong>. Bei offener Szene hast du sechs Startzahlen zur Wahl. Legst du den Ort fest, bleiben die beiden passenden übrig.</p>
          ${buttons([['run','Bild erzeugen'],['pin','Als A festhalten'],['vary','Neue Startzahl']])}${status()}${mapTools}<div class="photo-strip" aria-label="Letzte Versuche"></div>
          <details><summary>Was wird hier berechnet?</summary><p>Das Modell vergleicht Rauschen mit verkleinerten Ansichten von sechs vorbereiteten KI-Bildern. Sechs Startzahlen stehen zur Wahl. Jede Zahl führt zu einer eigenen Vorlage. Bei 25 und 31 siehst du zum Beispiel den Waldrand bei Dämmerung und im Morgenlicht. Die Wörter für Baum und Paket steuern hier gezielt die Farben. Ein großes Bildmodell kann dabei auch die Form neu erfinden.</p></details>
        </div><section class="prose"><h2>Teste drei Kombinationen</h2><ol><li>Erzeuge mit der Startzahl 24 zweimal das gleiche Motiv. Was bleibt identisch?</li><li>Lass den Text stehen und probiere bei offener Szene 25, 26 und 30. Welche Details ändern sich, welche bleiben erkennbar?</li><li>Kehr zu 24 zurück und ändere nur die Beschreibung. Was ändert sich, obwohl der Start gleich ist?</li></ol><details><summary>Was der Test zeigt</summary><p>Mit gleichen Eingaben liefert dieses Modell dasselbe Ergebnis. Die Startzahl steuert den Zufall. Die Beschreibung lenkt, welche Bilder entstehen können. Hier sind die sechs Ansichten vorausgewählt. Bei anderen Generatoren können sich Bilder trotz neuer Startzahl stark ähneln. Wenn du eine Fassung später wieder brauchst, sichere auch die Datei und die Einstellungen.</p></details></section>
        ${saveButton()}`,
      bind: () => {
        const refresh=seedMenu();
        let baseline=finalImage(24,0),frame=baseline,current,stop;
        const caption=f=>'Startzahl '+f.seed+' · '+f.name+' · '+prompts[f.type];
        const compare=RL.photo.compare('result',()=>frame);
        const history=get('result').closest('.photo-machine').querySelector('.photo-strip');
        function present(f,remember){
          frame=f;current=caption(f);draw('result',f,current);
          const {changed,total}=compare(baseline,f);
          get('activity-status').textContent=changed ? RL.number(changed)+' Bildpunkte unterscheiden sich von A ('+RL.percent(changed,total)+'). '+(f.id===baseline.id?'Die Perspektive blieb gleich.':'Auch der Bildausschnitt oder der Ort hat gewechselt.') : 'Beide Bilder sind an allen Bildpunkten gleich.';
          if(!remember)return;
          const card=document.createElement('button');
          card.innerHTML='<canvas width="144" height="96"></canvas><span>'+f.seed+'</span>';
          card.setAttribute('aria-label','Zurückholen · '+current);
          card.querySelector('canvas').getContext('2d').drawImage(get('result'),0,0,144,96);
          card.onclick=()=>{stop?.();get('description').value=f.type;get('location').value=f.place;refresh(f.seed);present(f,false);};
          history.prepend(card);if(history.children.length>5)history.lastChild.remove();
        }
        draw('reference',baseline,caption(baseline));present(baseline,false);
        const run=()=>{
          const n=seed();if(n===undefined)return;
          stop?.();const frames=sample(n,+get('description').value);
          stop=RL.photo.play(frames,()=>present(frames.at(-1),true));
        };
        get('run').onclick=run;
        get('pin').onclick=()=>{
          baseline=frame;draw('reference',frame,current);compare(frame,frame);
          get('activity-status').textContent='Das Ergebnis ist als A festgehalten.';
        };
        get('vary').onclick=()=>{advance();run();};
        return ()=>stop?.();
      }
    },
    diffusion: {
      render: () => `<div class="prose"><p>Zieh den Regler langsam vom bunten Rauschen nach rechts. Ab wann erkennst du eine Form?</p></div>
      <div class="instrument dark">
        <div class="diffusion-layout"><div class="image-pair">
          <figure><canvas id="frame" role="img" aria-label="Berechneter Zustand zwischen Rauschen und Motiv"></canvas><figcaption id="frame-caption">Bildzustand</figcaption></figure>
          <figure id="diffusion-reference" hidden><canvas id="pinned-frame" role="img" aria-label="Festgehaltener Zustand zum Vergleich"></canvas><figcaption id="pinned-frame-caption"></figcaption></figure>
        </div>
          <div><div id="phase" class="phase"></div><label>Bildzustand <output id="step-out">0 / 24</output><input id="step" type="range" min="0" max="24" value="0"></label>
          ${buttons([['animation','Entwicklung abspielen'],['diffusion-pin','Bildzustand zum Vergleich festhalten']])}
          <details><summary>Einen anderen Verlauf ausprobieren</summary><div class="fields">${settings}</div><button id="rerun">Neuen Verlauf berechnen</button></details>${status()}</div>
        </div>
      </div>
      <section class="reading-columns"><div><h2>Wie lernt das Modell?</h2><p>Im Training werden viele Beispielbilder künstlich gestört. Das Modell übt an diesen gestörten Bildern, den Rauschanteil zu schätzen. Aus vielen Beispielen lernt es, welche Muster für Bilder typisch sind.</p></div><div><h2>Was passiert beim Erzeugen?</h2><p>Ein Diffusionsmodell beginnt bei einer neuen Textanfrage oft mit Zufallsrauschen. Es schätzt wiederholt, wie der aktuelle Zustand näher an einem plausiblen Bild liegen könnte. Die Beschreibung beeinflusst diese Schätzungen. Dieser Ablauf gehört zur <strong>Diffusion</strong>.</p></div></section>
      <section class="prose"><h2>Gleicher Anfang, anderer Auftrag</h2><p>Wähle die gleiche Startzahl mit einem anderen Text. Vergleiche den ersten und den letzten Bildzustand. Erkläre deinem Gegenüber, an welcher Stelle sich die beiden Anfragen auswirken.</p>
      <details><summary>Wie diese Simulation rechnet</summary><p>Der Browser kennt sechs vorbereitete KI-Bilder mit je vier Ausschnitten. Die Startzahl wählt eine Vorlage und bestimmt das Rauschen. Bei jedem Schritt berechnet der Browser, welche Ausschnitte zum aktuellen Bildzustand passen. Aus der Verteilung schätzt er den nächsten Zustand in einem kleinen Raster. Eine Vorschau legt nach und nach die Details der passenden Vorlage frei. Die Farben werden separat angepasst. Bildgeneratoren mit neuronalen Netzen lernen aus viel größeren Datensätzen. Viele rechnen in einer komprimierten Darstellung und wandeln das Ergebnis am Schluss in ein Bild um.</p></details></section>`,
      bind: () => {
        seedMenu();
        let runSeed = 24, runPrompt = 0;
        let frames = sample(runSeed,runPrompt);
        let timer = null;
        const range = get('step');
        const animation = get('animation');
        const stop = () => {clearInterval(timer); timer=null; animation.textContent='Entwicklung abspielen';};
        const render = () => {
          const step = +range.value;
          get('step-out').textContent = step+' / 24';
          get('phase').textContent=step===0?'Reines Rauschen':step<7?'Erste Farbflächen':step<16?'Die Konturen setzen sich durch':step<24?'Feine Strukturen kommen hinzu':'Prüfe die Nadeln und das Band';
          draw('frame',frames[step],step === 0 ? 'Zufallsmuster' : step === 24 ? 'Erzeugtes Motiv' : 'Zwischenbild '+step);
        };
        range.oninput = () => {stop(); render();};
        get('diffusion-pin').onclick = () => {
          stop();
          const step = Number(range.value);
          get('diffusion-reference').hidden = false;
          draw('pinned-frame',frames[step],'Vergleich · Schritt '+step+' · Startzahl '+runSeed+' · '+prompts[runPrompt]);
          get('activity-status').textContent = 'Bildzustand '+step+' festgehalten. Du kannst einen anderen Verlauf berechnen.';
        };
        animation.onclick = () => {
          if (timer) {stop(); return;}
          range.value = 0; render(); animation.textContent='Anhalten';
          timer = setInterval(() => {range.value=+range.value+1; render(); if(+range.value===24) stop();},165);
        };
        get('rerun').onclick = () => {
          const number = seed();
          if (number === undefined) return;
          stop();
          runSeed = number;
          runPrompt = Number(get('description').value);
          frames = sample(runSeed,runPrompt);
          range.value = 0; render();
          get('activity-status').textContent = 'Verlauf neu berechnet.';
        };
        render();
        return stop;
      }
    },
    mask: {
      render: () => `<div class="prose"><p>Markiere das rote Geschenk mit der Maus oder den Pfeiltasten und der Leertaste. Färbe es blau, ohne den Baum zu verändern.</p></div>
        <div class="instrument">
          <div class="editing-pair">
            <figure><div class="mask-picture"><canvas id="original" role="img" aria-label="Original mit rotem Geschenk unten rechts"></canvas><div id="mask-cells" class="mask-cells" role="group" aria-label="Maske für die Bildbearbeitung">${Array.from({length:96},(_,i)=>'<button type="button" aria-pressed="false" aria-label="Feld '+(Math.floor(i/12)+1)+', '+(i%12+1)+'" data-cell="'+i+'"></button>').join('')}</div></div><figcaption>Original · wähle Felder über dem Geschenk</figcaption></figure>
            <figure><canvas id="edited" role="img" aria-label="Bearbeitung des Originalbildes"></canvas><figcaption id="edited-caption">Ergebnis</figcaption></figure>
          </div>
          ${buttons([['gift','Geschenk markieren'],['wide','Geschenk und Umgebung markieren'],['clear','Auswahl leeren']],'secondary')}
          <div class="fields"><label>Bearbeitung<select id="edit-mode"><option value="mask">Nur markierten Bereich ändern</option><option value="global">Gesamtes Bild als Vorlage nutzen</option><option value="new">Neues Bild nur aus Text erzeugen</option></select></label></div>
          <details><summary>Stärke und Startzahl ändern</summary><div class="fields"><label>Stärke <output id="strength-out">90 %</output><input id="strength" type="range" min="0" max="100" step="5" value="90"></label>${seedSelect}</div><p>Die Stärke mischt hier Original und Bearbeitung. Ein Bildmodell kann stattdessen stärkeres Rauschen hinzufügen und das Motiv neu aufbauen. Bei 0 % bleibt die Vorlage gleich.</p></details>
          ${buttons([['apply','Bearbeitung anwenden'],['original-again','Original wiederherstellen']])}${status()}${mapTools}
        </div><section class="prose"><h2>Wie bleibt der Baum gleich?</h2><p>Bei der lokalen Farbkorrektur bleibt die Kamera fest. Die Startzahl wirkt hier nur beim Erzeugen einer neuen Ansicht. Die Markierung heißt <strong>Maske</strong>. Sie zeigt, wo sich das Bild ändern darf. Wenn die KI diesen Teil passend zur Umgebung neu füllt, heißt das <strong>Inpainting</strong>.</p><p>Erzeuge ein neues Bild, probiere danach das gesamte Bild als Vorlage und grenze zum Schluss das Geschenk mit der Maske ein. Vergleiche Baumschmuck, Geschenkband und Hintergrund. Decke anschließend nur einen Teil des Geschenks ab und prüfe die Schnittkante.</p><details><summary>Wo die Simulation vereinfacht</summary><p>Hier werden die neu berechneten Pixel in das Original kopiert. Außerhalb der Maske bleiben die Pixel exakt gleich. Bei anderen Programmen hängt das vom Werkzeug ab. Prüfe nach dem Speichern zusätzlich die tatsächlich exportierte Datei.</p></details></section>
        ${saveButton()}`,
      bind: () => {
        const original = img.scene(0,0);
        const modeMenu=get('edit-mode');
        const syncMode=()=>{
          get('seed').disabled=modeMenu.value==='mask';
          get('strength').disabled=modeMenu.value==='new';
        };
        modeMenu.onchange=syncMode;syncMode();
        let latest=original;
        const compare=RL.photo.compare('edited',()=>latest);
        compare(original,latest);
        const cells = [...get('mask-cells').querySelectorAll('button')];
        const area = () => cells.map(button=>button.getAttribute('aria-pressed')==='true');
        const set = (filter) => cells.forEach((button,i)=>button.setAttribute('aria-pressed',String(filter(i%12,Math.floor(i/12)))));
        const previewMsg = () => {get('activity-status').textContent=area().filter(Boolean).length+' Felder ausgewählt. Wende die Bearbeitung an, um das Ergebnis zu sehen.';};
        cells.forEach((button,i) => {
          button.tabIndex = i === 0 ? 0 : -1;
          button.onclick = () => {button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')==='false')); previewMsg();};
          button.onkeydown = event => {
            const delta = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-12,ArrowDown:12}[event.key];
            if (delta === undefined) return;
            event.preventDefault();
            const next = cells[RL.clamp(i+delta,0,cells.length-1)];
            button.tabIndex=-1; next.tabIndex=0; next.focus();
          };
        });
        draw('original',original); draw('edited',original,'Originalzustand');
        set((x,y)=>x>=7&&x<=9&&y>=5&&y<=7);
        get('gift').onclick=()=>{set((x,y)=>x>=7&&x<=9&&y>=5&&y<=7);previewMsg();};
        get('wide').onclick=()=>{set((x,y)=>x>=6&&x<=10&&y>=4);previewMsg();};
        get('clear').onclick=()=>{set(()=>false);previewMsg();};
        get('strength').oninput=()=>{get('strength-out').textContent=get('strength').value+' %';};
        get('original-again').onclick=()=>{latest=original;compare(original,original);draw('edited',original,'Originalzustand');get('activity-status').textContent='Das Ergebnis zeigt wieder das Original.';};
        get('apply').onclick=()=>{
          const number = seed();
          if (number === undefined) return;
          const mask = area();
          const mode = get('edit-mode').value;
          if (mode==='mask' && !mask.some(Boolean)) {get('activity-status').textContent='Markiere mindestens ein Feld.';return;}
          const result = mode==='mask'?img.scene(0,2):img.sample(number,2).at(-1);
          const edited = mode==='new'?result:img.composite(original,result,mode==='mask'?mask:null,+get('strength').value/100);
          latest=edited;
          const difference=compare(original,edited,mask);
          draw('edited',edited,get('edit-mode').selectedOptions[0].textContent);
          get('activity-status').textContent=RL.number(difference.changed)+' von '+RL.number(difference.total)+' Bildpunkten geändert. '+RL.number(difference.outside)+' davon liegen außerhalb der Markierung.';
        };
      }
    }
  };
  function makePlayer() {
    let audio, voices = [], playback = 0;
    function stop() {
      playback++;
      voices.forEach(node => {try {node.stop();} catch {}});
      voices = [];
    }
    async function play(notes, label, speed=.26, type='sine') {
      stop();
      const id = playback;
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        audio ||= new Audio();
        await audio.resume();
        if (id !== playback) return;
        const start = audio.currentTime+.05;
        notes.forEach((note,i) => {
          if (note === null) return;
          const oscillator = audio.createOscillator(), gain = audio.createGain();
          const time = start+i*speed;
          oscillator.type = type;
          oscillator.frequency.value = 440 * 2 ** ((RL.musicModel.midi[note]-69)/12);
          gain.gain.setValueAtTime(.001,time);
          gain.gain.linearRampToValueAtTime(.075,time+.018);
          gain.gain.exponentialRampToValueAtTime(.001,time+speed*.9);
          oscillator.connect(gain); gain.connect(audio.destination);
          oscillator.start(time); oscillator.stop(time+speed*.93);
          voices.push(oscillator);
        });
        get('activity-status').textContent = label;
      } catch {
        if (id === playback) get('activity-status').textContent='Ton konnte nicht abgespielt werden. Nutze die sichtbare Tonfolge.';
      }
    }
    return {play, stop, dispose:()=>{stop(); if(audio) audio.close().catch(()=>{});}};
  }
  function notesView(notes, locked=0) {
    return '<ol class="notes" aria-label="Tonfolge">'+notes.map((n,i)=>'<li class="'+(i<locked?'locked':'')+'">'+(n===null?'Pause':RL.musicModel.names[n])+'</li>').join('')+'</ol>';
  }
  RL.media.melody = {
    render: () => `<div class="prose"><p>In der Reihe siehst du die Töne von links nach rechts. Drücke auf „Anhören“ oder vergleiche die Namen untereinander. Wenn ein Anfang schon passt, kannst du ihn festhalten und nur den Rest neu erzeugen.</p></div><div class="instrument sound">
      <div id="notes"></div><label class="tick"><input id="lock" type="checkbox"> Erste acht Töne behalten</label>
      ${buttons([['play','Anhören'],['stop','Ton stoppen'],['new-music','Neue Fortsetzung'],['before','Vorige Fassung hören']])}
      <details><summary>Zufall und Klangfolge einstellen</summary><div class="fields"><label>Startzahl<input id="seed" type="number" min="0" max="999999" value="24"></label>
      <label>Muster<select id="mood"><option value="0">Viele vertraute Akkordtöne</option><option value="1">Weitere Sprünge</option><option value="2">Mehr Wiederholungen</option></select></label>
      <label>Temperatur <output id="temperature-out">1,0</output><input id="temperature" type="range" min="0.2" max="2" step="0.1" value="1"></label></div><p>Bei niedriger <strong>Temperatur</strong> bekommt der wahrscheinlichste nächste Ton mehr Gewicht. Bei höherer Temperatur kommen auch seltenere Fortsetzungen öfter infrage.</p><button id="same">Mit diesen Einstellungen erzeugen</button></details>${status()}
      </div><section class="prose"><h2>Woran erkennst du eine erhaltene Melodie?</h2><p>Erzeuge mit gleicher Startzahl zweimal dieselbe Folge. Ändere danach nur die Temperatur und zähle direkte Wiederholungen. Halte anschließend die erste Hälfte fest und ändere noch einmal die Startzahl. Vergleiche die ersten acht Töne mit der vorigen Version.</p><details><summary>Wie die Töne ausgewählt werden</summary><p>Unsere Demo legt einfache Übergangswahrscheinlichkeiten für acht Tonhöhen fest. Ein Modell wie MusicGen lernt stattdessen aus Audio und arbeitet mit komprimierten Tonaufnahmen. Die Demo zeigt Zufall, Wiederholung und den Erhalt eines Abschnitts.</p></details></section>`,
    bind: () => {
      const player = makePlayer();
      let notes = RL.musicModel.melody(24), previous = null;
      const render = () => {get('notes').innerHTML=notesView(notes,get('lock').checked?8:0);get('before').disabled=!previous;};
      function generate(changeSeed) {
        if (changeSeed) get('seed').value=(Number(get('seed').value)+1)%1000000;
        const number = seed();
        if (number===undefined) return;
        player.stop(); previous=notes;
        const keep = get('lock').checked ? previous.slice(0,8) : [];
        notes=RL.musicModel.melody(number,+get('temperature').value,+get('mood').value,keep);
        const changed = notes.filter((n,i)=>n!==previous[i]).length;
        render();
        get('activity-status').textContent=changed+' von 16 Tönen unterscheiden sich von der vorigen Fassung.';
      }
      get('lock').onchange=render;
      get('temperature').oninput=()=>{get('temperature-out').textContent=RL.number(+get('temperature').value);};
      get('new-music').onclick=()=>generate(true); get('same').onclick=()=>generate(false);
      get('play').onclick=()=>player.play(notes,'Aktuelle Fassung wird abgespielt.');
      get('before').onclick=()=>player.play(previous,'Vorige Fassung wird abgespielt.');
      get('stop').onclick=()=>{player.stop();get('activity-status').textContent='Wiedergabe gestoppt.';};
      render(); return player.dispose;
    }
  };
  RL.media.blind = {
    render: () => `<div class="prose"><p>Beide Varianten starten mit derselben Zahl. Hör genau hin. Wo wiederholt sich derselbe Ton häufiger?</p></div>
    <div class="instrument sound"><div id="blind-samples"></div>
      ${buttons([['reveal','Einstellungen aufdecken'],['next-pair','Nächstes Paar'],['stop','Ton stoppen']])}
      <p class="feedback" id="blind-result" role="status"></p>
      <section id="blind-record" class="blind-record" hidden><h2>Vergleichsprotokoll</h2><p id="blind-tally"></p><ol id="blind-history"></ol></section>${status()}</div><section class="prose"><h2>Vergleiche mehrere Paare</h2><p>Wann macht die kühnere Variante mehr Sprünge? Findest du ein Paar, bei dem beide fast gleich klingen? Eine Einstellung verändert Auswahlwahrscheinlichkeiten. Jede einzelne Tonfolge bleibt eine Stichprobe.</p></section>`,
    bind: () => {
      const player = makePlayer();
      let round = 0, pair = [], temperatures = [];
      const trials=[24,43,98,219,722,418];
      const compared = new Map();
      const repetitions = notes => notes.filter((note,i)=>i>0&&note===notes[i-1]).length;
      function refresh() {
        player.stop();
        temperatures = round%2===0 ? [1.8,.4] : [.4,1.8];
        pair = temperatures.map(t=>RL.musicModel.melody(trials[round%trials.length],t));
        get('blind-samples').innerHTML=pair.map((notes,i)=>'<div class="sound-strip"><button data-play="'+i+'">Fassung '+(i?'B':'A')+' hören</button>'+notesView(notes)+'</div>').join('');
        get('blind-samples').querySelectorAll('[data-play]').forEach(button=>button.onclick=()=>player.play(pair[+button.dataset.play],'Fassung '+(+button.dataset.play?'B':'A')+' wird abgespielt.'));
        get('blind-result').textContent='';
        get('activity-status').textContent='';
      }
      get('next-pair').onclick=()=>{round++;refresh();get('activity-status').textContent='Neues Vergleichspaar geladen.';};
      get('stop').onclick=()=>{player.stop();get('activity-status').textContent='Wiedergabe gestoppt.';};
      get('reveal').onclick=()=>{
        const values = pair.map(repetitions);
        get('blind-result').textContent=values.map((count,i)=>(i?'B':'A')+': Temperatur '+RL.number(temperatures[i])+', '+count+' direkte Wiederholungen').join(' · ');
        const low = temperatures.indexOf(.4);
        const trial = round % trials.length;
        compared.set(trial,[values[low],values[1-low]]);
        const results = [...compared];
        const lower = results.filter(([, [a,b]])=>a>b).length;
        const higher = results.filter(([, [a,b]])=>a<b).length;
        get('blind-record').hidden = false;
        get('blind-history').replaceChildren(...results.map(([index,[a,b]])=>{
          const row = document.createElement('li');
          row.textContent = 'Paar '+(index+1)+': '+a+' bei niedriger, '+b+' bei höherer Temperatur';
          return row;
        }));
        const total = results.length===1 ? '1 Paar' : results.length+' Paare';
        get('blind-tally').textContent = total+' · mehr Wiederholungen bei niedriger Temperatur: '+lower+' · bei höherer: '+higher+' · gleich: '+(results.length-lower-higher);
      };
      refresh(); return player.dispose;
    }
  };
  const tracks = [
    {label:'A', notes:[0,2,4,7,4,2,0,2,0,2,4,7,4,2,0,2], pace:.16, tone:'triangle'},
    {label:'B', notes:[0,null,2,null,4,null,2,null,0,null,2,null,4,null,2,null], pace:.29, tone:'sine'},
    {label:'C', notes:[0,2,4,7,4,2,0,0,null,null,null,null,null,null,null,null], pace:.24, tone:'sine'}
  ];
  RL.media.audioBrief = {
    render: () => `<div class="prose"><p>Hör dir alle drei Entwürfe an. Welcher passt zum Start, welcher lässt Platz für eine Ansage und welcher klingt nach einem Schluss?</p></div>
    <div class="instrument sound">${tracks.map((t,i)=>'<div class="sound-strip"><button data-track="'+i+'">Entwurf '+t.label+' hören</button>'+notesView(t.notes)+'</div>').join('')}
    <div class="fields">${['Eröffnung ohne Sprache','Musik unter der Ansage','Schluss mit einer klaren Landung'].map((role,i)=>'<label>'+role+'<select id="trackrole'+i+'"><option value="">Entwurf wählen</option><option>A</option><option>B</option><option>C</option></select></label>').join('')}</div>
    ${buttons([['review-tracks','Zuordnung prüfen'],['stop','Ton stoppen']])}<p id="track-feedback" class="feedback" role="status"></p>${status()}</div>
    <section class="prose"><h2>Prüf die Idee am fertigen Clip</h2><p>Ein dünner Klang kann Sprache trotzdem stören. Höre im Export mit und ohne Musik. Prüfe, ob ihr jedes Wort versteht. Wenn eine Stelle undeutlich wird, lege Musik und Sprache auf getrennte Spuren und senke die Musik gezielt ab.</p>
    ${saveButton()}</section>`,
    bind: () => {
      const player=makePlayer();
      document.querySelectorAll('[data-track]').forEach(button=>button.onclick=()=>{
        const track=tracks[+button.dataset.track];
        player.play(track.notes,'Entwurf '+track.label+' wird abgespielt.',track.pace,track.tone);
      });
      get('stop').onclick=()=>{player.stop();get('activity-status').textContent='Wiedergabe gestoppt.';};
      get('review-tracks').onclick=()=>{
        const values=[0,1,2].map(i=>get('trackrole'+i).value);
        const valid = values.every(Boolean);
        RL.ui.mark(get('track-feedback'));
        if (!valid) {get('track-feedback').textContent='Wähle zu jedem Einsatz einen Entwurf.';return;}
        const reference=['A','B','C'];
        RL.ui.mark(get('track-feedback'),values.every((v,i)=>v===reference[i]));
        get('track-feedback').textContent=values.every((v,i)=>v===reference[i])?'Die Verteilung passt zu diesem Auftrag. A hat einen wiedererkennbaren Einstieg, B lässt Platz für die Stimme und C endet klar.':'Ein Vorschlag zum Testen: A als wiedererkennbare Eröffnung, B unter Sprache, C als Schluss. Höre nach, welche Stelle an deiner Auswahl besser zum Auftrag passen könnte.';
      };
      return player.dispose;
    }
  };
  RL.media.contact = {
    render: () => `<div class="prose"><p>Du suchst ein Motiv für eine Reihe von Karten. Ein einzelner Versuch verrät wenig darüber, welche Varianten das Modell erzeugen kann. Erstelle eine Serie. Bei welchen Karten bleibt links genug Platz für einen Gruß?</p></div>
      <div class="instrument"><div class="fields">${settings}</div>
      ${buttons([['series-run','Serie erzeugen']])}${status()}
      <div id="series" class="contact-grid"></div></div>
      <section class="prose"><h2>Finde einen brauchbaren Vergleich</h2><ol><li>Finde die beiden Aufnahmen am Fenster. Auf welcher Seite steht der Baum jeweils?</li><li>Lass die erste Startzahl stehen und ändere die Beschreibung. Vergleiche die Bilder an denselben Positionen.</li><li>Wenn du genau eine Fassung für die Karten brauchst, sichere diese Datei und beschreibe, welche Teile bei einem späteren Auftrag erhalten bleiben sollen.</li></ol><details><summary>Warum die Reihe begrenzt ist</summary><p>Die sechs Startzahlen stehen für drei Orte mit je zwei Bildaufteilungen. Eine feste Szene schränkt die Auswahl auf dieses Paar ein. Echte Bildmodelle haben mehr Spielraum. Auch dort liefert eine neue Startzahl allein keine Garantie für einen Wechsel von Motiv oder Perspektive.</p></details></section>`,
    bind: () => {
      const configure=()=>{
        get('series-run').textContent=get('seed').length===6?'Sechs Bilder erzeugen':'Zwei Bilder erzeugen';
      };
      seedMenu(configure);configure();
      function makeSeries(){
        const first=seed();
        if(first===undefined)return;
        const description=+get('description').value;
        const panel=get('series');
        const choices=img.seeds(+get('location').value);
        panel.classList.toggle('paired',choices.length===2);
        panel.innerHTML='';
        for(let i=0;i<choices.length;i++) {
          const number=choices[(choices.indexOf(first)+i)%choices.length], figure=document.createElement('figure');
          const canvas=document.createElement('canvas'), caption=document.createElement('figcaption');
          canvas.setAttribute('role','img');
          figure.append(canvas,caption);
          panel.append(figure);
          const item=finalImage(number,description);img.draw(canvas,item);
          const open=document.createElement('button');open.className='lens';
          open.setAttribute('aria-label','Startzahl '+number+' vergrößern');
          open.innerHTML=RL.icon('expand');open.onclick=()=>RL.photo.expand(canvas);
          figure.append(open);
          caption.textContent='Startzahl '+number+' · '+item.name;
          canvas.setAttribute('aria-label',caption.textContent+' · '+prompts[description]+(number<30?' · Baum links':' · Baum rechts'));
        }
        get('activity-status').textContent=choices.length+' Motivvarianten · '+(choices.length===6?'drei Orte mit je zwei Ansichten.':'zwei Ansichten am gleichen Ort.');
      }
      get('series-run').onclick=makeSeries;
      makeSeries();
    }
  };

  RL.media.wipe = {
    render: () => `<div class="prose"><p>In der ersten Fassung ist das Geschenk rot. In der zweiten ist es blau. Zieh die Trennlinie übers Bild und schau, ob Übergänge, Hintergrund und Baumschmuck gleich geblieben sind.</p></div>
      <div class="instrument"><div class="wipe-area"><img id="wipe-a" alt="Erste Bildfassung"><img id="wipe-b" alt="Zweite Bildfassung"><span id="wipe-line" aria-hidden="true"></span></div>
      <label>Erste Fassung über der zweiten <output id="wipe-output">50 %</output><input id="wipe-slider" type="range" min="0" max="100" value="50"></label>
      <details><summary>Eigene Bilddateien vergleichen</summary><p>Wähle zwei ähnlich zugeschnittene Bilder. Die Dateien werden nur in diesem Browser geöffnet.</p>
      <div class="fields"><label>Erste Fassung<input id="wipe-a-file" type="file" accept="image/png,image/jpeg,image/webp"></label><label>Zweite Fassung<input id="wipe-b-file" type="file" accept="image/png,image/jpeg,image/webp"></label></div>
      <button id="wipe-reset" class="secondary">Beispiel wiederherstellen</button></details>${status()}</div>
      <section class="prose"><h2>Setze den Vergleich bei deiner nächsten Änderung ein</h2><p>Öffne eine Vorversion und den Export. Untersuche Text, Kanten und Details, die gleich bleiben sollten. Für einen genauen Vergleich nutze Bilder mit der gleichen Größe und dem gleichen Ausschnitt. Bei Bedarf geh im Programm zusätzlich in die Vergrößerung.</p></section>`,
    bind: () => {
      const area=get('wipe-slider');
      const statusNode=get('activity-status');
      const original=img.scene(0,0);
      const mask=Array.from({length:96},(_,i)=>i%12>=7&&i%12<=9&&Math.floor(i/12)>=5&&Math.floor(i/12)<=7);
      const edited=img.composite(original,img.scene(0,2),mask);
      const preview=document.createElement('canvas');
      const example=[original,edited].map(frame=>{img.draw(preview,frame);return preview.toDataURL();});
      const urls=new Map();
      const pending=new Map();
      function clearUrl(id) {
        if(urls.has(id)) URL.revokeObjectURL(urls.get(id));
        if(pending.has(id)) URL.revokeObjectURL(pending.get(id));
        urls.delete(id);
        pending.delete(id);
      }
      function showDefault(){
        ['wipe-a','wipe-b'].forEach((id,i)=>{
          clearUrl(id);get(id).src=example[i];get(id+'-file').value='';
        });
      }
      function slide(){
        get('wipe-a').style.clipPath='inset(0 '+(100-Number(area.value))+'% 0 0)';
        area.closest('.instrument').querySelector('.wipe-area').style.setProperty('--line-pos',area.value+'%');get('wipe-line').style.left=area.value+'%';
        get('wipe-output').textContent=area.value+' %';
      }
      ['wipe-a','wipe-b'].forEach(id=>{
        get(id+'-file').onchange=event=>{
          const file=event.target.files?.[0];
          if(!file)return;
          if(!['image/png','image/jpeg','image/webp'].includes(file.type)){
            statusNode.textContent='Wähle ein Bild im Format PNG, JPEG oder WebP.';return;
          }
          if(pending.has(id)) URL.revokeObjectURL(pending.get(id));
          const next=URL.createObjectURL(file), probe=new Image();
          pending.set(id,next);
          probe.onload=()=>{
            if(pending.get(id)!==next)return;
            pending.delete(id);
            if(urls.has(id))URL.revokeObjectURL(urls.get(id));
            urls.set(id,next);get(id).src=next;
            statusNode.textContent=file.name+' geladen.';
          };
          probe.onerror=()=>{
            if(pending.get(id)!==next)return;
            pending.delete(id);URL.revokeObjectURL(next);
            statusNode.textContent='Diese Datei lässt sich nicht als Bild öffnen.';
          };
          probe.src=next;
        };
      });
      area.oninput=slide;
      get('wipe-reset').onclick=()=>{showDefault();area.value=50;slide();statusNode.textContent='Die Beispielbilder sind wieder geöffnet.';};
      showDefault();slide();
      return ()=>['wipe-a','wipe-b'].forEach(clearUrl);
    }
  };
})();
