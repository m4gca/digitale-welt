(() => {
  const covers={
    ki:'<g transform="rotate(-12 75 55)"><rect x="26" y="26" width="97" height="62" rx="6" fill="white"/><path d="M27 29 75 62 122 29M28 86 60 54M122 86 91 54" fill="none"/></g><g class="lift"><circle cx="117" cy="27" r="20" fill="#ff8458"/><path d="M117 16v12m0 8v1"/></g>',
    'ki-nutzen':'<path d="M19 19h85v45H52L32 80V64H19Z" fill="#fff"/><path d="M34 34h54M34 46h32"/><g class="lift"><path d="M73 46h65v38h-9v13l-21-13H73Z" fill="#ffce52"/><path d="M90 65h1m14 0h1m14 0h1" stroke-width="6"/></g>',
    bilder:'<circle class="lift" cx="110" cy="32" r="19" fill="#ff7346"/><path d="M-1 88 42 39 61 57 81 24 154 94v18H-1Z" fill="#445cd8"/><path d="M81 24 58 62 78 54 88 63 97 55 113 55Z" fill="white"/><path d="M0 85Q47 75 150 88v22H0" fill="#92dcca"/><path d="M33 95h32m13 5h25"/>',
    bearbeiten:'<rect x="35" y="21" width="80" height="73" rx="11" fill="white" stroke-dasharray="6 6"/><circle cx="75" cy="56" r="24" fill="#fc916a"/><path class="lift" d="M88 51l44 25-18 4-5 18Z" fill="#fff"/>',
    ton:'<circle cx="75" cy="55" r="44" fill="#222540"/><circle cx="75" cy="55" r="33" fill="none" stroke="#616886"/><circle cx="75" cy="55" r="18" fill="#fcb069"/><circle cx="75" cy="55" r="3" fill="white"/><path class="lift" d="M129 23 115 69 98 82" stroke="#fff" stroke-width="7" fill="none"/><circle cx="129" cy="23" r="9" fill="#ffcc47"/>',
    fakten:'<path d="M32 13h68v83H32Z" fill="#fff"/><path d="M47 29h32M47 42h40M47 55h20M47 68h14"/><g class="lift"><path d="M106 68l24 23" stroke-width="11"/><circle cx="92" cy="53" r="25" fill="#ffe283"/><path d="M81 54l8 7 14-16" fill="none"/></g>',
    online:'<path d="M18 26h15l14 46h70l12-35H37" fill="#fff"/><path d="M67 39v30M93 39v30M44 55h77"/><circle cx="56" cy="87" r="7" fill="#374ce7"/><circle cx="108" cy="87" r="7" fill="#374ce7"/><path d="M75 11v35m-12-12 12 12 12-12" fill="none" class="lift" stroke="#ed5528" stroke-width="7"/>',
    technik:'<path d="M15 20h120v73H15Z" fill="#1e2544"/><path d="M25 57h103M75 27v59" stroke="#626b95" stroke-dasharray="3 5"/><path d="M22 64h21l10-25 16 40 14-52 16 37h30" fill="none" stroke="#81edc9" stroke-width="5"/><circle cx="83" cy="27" r="6" fill="#ffcb5c" class="lift"/>',
    arbeit:'<path d="M36 29V11h79v56H36Z" fill="white"/><path d="M52 22h45"/><rect x="16" y="34" width="118" height="47" rx="9" fill="#435ad7"/><circle cx="118" cy="48" r="4" fill="#abf4c2"/><path d="M36 62h79v37H36Z" fill="#fff"/><path d="M50 72h50M50 85h27"/><path class="lift" d="M30 78h92" stroke="#ff6539" stroke-width="5"/>',
    auftraege:'<path d="M29 36h92v56H29Z" fill="#ff925c"/><path d="M29 53h92m-92 0V36h92v17" fill="#fff"/><path d="M29 36 118 9l5 15-92 27Z" fill="#fff" class="lift"/><path d="M65 64v19l18-10Z" fill="white"/>'
  };
  function art(id){
    return `<svg class="lab-print" viewBox="0 0 150 110" aria-hidden="true"><g fill="none" stroke="#18203a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${covers[id]}</g></svg>`;
  }
  const done=id=>RL.progress.has('station/'+id);
  function directory(compact=false){
    return `<section class="station-index"><h2>Technik zum Ausprobieren</h2><div class="station-links ${compact?'short':''}">${RL.topics.map(({id},i)=>`<a href="#${id}" class="tint-${i%5}">${compact?'':art(id)}<div><b>${RL.stations[id][0]}</b><span>${done(id)?'✓ Geschafft':RL.stations[id][2]}</span></div></a>`).join('')}</div></section>`;
  }
  function stage(topic){
    const [title,,term,description,source]=RL.stations[topic.id];
    return `<section class="station tint-${RL.topics.indexOf(topic)%5} st-${topic.id}" aria-label="${title}">
      <div class="st-head"><h2>${title}</h2><span data-completed="station/${topic.id}" ${done(topic.id)?'':'hidden'}>✓ Geschafft</span></div>
      <div class="st-body"></div>
      <details class="st-learn"><summary>Wie funktioniert das? · ${term}</summary><p>${description}</p><p>${RL.station.games[topic.id].explain}</p><small>Zum Weiterlesen · ${RL.sourceLinks([source])}</small></details>
    </section>`;
  }
  function start(topic){
    const root=document.querySelector('.st-body'), game=RL.station.games[topic.id];
    let round=0,clear,finished=false;
    const play=(move=false)=>{
      clear?.();
      const last=round===game.missions.length-1;
      const [goal,lesson]=game.missions[round];
      root.innerHTML=`<div class="st-board"></div><div class="st-instructions">
        <div class="st-track">${game.missions.map((_,i)=>`<i class="${i<round?'past':i===round?'now':''}"></i>`).join('')}</div>
        <small>Auftrag ${round+1} von ${game.missions.length}</small><h3 tabindex="-1">${goal}</h3>
        <div class="st-controls"></div>
        <div class="st-buttons"><button data-test>Prüfen</button><button class="secondary" data-reset>Neu starten</button></div>
        <p class="st-msg" role="status"></p><button data-next hidden>${last?'Noch mal spielen':'Nächster Auftrag →'}</button>
        </div>`;
      const $=s=>root.querySelector(s), msg=$('.st-msg'), board=$('.st-board'), controls=$('.st-controls');
      const dirty=()=>{msg.textContent='';msg.classList.remove('pass');$('[data-next]').hidden=true;$('[data-test]').hidden=false;};
      const model=game.mount({board,controls,round,dirty,$});
      clear=model.stop;
      $('[data-reset]').onclick=()=>play(true);
      $('[data-test]').onclick=()=>{
        const hint=model.check();
        msg.classList.toggle('pass',!hint);
        msg.textContent=hint||lesson;
        if(hint)return;
        $('[data-next]').hidden=false;
        $('[data-test]').hidden=true;
        if(last&&!finished){RL.progress.finish('station/'+topic.id);finished=true;}
        RL.celebrate(msg);
        $('[data-next]').focus({preventScroll:true});
        if(msg.getBoundingClientRect().bottom>innerHeight)msg.scrollIntoView({block:'center',behavior:RL.gentle()});
      };
      $('[data-next]').onclick=()=>{round=last?0:round+1;play(true);};
      if(move){
        $('h3').focus({preventScroll:true});
        root.closest('.station').scrollIntoView({behavior:RL.gentle(),block:'start'});
      }
    };
    play();
    return ()=>clear?.();
  }
  function options(labels,active=0){
    return labels.map((l,i)=>`<button class="st-choice" data-opt="${i}" aria-pressed="${active===i}">${l}</button>`).join('');
  }
  function choose(node,handler){
    node.onclick=e=>{
      const b=e.target.closest('[data-opt]');
      if(!b)return;
      node.querySelectorAll('[data-opt]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      handler(+b.dataset.opt);
    };
  }
  RL.station={art,stage,start,directory,games:{},options,choose};
})();

RL.insight=entry=>{
  const [name,story,question,a,b,correct,reason]=RL.insights[entry.id];
  const id=entry.topic.id;
  const root=document.createElement('section');
  root.className='tech-case tint-'+(RL.topics.indexOf(entry.topic)%5);
  root.innerHTML=`<div class="tech-lead">${RL.station.art(id)}<div><h2>${name}</h2><p>${story}</p></div></div>
    <h3>${question}</h3><div class="st-options">${RL.station.options([a,b],-1)}</div>
    <div role="status" class="tech-why"></div><a href="#${id}">Experiment · ${RL.stations[id][0]} →</a>`;
  RL.visual(root,entry.id);
  RL.numbers(entry.id,root);
  RL.station.choose(root.querySelector('.st-options'),i=>{
    const why=root.querySelector('.tech-why');
    why.textContent=(i===correct?'Richtig. ':'Schau genauer hin. ')+reason;
    why.classList.toggle('pass',i===correct);
    const measure=root.querySelector('.measure');
    if(measure)measure.hidden=false;
    if(i===correct)RL.celebrate(why);
  });
  return root;
};
