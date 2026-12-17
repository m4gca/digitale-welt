(() => {
  const {get} = RL.ui;
  const {icon} = RL;
  // Only the music studio needs the audio bank. The offline edition embeds it.
  const banks=new Map();
  function loadTracks(bpm) {
    if(RL.tracks?.['lofi-'+bpm])return Promise.resolve(RL.tracks);
    if(!banks.has(bpm))banks.set(bpm,new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='assets/ton/tracks'+(bpm===90?'':'-'+bpm)+'.js';
      script.onload=()=>resolve(RL.tracks);
      script.onerror=()=>{banks.delete(bpm);script.remove();reject(new Error('Tonspuren fehlen'));};
      document.head.append(script);
    }));
    return banks.get(bpm);
  }
  const tracks=['Beat','Bass','Melodie'];
  const groups=[['Genre',['Lo-Fi','House','Breakbeat']],['Stimmung',['Sonnig','Nachtfahrt','Verträumt']],['Tempo',['90 BPM','105 BPM','120 BPM']]];
  const notes=[
    'Der Beat legt die Schläge fest. Hör auf die tiefen Schläge und die kurzen, hellen Töne dazwischen.',
    'Der Bass spielt tiefe Töne. Er verbindet den Rhythmus mit den Akkorden. Probiere Kopfhörer, falls du ihn kaum hörst.',
    'Die Melodie ist die Tonfolge im Vordergrund. Achte auf die Figur, die nach vier Takten wiederkehrt.'
  ];
  RL.experiments.musikstudio = root=>{
    root.innerHTML=`<div class="studio-panel studio-music"><section class="builder-controls">${RL.controls(groups)}
      <button id="compose">${icon('music')} Track erstellen</button><p class="studio-note">27 Mixe aus vorbereiteten Tonspuren</p></section>
      <section class="mixer"><div class="mix-head"><div><span class="overline">Dein Mix</span><h2 id="song-name">Lo-Fi · Sonnig</h2></div>
        <div class="equalizer" aria-hidden="true">${'<i></i>'.repeat(14)}</div></div>
        <div class="lanes">${tracks.map((name,i)=>`<div class="lane"><button data-mute="${i}" aria-pressed="false" disabled>${name}<small>An</small></button><canvas width="820" height="112" aria-hidden="true"></canvas></div>`).join('')}</div>
        <div class="transport"><button id="listen" disabled>${icon('play')} Abspielen</button><input id="seek" type="range" min="0" max="1000" value="0" aria-label="Position im Track" disabled><output id="position">0:00</output></div>
        <div class="mix-faders">${tracks.map((name,i)=>`<label>${name}<output>100 %</output><input type="range" min="0" max="100" value="100" data-level="${i}" aria-label="Lautstärke ${name}"></label>`).join('')}</div>
        <div class="mix-snapshot"><button id="keep-mix" disabled>Mix A merken</button><button id="switch-mix" disabled>Mix A hören</button></div>
        <p id="music-state" role="status">Erstelle einen Track und hör dir die drei Spuren an.</p>
      </section></div>
      <section class="reading-card"><h2>Wie verändert sich dein Mix?</h2>
      <p>Stell dir eine Ansage über dem Song vor. Senke die Melodie auf 20 Prozent und lass den Beat stehen. Wo wäre jetzt Platz für eine Stimme?</p><p>Wechsle nur das Tempo. <strong>BPM</strong> gibt an, wie viele Schläge auf eine Minute kommen.</p>
      <p>In diesem Studio sind die Spuren vorher komponiert. Ein Musikmodell lernt aus Tonbeispielen und kann daraus neue Klangfolgen berechnen.</p></section>`;
    RL.presets(root,groups,[
      ['Bus nach Hause',0,1,0],['Festival',1,0,2],['Skatepark',2,1,2],['Lernpause',0,2,1],['Mondlicht',1,2,0],['Streetdance',2,0,1]
    ]);
    loadTracks(90).catch(()=>{});
    const listen=get('listen'),compose=get('compose'),status=get('music-state'),seek=get('seek');
    const muteButtons=[...root.querySelectorAll('[data-mute]')];
    muteButtons.forEach((button,i)=>button.setAttribute('aria-label',tracks[i]+' stummschalten'));
    const canvases=[...root.querySelectorAll('.lane canvas')];
    const bars=[...root.querySelectorAll('.equalizer i')];
    const colors=['#b4bdff','#ffbfab','#85ebcd'];
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let context,analyser,volumes=[],sources=[],buffers=[],peaks=[];
    let active=false,playing=false,disposed=false,offset=0,origin=0,length=0,drawId=0;
    let selected=[];
    const muted=[false,false,false];
    const levels=[1,1,1];
    const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
    const position=()=>playing?RL.clamp(context.currentTime-origin,0,length):offset;
    function draw(width=1) {
      const rate=length?position()/length:0;
      canvases.forEach((canvas,i)=>{
        const ctx=canvas.getContext('2d');
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle=colors[i];
        const peaksToShow=Math.min(1,Math.max(0,width*2-i*.5));
        const values=peaks[i]||Array(137).fill(.04);
        values.slice(0,Math.ceil(values.length*peaksToShow)).forEach((value,k)=>{
          ctx.globalAlpha=muted[i] ? .15 : (k/values.length<rate ? 1 : .64)*(.22+.78*levels[i]);
          const h=3+value*97;
          ctx.fillRect(k*6,56-h/2,4,h);
        });
        if(length&&width===1){
          ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.fillRect(rate*canvas.width,0,3,112);
        }
      });
      if(!active) {
        seek.value=Math.round(rate*1000);
        get('position').textContent=clock(position());
        seek.setAttribute('aria-valuetext',clock(position())+' von '+clock(length));
      }
    }
    function silence() {
      if(playing)offset=position();
      playing=false;
      sources.forEach(node=>{node.onended=null;node.stop();node.disconnect();});
      sources=[];
      cancelAnimationFrame(drawId);
      bars.forEach(b=>b.style.height='10%');
      listen.innerHTML=icon('play')+' Abspielen';
    }
    root.addEventListener('lab-pause',()=>{if(playing){silence();draw();}});
    const frequency=new Uint8Array(128);
    function tick(){
      if(!playing)return;
      if(position()>=length-.006) {silence();offset=0;draw();return;}
      draw();
      if(!reduced){
        analyser.getByteFrequencyData(frequency);
        bars.forEach((bar,i)=>bar.style.height=(9+frequency[Math.floor(i**1.72)]*.35)+'%');
      }
      drawId=requestAnimationFrame(tick);
    }
    function play(){
      if(disposed||!buffers.length||playing||active||root.closest('[hidden]'))return;
      if(offset>=length-.01)offset=0;
      const start=context.currentTime+.03;
      origin=start-offset;
      sources=buffers.map((buffer,i)=>{
        const node=context.createBufferSource();
        node.buffer=buffer;node.connect(volumes[i]);node.start(start,offset);
        return node;
      });
      playing=true;
      listen.innerHTML=icon('pause')+' Pause';
      tick();
    }
    function amplitude(buffer) {
      const values=buffer.getChannelData(0);
      const peaks=Array.from({length:137},(_,k)=>{
        const lo=Math.floor(values.length*k/137),hi=Math.floor(values.length*(k+1)/137);
        let max=0;for(let i=lo;i<hi;i+=3)max=Math.max(max,Math.abs(values[i]));
        return max;
      });
      const limit=Math.max(.001,...peaks);
      return peaks.map(value=>value/limit);
    }
    let mixA,mixB,inA=false;
    const remember=get('keep-mix'),swap=get('switch-mix');
    const capture=()=>({mute:[...muted],gain:[...levels]});
    function setMix(mix){
      muteButtons.forEach((b,i)=>{
        const el=root.querySelector('[data-level="'+i+'"]');
        el.value=Math.round(mix.gain[i]*100);el.oninput();
        if(muted[i]!==mix.mute[i])b.click();
      });
    }
    remember.onclick=()=>{
      mixA=capture();swap.disabled=false;inA=false;swap.textContent='Mix A hören';
      status.textContent='Mix A ist gemerkt. Stelle die Lautstärken für B ein und wechsle dann während der Wiedergabe hin und her.';
    };
    swap.onclick=()=>{
      if(!inA)mixB=capture();else mixA=capture();
      inA=!inA;setMix(inA?mixA:mixB);
      swap.textContent=inA?'Mix B hören':'Mix A hören';
      status.textContent='Mix '+(inA?'A':'B')+' · '+tracks.map((name,i)=>name+' '+(muted[i]?'stumm':Math.round(levels[i]*100)+' %')).join(' · ');
    };
    function controls(disabled) {
      remember.disabled=disabled||!buffers.length;swap.disabled=true;swap.textContent='Mix A hören';inA=false;
      active=disabled;
      compose.disabled=disabled;
      root.querySelectorAll('.choices input,.preset-bar button').forEach(el=>el.disabled=disabled);
      for(const el of [listen,seek,...muteButtons])el.disabled=disabled||!buffers.length;
    }
    compose.onclick=async()=>{
      if(active)return;
      silence();offset=0;controls(true);
      if(innerWidth<790)root.querySelector('.mixer').scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
      const settings=RL.settings();
      const [genre,mood,bpm]=settings.map((i,n)=>[['lofi','house','breaks'],['hell','nacht','traum'],[90,105,120]][n][i]);
      const name=genre+'-'+mood+'-'+bpm;
      status.textContent='Tonspuren werden geladen …';
      try {
        if(!context) {
          context=new (window.AudioContext||window.webkitAudioContext)();
          analyser=context.createAnalyser();
          analyser.fftSize=256;analyser.connect(context.destination);
          volumes=tracks.map((_,i)=>{const gain=context.createGain();gain.gain.value=levels[i];gain.connect(analyser);return gain;});
        }
        await context.resume();
        const recordings=await loadTracks(bpm);
        if(disposed)return;
        const keys=[genre+'-'+bpm,name+'-bass',name+'-melodie'];
        buffers=await Promise.all(keys.map(id=>context.decodeAudioData(Uint8Array.from(atob(recordings[id]),c=>c.charCodeAt(0)).buffer)));
        if(disposed)return;
        peaks=buffers.map(amplitude);
        length=Math.min(32*60/bpm,...buffers.map(buffer=>buffer.duration));
        selected=settings;
        get('song-name').textContent=settings.map((i,n)=>groups[n][1][i]).join(' · ');
        const begin=performance.now();
        function composeFrame(now){
          if(disposed)return;
          const part=reduced?1:Math.min(1,Math.max(0,(now-begin)/1750));
          const label=part<.34?'Beat wird gesetzt …':part<.68?'Bass kommt dazu …':'Melodie wird ergänzt …';
          if(status.textContent!==label) status.textContent=label;
          draw(part);
          if(part<1){drawId=requestAnimationFrame(composeFrame);return;}
          controls(false);
          status.textContent='Dein Mix ist fertig. Tippe auf einen Spurnamen, um die Spur stummzuschalten.';
          RL.progress.finish('musikstudio');
          if (!root.closest("[hidden]")) play();
        }
        composeFrame(begin);
      } catch {
        if(disposed)return;
        status.textContent='Die Wiedergabe konnte nicht starten. Prüfe, ob dein Browser Audio erlaubt, und versuche es erneut.';
        controls(false);
      }
    };
    listen.onclick=async()=>{
      if(playing){silence();draw();return;}
      try {await context.resume();play();}catch {status.textContent='Prüfe, ob dein Browser Ton abspielen darf.';}
    };
    seek.oninput=()=>{
      const resume=playing;
      silence();offset=length*Number(seek.value)/1000;draw();
      if(resume)play();
    };
    root.querySelectorAll('[data-level]').forEach((input,i)=>input.oninput=()=>{
      levels[i]=Number(input.value)/100;
      input.previousElementSibling.textContent=input.value+' %';
      if(volumes[i])volumes[i].gain.setTargetAtTime(muted[i]?0:levels[i],context.currentTime,.012);
      if(!active)draw();
      if(!buffers.length)return;
      status.textContent=muted.every((m,j)=>m||!levels[j])?'Alle Spuren sind stumm. Schalte eine wieder ein.':notes[i];
    });
    muteButtons.forEach((button,i)=>button.onclick=()=>{
      muted[i]=!muted[i];
      volumes[i].gain.setTargetAtTime(muted[i]?0:levels[i],context.currentTime,.012);
      button.setAttribute('aria-pressed',String(muted[i]));
      button.querySelector('small').textContent=muted[i]?'Stumm':'An';
      status.textContent=muted.every((m,j)=>m||!levels[j])?'Alle Spuren sind stumm. Schalte eine wieder ein.':notes[i];
      draw();
    });
    root.querySelectorAll('.choices input').forEach(el=>el.onchange=()=>{
      status.textContent=RL.settings().every((v,i)=>selected[i]===v)?'Die Auswahl passt zum Mix.':'Erstelle einen Track, um die neue Auswahl zu hören.';
    });
    draw();
    return ()=>{disposed=true;silence();context?.close().catch(()=>{});};
  };
})();
