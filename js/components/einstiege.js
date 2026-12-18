(() => {
  const {icon,asset,percent}=RL;
  const types={
    pair:'Fall im Chat',budget:'Budget planen',sort:'Zuordnen',chain:'Reihenfolge',spot:'Fehlersuche',scale:'Reglertest',
    wipe:'Bildvergleich',rhythm:'Beat bauen',mask:'Bildmaske',path:'Routenplan',toggle:'Designprobe'
  };
  function reorder(list){
    const sequence=list.map((_,i)=>i);
    for(let i=sequence.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [sequence[i],sequence[j]]=[sequence[j],sequence[i]];
    }
    if(sequence.every((v,i)=>v===i))sequence.push(sequence.shift());
    return sequence;
  }
  const action=(title,i)=>`<button class="secondary" data-mini="${i}">${title}</button>`;
  const handlers={
    pair(stage,{context,turns},report){
      let step=0;
      stage.innerHTML=`<div class="turns"><p>${context}</p><div class="bubbles"></div><div class="turn-options"></div></div>`;
      const bubbles=stage.querySelector('.bubbles'),options=stage.querySelector('.turn-options');
      function ask(){
        const [text,choices,correct,hint]=turns[step];
        const prompt=document.createElement('p');prompt.textContent=text;bubbles.append(prompt);
        options.innerHTML=choices.map(action).join('');
        options.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
          if(i!==correct){report(hint,false,true);return;}
          const reply=document.createElement('p');reply.textContent=choices[i];reply.className='answer';bubbles.append(reply);
          step++;options.replaceChildren();
          if(step===turns.length)report('Beide Entscheidungen passen.',true);
          else {report('');ask();options.querySelector('button').focus({preventScroll:true});}
        });
      }
      ask();
    },
    budget(stage,{context,limit,items},report){
      stage.innerHTML=`<div class="basket"><div><p>${context}</p><div class="mini-price"><span>Deine Auswahl</span><output></output><div class="meter"><i></i></div></div></div>
        <div>${items.map(([name,price],i)=>`<label><input type="checkbox" data-extra="${i}"><span>${name}</span><b>${price} €</b></label>`).join('')}<button data-budget>Auswahl prüfen</button></div></div>`;
      const checks=[...stage.querySelectorAll('input')];
      const redraw=()=>{
        const sum=checks.reduce((total,x,i)=>total+(x.checked?items[i][1]:0),0);
        stage.querySelector('output').textContent=sum+' € von '+limit+' €';
        const bar=stage.querySelector('.meter i');
        bar.style.width=Math.min(100,sum/limit*100)+'%';
        bar.style.background=sum>limit?'#bc3a29':'#225e50';
        report(sum>limit?'Das sind '+(sum-limit)+' € über dem Limit.':'');
      };
      checks.forEach(el=>el.onchange=redraw);redraw();
      stage.querySelector('[data-budget]').onclick=()=>{
        const wrong=checks.findIndex((x,i)=>x.checked!==items[i][2]);
        report(wrong<0?'Kosten und Auftrag stimmen.':(items[wrong][2]?'Es fehlt noch etwas. ':'Prüfe „'+items[wrong][0]+'“. ')+items[wrong][3],wrong<0,wrong>=0);
      };
    },
    sort(stage,data,report){
      const {items,bins}=data;
      let active=-1;
      stage.innerHTML=`<p>Zieh die Karten ins passende Feld oder tippe erst eine Karte und dann ein Feld an.</p>
        <div class="tile-bank">${reorder(items).map(i=>`<button class="mini-tile" draggable="true" data-tile="${i}" aria-pressed="false">${items[i][0]}</button>`).join('')}</div>
        <div class="drop-bins">${bins.map((name,i)=>`<button data-bin="${i}"><strong>${name}</strong></button>`).join('')}</div>`;
      const tiles=[...stage.querySelectorAll('[data-tile]')],targets=[...stage.querySelectorAll('[data-bin]')];
      const pick=tile=>{
        active=Number(tile.dataset.tile);
        tiles.forEach(t=>t.setAttribute('aria-pressed',String(t===tile)));
        report('Wohin gehört „'+items[active][0]+'“?');
      };
      tiles.forEach(tile=>{
        tile.onclick=()=>pick(tile);
        tile.ondragstart=e=>{pick(tile);e.dataTransfer.setData('text/plain',tile.dataset.tile);};
        tile.ondragend=()=>targets.forEach(t=>t.classList.remove('over'));
      });
      targets.forEach((bin,i)=>{
        function put(){
          bin.classList.remove('over');
          if(active<0){if(!tiles.every(t=>t.hidden))report('Wähle zuerst eine Karte.');return;}
          const [name,target,why]=items[active];
          if(target!==i){report(why+' Versuche ein anderes Feld.',false,true);return;}
          const tile=tiles.find(t=>+t.dataset.tile===active);tile.hidden=true;active=-1;
          const item=document.createElement('span');item.textContent='✓ '+name;bin.append(item);
          report(why,tiles.every(t=>t.hidden));
        }
        bin.onclick=put;
        bin.ondragover=e=>{e.preventDefault();bin.classList.add('over');};
        bin.ondragleave=()=>bin.classList.remove('over');
        bin.ondrop=e=>{e.preventDefault();put();};
      });
    },
    chain(stage,{items},report){
      let step=0;
      stage.innerHTML=`<p>Tippe die Schritte in der richtigen Reihenfolge an.</p><ol class="mini-chain">${items.map((_,i)=>`<li>${i+1}</li>`).join('')}</ol><div class="actions">${reorder(items).map(i=>action(items[i],i)).join('')}</div>`;
      stage.querySelectorAll('button').forEach(button=>button.onclick=()=>{
        const i=+button.dataset.mini;
        if(i!==step){report('Dafür fehlt noch ein Schritt. Was muss zuerst passieren?',false,true);return;}
        const item=stage.querySelectorAll('li')[step];item.textContent=items[i];item.className='found';button.disabled=true;
        step++;report(step+' von '+items.length+' in der richtigen Reihenfolge.',step===items.length);
      });
    },
    spot(stage,{context,doc,lines,art},report){
      let count=lines.filter(x=>x[1]).length;
      stage.innerHTML=`<div class="detect"><div><p>${context}</p><strong class="hunt"></strong></div><div class="snippet">${art?`<img src="${asset(art+'.jpg')}" alt="Fahrrad am Meer">`:''}<h3>${doc}</h3>${lines.map(([s],i)=>action(s,i)).join('')}</div></div>`;
      const update=()=>stage.querySelector('.hunt').textContent=count===0?'Alles gefunden':count===1?'Noch eine Stelle finden':count+' Stellen finden';
      update();
      stage.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        const [,target,why]=lines[i];
        if(!count)return;
        if(target){count--;b.classList.add('found');b.disabled=true;b.textContent='✓ '+lines[i][0];update();}
        report(why,!count,!target);
      });
    },
    scale(stage,data,report){
      stage.innerHTML=`<div class="scale-demo"><div><p>${data.hint}</p><label>${data.label} <output></output><input type="range" min="0" max="${data.max}" value="${data.initial}"></label></div><div class="scale-viz"></div></div>`;
      const slider=stage.querySelector('input');
      const amount=(v,max)=>data.format==='liter'?v+' Liter':data.format==='count'?v+' Stände':data===RL.starts.abo||data===RL.starts.stream?RL.number(v)+' €':data===RL.starts.tonauftrag||data===RL.starts.chat?RL.number(v)+' / '+max:RL.number(v)+' / '+max+' · '+percent(v,max);
      const refresh=()=>{
        const n=+slider.value;
        const unit=n===1?data.unit.replace(/ Monate$/,' Monat').replace(/ Stimmen$/,' Stimme').replace(/ Profile$/,' Profil').replace(/ Punkte$/,' Punkt').replace(/ Beschwerden$/,' Beschwerde').replace(/ Zusagen$/,' Zusage'):data.unit;
        stage.querySelector('output').textContent=n+unit;
        stage.querySelector('.scale-viz').innerHTML=data.values(n).map(([label,v,max])=>`<div><div class="gauge-label">${label}<b>${amount(v,max)}</b></div><span class="meter"><i style="width:${100*v/max}%"></i></span></div>`).join('');
        report(data.test(n)?'Ziel erreicht.':'',data.test(n));
      };
      slider.oninput=refresh;refresh();
    },
    wipe(stage,data,report){
      const noisy=data===RL.starts.rauschen;
      const pic=(name,caption)=>`<img alt="${caption||({zug:'Zug am Berg',bahn:'Kabine über den Bergen',rad:'Fahrrad am Meer',turm:'Leuchtturm'})[name.slice(0,-1)]}" src="${asset(name+'.jpg')}">${caption?`<strong>${caption}</strong>`:''}`;
      stage.innerHTML=`<div class="wipe-mini"><div class="peek"><div>${pic(data.other,data.after)}</div><div class="old">${pic(data.art,data.before)}</div><i aria-hidden="true">↔</i><input aria-label="Bildvergleich" type="range" min="0" max="100" value="${noisy?88:52}"></div><div><p>${data.context||''} ${noisy?'Zieh die Linie nach links und lege die Szene frei.':'Zieh die Linie über das Bild. Was fällt dir auf?'}</p><div class="peek-answers">${data.answers.map(action).join('')}</div></div></div>`;
      const slider=stage.querySelector('input');
      if(noisy){
        const c=document.createElement('canvas');c.width=128;c.height=84;
        const ctx=c.getContext('2d'),rand=RL.rng(164);
        const pixels=ctx.createImageData(c.width,c.height);
        pixels.data.forEach((_,i)=>pixels.data[i]=i%4===3?255:rand()*255);
        ctx.putImageData(pixels,0,0);
        stage.querySelector('.old').replaceChildren(c);
      }
      slider.oninput=()=>slider.parentElement.style.setProperty('--pos',slider.value+'%');slider.oninput();
      const buttons=stage.querySelectorAll('button');
      buttons.forEach((b,i)=>b.onclick=()=>{
        if(i===data.correct){b.classList.add('found');buttons.forEach(x=>x.disabled=true);report('Gut beobachtet.',true);}
        else report(data.before?'Schau dir die Beschriftung links und rechts genau an.':'Vergleiche Konturen, Motiv und Licht noch einmal.',false,true);
      });
    },
    rhythm(stage,{goal,initial},report){
      let notes=[...initial],audio,timer;
      stage.innerHTML=`<p>Ergänze die gelben Felder. Die ersten vier Schläge bleiben fest. Ein gefülltes Feld spielt einen Ton.</p>
      <div class="pulses">${notes.map((v,i)=>`<button aria-label="Schlag ${i+1}" aria-pressed="${!!v}" ${i<4?'disabled':''}>${i+1}</button>`).join('')}</div>
      <div class="actions"><button data-run>${icon('play')} Anhören</button><button class="secondary" data-test>Beat prüfen</button></div>`;
      const steps=[...stage.querySelectorAll('.pulses button')];
      const stop=()=>{clearInterval(timer);steps.forEach(x=>x.classList.remove('beat'));};
      steps.forEach((b,i)=>b.onclick=()=>{notes[i]=1-notes[i];b.setAttribute('aria-pressed',String(!!notes[i]));report('');});
      stage.querySelector('[data-test]').onclick=()=>{
        const i=goal.findIndex((v,j)=>v!==notes[j]);report(i<0?'Der Takt stimmt.':'Prüfe Schlag '+(i+1)+' und vergleiche ihn mit Schlag '+(i-3)+'.',i<0,i>=0);
      };
      stage.querySelector('[data-run]').onclick=()=>{
        stop();
        try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}catch{report('Ton ist hier gesperrt. Du kannst den Ablauf an den Feldern verfolgen.');}
        let n=0;
        function play(){
          steps.forEach(b=>b.classList.remove('beat'));
          if(n>=8){stop();return;}
          steps[n].classList.add('beat');
          if(audio&&notes[n]){
            const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
            osc.frequency.value=[294,349,440,523][n%4];osc.connect(gain);gain.connect(audio.destination);
            gain.gain.setValueAtTime(.14,now);gain.gain.exponentialRampToValueAtTime(.001,now+.22);
            osc.start(now);osc.stop(now+.23);
          }
          n++;
        }
        play();timer=setInterval(play,285);
      };
      return ()=>{stop();audio?.close().catch(()=>{});audio=null;};
    },
    mask(stage,data,report){
      const goal=[7,8,13,14,19,20];
      stage.innerHTML=`<div class="mask-demo"><div><img src="${asset('zug0.jpg')}" alt="Ein roter Zug vor einem Berg"><div>${Array.from({length:30},(_,i)=>`<button aria-label="Zeile ${1+Math.floor(i/6)}, Spalte ${1+i%6}" aria-pressed="false"></button>`).join('')}</div></div>
        <div><p>Wähle das Rechteck um die Zugfront. Es ist zwei Felder breit und drei Felder hoch. In der ersten Reihe bleibt der Himmel frei.</p><p class="mask-hint"></p><button>Auswahl prüfen</button></div></div>`;
      const cells=[...stage.querySelectorAll('[aria-pressed]')];
      const marked=()=>cells.map((b,i)=>b.getAttribute('aria-pressed')==='true'?i:-1).filter(i=>i>=0);
      cells.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')==='false'));stage.querySelector('.mask-hint').textContent=(marked().length===1?'1 Feld ausgewählt':marked().length+' Felder ausgewählt');report('');});
      stage.querySelector('.mask-demo>div:last-child button').onclick=()=>{
        const a=marked(),matches=a.filter(i=>goal.includes(i)).length;
        report(matches+' von 6 Feldern passen. '+(a.length>matches?'Entferne die Felder außerhalb der Zugfront.':''),matches===6&&a.length===6,matches!==6||a.length!==6);
      };
    },
    toggle(stage,data,report){
      stage.innerHTML=`<div class="toggle-demo"><div class="consent-demo"><b>Cookies für Werbung?</b><p>Anzeige nach deinen Interessen</p><p data-default></p><span>Alle annehmen</span><span>Alle ablehnen</span></div>
        <div>${['Beide Wege sofort zeigen','Gleiche Farbe verwenden','Keine Vorauswahl'].map(s=>`<label class="tick"><input type="checkbox">${s}</label>`).join('')}</div></div>`;
      const refresh=()=>{
        const [visible,equal,off]=[...stage.querySelectorAll('input')].map(i=>i.checked);
        const reject=stage.querySelector('.consent-demo span:last-child');
        reject.hidden=!visible;reject.classList.toggle('subtle',!equal);
        stage.querySelector('[data-default]').textContent=off?'□ Werbung aus':'☑ Werbung an';
        report(!visible?'Wo kannst du direkt ablehnen?':!equal?'Welche Option springt dir zuerst ins Auge?':!off?'Was ist schon angekreuzt?':'Gleichwertige Wahl.',visible&&equal&&off);
      };
      stage.onchange=refresh;refresh();
    },
    path(stage,data,report){
      let pos=0,steps=0;
      stage.innerHTML=`<div class="route-demo"><div class="mini-board">${Array.from({length:9},(_,i)=>`<span>${i===4?'▧':i===8?icon('bolt'):''}</span>`).join('')}</div><div><p>Fahre zum Blitz und umfahre die Kiste in der Mitte.</p><div class="steer">${['↑','←','↓','→'].map(action).join('')}</div><p role="status" class="location"></p></div></div>`;
      const cells=stage.querySelectorAll('.mini-board span');
      function draw(){
        cells.forEach((c,i)=>{if(i!==4)c.innerHTML=(i===pos?icon('robot'):i===8?icon('bolt'):'');});
        stage.querySelector('.location').textContent='Zeile '+(Math.floor(pos/3)+1)+', Spalte '+(pos%3+1)+' · '+steps+' Züge';
      }
      const arrows=stage.querySelectorAll('button');
      arrows.forEach((b,i)=>{
        b.setAttribute('aria-label',['Oben','Links','Unten','Rechts'][i]);
        b.onclick=()=>{
          const next=pos+[-3,-1,3,1][i];
          if(next<0||next>8||i===1&&pos%3===0||i===3&&pos%3===2){report('Hier endet das Feld.',false,true);return;}
          if(next===4){report('Hier steht die Kiste. Bleib auf dem äußeren Weg.',false,true);return;}
          steps++;pos=next;draw();
          if(pos===8||steps===4)arrows.forEach(x=>x.disabled=true);
          report(pos===8?'Am Ziel.':steps===4?'Alle Züge verbraucht. Starte noch einmal.':'',pos===8);
        };
      });draw();
    }
  };
  RL.tryExample=entry=>{
    const examples=[RL.starts[entry.id],RL.moreStarts[entry.id]];
    const body=RL.ui.get('aufgabe'),parent=body.closest('article');
    const root=document.createElement('section');
    root.className='mini-preview tint-'+(RL.topics.indexOf(entry.topic)%5);
    root.innerHTML=`<div class="mini-header-bar"><span class="mini-kicker">Teil 1 · Kurzer Einstieg (1 Min.)</span><a class="skip-to-main" href="#aufgabe">Direkt zur Hauptaufgabe ↓</a></div>
      <div class="example-switch" role="group" aria-label="Beispiel wählen">
      ${examples.map((_,i)=>`<button data-example-case="${i}" aria-pressed="false">Beispiel ${i+1}<span hidden> ✓</span></button>`).join('')}<button data-visual-switch aria-pressed="false">Extra<span hidden> ✓</span></button></div>
      <div class="mini-top"><span></span><button aria-label="Beispiel neu starten">${icon('rewind')} Neu starten</button></div>
      <h2 tabindex="-1"></h2><div class="example-space"></div><div role="status" class="mini-feedback"></div>
      <div class="mini-next-row"><button class="next-example" hidden>Weiter zu Beispiel 2 ${icon('right')}</button><a class="mini-go-main secondary button" href="#aufgabe" hidden>Jetzt zur Hauptaufgabe ↓</a></div>`;
    const divider=RL.ui.get('main-task-divider');
    if(divider)divider.before(root);else body.prepend(root);
    root.querySelectorAll('.skip-to-main,.mini-go-main').forEach(link=>link.onclick=ev=>{
      ev.preventDefault();
      (divider||body).scrollIntoView({block:'start',behavior:RL.gentle()});
      body.focus({preventScroll:true});
    });
    const extra=document.createElement('section'),home=document.createElement('div'),jump=root.querySelector('[data-visual-switch]');
    root.append(home);home.hidden=true;home.append(extra);
    const stopExtra=RL.investigate(extra,entry.id);
    const depth=parent.querySelector('.depth-intro');
    const parts=[...root.querySelectorAll('.mini-top,h2,.example-space,.mini-feedback,.mini-next-row')];
    function bonus(on){
      jump.setAttribute('aria-pressed',String(on));
      home.hidden=!on;
      parts.forEach(n=>n.hidden=on);
      if(!on)stopExtra();
      if(on){
        attempts[active]?.release?.();buttons.forEach(b=>b.setAttribute('aria-pressed','false'));
      }
    }
    jump.onclick=()=>bonus(true);
    extra.querySelector('[data-check-visual]').addEventListener('click',()=>{
      if(extra.querySelector('[data-result=right]'))jump.querySelector('span').hidden=false;
    });
    const buttons=[...root.querySelectorAll('[data-example-case]')], feedback=root.querySelector('.mini-feedback');
    const next=root.querySelector('.next-example'),goMain=root.querySelector('.mini-go-main'),space=root.querySelector('.example-space');
    const attempts=[];
    let active=0;
    function refresh(){
      const state=attempts[active];
      RL.ui.mark(feedback,state.wrong?false:null);
      feedback.textContent=state.text;root.classList.toggle('solved',state.solved);
      buttons[active].querySelector('span').hidden=!state.solved;
      next.hidden=!state.solved;
      if(goMain)goMain.hidden=!state.solved;
      next.innerHTML=(active===0&&!attempts[1]?.solved?'Weiter zu Beispiel 2':'Zum Extra')+' '+icon('right');
    }
    function select(i,reset=false){
      bonus(false);
      attempts[active]?.release?.();active=i;
      const data=examples[i];
      root.dataset.example=data.kind;
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      root.querySelector('.mini-top span').innerHTML=icon(RL.chapters[entry.topic.id][0])+types[data.kind];
      root.querySelector('h2').textContent=data.title;
      if(!attempts[i]||reset){
        const stage=document.createElement('div');stage.className='mini-stage';
        const state=attempts[i]={stage,text:'',solved:false};
        space.replaceChildren(stage);
        state.release=handlers[data.kind](stage,data,(message,solved=false,wrong=false)=>{
          state.wrong=wrong;
          const celebrate=solved&&!state.solved;
          state.text=(solved?'✓ ':'')+message+(solved?' '+data.why:'');
          state.solved=solved;refresh();
          if(celebrate)RL.celebrate(feedback);
        });
        RL.exampleArt(stage,data,entry.id,i);
      }else space.replaceChildren(attempts[i].stage);
      refresh();
    }
    buttons.forEach((button,i)=>button.onclick=()=>{if(i!==active||!home.hidden)select(i);});
    next.onclick=()=>{if(active===1||attempts[1]?.solved){bonus(true);jump.focus();return;}select(1);root.querySelector('h2').focus();};
    root.querySelector('.mini-top button').onclick=()=>select(active,true);
    parent.addEventListener('lesson-step',e=>{
      root.hidden=e.detail!=='aufgabe';
      if(e.detail==='vertiefung')depth.prepend(extra);
      else if(e.detail==='aufgabe')home.append(extra);
      if(root.hidden)stopExtra();
      if(root.hidden)attempts[active].release?.();
    });
    select(0);
    return ()=>{stopExtra();attempts[active].release?.();};
  };
})();
