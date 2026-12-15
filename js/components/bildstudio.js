(() => {
  const {get} = RL.ui;
  const groups = [
    ['Motiv',['Seilbahn','Leuchtturm']],
    ['Stil',['Foto','Siebdruck']],
    ['Licht',['Tageslicht','Abendrot']]
  ];
  const imageURL = ([subject,style,light])=>RL.asset((subject?'turm':'bahn')+(style*2+light)+'.jpg');
  const explanations=[
    ['Die rote Kabine, die Seile und die bewaldeten Berge gehören zum Motiv.','Der Turm steht auf einer Klippe. Die Umgebung passt zum gewählten Motiv.'],
    ['Achte auf feine Strukturen und weiche Übergänge. Das Bild im Fotostil wurde mit KI erstellt.','Der Siebdruck setzt klare Kanten und große Farbflächen ein. Sieh dir die Schatten an.'],
    ['Ein blauer Himmel und helle Flächen prägen das Tageslicht.','Der Himmel färbt sich orange. Auch die Schatten und die Farben im Vordergrund ändern sich.']
  ];
  RL.experiments.bildstudio = root=>{
    let frame=0, inactive=false, busy=false;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.innerHTML=`<div class="studio-panel image-studio">
      <section class="builder-controls">${RL.controls(groups)}<button id="generate">${RL.icon('magic')} Bild generieren</button>
      <p class="studio-note">Simulation mit acht vorbereiteten Bildern</p></section>
      <section class="preview-panel"><div class="generated"><canvas id="output" width="760" height="504" role="img"></canvas><i id="focus-point" hidden></i></div>
        <div class="render-meter meter" hidden><i></i></div><p id="image-status" role="status"></p><div id="prompt-words"></div><p id="effect" aria-live="polite"></p>
      </section></div>
      <section class="compare"><div class="compare-copy"><h2>Ein Bildauftrag wächst</h2><p>Ergänze die Beschreibung Schritt für Schritt. Zieh dann die Linie im Bild nach links und rechts.</p>
      <div id="versions"></div><p id="prompt-change" aria-live="polite"></p></div>
      <div class="slider-picture"><img id="after-photo" alt=""><img id="before-photo" alt=""><div id="slider-line">↔</div>
      <span class="before-label">Vorher</span><span class="after-label">Nachher</span>
      <input type="range" min="0" max="100" value="48" id="compare-slider" aria-label="Anteil der vorherigen Fassung"></div></section>
      <section class="reading-card"><h2>Wie lenkt Text ein Bild?</h2><p>Deine Beschreibung heißt <strong>Prompt</strong>. Sie beeinflusst, welche Formen und Farben beim Berechnen wahrscheinlicher werden. Ein einzelnes Wort kann deshalb das ganze Bild verändern.</p>
      <p>Hier wählst du zwischen vorbereiteten Varianten. Im nächsten Versuch kannst du selbst untersuchen, wie ein Modell ein Bild schrittweise aus einem Zufallsmuster entwickelt.</p><a href="#bilder/rauschen">Vom Rauschen zum Bild</a></section>`;
    const status=get('image-status'),canvas=get('output'),ctx=canvas.getContext('2d');
    const meter=root.querySelector('.render-meter');
    const pinch=get('focus-point');
    const temp=document.createElement('canvas');
    const off=temp.getContext('2d');
    function inspect(settings) {
      get('prompt-words').innerHTML=groups.map(([label,opts],i)=>`<button data-detail="${i}" aria-pressed="false" aria-label="${label}: ${opts[settings[i]]}">${opts[settings[i]]}</button>`).join('');
      const words=root.querySelectorAll('[data-detail]');
      words.forEach((word,i)=>word.onclick=()=>{
        words.forEach(b=>b.setAttribute('aria-pressed',String(word===b)));
        get('effect').textContent=explanations[i][settings[i]];
        const [x,y]=[[settings[0]?54:50,settings[0]?29:50],[23,74],[77,21]][i];
        pinch.style.left=x+'%';pinch.style.top=y+'%';pinch.hidden=false;
      });
      get('effect').textContent='Wähl ein Wort aus. Wo entdeckst du es im Bild?';
    }
    const labels=['Eine Seilbahn','Ein Leuchtturm'];
    const additions=['',' im Abendrot',' im Abendrot, als Siebdruck'];
    let subject=0;
    function compare(n) {
      const current=i=>[subject,Number(i===2),Number(i>=1)];
      const a=get('before-photo'),b=get('after-photo');
      a.src=imageURL(current(n-1));b.src=imageURL(current(n));
      a.alt=labels[subject]+additions[n-1];b.alt=labels[subject]+additions[n];
      get('prompt-change').textContent=n===1?'Nur das Licht wechselt. Vergleiche Himmel und Schatten.':'Jetzt ändert sich der Stil. Welche Details verschwinden beim Siebdruck?';
      get('versions').innerHTML=[1,2].map(i=>`<button data-version="${i}" aria-pressed="${i===n}">${labels[subject]+additions[i]}</button>`).join('');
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
      busy=animate;
      get('generate').disabled=animate;
      root.querySelectorAll('.choices input').forEach(radio=>radio.disabled=animate);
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
      const start=performance.now();
      meter.hidden=!animate;
      const random=RL.rng(371);
      function enable(){
        busy=false;get('generate').disabled=false;
        root.querySelectorAll('.choices input').forEach(radio=>radio.disabled=false);
      }
      function paint(now) {
        const rate=animate&&duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
        if(rate===1) {
          ctx.imageSmoothingEnabled=true;
          ctx.drawImage(img,0,0,760,504);
          canvas.setAttribute('aria-label',groups.map(([,options],i)=>options[values[i]]).join(', '));
          enable();meter.hidden=true;
          status.textContent=animate?'Dein Bild ist fertig.':'Beispielbild';
          inspect(values);
          subject=values[0];compare(1);
          if(animate)RL.progress.finish('bildstudio');
          return;
        }
        const side=Math.round(12+370*rate**3);
        temp.width=side;temp.height=Math.round(side*.663);
        // Draw the two layers separately. Local file URLs can block canvas pixel reads.
        const pixels=off.createImageData(temp.width,temp.height);
        for(let i=0;i<pixels.data.length;i+=4) {
          pixels.data[i]=random()*255;
          pixels.data[i+1]=random()*255;
          pixels.data[i+2]=random()*255;
          pixels.data[i+3]=255;
        }
        off.putImageData(pixels,0,0);
        off.globalAlpha=1-(1-rate)**2;
        off.drawImage(img,0,0,temp.width,temp.height);
        ctx.imageSmoothingEnabled=rate>.7;
        ctx.drawImage(temp,0,0,760,504);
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
