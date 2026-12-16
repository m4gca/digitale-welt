(() => {
  const {games,options,choose}=RL.station;
  const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function landscape(seed,night,snow) {
    // Keep the random stream independent of the two styling controls.
    let x=seed+17;
    const random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
    random();
    const sun=42+random()*273;
    const ridge=list(5,i=>{
      const a=i*85-14,h=32+random()*69;
      return `<path d="M${a-72} 150 L${a} ${h}l91 ${150-h}Z" fill="${night?'#5353ac':'#43689e'}"/>
        <path d="M${a} ${h}l91 ${150-h}h-84Z" fill="${night?'#393776':'#284872'}"/>
        <path d="M${a} ${h}l${91*snow/100} ${(150-h)*snow/100}l${-65*snow/100} -5 -8 6 -10 -4 -${98*snow/100} 3Z" fill="${night?'#b0c1ff':'#fff'}" opacity="${snow?1:0}"/>`;
    });
    const forest=list(26,i=>{const h=10+random()*38;return `<path d="M${i*15-8} 149l11 -${h} 11 ${h}Z"/>`;});
    return `<svg viewBox="0 0 360 218" role="img" aria-label="Bergsee · Startzahl ${seed}, ${night?'Nacht':'Tag'}, Schnee ${snow}"><path fill="${night?'#222458':'#ffce98'}" d="M0 0h360v218H0z"/>
      ${night?list(32,()=>`<circle cx="${random()*360}" cy="${random()*74}" r="1" fill="#fff"/>`):''}
      <circle cx="${sun}" cy="40" r="22" fill="${night?'#fffbd9':'#ff7141'}"/>${ridge}
      <g fill="#132c43">${forest}</g><path fill="${night?'#34347d':'#65b4bb'}" d="M0 148h360v71H0Z"/>
      <g opacity=".58" stroke="#fff4ba">${list(10,i=>`<path d="M${sun-12+Math.sin(i)*7} ${151+i*6}h${20+i}"/>`)}</g>
      <path d="M0 153l69 8 -50 12 95 14 112 31H0M360 167l-82 21 41 9-58 21h99" fill="#17283c"/>
      <g fill="#16293a"><path d="M22 179l17-72 17 72Zm266 12 13-59 13 59Zm25 0 14-93 14 93Z"/></g></svg>`;
  }
  games.bilder={
    missions:[
      ['Stell das Referenzbild nach. Gleiche die Gipfel ab und finde die passende Startzahl.','Die Startzahl 6 ergibt dieselbe Landschaft. Das klappt hier, weil Zeichenregeln und Einstellungen gleich geblieben sind.'],
      ['Mach aus dem Bild mit Startzahl 6 eine Nachtaufnahme. Die Schneefläche soll gleich bleiben.','Du hast nur das Licht geändert. Bei einem Bildmodell kann selbst ein Wort wie „Nacht“ auch Häuser oder Sterne ins Bild bringen.'],
      ['Dein neues Cover braucht die Gipfel der Vorlage bei Tageslicht. Halbiere den Schneewert der Vorlage von 40 auf 20.','Die Startzahl sichert hier den Aufbau. Für ein echtes Projekt bewahrst du zusätzlich Bilddatei, Modellversion und Einstellungen auf.']
    ],
    explain:'Hier zeichnet ein kleines Programm Berge aus Zufallszahlen. Ein Diffusionsmodell beginnt mit Rauschen und nutzt die Beschreibung bei vielen Rechenschritten. Motiv und Farbe sind dort weniger sauber getrennt als in dieser Zeichnung.',
    mount({round:r,board,controls,dirty,$}){
      const target=r===2?9:6;
      board.innerHTML=`<div class="st-ref">${landscape(target,r===2,40)}<b>Vorlage</b></div><div class="st-print"></div>`;
      controls.innerHTML=`<label>Startzahl <output></output><input type="range" min="1" max="10" value="${r?6:1}"></label>
      <label>Schnee <output></output><input type="range" min="0" max="60" step="10" value="40"></label><div class="st-options">${options(['Tag','Nacht'],r===2?1:0)}</div>`;
      const [seed,snow]=controls.querySelectorAll('input');
      let night=r===2;
      function draw(){
        dirty();[seed,snow].forEach(s=>s.previousElementSibling.textContent=s.value);
        $('.st-print').innerHTML=landscape(+seed.value,night,+snow.value);
      }
      choose($('.st-options'),v=>{night=!!v;draw();});
      controls.oninput=draw;draw();
      return {check:()=>+seed.value!==target?'Vergleiche die höchsten Gipfel und die Position der Sonne mit der Vorlage. Verschiebe nur die Startzahl.':night!==(r===1)?'Prüfe, welche Tageszeit im Auftrag steht.':+snow.value!==(r===2?20:40)?'Die Vorlage hat einen Schneewert von 40. Was soll sich daran ändern?':''};
    }
  };
  games.bearbeiten={
    missions:[
      ['Das ganze Set soll grün werden. Färbe Rucksack und Flasche um und schütze den Aufnäher.','Beide Gegenstände liegen in deiner Auswahl. Das Abzeichen braucht eine eigene Ausnahme, sonst verändert sich auch sein Motiv.'],
      ['Jetzt darf nur der Rucksack violett werden. Flasche und Bergmotiv müssen wie vorher aussehen.','Die Ortsmaske trennt zwei ähnlich blaue Objekte. Du hast außerdem ein Loch für das Abzeichen ausgespart.'],
      ['Für die zweite Produktreihe wird nur die Flasche grün. Lass den Rucksack im Original.','Mit derselben Farbe und einer anderen Maske entsteht eine zweite Variante. Prüfe bei echten Fotos auch schmale Kanten und Reflexe.']
    ],
    explain:'Eine Maske legt fest, wo eine Bearbeitung sichtbar wird. Hier wird geprüft, wo der Blauanteil im Bild deutlich höher als Rot und Grün ist. Die Ortsmaske schränkt diese Auswahl ein. Ein Farbfilter dreht die Farbtöne darin. Beim Inpainting würde ein Modell für die freigegebene Fläche neue Bildinhalte berechnen.',
    mount({board,controls,round:r,dirty,$}){
      const img=RL.asset('rucksack.png');
      board.innerHTML=`<div class="bag-frame"><svg aria-hidden="true" class="st-defs" width="0" height="0"><defs>
        <filter id="st-blue" color-interpolation-filters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2 -2 4 0 -0.035" />
        </filter>
      </defs></svg><img src="${img}" alt="Blauer Rucksack mit rundem Bergabzeichen, rechts eine blaue Flasche"><img class="bag-part" src="${img}" alt=""><img class="bottle-part" src="${img}" alt=""><img class="patch-part" src="${img}" alt=""></div>
      <div class="st-options st-view">${options(['Ergebnis','Maske','Original'])}</div><small>KI-Bild · Farbauswahl und Ortsmaske</small>`;
      controls.innerHTML=`<b>Bereich</b><div class="st-options st-area">${options(['Beides','Rucksack','Flasche'])}</div>
        <b>Zielfarbe</b><div class="st-options st-color">${options(['Blau','Grün','Violett'])}</div>
        <label class="st-tick"><input type="checkbox"> Aufnäher schützen</label>`;
      let area=0,color=0,mode=0;
      const guard=$('input');
      const draw=()=>{
        $('.bag-part').hidden=mode===2||area===2;
        $('.bottle-part').hidden=mode===2||area===1;
        $('.patch-part').hidden=!guard.checked||mode===2||area===2;
        $('.bag-frame').classList.toggle('masking',mode===1);
        $('.bag-frame').style.setProperty('--shift',[0,-100,55][color]+'deg');
        $('.bag-frame').dataset.view=mode;
      };
      choose($('.st-view'),i=>{mode=i;draw();});
      choose($('.st-area'),i=>{area=i;dirty();draw();});
      choose($('.st-color'),i=>{color=i;dirty();draw();});
      guard.onchange=()=>{dirty();draw();};draw();
      return {check:()=>area!==r?'Schalte auf „Maske“. Helle Flächen werden bearbeitet. Welche davon gehören zum Auftrag?':color!==[1,2,1][r]?'Kontrolliere die Zielfarbe im Ergebnis.':r<2&&!guard.checked?'Vergleiche den Sonnenkreis und die Bergspitzen mit dem Original.':''};
    }
  };
  games.ton={
    missions:[
      ['Baue einen Wechsel aus Schlag und Pause. Beginne mit einem Schlag. Wie geht der Takt weiter?','Auf jeden Schlag folgt hier eine Pause und auf jede Pause ein Schlag. Für die Vorhersage reicht ein Blick auf das letzte Feld.'],
      ['Setze nur auf Feld 1, 2, 5 und 6 einen Schlag. Vergleiche die Fortsetzung mit dem Anfang.','Nach einem Schlag folgen gleich oft Schlag und Pause. Bei Gleichstand wählt der Generator die Pause. Der Rhythmus der Zweiergruppen geht verloren.'],
      ['Der Doppelbeat soll weiterlaufen. Nutze wieder 1, 2, 5 und 6 und gib dem Generator mehr Gedächtnis.','Jetzt unterscheidet der Generator „Pause, Schlag“ von „Schlag, Schlag“. In diesem Muster verraten die letzten zwei Felder, was folgt.']
    ],
    explain:'Dieser Generator zählt, was auf ein bestimmtes Muster folgt. Er lernt aus acht Feldern und wählt die häufigste Fortsetzung. Echte Musikmodelle können viel längere Zusammenhänge und Klangfarben einbeziehen.',
    mount({board,controls,round:r,dirty,$}){
      let bits=(r===2?'11001100':'10000000').split('').map(Number),memory=1,seq,ctx,timer;
      board.innerHTML=`<b>Dein Takt</b><div class="st-beats">${list(8,i=>`<button aria-label="Schlag ${i+1}">${i+1}</button>`)}</div>
        <b>Fortsetzung</b><div class="st-beats st-follow">${list(8,i=>`<span>${i+9}</span>`)}</div><p class="st-prediction"></p>
        <button class="st-listen">▶ Anhören</button>`;
      controls.innerHTML=`<b>Wie weit zurückblicken?</b><div class="st-options">${options(['1 Feld','2 Felder'])}</div><small>Farbige Felder spielen einen tiefen Schlag. Ein leiser Klick zählt mit.</small>`;
      const pads=[...board.querySelectorAll('.st-beats>*')];
      const stop=()=>{clearInterval(timer);ctx?.close().catch(()=>{});ctx=null;pads.forEach(p=>p.classList.remove('playing'));$('.st-listen').textContent='▶ Anhören';};
      function draw(){
        stop();dirty();seq=bits.slice();
        for(let i=8;i<16;i++){
          let hits=0,n=0;
          for(let k=memory;k<8;k++)if(bits.slice(k-memory,k).join('')===seq.slice(-memory).join('')){n++;hits+=bits[k];}
          if(i===8)$('.st-prediction').textContent='Feld 9 · '+(n?'In '+hits+' von '+n+' passenden Übergängen folgt ein Schlag.':'Kein passendes Beispiel. Hier folgt eine Pause.');
          seq.push(+(hits>n/2));
        }
        pads.forEach((pad,i)=>{
          pad.classList.toggle('hit',!!seq[i]);
          if(i<8)pad.setAttribute('aria-pressed',String(!!seq[i]));
          else pad.setAttribute('aria-label',(i+1)+(seq[i]?' Schlag':' Pause'));
        });
      }
      pads.slice(0,8).forEach((p,i)=>p.onclick=()=>{bits[i]^=1;draw();});
      choose($('.st-options'),v=>{memory=v+1;draw();});draw();
      $('.st-listen').onclick=()=>{
        if(ctx)return stop();
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio){$('.st-listen').textContent='Audio nicht verfügbar';return;}
        ctx=new Audio();ctx.resume();$('.st-listen').textContent='■ Stopp';
        const start=ctx.currentTime+.05;
        seq.forEach((hit,i)=>{
          const at=start+i*.25;
          const osc=ctx.createOscillator(),gain=ctx.createGain();
          osc.frequency.setValueAtTime(hit?160:960,at);
          if(hit)osc.frequency.exponentialRampToValueAtTime(54,at+.08);
          gain.gain.setValueAtTime(hit ? .35 : .025,at);gain.gain.exponentialRampToValueAtTime(.0001,at+(hit ? .2 : .045));
          osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.22);
        });
        timer=setInterval(()=>{
          const i=Math.floor((ctx.currentTime-start)/.25);
          pads.forEach((p,n)=>p.classList.toggle('playing',n===i));if(i>=16)stop();
        },35);
      };
      return {stop,check:()=>bits.join('')!==(r?'11001100':'10101010')?'Prüfe die leuchtenden Felder. Ein zweiter Klick verwandelt einen Schlag in eine Pause.':memory!==(r===2?2:1)?(r===2?'Ein Feld allein verrät nicht, welcher der zwei Schläge gerade dran war.':'Probiere es zunächst mit dem Blick auf ein Feld.') :''};
    }
  };
})();
