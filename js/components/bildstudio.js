(() => {
  const {get} = RL.ui;
  const groups = [
    ['Motiv',['Seilbahn','Leuchtturm','Fahrrad','Zug']],
    ['Stil',['Foto','Siebdruck','Pixelbild','Tusche','Silbergelatine','Blaudruck']],
    ['Licht',['Tageslicht','Abendrot','Dämmerung','Morgenlicht']],
    ['Ausschnitt',['Panorama','Nah dran']]
  ];
  const imageURL = ([subject,style,light])=>RL.asset(['bahn','turm','rad','zug'][subject]+((style===1||style===3?2:0)+(light===1?1:0))+'.jpg');
  const explanations=[
    ['Die rote Kabine, die Seile und die bewaldeten Berge gehören zum Motiv.','Der Turm steht auf einer Klippe. Die Umgebung passt zum gewählten Motiv.','Der Rahmen und die Räder sind gut erkennbar. Welches Detail verrät, dass es ein Rennrad ist?','Die Stirnseite wirkt größer als die hinteren Wagen. Die Schienen geben die Blickrichtung vor.'],
    ['Achte auf feine Strukturen und weiche Übergänge. Das Bild im Fotostil wurde mit KI erstellt.','Der Siebdruck setzt klare Kanten und große Farbflächen ein. Sieh dir die Schatten an.','Die Szene wird erst stark verkleinert und dann ohne Glättung vergrößert. Die Kanten bilden kleine Treppen.','Wie bei einer Zeichnung mit dunkler Tinte trägt vor allem der Kontrast das Motiv. Welche Details bleiben ohne Farbe lesbar?', 'Wie bei einem Schwarz-Weiß-Abzug zählt jetzt der Helligkeitsunterschied. Was passiert mit farbigen Flächen gleicher Helligkeit?', 'Diese Simulation eines Blaudrucks ersetzt die Schatten durch tiefes Blau. Vergleiche die weißen Flächen mit dem Foto.'],
    ['Ein blauer Himmel und helle Flächen prägen das Tageslicht.','Der Himmel färbt sich orange. Auch die Schatten und die Farben im Vordergrund ändern sich.','Ein kühler Farbton und dunklere Schatten erzeugen die blaue Stunde. Dazu legt die Simulation eine Farbschicht über das Bild.', 'Eine warme Lasur hebt die Schatten an. Schau auf die Schattenrichtung. Sie bleibt gleich, obwohl die Farben wärmer werden.'],
    ['Die Umgebung bleibt im Bild und erzählt etwas über den Ort.','Der Ausschnitt vergrößert das Motiv. Vergleiche die Ränder. Was ist weggefallen?']
  ];
  RL.experiments.bildstudio = root=>{
    let frame=0, inactive=false, busy=false;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.innerHTML=`<div class="studio-panel image-studio">
      <section class="builder-controls">${RL.controls(groups)}<button id="generate">${RL.icon('magic')} Bild generieren</button>
      <p class="studio-note">192 Kombinationen aus 16 Bildern und Effekten</p></section>
      <section class="preview-panel"><div class="generated"><canvas id="output" width="760" height="504" role="img"></canvas><i id="focus-point" hidden></i></div>
        <div class="studio-phases" aria-label="Zwischenstände"></div><div class="render-meter meter" hidden><i></i></div><p id="image-status" role="status"></p><div id="prompt-words"></div><p id="effect" aria-live="polite"></p>
        <div class="hold-row"><button id="hold-image" class="secondary" disabled>Als Vergleich merken</button><button id="clear-hold" class="secondary" hidden>Verwerfen</button><span id="hold-note" role="status"></span></div>
      </section></div>
      <section class="compare"><div class="compare-copy"><h2>Ein Bildauftrag wächst</h2><p>Ergänze die Beschreibung Schritt für Schritt. Zieh dann die Linie im Bild nach links und rechts.</p>
      <div id="versions"></div><p id="prompt-change" aria-live="polite"></p></div>
      <div class="slider-picture"><img id="after-photo" alt=""><img id="before-photo" alt=""><canvas id="fresh" width="760" height="504" hidden></canvas><canvas id="frozen" width="760" height="504" hidden></canvas><div id="slider-line">↔</div>
      <span class="before-label">Vorher</span><span class="after-label">Nachher</span>
      <input type="range" min="0" max="100" value="48" id="compare-slider" aria-label="Anteil der vorherigen Fassung"></div></section>
      <section class="reading-card"><h2>Wie lenkt Text ein Bild?</h2><p>Deine Beschreibung heißt <strong>Prompt</strong>. Sie beeinflusst, welche Formen und Farben beim Berechnen wahrscheinlicher werden. Ein einzelnes Wort kann deshalb das ganze Bild verändern.</p>
      <p>Das Studio zeigt vorbereitete Bilder und berechnet Effekte wie Pixelraster und Bildausschnitt im Browser. Im nächsten Versuch kannst du selbst untersuchen, wie ein Modell ein Bild schrittweise aus einem Zufallsmuster entwickelt.</p><a href="#bilder/rauschen">Vom Rauschen zum Bild</a></section>`;
    RL.presets(root,groups,[
      ['Küstenfahrt',2,0,0,0],['Japan im Abendrot',3,1,1,0],['Retrospiel',0,2,0,1],['Blaue Stunde',1,0,2,0],['Reisetagebuch',2,3,1,1],['Letzter Zug',3,2,2,1],['Dunkelkammer',2,4,0,1],['Bauplan',1,5,0,0],['Frühzug',3,0,3,0]
    ]);
    const status=get('image-status'),canvas=get('output'),ctx=canvas.getContext('2d');
    const meter=root.querySelector('.render-meter');
    const pinch=get('focus-point');
    root.querySelectorAll('.choices:first-of-type label span').forEach((span,i)=>{
      const pic=new Image();pic.alt='';pic.src=imageURL([i,0,0]);span.prepend(pic);
    });
    const phases=root.querySelector('.studio-phases');
    phases.innerHTML=['Rauschen','Flächen','Konturen','Ergebnis'].map((title,i)=>`<button type="button" aria-pressed="${i===3}" disabled><canvas width="190" height="126"></canvas>${title}</button>`).join('');
    const final=document.createElement('canvas');final.width=760;final.height=504;
    const steps=[...phases.children];
    steps.forEach((b,i)=>b.onclick=()=>{
      ctx.imageSmoothingEnabled=true;
      ctx.drawImage(i===3?final:b.firstChild,0,0,760,504);
      steps.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
      pinch.hidden=true;hold.disabled=i!==3;
      status.textContent=['Ein Zufallsmuster enthält noch keine erkennbare Szene.','Vergleiche Himmel, Boden und die größte Farbfläche.','Woran ist das Motiv schon zu erkennen?','Dein Bild ist fertig.'][i];
    });
    const temp=document.createElement('canvas');
    const off=temp.getContext('2d');
    function inspect(settings) {
      get('prompt-words').innerHTML=groups.map(([label,opts],i)=>`<button data-detail="${i}" aria-pressed="false" aria-label="${label}: ${opts[settings[i]]}">${opts[settings[i]]}</button>`).join('');
      const words=root.querySelectorAll('[data-detail]');
      words.forEach((word,i)=>word.onclick=()=>{
        if(steps[3].getAttribute('aria-pressed')!=='true')steps[3].click();
        words.forEach(b=>b.setAttribute('aria-pressed',String(word===b)));
        get('effect').textContent=explanations[i][settings[i]];
        const [x,y]=[[[50,50],[54,29],[51,66],[39,57]][settings[0]],[23,74],[77,21],[14,20]][i];
        pinch.style.left=x+'%';pinch.style.top=y+'%';pinch.hidden=false;
      });
      get('effect').textContent='Wähl ein Wort aus. Wo entdeckst du es im Bild?';
    }
    const labels=['Eine Seilbahn','Ein Leuchtturm','Ein Fahrrad','Ein Zug'];
    const additions=['',' im Abendrot',' im Abendrot, als Siebdruck'];
    let subject=0,rendered=null,reference=null;
    const hold=get('hold-image'),discard=get('clear-hold'),hint=get('hold-note');
    const frozen=get('frozen'),fresh=get('fresh');
    const describe=values=>values.map((v,i)=>groups[i][1][v]).join(' · ');
    hold.onclick=()=>{
      if(!rendered||busy)return;
      frozen.getContext('2d').drawImage(canvas,0,0);
      reference=[...rendered];
      discard.hidden=false;
      hold.textContent='Vergleich ersetzen';
      hint.textContent='Gemerkt. Ändere einen Baustein und erzeuge ein zweites Bild.';
      compare(1);
    };
    discard.onclick=()=>{
      reference=null;discard.hidden=true;hold.textContent='Als Vergleich merken';hint.textContent='';compare(1);
    };
    function compare(n) {
      const current=i=>[subject,Number(i===2),Number(i>=1)];
      const a=get('before-photo'),b=get('after-photo');
      a.src=imageURL(current(n-1));b.src=imageURL(current(n));
      a.alt=labels[subject]+additions[n-1];b.alt=labels[subject]+additions[n];
      get('prompt-change').textContent=n===1?'Nur das Licht wechselt. Vergleiche Himmel und Schatten.':'Jetzt ändert sich der Stil. Welche Details verschwinden beim Siebdruck?';
      get('versions').innerHTML=[1,2].map(i=>`<button data-version="${i}" aria-pressed="${i===n}">${labels[subject]+additions[i]}</button>`).join('');
      const mine=n===0&&reference;
      a.hidden=b.hidden=!!mine;
      frozen.hidden=fresh.hidden=!mine;
      if(reference){
        const changed=groups.map(([label],i)=>reference[i]!==rendered[i]?label:null).filter(Boolean);
        if(changed.length){
          get('versions').insertAdjacentHTML('afterbegin','<button data-version="0" aria-pressed="'+!!mine+'">Meine zwei Bilder</button>');
          if(mine){
            fresh.getContext('2d').drawImage(canvas,0,0);
            const info=changed.length===1?'Nur „'+changed[0]+'“ wurde geändert. Wo siehst du die Wirkung?':'Geändert wurden '+changed.join(', ')+'. Teste als Nächstes eine einzelne Änderung.';
            get('prompt-change').innerHTML='<b>Vorher</b> '+describe(reference)+'<br><b>Nachher</b> '+describe(rendered)+'<br><br>'+info;
          }
        }
      }
      get('versions').querySelectorAll('button').forEach(button=>button.onclick=()=>{
        compare(+button.dataset.version);
        get('versions').querySelector('[aria-pressed=true]').focus({preventScroll:true});
      });
    }
    const slider=get('compare-slider');
    slider.oninput=()=>{
      slider.parentElement.style.setProperty('--pos',slider.value+'%');
      slider.setAttribute('aria-valuetext',slider.value+' Prozent vorher, '+(100-slider.value)+' Prozent nachher');
    };
    slider.oninput();compare(1);
    let loadId=0;
    async function generate(animate) {
      if(busy)return;
      const ticket=++loadId;
      const values=RL.settings();
      const img=new Image();
      const duration=reduced?0:2000;
      busy=animate;steps.forEach(b=>b.disabled=true);
      hold.disabled=discard.disabled=true;
      get('generate').disabled=animate;
      root.querySelectorAll('.choices input,.preset-bar button').forEach(radio=>radio.disabled=animate);
      pinch.hidden=true;get('effect').textContent='';get('prompt-words').replaceChildren();
      if(animate){status.textContent='Farbrauschen entsteht …';if(innerWidth<790)canvas.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});}
      img.src=imageURL(values);
      try {await img.decode();} catch {
        if(!inactive&&ticket===loadId) {
          status.textContent='Das Bild konnte nicht geladen werden. Versuche es erneut.';
          enable();
        }
        return;
      }
      if(inactive||ticket!==loadId)return;
      const [motif,style,light,zoom]=values;
      const source=document.createElement('canvas');
      const pixel=style===2;
      source.width=pixel?95:760;source.height=pixel?63:504;
      const brush=source.getContext('2d');
      const [w,h]=[source.width,source.height];
      const factor=zoom ? .64 : 1;
      const [cx,cy]=[[.5,.51],[.54,.35],[.52,.65],[.38,.55]][motif];
      brush.drawImage(img,(1-factor)*cx*img.width,(1-factor)*cy*img.height,factor*img.width,factor*img.height,0,0,w,h);
      if(style===3){
        brush.globalCompositeOperation='color';brush.fillStyle='#777';brush.fillRect(0,0,w,h);
        brush.globalCompositeOperation='multiply';brush.fillStyle=light===1?'#ffd9a3':'#fff6dd';brush.fillRect(0,0,w,h);
        brush.globalCompositeOperation='screen';brush.fillStyle='#101735';brush.fillRect(0,0,w,h);
      }
      if(light===2){
        brush.globalCompositeOperation='multiply';
        const grad=brush.createLinearGradient(0,0,0,h);
        grad.addColorStop(0,'#605cdc');grad.addColorStop(.51,'#aaacfc');grad.addColorStop(1,'#4e69ab');
        brush.fillStyle=grad;brush.fillRect(0,0,w,h);
        brush.globalCompositeOperation='screen';brush.fillStyle='#0c1130';brush.fillRect(0,0,w,h);
      }
      if(light===3){
        brush.globalCompositeOperation='screen';brush.fillStyle='#422103';brush.fillRect(0,0,w,h);
      }
      if(style>=4){
        brush.globalCompositeOperation='color';brush.fillStyle='#888';brush.fillRect(0,0,w,h);
        brush.globalCompositeOperation='multiply';brush.fillStyle=style===4?'#f8f6f0':'#b8ced5';brush.fillRect(0,0,w,h);
        brush.globalCompositeOperation='screen';brush.fillStyle=style===4?'#120f0c':'#052873';brush.fillRect(0,0,w,h);
      }
      // A fixed noise field lets students revisit exactly the same four previews.
      const grain=document.createElement('canvas');grain.width=380;grain.height=252;
      const pen=grain.getContext('2d'),noise=pen.createImageData(380,252),random=RL.rng(371);
      for(let i=0;i<noise.data.length;i++)noise.data[i]=i%4===3?255:random()*255;
      pen.putImageData(noise,0,0);
      function stage(context,rate,w,h){
        temp.width=Math.round(9+751*rate**3);temp.height=Math.round(temp.width*.663);
        off.drawImage(source,0,0,temp.width,temp.height);
        context.imageSmoothingEnabled=!pixel;
        context.drawImage(temp,0,0,w,h);
        context.globalAlpha=(1-rate)**1.85;
        context.drawImage(grain,0,0,w,h);context.globalAlpha=1;
      }
      steps.forEach((b,i)=>{
        b.disabled=true;b.setAttribute('aria-pressed',String(i===3));
        stage(b.firstChild.getContext('2d'),[0,.25,.52,1][i],190,126);
      });
      const start=performance.now();
      meter.hidden=!animate;

      function enable(){
        hold.disabled=!rendered;discard.disabled=false;
        busy=false;get('generate').disabled=false;
        root.querySelectorAll('.choices input,.preset-bar button').forEach(radio=>radio.disabled=false);
      }
      function paint(now) {
        const rate=animate&&duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
        if(rate===1) {
          ctx.imageSmoothingEnabled=!pixel;
          ctx.drawImage(source,0,0,760,504);
          canvas.setAttribute('aria-label',groups.map(([,options],i)=>options[values[i]]).join(', '));
          final.getContext('2d').drawImage(canvas,0,0);steps.forEach(b=>b.disabled=false);
          rendered=values;enable();meter.hidden=true;
          status.textContent=animate?'Dein Bild ist fertig.':'Beispielbild';
          inspect(values);
          subject=values[0];
          const differs=reference&&reference.some((v,i)=>v!==rendered[i]);
          compare(differs?0:1);
          if(reference)hint.textContent=differs?'Vergleiche deine beiden Bilder unten am Regler.':'Beide Bilder haben dieselben Einstellungen.';
          if(animate)RL.progress.finish('bildstudio');
          return;
        }
        stage(ctx,rate,760,504);
        meter.firstElementChild.style.width=rate*100+'%';
        const message=rate<.26?'Farbrauschen entsteht …':rate<.64?'Formen werden sichtbar …':'Die Details werden deutlicher …';
        if(status.textContent!==message)status.textContent=message;
        frame=requestAnimationFrame(paint);
      }
      paint(start);
    }
    get('generate').onclick=()=>generate(true);
    root.querySelectorAll('.choices input').forEach(radio=>radio.onchange=()=>{
      status.textContent='Neue Auswahl. Erzeuge das Bild, um sie zu sehen.';
    });
    generate(false);
    return ()=>{inactive=true;cancelAnimationFrame(frame);};
  };
})();
