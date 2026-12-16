(() => {
  const {get}=RL.ui;
  const {icon,progress}=RL;
  function shorten(root) {
    if(!('Segmenter' in Intl))return;
    const splitter=new Intl.Segmenter('de',{granularity:'sentence'});
    root.querySelectorAll('p:not([id]):not([class])').forEach(p=>{
      if(p.children.length||p.textContent.length<155)return;
      const sentences=[...splitter.segment(p.textContent)].map(s=>s.segment);
      if(sentences.length<3)return;
      const nodes=[];
      for(let i=0;i<sentences.length;i+=2){
        const part=document.createElement('p');
        part.textContent=sentences.slice(i,i+2).join('').trim();
        nodes.push(part);
      }
      p.replaceWith(...nodes);
    });
  }
  RL.steps=entry=>{
    const article=document.querySelector('.task-page');
    const body=get('aufgabe');
    const courseId=entry.topic.id+'/'+entry.id;
    const bar=article.querySelector('.task-sections');
    const nav=article.querySelector('.lesson-nav');
    const method=body.querySelector('.task-method');
    const review=body.querySelector('.task-review');
    const stages=[];
    function register(name,nodes,id){
      stages.push({name,nodes:nodes.filter(Boolean),id});
    }
    const original=[...body.children].filter(n=>n!==method&&n!==review);
    const practice=[],explain=[];
    original.forEach((element,i)=>{
      const isReading=element.matches('.prose,.reading-columns');
      const later=isReading && (i>0||['tontext','entwicklung'].includes(entry.id));
      (later?explain:practice).push(element);
    });

    // Keep instructions near the interactive example while moving the long reading to its own step.
    if(method){
      const instructions=document.createElement('details');
      instructions.className='howto';
      instructions.innerHTML='<summary>Schritt für Schritt</summary>';
      instructions.append(method.querySelector('ol'));
      const firstTool=practice.find(n=>!n.matches('.prose,.case-quote,.reading-starter'));
      if(firstTool) firstTool.before(instructions);else body.prepend(instructions);
      practice.push(instructions);
    }
    register('Ausprobieren',practice,'aufgabe');
    const insight=RL.insight(entry);
    body.prepend(insight);
    register('Verstehen',[insight,method,...explain,article.querySelector('.concept-note')],'wissen');
    register('Anwenden',[review],'auswertung');
    const depth=get('vertiefung');
    const lessons=[...depth.querySelectorAll('.depth-activity')];
    const read=depth.querySelector('.depth-intro');
    const example=depth.querySelector('.depth-example');
    register('Vertiefen',[read,example],'vertiefung');
    register('Üben',lessons,'uebungen');
    const workshop=get('werkstatt');
    if(workshop){
      const documents=workshop.querySelector('.workshop-material');
      const header=workshop.querySelector('.workshop-head');
      register('Praxisfall',[header,documents],'werkstatt');
      const questions=workshop.querySelector('.workshop-choices');
      const reminder=document.createElement('details');
      reminder.className='case-reminder';
      reminder.innerHTML='<summary>Unterlagen noch einmal ansehen</summary>';
      const copy=documents.cloneNode(true);
      reminder.append(copy);
      questions.prepend(reminder);
      register('Entscheiden',[questions,workshop.querySelector('.workshop-conclusion')],'entscheidung');
    }
    register('Abschluss',[article.querySelector('.counter-case')],'abschluss');
    const group=depth.querySelector('.depth-practice');
    let current=0;
    bar.innerHTML=stages.map(({name,id},i)=>`<button data-page-jump="${id}"><span>${i+1}</span><b>${name}</b></button>`).join('');
    const links=[...bar.children];
    function display(n,focus=true){
      current=n;
      const active=stages[n];
      bar.dataset.label=active.name;
      article.dispatchEvent(new CustomEvent("lesson-step",{detail:active.id}));
      stages.forEach(({nodes},i)=>{
        nodes.forEach(node=>node.hidden=i!==n);
        if(n===i)links[i].setAttribute('aria-current','step');
        else links[i].removeAttribute('aria-current');
      });
      body.hidden=n>2;
      depth.hidden=!['vertiefung','uebungen'].includes(active.id);
      group.hidden=active.id!=='uebungen';
      if(workshop)workshop.hidden=!['werkstatt','entscheidung'].includes(active.id);
      const last=n===stages.length-1;
      nav.innerHTML=`<button class="secondary" id="step-back" ${!n?'disabled':''}>← Zurück</button><small>${n+1} / ${stages.length}</small>${last?
        `<button id="mark-done" ${progress.has(courseId)?'disabled':''}>${icon('check')} ${progress.has(courseId)?'Abgeschlossen':'Aufgabe abschließen'}</button>`:
        `<button id="step-more">${stages[n+1].name} →</button>`}`;
      get('step-back').onclick=()=>display(current-1);
      if(!last)get('step-more').onclick=()=>display(current+1);
      else get('mark-done').onclick=()=>{progress.finish(courseId);display(current,false);};
      if(focus){
        const target=active.id==='aufgabe'?body:active.id==='vertiefung'?depth:active.id==='werkstatt'?workshop:active.nodes[0];
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        const x=links[n].offsetLeft-bar.offsetLeft;
        bar.scrollLeft=Math.max(0,x-(bar.clientWidth-links[n].offsetWidth)/2);
        bar.scrollIntoView({block:'start',behavior:RL.gentle()});
      }
    }
    article.querySelectorAll('[data-page-jump]').forEach(button=>button.onclick=()=>{
      const target=stages.findIndex(step=>step.id===button.dataset.pageJump);
      if(target>=0)display(target);
    });
    shorten(article);
    // Keep the example up front. Longer instructions stay close to the controls.
    const lead=practice.find(node=>node.matches('.prose'));
    if(lead&&method&&lead.textContent.length>215&&lead===body.firstElementChild&&lead.childElementCount>1&&[...lead.children].every(node=>node.matches('p:not([class]):not([id])')&&!node.children.length)) {
      body.querySelector('.howto summary').after(...[...lead.children].slice(1));
    }
    display(0,false);
  };
})();
