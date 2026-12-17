(() => {
  const {games,options,choose}=RL.station;
  const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  // Three independently seeded terrain layers. Time of day never moves a summit.
  function landscape(canvas,seed,night,snow){
    const W=840,H=510,shore=332,ctx=canvas.getContext('2d');
    canvas.width=W;canvas.height=H;
    canvas.setAttribute('aria-label',`Bergsee · Startzahl ${seed}, ${night?'Nacht':'Tag'}, Schnee ${snow}`);
    const gradient=(top,base,colors)=>{
      const g=ctx.createLinearGradient(0,top,0,base);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
    };
    const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
    const dot=(color,x,y,r)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();};
    const path=(color,points)=>{
      ctx.beginPath();points.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();
    };
    const sky=RL.rng(seed*10+2),sun=95+sky()*650;
    rect(gradient(0,shore,night?['#121836','#33578b','#8872a2']:['#63b2c2','#f9dcad','#ffad73']),0,0,W,H);
    if(night)for(let i=0;i<180;i++)dot('#fffbe5a0',sky()*W,sky()*228,.2+sky()*1.35);
    const halo=ctx.createRadialGradient(sun,90,25,sun,90,180);
    halo.addColorStop(0,night?'#e1e9ff34':'#ffe6a4be');halo.addColorStop(1,'#ffecbe00');
    rect(halo,0,0,W,H);dot(night?'#fffae1':'#fff7ce',sun,90,38);
    const ridge=(layer,base,range)=>{
      const rng=RL.rng(seed*19+layer),points=new Float32Array(W);
      for(let span=270;span>1;span=Math.floor(span*.5)){
        const amp=range*(span/270)**.78;
        let a=rng(),b=rng(),x0=-Math.floor(rng()*span);
        for(let x=0;x<W;x++){
          if(x-x0>=span){x0+=span;a=b;b=rng();}
          points[x]+=amp*(.5-a+(a-b)*(x-x0)/span);
        }
      }
      return points.map(y=>base+y);
    };
    const edge=ridge(1,182,155),mid=ridge(2,234,103),near=ridge(3,292,60);
    const tree=(x,y,h,c)=>{
      rect(c,x-h*.016,y-h,h*.032,h);
      for(let j=1;j<=7;j++){
        const dy=h*j/8,w=h*(j+1)*.025;
        path(c,[[x,y-h+dy*.6-h*.1],[x-w,y-h+dy],[x,y-h+dy*.93],[x+w,y-h+dy*.985]]);
      }
    };
    const rng=RL.rng(seed*5+17);
    for(const [i,profile] of [edge,mid,near].entries()){
      const color=(night?['#405481','#25365f','#0f2136']:['#778593','#3e6674','#163f45'])[i];
      const dark=(night?['#26375a','#18294c','#12243b']:['#566978','#255163','#1e4344'])[i];
      for(let x=0;x<W;x++){
        const y=profile[x],slope=profile[Math.min(W-1,x+13)]-profile[Math.max(0,x-13)];
        rect(slope>3?dark:color,x,y,1.1,shore-y+1);
        if(!i){
          const h=Math.max(0,(215-y)*snow/95+snow*.11+slope*.4)*(.68+rng()*.32);
          rect(slope>3?(night?'#8297c0':'#bcd3d5'):(night?'#c2d4eb':'#fff3dc'),x,y,1.1,snow?h:0);
        }
        if(i===2&&x%3===0)tree(x,y+5,9+25*rng(),color);
      }
    }
    const reflected=document.createElement('canvas');
    reflected.width=W;reflected.height=shore;reflected.getContext('2d').drawImage(canvas,0,0);
    rect(night?'#163255':'#438996',0,shore,W,H-shore);ctx.globalAlpha=.54;
    for(let i=0;i<H-shore;i++)ctx.drawImage(reflected,0,shore-i-1,W,1,(rng()-.5)*(i*.14+3),shore+i,W,1);
    ctx.globalAlpha=1;
    for(let i=0;i<360;i++)rect(i%2?'#ffffff3d':'#08183130',rng()*W,shore+rng()*180,rng()*53,1.2);
    for(let i=0;i<28;i++)rect('#fff3bc99',sun+(rng()-.6)*58,shore+6*rng()*28,rng()*37,1.8);
    const pine=night?'#0c182c':'#102f35';
    path(pine,[[0,381],[65,404],[118,398],[226,451],[348,493],[510,491],[675,420],[751,409],[840,366],[840,510],[0,510]]);
    for(let i=0;i<29;i++){
      const d=rng()*240,x=i%2?d:840-d;
      tree(x,429+d*.31,(70+rng()*252)*(1-d/277),pine);
    }
    const image=ctx.getImageData(0,0,W,H),data=image.data;
    for(let k=0;k<data.length;k+=4){const v=(rng()-.5)*12;data[k]+=v;data[k+1]+=v;data[k+2]+=v;}
    ctx.putImageData(image,0,0);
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
      board.innerHTML=`<div class="st-ref"><canvas role="img"></canvas><b>Vorlage</b></div><div class="st-print"><canvas role="img"></canvas></div>`;
      landscape(board.querySelector(".st-ref canvas"),target,r===2,40);
      controls.innerHTML=`<label>Startzahl <output></output><input type="range" min="1" max="10" value="${r?6:1}"></label>
      <label>Schnee <output></output><input type="range" min="0" max="60" step="10" value="40"></label><div class="st-options">${options(['Tag','Nacht'],r===2?1:0)}</div>`;
      const [seed,snow]=controls.querySelectorAll('input');
      let night=r===2;
      function draw(){
        dirty();[seed,snow].forEach(s=>s.previousElementSibling.textContent=s.value);
        landscape($('.st-print canvas'),+seed.value,night,+snow.value);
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
      const img=RL.asset('rucksack.jpg');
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
