(() => {
  const {extras,asset,icon,rounds}=RL;
  const control=(name,label,min,max,value,step=1)=>`<label class="dial"><span>${label} <output>${value}</output></span><input type="range" data-dial="${name}" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${label}"></label>`;
  extras.bildstudio=(root,finish)=>rounds(root,[
    ['Am Meer','rad0',175,125,52,353,134],
    ['Die Bergfahrt','bahn1',483,120,59,592,146],
    ['Der letzte Zug','zug0',470,306,70,341,359]
  ],(slot,[,file,tx,ty,tr,lx,ly],done,n)=>{
    const image=asset(file+'.jpg'),logo=39;
    slot.innerHTML=`<div class="retouch">
      <div><svg viewBox="0 0 720 480" role="img" aria-label="Der rote Aufkleber sitzt bei ${tx} und ${ty}, Radius ${tr}. Das blaue Logo sitzt bei ${lx} und ${ly}, Radius 39.">
      <defs><clipPath id="retouch-window"><circle/></clipPath></defs>
      <image href="${image}" width="720" height="480" preserveAspectRatio="xMidYMid slice"/>
      <g fill="#e33935"><circle cx="${tx}" cy="${ty}" r="${tr}"/><circle cx="${lx}" cy="${ly}" r="39" fill="#263ec0"/></g>
      <g text-anchor="middle" fill="white" font-size="26" font-weight="850"><text x="${tx}" y="${ty+8}">ALT</text><text x="${lx}" y="${ly+9}">DW</text></g>
      <image class="restored" clip-path="url(#retouch-window)" href="${image}" width="720" height="480" preserveAspectRatio="xMidYMid slice"/>
      <g class="guide"><circle stroke="#161c39" stroke-width="6" fill="none"/><circle stroke="#fff" stroke-dasharray="9 6" stroke-width="4" fill="none"/></g>
      </svg><div class="compare-mode"><button class="secondary" data-original aria-pressed="false">Original zeigen</button><button class="secondary" data-whole aria-pressed="false">Ganzes Bild ersetzen</button></div></div>
      <div><h2>Nur „ALT“ entfernen</h2><p>Die Fläche im Kreis wird ersetzt. Das blaue DW darf keine Kerbe bekommen.</p>
      ${control('x','Links ↔ rechts',0,720,265)}${control('y','Oben ↕ unten',0,480,280)}${control('r','Radius',15,185,96)}
      <p class="hint" role="status"></p><button data-apply>Retusche prüfen</button></div></div>`;
    const svg=slot.querySelector('svg'),inputs=[...slot.querySelectorAll('input')];
    const hint=slot.querySelector('.hint'),original=slot.querySelector('[data-original]'),whole=slot.querySelector('[data-whole]');
    let initial=false,global=false;
    function draw(check=false){
      const [x,y,r]=inputs.map(el=>{el.previousElementSibling.querySelector('output').textContent=el.value;return +el.value;});
      for(const circle of svg.querySelectorAll('clipPath circle,.guide circle')){
        circle.setAttribute('cx',x);circle.setAttribute('cy',y);circle.setAttribute('r',global?950:r);
      }
      svg.querySelector('.restored').style.visibility=initial?'hidden':'visible';
      svg.querySelector('.guide').style.visibility=initial||global?'hidden':'visible';
      original.setAttribute('aria-pressed',String(initial));whole.setAttribute('aria-pressed',String(global));
      original.textContent=initial?'Retusche zeigen':'Original zeigen';
      whole.textContent=global?'Zurück zur Maske':'Ganzes Bild ersetzen';
      const covers=Math.hypot(tx-x,ty-y)+tr<=r, safe=Math.hypot(lx-x,ly-y)>=r+logo;
      RL.ui.mark(hint,check&&!initial ? !global&&covers&&safe : null);
      hint.textContent=initial?'Vor der Änderung sind beide Zeichen da.':global?'Beide Zeichen sind weg. Hole das Logo mit einer kleineren Auswahl zurück.':
        !safe?'Die Maske schneidet ins blaue Logo.':!covers?'Der rote Aufkleber ist noch zu sehen.':'Kein Rot mehr sichtbar. Prüfe den Rand des Logos.';
      if(check&&!initial&&!global&&covers&&safe){
        done(['Die Änderung bleibt auf den Kreis begrenzt.','Mit einer engeren Maske bleibt auch das nahe Logo sauber.','Drei Fotos gerettet. Prüfe bei echten Bearbeitungen auch Schatten und Spiegelungen.'][n]);
        slot.querySelectorAll('button,input').forEach(el=>el.disabled=true);
        svg.querySelector('.guide').style.visibility='hidden';
        hint.textContent='Aufkleber entfernt, Logo vollständig.';
      }
    }
    function adjust(){initial=global=false;draw();}
    inputs.forEach(el=>el.oninput=adjust);
    svg.onclick=e=>{
      if(inputs[0].disabled)return;
      const rect=svg.getBoundingClientRect();
      inputs[0].value=Math.round((e.clientX-rect.left)*720/rect.width);
      inputs[1].value=Math.round((e.clientY-rect.top)*480/rect.height);adjust();
    };
    original.onclick=()=>{initial=!initial;draw();};
    whole.onclick=()=>{global=!global;initial=false;draw();};
    slot.querySelector('[data-apply]').onclick=()=>draw(true);
    draw();
  },finish);

  const loops=[
    ['Gerader Puls','Die große Trommel spielt auf jedem Grundschlag. Schau auch nach den hellen Schlägen dazwischen.',['10101010','00100010','01010101'],['10001000','00100010','01010001']],
    ['Vorgezogen','Der zweite tiefe Schlag kommt erst auf Feld vier. Höre auf die Lücke vor dem letzten Schlag.',['10010100','00100010','10101011'],['10001010','00100010','10101010']],
    ['Pause vor dem Anfang','In der letzten Spalte verstummen alle Spuren. Dadurch hörst du den nächsten Anfang deutlicher.',['10011000','00100010','11101110'],['10010001','00100100','10101111']]
  ];
  const drums=['Kick','Snare','Hi-Hat'];
  function hit(context,row,time){
    const env=context.createGain();
    env.connect(context.destination);
    const loudness=[.26,.105,.05][row],duration=[.19,.13,.06][row];
    env.gain.setValueAtTime(loudness,time);env.gain.exponentialRampToValueAtTime(.0001,time+duration);
    let voice;
    if(!row){
      voice=context.createOscillator();voice.frequency.setValueAtTime(158,time);voice.frequency.exponentialRampToValueAtTime(46,time+.105);
      voice.connect(env);
    }else{
      const buffer=context.createBuffer(1,Math.ceil(context.sampleRate*duration),context.sampleRate);
      const data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      voice=context.createBufferSource();voice.buffer=buffer;
      const tone=context.createBiquadFilter();tone.type=row===1?'bandpass':'highpass';tone.frequency.value=row===1?1450:6350;
      voice.connect(tone);tone.connect(env);
    }
    voice.start(time);voice.stop(time+duration);
  }
  extras.musikstudio=(root,finish)=>{
    let context,timer,playing=false,stop=()=>{};
    const cleanup=rounds(root,loops,(slot,[,hint,goal,start],done)=>{
      const pattern=start.map(s=>s.split('').map(Number));
      slot.innerHTML=`<div class="sequencer"><div class="seq-top"><div><h2>Dein Loop</h2><p>${hint}</p></div>${control('tempo','Tempo in BPM',65,155,100,5)}</div>
        <div class="seq-board"><div class="seq-line seq-index"><b>Takt</b>${Array.from({length:8},(_,i)=>`<span>${i+1}</span>`).join('')}</div>
        ${pattern.map((row,i)=>`<div class="seq-line"><b>${drums[i]}</b>${row.map((note,j)=>`<button data-beat="${i}-${j}" aria-label="${drums[i]}, Feld ${j+1}" aria-pressed="${!!note}"></button>`).join('')}</div>`).join('')}</div>
        <div class="seq-actions"><button data-playback="own">${icon('play')} Eigener Beat</button><button data-playback="goal">${icon('headphones')} Vorlage</button><button data-peek aria-pressed="false">Vorlage ansehen</button></div>
        <p class="seq-read" role="status">Die Kick klingt tief, die Snare kurz und rau, die Hi-Hat hell. Tippe auf die Felder, um Schläge zu ändern.</p></div>
        <div class="seq-review"><button data-check>Loop prüfen</button><span role="status"></span></div>`;
      const bpm=slot.querySelector('input'),read=slot.querySelector('.seq-read'),result=slot.querySelector('.seq-review span');
      const buttons=[...slot.querySelectorAll('[data-beat]')],players=[...slot.querySelectorAll('[data-playback]')],peek=slot.querySelector('[data-peek]');
      let mode='',ticket=0,show=false;
      const clear=()=>slot.querySelectorAll('.playing').forEach(b=>b.classList.remove('playing'));
      stop=()=>{
        ++ticket;playing=false;clearTimeout(timer);clear();mode='';
        players.forEach(b=>b.setAttribute('aria-pressed','false'));
      };
      bpm.oninput=()=>bpm.previousElementSibling.querySelector('output').textContent=bpm.value;
      players.forEach(btn=>btn.onclick=async()=>{
        const selected=btn.dataset.playback;
        if(playing&&mode===selected){stop();read.textContent='Wiedergabe gestoppt.';return;}
        stop();const current=ticket;
        mode=selected;playing=true;btn.setAttribute('aria-pressed','true');
        try {
          context??=new (window.AudioContext||window.webkitAudioContext)();
          await context.resume();
        }catch {stop();read.textContent='Audio ist gesperrt. Mit „Vorlage ansehen“ kannst du die Felder vergleichen.';return;}
        if(ticket!==current)return;
        read.textContent=(selected==='own'?'Dein Beat läuft.':'Die Vorlage läuft.')+' Zum Stoppen noch einmal tippen.';
        let col=0,next=context.currentTime+.025;
        const tick=()=>{
          if(ticket!==current)return;
          clear();
          if(next<context.currentTime)next=context.currentTime+.015;
          for(let row=0;row<3;row++){
            if(+(mode==='own'?pattern:goal)[row][col])hit(context,row,next);
          }
          slot.querySelectorAll('.seq-line').forEach(row=>row.children[col+1].classList.add('playing'));
          next+=30/(+bpm.value);col=(col+1)%8;
          timer=setTimeout(tick,Math.max(4,(next-context.currentTime-.025)*1000));
        };
        tick();
      });
      function update(){
        buttons.forEach((b,k)=>{
          const row=Math.floor(k/8),col=k%8;
          b.setAttribute('aria-pressed',String(!!pattern[row][col]));
          b.classList.toggle('expected',show&&goal[row][col]==='1');
          b.setAttribute('aria-label',drums[row]+', Feld '+(col+1)+(show?(goal[row][col]==='1'?', Vorlage an':', Vorlage aus'):''));
        });
      }
      peek.onclick=()=>{
        show=!show;peek.setAttribute('aria-pressed',String(show));peek.textContent=show?'Vorlage ausblenden':'Vorlage ansehen';
        read.textContent=show?'Der helle Punkt zeigt, wo die Vorlage spielt. Die farbigen Felder sind deine Schläge.':'Die Vorlage ist ausgeblendet.';update();
      };
      buttons.forEach((btn,k)=>btn.onclick=()=>{
        const r=Math.floor(k/8),c=k%8;pattern[r][c]=1-pattern[r][c];update();result.textContent='';
      });
      slot.querySelector('[data-check]').onclick=()=>{
        const row=pattern.findIndex((r,i)=>r.join('')!==goal[i]);
        if(row!==-1){
          const diff=pattern[row].filter((v,i)=>v!==+goal[row][i]).length;
          RL.ui.mark(result,false);
          result.textContent='Prüfe zuerst die '+drums[row]+'. '+(diff===1?'Ein Feld weicht ab.':diff+' Felder weichen ab.');return;
        }
        stop();read.textContent='Alle drei Spuren stimmen mit der Vorlage überein.';
        RL.ui.mark(result,true);
        result.textContent='24 von 24 Feldern passen.';buttons.forEach(b=>b.disabled=true);
        done('Das Muster stimmt. Hör es bei einem anderen Tempo an. Die Reihenfolge bleibt gleich.');
      };
      return stop;
    },finish);
    root.parentElement.addEventListener('lab-pause',()=>stop());
    return ()=>{cleanup();context?.close().catch(()=>{});};
  };

  extras.stimmen=(root,finish)=>rounds(root,RL.voiceCases,(slot,[,evidence,options,correct,why],done,i)=>{
    const message=RL.fieldwork.voices[i][1];
    slot.innerHTML=`<div class="audio-proof"><div class="voice-bank"><h2>Eine Datei, zwei Klänge</h2>
      <audio controls preload="metadata" src="${asset('ansage'+i+'.mp3')}"></audio>
      ${control('speed','Tempo in Prozent',70,140,100,5)}
      <label class="tick"><input type="checkbox" checked> Tonhöhe beim Abspielen halten</label>
      <button class="secondary" data-natural>Normaltempo</button><p class="voice-state" role="status"></p>
      <details><summary>Wortlaut lesen</summary><p>„${message}“</p></details></div>
      <div><h2>Was lässt sich belegen?</h2><blockquote>${evidence}</blockquote>
      ${options.map((text,k)=>`<button class="secondary" data-heard="${k}">${text}</button>`).join('')}<p role="status"></p></div></div>`;
    const audio=slot.querySelector('audio'),speed=slot.querySelector('input[type=range]'),pitch=slot.querySelector('input[type=checkbox]');
    pitch.disabled=!('preservesPitch' in audio);
    function change(){
      audio.playbackRate=+speed.value/100;
      if(!pitch.disabled)audio.preservesPitch=pitch.checked;
      slot.querySelector('output').textContent=speed.value+' %';
      slot.querySelector('.voice-state').textContent=pitch.disabled?'Dieser Browser regelt die Tonhöhe selbst.':+speed.value===100?'Die Datei läuft im ursprünglichen Tempo.':pitch.checked?'Der Player gleicht die Tonhöhe aus.':'Die Tonhöhe verändert sich mit dem Tempo.';
    }
    speed.oninput=pitch.onchange=change;change();
    slot.querySelector('[data-natural]').onclick=()=>{speed.value=100;pitch.checked=true;change();};
    slot.querySelectorAll('[data-heard]').forEach((btn,k)=>btn.onclick=()=>{
      const out=slot.querySelector('.audio-proof>div:last-child p');
      RL.ui.mark(out,k===correct);
      if(k!==correct){out.textContent='Vergleiche Datum, Inhalt und Absender getrennt. Was steht tatsächlich im Zusatzhinweis?';return;}
      audio.pause();out.textContent='';btn.classList.add('approved');slot.querySelectorAll('[data-heard]').forEach(b=>b.disabled=true);
      done(why);
    });
    return ()=>audio.pause();
  },finish);
})();
