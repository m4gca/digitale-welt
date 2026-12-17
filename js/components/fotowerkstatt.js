(()=>{
  const {get}=RL.ui, model=RL.imageModel;
  function expand(canvas){
    const modal=get('zoom'),image=modal.querySelector('img');
    image.src=canvas.toDataURL();image.alt=canvas.getAttribute('aria-label')||'Bildvergleich';
    modal.showModal();
  }
  function save(canvas,name){
    const a=document.createElement('a');
    a.href=canvas.toDataURL();a.download=name+'.png';a.click();
  }
  function compare(id,latest){
    const delta=get('delta-map'),toggle=get('difference');
    let dirty;
    toggle.onclick=()=>{
      const open=delta.parentElement.hidden;
      if(open&&dirty){model.difference(...dirty,delta);dirty=null;}
      toggle.setAttribute('aria-pressed',String(open));delta.parentElement.hidden=!open;
      toggle.textContent=open?'Unterschiede ausblenden':'Unterschiede zeigen';
    };
    get('save-photo').onclick=()=>{
      const image=document.createElement('canvas'),item=latest();
      model.draw(image,item);save(image,'Digitale-Welt-'+(item.seed??'Bearbeitung'));
    };
    return (a,b,mask)=>{
      dirty=delta.parentElement.hidden?[a,b,mask]:null;
      return model.difference(a,b,mask,dirty?undefined:delta);
    };
  }
  function play(frames,done){
    const result=get('result'),panel=result.closest('.photo-machine'),bar=panel.querySelector('.render-track');
    const buttons=panel.querySelectorAll('button:not(.photo-strip button),select,input');
    let raf,previous=-1;
    const start=performance.now();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    buttons.forEach(b=>b.disabled=true);bar.hidden=false;
    const stop=()=>{cancelAnimationFrame(raf);buttons.forEach(b=>b.disabled=false);bar.hidden=true;};
    const tick=now=>{
      const step=reduced?24:Math.min(24,Math.floor((now-start)/63));
      if(step===24){stop();done();return;}
      if(step!==previous){
        model.draw(result,frames[step]);bar.firstChild.style.width=(100*step/24)+'%';
        get('result-caption').textContent=(step<5?'Zufallsmuster':step<16?'Formen und Licht':'Nadeln und Stoff')+' · '+step+' / 24';
        previous=step;
      }
      raf=requestAnimationFrame(tick);
    };
    tick(start);
    return stop;
  }
  RL.photo={compare,play,expand,save};

  // Data URLs avoid canvas restrictions when the modular edition runs from disk.
  for(const name of ['imagePair','diffusion','mask','contact','wipe']){
    const component=RL.media[name],bind=component.bind;
    component.bind=entry=>{
      const root=get('aufgabe'),box=root.querySelector('.instrument');
      box.inert=true;box.setAttribute('aria-busy','true');
      const note=document.createElement('p');
      note.className='preparing';
      note.setAttribute('role','status');
      const wait=setTimeout(()=>{note.textContent='Bildvorlagen werden geladen …';box.before(note);},250);
      const clearNote=()=>{clearTimeout(wait);note.remove();};
      let dispose,active=true;
      model.ready().then(()=>{
        if(!active)return;
        clearNote();box.inert=false;box.removeAttribute('aria-busy');
        dispose=bind(entry);
        box.querySelectorAll('[data-full]').forEach(b=>b.onclick=()=>expand(get(b.dataset.full)));
        if(name==='mask')paintMask();
        if(name==='wipe'){
          const area=box.querySelector('.wipe-area'),slider=get('wipe-slider');
          const move=e=>{
            const rect=area.getBoundingClientRect();
            slider.value=100*RL.clamp((e.clientX-rect.left)/rect.width);slider.oninput();
          };
          area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);move(e);};
          area.onpointermove=e=>{if(area.hasPointerCapture(e.pointerId))move(e);};
        }
      },()=>{
        clearNote();
        if(active)box.innerHTML='<p role="alert">Die Bildvorlagen fehlen. Öffne die vollständige Ausgabe oder lade die Seite erneut.</p>';
      });
      return ()=>{active=false;clearNote();dispose?.();get('zoom').close();};
    };
  }
  function paintMask(){
    const area=get('mask-cells'),cells=[...area.children];
    let paint=null;
    const set=b=>{
      if(!b||b.parentNode!==area)return;
      b.setAttribute('aria-pressed',paint);
      get('activity-status').textContent=cells.filter(c=>c.getAttribute('aria-pressed')==='true').length+' Felder ausgewählt.';
    };
    area.onpointerdown=e=>{
      if(e.button||!e.target.matches('button'))return;
      paint=String(e.target.getAttribute('aria-pressed')!=='true');
      area.setPointerCapture(e.pointerId);set(e.target);
    };
    area.onpointermove=e=>{if(paint!==null)set(document.elementFromPoint(e.clientX,e.clientY));};
    area.onlostpointercapture=()=>{paint=null;};
    area.addEventListener('click',e=>{if(e.detail)e.stopPropagation();},true);
  }
  // Make the four recorded trials and the two posters inspectable.
  RL.contactSheet=entry=>{
    const panel=get('aufgabe');
    if(!['versuchsplan','bildcheck'].includes(entry.id))return;
    const test=entry.id==='versuchsplan';
    const rows=test?[[24,0,'A'],[25,1,'B'],[24,1,'C'],[24,1,'D']]:[[24,0,'Original'],[24,2,'Export']];
    const host=test?panel.querySelector('.table-wrap'):panel.querySelector('.proof');
    const grid=document.createElement('div');grid.className='proof-sheet';if(test)host.prepend(grid);
    model.ready().then(()=>{
      if(!host.isConnected)return;
      rows.forEach(([seed,type,label],i)=>{
        const btn=document.createElement('button'),c=document.createElement('canvas');
        btn.className='proof-view';btn.append(c);btn.setAttribute('aria-label',label+' vergrößern');
        const image=model.sample(seed,type).at(-1);
        if(i===3)image.id=(image.id+12)%24;
        model.draw(c,image);
        if(test){const caption=document.createElement('b');caption.textContent=label;btn.append(caption);grid.append(btn);}
        else host.children[i].querySelector('.proof-art').before(btn);
        btn.onclick=()=>expand(c);
      });
    });
  };
})();

