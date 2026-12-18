// The same activity can be played with the mouse, a keyboard or touch.
// Visual state is read from the activity, never used to score an answer.
(()=>{
  const {asset,icon}=RL;
  const scene={
    alltag:['ki-netz','clips'],lernen:['ki-sortieren','ki-sortieren'],fehlerquote:['lupe'],entwicklung:['ki-netz','buch'],
    lernhilfe:['buch','wort'],daten:['datenschutz','wort'],entwurf:['entwurf1','entwurf2'],einsatz:['ki-netz','wort'],
    bildpaar:['zug0','zug0'],rauschen:['bahn0','turm0'],prompt:['rad0','entwurf0'],versuchsplan:['bahn1'],
    bildserie:['bild','bild'],bildpruefung:['rad2'],maske:['zug0'],wegewahl:['rad2','bild'],reihenfolge:['rad2','bild'],
    vergleich:['turm1'],bildcheck:['zug0','zug1'],uebergabe:['bild'],melodie:['musik'],hoervergleich:['musik'],
    tonauftrag:['mikro'],tontext:['tonspur'],tonfreigabe:['tonspur'],termin:['entwurf1'],zahl:['lupe'],bewerbung:['buch','wort'],chat:['wort','lupe'],weiterleiten:['feed','wort'],
    kasse:['entwurf1'],abo:['clips'],abmelden:['clips'],zustimmung:['feed'],zahlen:['lupe'],
    bauteile:['roboter'],roboter:['roboter'],sensor:['roboter'],system:['roboter'],bestellungen:['ablauf'],rechte:['datenschutz'],
    berufe:['roboter','ablauf'],aufgaben:['ablauf'],jugendhaus:['entwurf1'],flohmarkt:['rad2'],stream:['clips'],'eigener-fall':['feed','lupe']
  };
  const brief=(key,i)=>{
    const name=scene[key][i]||scene[key][0];
    return ['technik','arbeit'].includes(name)?RL.briefScene(key,i):`<img src="${asset(name+'.jpg')}" alt="">`;
  };
  const miniPlot=(n,max)=>`<svg viewBox="0 0 220 32" aria-hidden="true">${Array.from({length:20},(_,i)=>
    `<rect x="${i*11}" y="2" width="8" height="28" rx="3" fill="${i<Math.round(20*n/max)?'#374bca':'#dce2f1'}"/>`).join('')}</svg>`;
  RL.exampleArt=(stage,data,key,variant)=>{
    const {kind}=data;
    const find=s=>stage.querySelector(s),all=s=>[...stage.querySelectorAll(s)];
    const add=(parent,cls)=>{
      const el=document.createElement('div');el.className=cls;parent.prepend(el);return el;
    };
    if(['spot','pair','chain','sort'].includes(kind)){
      const left=find('.detect>div,.turns')||stage;
      const side=add(left,'example-plate');
      side.innerHTML=brief(key,variant);
      if(kind==='chain'||kind==='sort'){
        side.append(stage.querySelector('p'));
        const update=()=>{
          const blocks=kind==='chain'?all('.mini-chain li'):all('[data-tile]');
          const solved=blocks.filter(b=>b.hidden||b.classList.contains('found')).length;
          const p=side.querySelector('p');p.querySelector('small')?.remove();
          p.insertAdjacentHTML('beforeend',`<small>${solved} / ${blocks.length} ${blocks.map((_,i)=>`<i class="${i<solved?'used':''}"></i>`).join('')}</small>`);
        };
        stage.addEventListener('click',update);stage.addEventListener('drop',update);update();
      }
      if(kind==='pair'){
        side.append(find('.turns>p'));
        const thread=find('.bubbles');thread.setAttribute('aria-live','polite');
        thread.insertAdjacentHTML('beforebegin','<div class="thread-label">'+icon('chat')+' Gesprächsverlauf</div>');
      }
      if(kind==='spot'){
        const hunt=find('.hunt'),lines=all('.snippet button');
        const update=()=>{
          hunt.querySelector('small')?.remove();
          hunt.insertAdjacentHTML('beforeend',`<small aria-hidden="true">${lines.map(l=>`<i class="${l.disabled?'used':''}"></i>`).join('')}</small>`);
        };
        stage.addEventListener('click',update);update();
      }
    }
    if(kind==='budget'){
      const basket=find('.mini-price'),list=document.createElement('div');
      list.className='receipt';basket.append(list);
      const refresh=()=>{
        let total=0;
        list.innerHTML=all('[data-extra]').filter(x=>x.checked).map(x=>{
          const [name,price]=data.items[+x.dataset.extra];total+=price;
          return `<div><span>${name}</span><b>${price} €</b></div>`;
        }).join('')+`<div><span>${total>data.limit?'Fehlt':'Übrig'}</span><b>${RL.number(Math.abs(data.limit-total))} €</b></div>`;
      };
      stage.addEventListener('change',refresh);refresh();
    }
    if(kind==='scale'){
      const slider=find('input');
      const refresh=()=>{
        const rows=data.values(+slider.value);
        all('.scale-viz .meter').forEach((el,i)=>{const [,v,max]=rows[i];el.outerHTML=miniPlot(v,max);});
      };
      // The exact value stays alongside the pictogram, whose bars are rounded.
      slider.addEventListener('input',refresh);refresh();
    }
    if(kind==='rhythm'){
      const seq=add(stage,'kick-row');seq.setAttribute('aria-hidden','true');
      const refresh=()=>{
        seq.innerHTML=all('.pulses button').map((b,i)=>`<div class="${b.getAttribute('aria-pressed')==='true'?'sound':''}">${Array.from({length:10},(_,k)=>`<i style="height:${Math.round(9+(i%4+3)*11*Math.abs(Math.sin(k*2.7))*Math.exp(-k/7))}%"></i>`).join('')}</div>`).join('');
      };
      find('.pulses').addEventListener('click',refresh);refresh();
    }
    if(kind==='mask'){
      const cover=document.createElement('span');cover.className='train-proof';find('.mask-demo img').after(cover);
      cover.innerHTML=`<img src="${asset('zug0.jpg')}" alt="">`;

      const update=()=>{
        const boxes=all('.mask-demo [aria-pressed]');
        const paths=boxes.map((b,i)=>{
          if(b.getAttribute('aria-pressed')!=='true')return '';
          const x=i%6*100,y=Math.floor(i/6)*100;return `M${x} ${y}h100v100h-100Z`;
        }).join('');
        stage.querySelector('.train-proof').style.clipPath='url(#zug-selection)';
        find('#zug-patches').setAttribute('d',paths);
      };
      cover.insertAdjacentHTML('beforeend','<svg width="0" height="0"><defs><clipPath id="zug-selection" clipPathUnits="objectBoundingBox"><path id="zug-patches" transform="scale(.0016666667 .002)"/></clipPath></defs></svg>');
      stage.addEventListener('click',update);update();
    }
    if(kind==='wipe'){
      const pane=find('.peek'),slider=find('input');
      const tools=document.createElement('div');
      tools.className='reel-scrub';
      tools.innerHTML='<button class="secondary" type="button">A</button><button type="button" class="secondary">Geteilt</button><button type="button" class="secondary">B</button><button type="button" class="secondary" aria-pressed="false">Lupe</button>';
      pane.after(tools);
      const frame=add(pane.parentElement,'reel');
      frame.append(pane,tools);
      [...tools.children].forEach((b,i)=>b.onclick=()=>{
        if(i===3){b.setAttribute('aria-pressed',String(pane.classList.toggle('zoomed')));return;}
        slider.value=[100,50,0][i];slider.oninput();
      });
      pane.addEventListener('pointermove',e=>{
        const box=pane.getBoundingClientRect();pane.style.setProperty('--origin',((e.clientX-box.x)/box.width*100)+'% '+((e.clientY-box.y)/box.height*100)+'%');
      });
    }
    if(kind==='path'){
      const cells=all('.mini-board span');
      let last=0;
      stage.addEventListener('click',()=>{
        const pos=cells.findIndex(c=>c.querySelector('svg')&&c.textContent!=='▧'&&c!==cells[8]);
        if(pos!==last){cells[last].classList.add('walked');if(pos>=0)last=pos;}
      });
    }
    if(kind==='toggle'){
      const box=find('.consent-demo');
      const status=document.createElement('small');box.after(status);
      const draw=()=>{
        const [visible,equal,off]=all('input').map(x=>x.checked);
        status.textContent='Ablehnen · '+(visible?'1 Schritt':'mind. 2 Schritte')+' / '+(equal?'gleiche Farbe':'andere Farbe')+' / '+(off?'freie Wahl':'vorbelegt');
      };
      stage.addEventListener('change',draw);draw();
    }
  };
})();
