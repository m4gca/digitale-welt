(() => {
  const img = RL.imageModel;
  const { get, buttons, status, saveButton } = RL.ui;
  const prompts = ['Grüner Baum, rotes Geschenk','Blauer Baum, rotes Geschenk','Grüner Baum, blaues Geschenk'];
  const settings = '<label>Startzahl<input id="seed" type="number" min="0" max="999999" step="1" value="24"></label><label>Bildbeschreibung<select id="description">'+prompts.map((text,i)=>'<option value="'+i+'">'+text+'</option>').join('')+'</select></label>';
  const figures = (labels) => '<div class="image-pair">'+labels.map(([id,label,alt])=>'<figure><canvas id="'+id+'" role="img" aria-label="'+alt+'"></canvas><figcaption id="'+id+'-caption">'+label+'</figcaption></figure>').join('')+'</div>';
  const seed = () => {
    const field = get('seed');
    if (!field.checkValidity() || field.value === '') {
      get('activity-status').textContent = 'Gib eine ganze Startzahl von 0 bis 999999 ein.';
      field.focus();
      return undefined;
    }
    return Number(field.value);
  };
  function finalImage(number, prompt) {
    return img.sample(number, prompt, 4).at(-1);
  }
  function draw(id, frame, caption) {
    img.draw(get(id), frame);
    if (caption) get(id+'-caption').textContent = caption;
  }
  RL.media = {
    imagePair: {
      render: () => `<div class="prose"><p>Ein Bildgenerator muss viele Details ergänzen. Selbst wenn du beschreibst, was auf dem Motiv sein soll, bleibt oft offen, wo der Baum steht oder wie viele Schneeflocken zu sehen sind. Die Vorschau hält links eine Fassung fest.</p></div>
        <div class="instrument">${figures([['reference','Fester Vergleich','Vergleichsmotiv mit Baum und Geschenk'],['result','Neuer Versuch','Erzeugtes Motiv mit Baum und Geschenk']])}
          <div class="fields">${settings}</div>
          <p>Die <strong>Startzahl</strong>, auch <strong>Seed</strong> genannt, bestimmt das anfängliche Zufallsmuster. Der Text, den du eingibst, heißt <strong>Prompt</strong>.</p>
          ${buttons([['run','Bild erzeugen'],['pin','Ergebnis links festhalten'],['vary','Neue Startzahl']])}${status()}
        </div><section class="prose"><h2>Teste drei Kombinationen</h2><ol><li>Erzeuge mit der Startzahl 24 zweimal das gleiche Motiv. Was bleibt identisch?</li><li>Lass den Text stehen und probiere 25, 26 und 27. Welche Details ändern sich, welche bleiben erkennbar?</li><li>Kehr zu 24 zurück und ändere nur die Beschreibung. Was ändert sich, obwohl der Start gleich ist?</li></ol><details><summary>Was der Test zeigt</summary><p>Mit gleichen Eingaben liefert dieses Modell dasselbe Ergebnis. Die Startzahl steuert den Zufall. Die Beschreibung lenkt, welche Bilder entstehen können. Mehrere Startzahlen können trotzdem zum gleichen Motiv führen. Wenn du eine Fassung später wieder brauchst, sichere auch die Datei und die Einstellungen.</p></details></section>
        ${saveButton('Bildvariante nachstellen','Sichere die Bilddatei sowie Beschreibung, Startzahl und Werkzeugeinstellungen. Prüfe bei einer Wiederholung auch die Modellversion.')}`,
      bind: () => {
        let baseline = finalImage(24,0);
        let frame = baseline;
        let current = 'Startzahl 24 · '+prompts[0];
        draw('reference', baseline, current); draw('result', frame, current);
        const run = () => {
          const number = seed();
          if (number === undefined) return;
          const prompt = +get('description').value;
          frame = finalImage(number, prompt);
          current = 'Startzahl '+number+' · '+prompts[prompt];
          draw('result', frame, current);
          const changed = img.difference(baseline, frame, []).changed;
          get('activity-status').textContent = changed ? changed+' Bildpunkte unterscheiden sich vom linken Bild.' : 'Beide Bilder sind an allen Bildpunkten gleich.';
        };
        get('run').onclick = run;
        get('pin').onclick = () => {
          baseline = frame;
          draw('reference', frame, current);
          get('activity-status').textContent = 'Das Ergebnis ist links festgehalten.';
        };
        get('vary').onclick = () => {get('seed').value = (+get('seed').value + 1) % 1000000; run();};
      }
    },
    diffusion: {
      render: () => `<div class="prose"><p>Die Simulation beginnt mit einem Muster aus zufälligen Bildpunkten. Stell den Regler auf den Anfang, dann ungefähr in die Mitte. Ab wann erkennst du eine Form?</p></div>
      <div class="instrument dark">
        <div class="diffusion-layout"><div class="image-pair">
          <figure><canvas id="frame" role="img" aria-label="Berechneter Zustand zwischen Rauschen und Motiv"></canvas><figcaption id="frame-caption">Bildzustand</figcaption></figure>
          <figure id="diffusion-reference" hidden><canvas id="pinned-frame" role="img" aria-label="Festgehaltener Zustand zum Vergleich"></canvas><figcaption id="pinned-frame-caption"></figcaption></figure>
        </div>
          <div><label>Bildzustand <output id="step-out">0 / 24</output><input id="step" type="range" min="0" max="24" value="0"></label>
          ${buttons([['animation','Entwicklung abspielen'],['diffusion-pin','Bildzustand zum Vergleich festhalten']])}
          <details><summary>Einen anderen Verlauf ausprobieren</summary><div class="fields">${settings}</div><button id="rerun">Neuen Verlauf berechnen</button></details>${status()}</div>
        </div>
      </div>
      <section class="reading-columns"><div><h2>Wie lernt das Modell?</h2><p>Im Training werden viele Beispielbilder künstlich gestört. Das Modell übt an diesen gestörten Bildern, den Rauschanteil zu schätzen. Aus vielen Beispielen lernt es, welche Muster für Bilder typisch sind.</p></div><div><h2>Was passiert beim Erzeugen?</h2><p>Ein Diffusionsmodell beginnt bei einer neuen Textanfrage oft mit Zufallsrauschen. Es schätzt wiederholt, wie der aktuelle Zustand näher an einem plausiblen Bild liegen könnte. Die Beschreibung beeinflusst diese Schätzungen. Dieser Ablauf gehört zur <strong>Diffusion</strong>.</p></div></section>
      <section class="prose"><h2>Gleicher Anfang, anderer Auftrag</h2><p>Wähle die gleiche Startzahl mit einem anderen Text. Vergleiche den ersten und den letzten Bildzustand. Erkläre deinem Gegenüber, an welcher Stelle sich die beiden Anfragen auswirken.</p>
      <details><summary>Wie diese Simulation rechnet</summary><p>Der Browser kennt 24 kleine mögliche Szenen. Bei jedem Schritt berechnet er, welche davon zum aktuellen Bildzustand passen. Aus dieser Verteilung schätzt er den nächsten Zustand. Bildgeneratoren mit neuronalen Netzen lernen aus viel größeren Datensätzen. Viele rechnen in einer komprimierten Darstellung und wandeln das Ergebnis am Schluss in ein Bild um.</p></details></section>`,
      bind: () => {
        let runSeed = 24, runPrompt = 0;
        let frames = img.sample(runSeed,runPrompt,4);
        let timer = null;
        const range = get('step');
        const animation = get('animation');
        const stop = () => {clearInterval(timer); timer=null; animation.textContent='Entwicklung abspielen';};
        const render = () => {
          const step = +range.value;
          get('step-out').textContent = step+' / 24';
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
          frames = img.sample(runSeed,runPrompt,4);
          range.value = 0; render();
          get('activity-status').textContent = 'Verlauf neu berechnet.';
        };
        render();
        return stop;
      }
    },
    mask: {
      render: () => `<div class="prose"><p>Das rote Geschenk soll blau werden. Seine Umgebung soll gleich bleiben. Eine <strong>Maske</strong> ist eine Markierung im Bild. Sie gibt vor, an welchen Stellen Änderungen möglich sind. Das Raster lässt sich auch mit den Pfeiltasten bedienen. Wird die markierte Stelle mit Bild-KI neu gefüllt, heißt das <strong>Inpainting</strong>.</p></div>
        <div class="instrument">
          <div class="editing-pair">
            <figure><div class="mask-picture"><canvas id="original" role="img" aria-label="Original mit rotem Geschenk unten rechts"></canvas><div id="mask-cells" class="mask-cells" role="group" aria-label="Maske für die Bildbearbeitung">${Array.from({length:96},(_,i)=>'<button type="button" aria-pressed="false" aria-label="Feld '+(Math.floor(i/12)+1)+', '+(i%12+1)+'" data-cell="'+i+'"></button>').join('')}</div></div><figcaption>Original · wähle Felder über dem Geschenk</figcaption></figure>
            <figure><canvas id="edited" role="img" aria-label="Bearbeitung des Originalbildes"></canvas><figcaption id="edited-caption">Ergebnis</figcaption></figure>
          </div>
          ${buttons([['gift','Geschenk markieren'],['wide','Geschenk und Umgebung markieren'],['clear','Auswahl leeren']],'secondary')}
          <div class="fields"><label>Bearbeitung<select id="edit-mode"><option value="mask">Nur markierten Bereich ändern</option><option value="global">Gesamtes Bild als Vorlage nutzen</option><option value="new">Neues Bild nur aus Text erzeugen</option></select></label></div>
          <details><summary>Stärke und Startzahl ändern</summary><div class="fields"><label>Stärke <output id="strength-out">90 %</output><input id="strength" type="range" min="0" max="100" step="5" value="90"></label><label>Startzahl<input id="seed" type="number" min="0" max="999999" value="91"></label></div><p>Die Stärke bestimmt bei den bildbasierten Verfahren, wie stark die Vorlage gestört wird. Bei 0 % bleibt die Vorlage gleich.</p></details>
          ${buttons([['apply','Bearbeitung anwenden'],['original-again','Original wiederherstellen']])}${status()}
        </div><section class="prose"><h2>Welche Methode würdest du liefern?</h2><p>Erzeuge ein neues Bild, probiere danach das gesamte Bild als Vorlage und grenze zum Schluss das Geschenk mit der Maske ein. Vergleiche Baumschmuck, Geschenkband und Hintergrund. Decke anschließend nur einen Teil des Geschenks ab und prüfe die Schnittkante.</p><details><summary>Wo die Simulation vereinfacht</summary><p>Hier werden die neu berechneten Pixel in das Original kopiert. Außerhalb der Maske bleiben die Pixel exakt gleich. Bei anderen Programmen hängt das vom Werkzeug ab. Prüfe nach dem Speichern zusätzlich die tatsächlich exportierte Datei.</p></details></section>
        ${saveButton('Bilddetails schützen','Original als eigene Datei sichern. Nur den gewünschten Bereich markieren. Kanten und geschützte Teile im Export gegen das Original prüfen.')}`,
      bind: () => {
        const original = img.scene(3,0);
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
        set((x,y)=>x>=7&&x<=9&&y>=5&&y<=6);
        get('gift').onclick=()=>{set((x,y)=>x>=7&&x<=9&&y>=5&&y<=6);previewMsg();};
        get('wide').onclick=()=>{set((x,y)=>x>=6&&x<=10&&y>=4);previewMsg();};
        get('clear').onclick=()=>{set(()=>false);previewMsg();};
        get('strength').oninput=()=>{get('strength-out').textContent=get('strength').value+' %';};
        get('original-again').onclick=()=>{draw('edited',original,'Originalzustand');get('activity-status').textContent='Das Ergebnis zeigt wieder das Original.';};
        get('apply').onclick=()=>{
          const number = seed();
          if (number === undefined) return;
          const mask = area();
          const mode = get('edit-mode').value;
          if (mode==='mask' && !mask.some(Boolean)) {get('activity-status').textContent='Markiere mindestens ein Feld.';return;}
          const result = img.sample(number,2,5,mode==='new'?null:original,+get('strength').value/100).at(-1);
          const edited = mode==='mask'?img.composite(original,result,mask):result;
          const difference = img.difference(original,edited,mask);
          draw('edited',edited,get('edit-mode').selectedOptions[0].textContent);
          get('activity-status').textContent=difference.changed+' von '+difference.total+' Bildpunkten geändert. '+difference.outside+' davon liegen außerhalb der Markierung.';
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
      get('temperature').oninput=()=>{get('temperature-out').textContent=(+get('temperature').value).toFixed(1).replace('.',',');};
      get('new-music').onclick=()=>generate(true); get('same').onclick=()=>generate(false);
      get('play').onclick=()=>player.play(notes,'Aktuelle Fassung wird abgespielt.');
      get('before').onclick=()=>player.play(previous,'Vorige Fassung wird abgespielt.');
      get('stop').onclick=()=>{player.stop();get('activity-status').textContent='Wiedergabe gestoppt.';};
      render(); return player.dispose;
    }
  };
  RL.media.blind = {
    render: () => `<div class="prose"><p>Beide Varianten verwenden dieselbe Startzahl. Eine gibt häufigen Übergängen mehr Gewicht. Höre beide an oder vergleiche die Folgen. Welche hat mehr direkte Wiederholungen? Welcher Schluss gefällt dir für einen kurzen Clip?</p></div>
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
        get('blind-result').textContent=values.map((count,i)=>(i?'B':'A')+': Temperatur '+temperatures[i].toLocaleString('de-DE')+', '+count+' direkte Wiederholungen').join(' · ');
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
    render: () => `<div class="prose"><p>Du brauchst eine erkennbare Eröffnung, Musik unter einer Ansage und einen kurzen Abschluss. Höre die drei Entwürfe. A lädt mit schneller, wiederholter Figur ein. B lässt Lücken. C schließt hörbar ab. Entscheide, wo sie in den Clip passen.</p></div>
    <div class="instrument sound">${tracks.map((t,i)=>'<div class="sound-strip"><button data-track="'+i+'">Entwurf '+t.label+' hören</button>'+notesView(t.notes)+'</div>').join('')}
    <div class="fields">${['Eröffnung ohne Sprache','Musik unter der Ansage','Schluss mit einer klaren Landung'].map((role,i)=>'<label>'+role+'<select id="trackrole'+i+'"><option value="">Entwurf wählen</option><option>A</option><option>B</option><option>C</option></select></label>').join('')}</div>
    ${buttons([['review-tracks','Zuordnung prüfen'],['stop','Ton stoppen']])}<p id="track-feedback" class="feedback" role="status"></p>${status()}</div>
    <section class="prose"><h2>Prüf die Idee am fertigen Clip</h2><p>Ein dünner Klang kann Sprache trotzdem stören. Höre im Export mit und ohne Musik. Prüfe, ob ihr jedes Wort versteht. Wenn eine Stelle undeutlich wird, lege Musik und Sprache auf getrennte Spuren und senke die Musik gezielt ab.</p>
    ${saveButton('Musik unter Sprache prüfen','Fertigen Mix mit und ohne Musik bei vergleichbarer Lautstärke hören. Prüfe leise Wörter und Abspann. Musik auf einer getrennten Spur abspeichern.')}</section>`,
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
        if (!valid) {get('track-feedback').textContent='Wähle zu jedem Einsatz einen Entwurf.';return;}
        const reference=['A','B','C'];
        get('track-feedback').textContent=values.every((v,i)=>v===reference[i])?'Die Verteilung passt zu diesem Auftrag. A hat einen wiedererkennbaren Einstieg, B lässt Platz für die Stimme und C endet klar.':'Ein Vorschlag zum Testen: A als wiedererkennbare Eröffnung, B unter Sprache, C als Schluss. Höre nach, welche Stelle an deiner Auswahl besser zum Auftrag passen könnte.';
      };
      return player.dispose;
    }
  };
  RL.media.contact = {
    render: () => `<div class="prose"><p>Du suchst ein Motiv für eine Reihe von Karten. Ein einzelner Versuch verrät wenig darüber, welche Varianten das Modell erzeugen kann. Erstelle eine Serie und untersuche, ob andere Startzahlen immer zu unterschiedlichen Motiven führen.</p></div>
      <div class="instrument"><div class="fields">${settings}</div>
      ${buttons([['series-run','Sechs Bilder erzeugen']])}${status()}
      <div id="series" class="contact-grid"></div></div>
      <section class="prose"><h2>Finde einen brauchbaren Vergleich</h2><ol><li>Suche zwei gleiche Motive mit unterschiedlichen Startzahlen oder erkläre, welche Details den Unterschied ausmachen.</li><li>Lass die erste Startzahl stehen und ändere die Beschreibung. Vergleiche die Bilder an denselben Positionen.</li><li>Wenn du genau eine Fassung für die Karten brauchst, sichere diese Datei und beschreibe, welche Teile bei einem späteren Auftrag erhalten bleiben sollen.</li></ol><details><summary>Warum manche Bilder gleich sind</summary><p>Verschiedene Zufallsmuster können sich in ähnlicher Weise zu einem Ergebnis entwickeln. Diese Simulation kennt nur eine kleine Auswahl möglicher Szenen. Echte Bildmodelle haben mehr Spielraum. Auch dort liefert eine neue Startzahl allein keine Garantie für einen Wechsel von Motiv oder Perspektive.</p></details></section>`,
    bind: () => {
      function makeSeries(){
        const first=seed();
        if(first===undefined)return;
        const description=+get('description').value;
        const panel=get('series');
        const seen=new Set();
        panel.innerHTML='';
        for(let i=0;i<6;i++) {
          const number=(first+i)%1000000, figure=document.createElement('figure');
          const canvas=document.createElement('canvas'), caption=document.createElement('figcaption');
          canvas.setAttribute('role','img');
          canvas.setAttribute('aria-label','Motiv für Startzahl '+number);
          figure.append(canvas,caption);
          panel.append(figure);
          img.draw(canvas,finalImage(number,description));
          const signature=canvas.toDataURL();
          caption.textContent='Startzahl '+number+(seen.has(signature)?' · Motiv schon in dieser Reihe':'');
          seen.add(signature);
        }
        get('activity-status').textContent=seen.size+' verschiedene Motive in sechs Versuchen.';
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
      const original=img.scene(3,0);
      const mask=Array.from({length:96},(_,i)=>i%12>=7&&i%12<=9&&Math.floor(i/12)>=5&&Math.floor(i/12)<=6);
      const edited=img.composite(original,img.sample(91,2,5,original,.9).at(-1),mask);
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
        get('wipe-line').style.left=area.value+'%';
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