// This framing preview is a layout sketch. Text stays on its own movable layer.
RL.poster=()=>{
  const {get}=RL.ui;
  const preview=document.createElement('section');
  preview.className='poster-proof';
  preview.innerHTML=`<div class="artboard"><img alt=""><div class="paper-zone"></div><strong>Rad<br>Tag</strong></div>
  <div><h3>Passt der Titel?</h3><p>Die Vorschau verwendet drei vorbereitete Motive. Ändere das Format und prüfe, ob die geplante Überschrift etwas verdeckt.</p>
  <label><input type="checkbox" checked> Titel einblenden</label>
  <label>Titel verschieben<input aria-label="Titel verschieben" type="range" min="0" max="100" value="94"></label>
  <output></output></div>`;
  const box=get('prompt-preview').closest('.builder');
  box.after(preview);
  const title=preview.querySelector('strong'),paper=preview.querySelector('.artboard'),image=paper.querySelector('img');
  function draw(){
    const [item,format,light,margin]=[0,1,2,3].map(i=>+get('prompt'+i).value);
    const left=+preview.querySelector('[type=range]').value;
    image.src=RL.asset('entwurf'+item+'.jpg');
    image.alt=['Fahrrad am Geländer','Leere Bühne mit zwei Mikrofonen','Kaffee und Notizbuch'][item];
    image.style.filter=['none','sepia(.44) saturate(1.34)','brightness(.68) contrast(1.3)'][light];
    paper.className='artboard format-'+format+' space-'+margin+' light-'+light;
    title.hidden=!preview.querySelector('[type=checkbox]').checked;
    title.style.left=left*.64+'%';
    preview.querySelector('output').textContent=['Hochformat','Querformat','Quadrat'][format]+' · '+['Rand rechts','Freifläche oben','Ohne Zusätze'][margin];
  }
  box.addEventListener('change',draw);preview.oninput=draw;draw();
};


// Preserve the text alternative under each mockup, including deliberately bad contrast.
RL.printExamples=entry=>{
  if(!['bildpruefung','wegewahl'].includes(entry.id))return;
  const pic=(name,alt)=>`<img loading="lazy" src="${RL.asset(name+'.jpg')}" alt="${alt}">`;
  const portraits=`<svg viewBox="0 0 160 110" aria-label="Zwei skizzierte Gäste" role="img">${[0,1].map(i=>`<g transform="translate(${i*72} ${i?18:0})"><path d="M0 113Q34 16 84 113" fill="${i?'#fb9644':'#3e5bcb'}"/><circle cx="40" cy="51" r="26" fill="${i?'#ba6d47':'#ffce99'}"/><path d="M12 50Q10 10 41 16T65 57L46 36Q43 48 12 50" fill="#141932"/><path d="M33 53v4m15-4v4m-13 6q6 6 11 0" fill="none" stroke="#181927" stroke-width="2.7"/></g>`).join('')}</svg>`;
  const layouts=[
    ['bahn2','zug2','rad2'].map(n=>pic(n,'Profilvorschlag')).join(''),
    pic('entwurf1','Bühne mit einem Fleck auf dem Vorhang')+portraits+'<b>Akustik</b><i></i>',
    pic('zug0','Farbige Vorlage')+pic('zug2','Druckfassung'),
    pic('entwurf1','Bühne')+'<b>LIVE · LIA S<mark>CH</mark>ULZ</b>',
    ['entwurf0','entwurf2','entwurf1','rad0','turm1'].map(n=>pic(n,'Unterschiedliche Formate')).join(''),
    pic('turm2','Abgerissener Rand der Illustration')
  ];
  document.querySelectorAll('#aufgabe .review-list>section').forEach((section,i)=>{
    const sheet=document.createElement('span');
    const poster=entry.id==='bildpruefung';
    sheet.className=(poster?'sample-poster ':'sample-job ')+'sample-'+i;
    sheet.innerHTML=poster?pic('entwurf1','Bühne mit zwei Mikrofonen')+(i===1?portraits:'')+`<b>${i===0?'Kulturbof':'Kulturhof'}</b><small>Markt 7 · ab 15 Uhr</small>`:layouts[i];
    section.querySelector('p').prepend(sheet);
  });
};
