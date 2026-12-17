(() => {
  const {get}=RL.ui;
  const solved=RL.storage.bonus;
  RL.extras={};
  RL.extraProgress=()=>`<section class="bonus-overview"><h2>Zusatzversuche · ${solved.size} von ${RL.labs.length}</h2>
    <p>Hier kannst du jeden Versuch direkt öffnen. Ein Häkchen zeigt, was du schon geschafft hast.</p>
    <div>${RL.labs.map(({id})=>`<a href="#${id}/plus" class="${solved.has(id)?'passed':''}">${RL.icon(solved.has(id)?'check':'right')} ${RL.extraInfo[id][1]}</a>`).join('')}</div></section>`;
  RL.runLab=(id,second)=>{
    const main=get('primary-lab'),extra=get('extra-lab'),lab=get('lab');
    const buttons=[...document.querySelectorAll('[data-lab-mode]')];
    const check=document.querySelector('.extra-check');
    const bonus=document.createElement('section');
    extra.after(bonus);
    const stopExtra=RL.investigate(bonus,id);
    let firstDispose,secondDispose;
    function finish(){
      if(solved.has(id))return;
      solved.add(id);RL.storage.save();check.hidden=false;RL.celebrate(buttons[1]);
    }
    function select(i){
      stopExtra();
      if(i){lab.querySelectorAll('audio').forEach(el=>el.pause());lab.dispatchEvent(new Event('lab-pause'));}
      else {extra.querySelectorAll('audio').forEach(el=>el.pause());extra.dispatchEvent(new Event('lab-pause'));}
      main.hidden=!!i;extra.hidden=!i;
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      if(i&&!secondDispose) {
        const [,,lead,title,explain]=RL.extraInfo[id];
        extra.innerHTML=`<p class="lab-lead">${lead}</p><section class="bonus-stage ex-${id}"></section>
          <section class="reading-card"><h2>${title}</h2>${explain.map(p=>`<p>${p}</p>`).join('')}</section>`;
        secondDispose=RL.extras[id](extra.querySelector('.bonus-stage'),finish)||(()=>{});
      }
      if(!i&&!firstDispose)firstDispose=RL.experiments[id](lab)||(()=>{});
    }
    check.hidden=!solved.has(id);
    buttons.forEach((b,i)=>b.onclick=()=>select(i));
    main.querySelector('.extra-jump').onclick=()=>{
      select(1);buttons[1].focus({preventScroll:true});
      buttons[1].scrollIntoView({block:'start',behavior:RL.gentle()});
    };
    select(Number(second));
    return ()=>{stopExtra();firstDispose?.();secondDispose?.();};
  };
  // Common controls for multi-round experiments. Each round owns its DOM and audio.
  RL.rounds=(root,items,render,finish)=>{
    let n=0,release,done=false;
    root.innerHTML=`<header class="challenge-head"><b></b><span></span></header>
      <div class="challenge-body"></div><div class="challenge-end" hidden><span role="status"></span><button></button></div>`;
    const slot=root.querySelector('.challenge-body'),end=root.querySelector('.challenge-end');
    const next=end.querySelector('button'),title=root.querySelector('header b');
    function complete(message){
      if(done)return;
      done=true;end.hidden=false;
      end.querySelector('span').textContent='✓ '+message;
      if(n===items.length-1)finish();else RL.celebrate(next);
    }
    function open(){
      release?.();done=false;end.hidden=true;
      title.textContent=items[n][0];
      root.querySelector('header span').textContent=(n+1)+' von '+items.length;
      next.textContent=n===items.length-1?'Neu beginnen':'Nächster Fall →';
      slot.replaceChildren();
      release=render(slot,items[n],complete,n);
    }
    next.onclick=()=>{n=(n+1)%items.length;open();title.tabIndex=-1;title.focus();};
    open();
    return ()=>release?.();
  };
})();
