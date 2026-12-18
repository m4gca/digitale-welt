(() => {
  const {icon,progress,asset}=RL;
  const {get}=RL.ui;
  const labs = RL.experiments = {};
  const library={
    quellencheck:['Wie gehst du mit einer falschen Auskunft um?','Prüfe die Chatantwort Satz für Satz. Was belegt der Originaltext wirklich?','fakten/weiterleiten','Einen Gruppenchat richtigstellen'],
    stimmen:['Was zählt als Beleg?','Hör dir die Sprachnachricht an. Wähle eine zweite Quelle, bevor du die Meldung in der Gruppe teilst.','fakten/termin','Zwei Termine abgleichen'],
    lerncoach:['Dein nächstes Gespräch','Wähle die Art der Hilfe. Probiere aus, mit welchem Tipp du die Aufgabe selbst lösen kannst.','ki-nutzen/lernhilfe','Einen Lernauftrag bauen'],
    ranking:['Was passiert nach einem Like?','Du bestimmst, wie die App sortiert. Erfülle drei Aufträge mit denselben sechs Videos.','feed','Mit eigenen Likes testen'],
    bildstudio:['Wie verändert ein Wort das Bild?','Wähle die Bausteine und erzeuge eine Fassung. Tippe danach auf ein Wort im Bildauftrag.','bilder/prompt','Bildaufträge üben'],
    musikstudio:['Was steckt in deinem Beat?','Wähle deinen Sound. Schalte im fertigen Mix einzelne Spuren ein und aus.','ton/melodie','Melodien vergleichen'],
    wortspiel:['Welches Wort kommt als Nächstes?','Rate, welches Wort in den Beispielen am häufigsten folgt. Dann siehst du die Verteilung.','fakten/chat','Warum Chatbots raten'],
    feed:['Was machen drei Likes mit deinem Feed?','Wähle drei Interessen. Nach jedem Herz sortiert sich dein Feed neu.','online/zahlen','Klickzahlen verstehen']
  };
  RL.labPage = lab=>{
    const [title,copy,href,action]=library[lab.id];
    const [mainLabel,extraLabel]=RL.extraInfo[lab.id];
    const idx=RL.labs.indexOf(lab);
    const nextLab=RL.labs[(idx+1)%RL.labs.length];
    return `<article class="lab-page"><div class="lab-top"><a href="#experimente">← Alle Experimente</a><span class="lab-pos">Experiment ${idx+1} von ${RL.labs.length}</span><span data-completed="${lab.id}" hidden>${icon('check')} Geschafft</span></div>
      <h1>${lab.title}</h1>
      <div class="lab-switch" role="group" aria-label="Versuch wählen">
        <button data-lab-mode="0" aria-controls="primary-lab">1 · ${mainLabel}</button>
        <button data-lab-mode="1" aria-controls="extra-lab">2 · ${extraLabel}<span class="extra-check" hidden> ✓</span></button>
      </div>
      <div id="primary-lab"><p class="lab-lead">${copy}</p><div id="lab"></div>
        <button class="extra-jump secondary">Schritt 2: „${extraLabel}“ ausprobieren ${icon('right')}</button></div>
      <div id="extra-lab" class="lab-extra" hidden></div>
      <div class="lab-follow"><div><small>Passendes Thema</small><h2>${title}</h2><a href="#${href}">${action} ${icon('right')}</a></div><div><small>Nächstes Experiment (${((idx+1)%RL.labs.length)+1} von ${RL.labs.length})</small><h2>${nextLab.title}</h2><a href="#${nextLab.id}">Weiter zu ${nextLab.title} ${icon('right')}</a></div></div></article>`;
  };
  RL.controls = function(groups) {
    return groups.map(([name,options],i)=>`<fieldset class="choices"><legend>${name}</legend>${options.map((text,j)=>`<label><input type="radio" name="setting-${i}" value="${j}" ${j===0?'checked':''}><span>${text}</span></label>`).join('')}</fieldset>`).join('');
  };
  RL.settings = ()=>[...get('lab').querySelectorAll('.choices input:checked')].map(el=>Number(el.value));
  RL.presets=(root,groups,sets)=>{
    const bar=document.createElement('div');
    bar.className='preset-bar';
    bar.innerHTML='<b>Vorlagen</b>'+sets.map(([label],i)=>'<button data-preset="'+i+'" aria-pressed="false">'+label+'</button>').join('')+'<button data-preset="random">'+icon('magic')+' Zufall</button>';
    root.querySelector('.studio-panel').before(bar);
    const buttons=[...bar.querySelectorAll('button')];
    const fields=[...root.querySelectorAll('.choices')];
    bar.onclick=e=>{
      const button=e.target.closest('button');
      if(!button||button.disabled)return;
      const k=button.dataset.preset;
      const values=k==='random'?groups.map(([,labels])=>Math.floor(Math.random()*labels.length)):sets[k].slice(1);
      if(k==='random'&&values.every((v,i)=>RL.settings()[i]===v))values[0]=(values[0]+1)%groups[0][1].length;
      fields.forEach((field,i)=>field.querySelectorAll('input')[values[i]].checked=true);
      fields[0].querySelector(':checked').dispatchEvent(new Event('change',{bubbles:true}));
    };
    function sync(){
      const values=RL.settings();
      sets.forEach((set,i)=>buttons[i].setAttribute('aria-pressed',String(values.every((v,j)=>set[j+1]===v))));
    }
    root.addEventListener('change',sync);sync();
  };
  const passages = [
    ['Nach dem Training fülle ich meine Flasche mit',['Tee','Wasser','Saft'],[2,14,4],'Nach „Training“ kommt in unserer Sammlung oft „Wasser“. Was du wirklich trinkst, kann das Modell daraus nicht wissen.'],
    ['Zum Aufwärmen im Schnee fülle ich meine Flasche mit',['Tee','Wasser','Saft'],[12,5,3],'Der Satz endet gleich wie eben. Der Anfang hat sich geändert. In den Beispielen ist jetzt „Tee“ viel häufiger.'],
    ['Ich sitze im Bus. An der nächsten Haltestelle steige ich',['ein','um','aus'],[1,8,11],'Auch „um“ passt, wenn du den Bus wechselst. Die häufigste Fortsetzung ist nicht die einzig mögliche.'],
    ['In meinem Kalender steht das Finale am',['Sonntag','Freitag','Samstag'],[6,4,10],'Unsere Beispielsätze sagen nichts über deinen Kalender. Um den tatsächlichen Tag zu finden, müsstest du nachsehen.']
  ];
  labs.wortspiel = root=>{
    let round=0,points=0;
    function ask() {
      const [prefix,words,counts,why]=passages[round];
      const sum=counts.reduce((a,b)=>a+b,0);
      const best=counts.indexOf(Math.max(...counts));
      root.innerHTML=`<section class="wordgame"><span class="overline">Satz ${round+1} von ${passages.length} · ${points} Treffer</span>
        <h2>${prefix} <span id="gap">…</span></h2>
        <div class="word-options">${words.map((word,i)=>`<button data-word="${i}">${word}</button>`).join('')}</div>
        <div id="word-result" role="status"></div></section>
        <section class="reading-card"><h2>Woher kommen die Zahlen?</h2><p>Für jeden Satz haben wir 20 mögliche Fortsetzungen als Lernbeispiel festgelegt. Kommt ein Wort 14-mal vor, erhält es 14 von 20 Stimmen, also 70 Prozent.</p>
        <p>Große Sprachmodelle lernen aus viel mehr Text. Sie berechnen, welches Textstück als Nächstes passen könnte. Ein solches Stück heißt <strong>Token</strong> und kann auch nur ein Wortteil sein.</p></section>`;
      root.querySelectorAll('[data-word]').forEach(button=>button.onclick=()=>{
        const index=Number(button.dataset.word);
        if (index===best) points++;
        root.querySelector('.overline').textContent='Satz '+(round+1)+' von '+passages.length+' · '+points+' Treffer';
        get('gap').textContent=words[index]+'.';
        root.querySelectorAll('[data-word]').forEach(b=>{b.disabled=true;b.classList.toggle('winner',+b.dataset.word===best);});
        const last=round===passages.length-1;
        if(last)progress.finish('wortspiel');
        get('word-result').innerHTML=`<div class="distribution">${words.map((word,i)=>`<div><b>${word}</b><div class="meter"><i style="width:${counts[i]/sum*100}%"></i></div><b>${RL.percent(counts[i],sum)}</b></div>`).join('')}</div>
        <p data-result="${index===best?'right':'wrong'}"><strong>${index===best?'Treffer!':'„'+words[best]+'“ liegt vorn.'}</strong> ${why}</p>
        ${last?`<h3>${points} von ${passages.length} richtig getippt</h3>`:''}<button id="word-next">${last?'Noch mal spielen':'Nächster Satz'}</button>`;
        get('word-next').onclick=()=>{
          if(last){round=0;points=0;}else round++;
          ask();root.querySelector('[data-word]').focus();
        };
      });
    }
    ask();
  };
  const interests = [
    ['Skaten','skate','Kickflip in Zeitlupe','Neue Parks am Wasser','Balance auf dem Brett'],
    ['Natur','bahn0','Die Alpen von oben','Wenn die Sonne hinter den Bergen verschwindet','Mit der Seilbahn zum Gipfel'],
    ['Musik','musik','Ein Beat aus zwei Akkorden','Kopfhörer im Hörtest','So klingt derselbe Song ohne Bass'],
    ['Weltraum','erde','Über dem Mond','Wie klingt das Weltall?','Fotos aus der Mondumlaufbahn'],
    ['Technik','feed','Ein Roboter lernt den Weg','Hinter den Kulissen einer App','Warum dein Handy Schritte zählt'],
    ['Fotografie','bild','Goldenes Licht am Abend','Mit der Kamera ans Meer','Porträts bei Gegenlicht']
  ];
  labs.feed = root=>{
    const liked=new Set();
    let mix=false;
    root.innerHTML=`<div class="feed-layout"><section class="feed-options"><h2>Deine Interessen <span id="like-count"></span></h2><div class="interests">${interests.map(([name,photo],i)=>`<button data-like="${i}" aria-pressed="false"><img src="${asset(photo+'.jpg')}" alt=""><span>${name}${icon('heart')}</span></button>`).join('')}</div>
      <div class="actions"><button id="mix">Vielfalt erhöhen</button><button id="feed-reset" class="secondary">Zurücksetzen</button></div></section>
      <section class="feed-output"><h2>Dein Feed</h2><p id="feed-count" role="status"></p><div id="feed-posts"></div></section></div>
      <section class="reading-card"><h2>Warum siehst du das?</h2><p id="feed-why"></p><p>Die Auswahl wird einseitiger, wenn ähnliche Beiträge immer wieder nach vorn rücken. Eine solche Einschränkung nennt man <strong>Filterblase</strong>. Echte Plattformen berücksichtigen auch andere Signale und können gezielt andere Themen einstreuen.</p></section>`;
    const buttons=[...root.querySelectorAll('[data-like]')];
    function refresh(){
      buttons.forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(liked.has(i)));
        b.disabled=liked.size===3&&!liked.has(i);
      });
      const chosen=[...liked];
      const others=interests.map((_,i)=>i).filter(i=>!liked.has(i));
      const ordered=[...chosen,...others];
      if (!mix) chosen.forEach((i,n)=>{ordered.splice(3+n,0,i);ordered.pop();});
      const shown=new Set();
      get('feed-posts').innerHTML=ordered.map((i,slot)=>{
        const repeated=shown.has(i);
        shown.add(i);
        const [name,art,headline,other,third]=interests[i];
        return `<article style="--delay:${slot*35}ms"><img src="${asset(art+'.jpg')}" alt=""><div><small>${name} · ${liked.has(i)?'Weil du es magst':'Entdecken'}</small><b>${repeated?(mix?third:other):headline}</b></div></article>`;
      }).join('');
      get('feed-count').textContent=shown.size+' Themen in 6 Beiträgen';
      get('like-count').textContent=liked.size+' / 3';
      get('mix').disabled=liked.size<3;
      get('mix').textContent=mix?'Nur nach Likes sortieren':'Vielfalt erhöhen';
      get('feed-why').textContent=mix?'Mit der zweiten Regel erhält jedes Thema einen Platz. Deine Favoriten stehen weiter oben.':'In diesem Modell bringt ein Herz dem jeweiligen Thema einen zweiten Platz. Ein anderes Thema rutscht dafür aus den ersten sechs Beiträgen.';
    }
    buttons.forEach((b,i)=>b.onclick=()=>{
      if(liked.has(i))liked.delete(i);else if(liked.size<3)liked.add(i);
      mix=false;
      if(liked.size===3)progress.finish('feed');
      refresh();
    });
    get('mix').onclick=()=>{mix=!mix;refresh();};
    get('feed-reset').onclick=()=>{liked.clear();mix=false;refresh();};
    refresh();
  };
})();
