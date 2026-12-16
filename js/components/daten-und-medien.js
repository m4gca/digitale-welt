(() => {
  const {extras,rounds,asset,number,percent}=RL;
  const action=(key,label)=>`<button data-${key}>${label}</button>`;
  const choices=(items,key)=>items.map((label,i)=>`<button class="secondary" data-${key}="${i}" aria-pressed="false">${label}</button>`).join('');
  const press=(buttons,index)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  const total=a=>a.reduce((acc,n)=>acc+n,0);
  extras.wortspiel=(root,finish)=>rounds(root,[
    ['Nach dem Spiel','Nach dem Training trinke ich',['Wasser','Saft','Tee'],[14,4,2],'Stelle die Temperatur so ein, dass Wasser eine Chance von mindestens 90 % hat.',p=>p[0]>=.9,'Niedrige Temperaturen verstärken den Vorsprung eines häufigen Wortes.'],
    ['Am Bahnsteig','Die Anzeige meldet eine',['Verspätung','Änderung','Störung'],[13,5,2],'Gib dem seltensten Wort mindestens 20 % Chance.',p=>p[2]>=.2,'Bei einer höheren Temperatur rücken die Chancen der drei Wörter näher zusammen.'],
    ['Ein knappes Rennen','Im Bus steige ich an der nächsten Haltestelle',['aus','um','ein'],[11,8,1],'Finde die Temperatur, bei der du genau die Ausgangsverteilung 55 %, 40 % und 5 % erhältst.',p=>Math.abs(p[0]-.55)<.00001,'Beim Wert 1 bleibt die Ausgangsverteilung erhalten. Die gezählten Ziehungen können trotzdem abweichen.']
  ],(slot,[,prompt,words,counts,goal,test,why],done,n)=>{
    let weights=[],draws=[0,0,0],random=RL.rng(82+n);
    slot.innerHTML=`<div class="temp-grid"><div><h2>${prompt} <mark>…</mark></h2>
      <p>${goal} Ziehe danach eine Stichprobe.</p>
      <label class="dial"><span>Temperatur <output></output></span><input type="range" min="2" max="35" value="${n===2?18:10}" aria-label="Temperatur in Zehnteln"></label>
      <div class="sample-actions">${action('one','Ein Wort ziehen')}${action('batch','50 Wörter ziehen')}</div></div>
      <div class="chance-table"><h3>Chance und Ergebnis</h3>
      <p>Die 20 Beispielsätze enden ${counts[0]}-mal mit „${words[0]}“, ${counts[1]}-mal mit „${words[1]}“ und ${counts[2]}-mal mit „${words[2]}“.</p>
      <div class="key"><b>Chance</b><b>Gezogen</b></div>
      ${words.map(w=>`<div class="chance-row"><strong>${w}</strong><div><i></i><i></i></div><b></b></div>`).join('')}<p class="sample-count" role="status"></p></div></div>`;
    const temp=slot.querySelector('input'),count=slot.querySelector('.sample-count');
    function display(){
      slot.querySelectorAll('.chance-row').forEach((el,i)=>{
        const bars=el.querySelectorAll('i');
        bars[0].style.width=100*weights[i]+'%';bars[1].style.width=(total(draws)?100*draws[i]/total(draws):0)+'%';
        el.querySelector('b').innerHTML=percent(weights[i],1)+'<br>'+(total(draws)?percent(draws[i],total(draws)):'–');
      });
      count.textContent=total(draws)?total(draws)+' Ziehungen · '+words.map((w,i)=>w+' '+draws[i]).join(' · '):'Noch keine Ziehungen bei dieser Einstellung.';
    }
    function adjust(){
      const t=+temp.value/10;
      temp.setAttribute('aria-valuetext',number(t));slot.querySelector('output').textContent=number(t);
      const scores=counts.map(c=>Math.pow(c/20,1/t));
      const sum=total(scores);weights=scores.map(s=>s/sum);draws=[0,0,0];slot.querySelector('mark').textContent='…';display();
    }
    function sample(amount){
      let last;
      for(let i=0;i<amount;i++){last=RL.pick(weights,random);draws[last]++;}
      slot.querySelector('mark').textContent=words[last]+'.';display();
      if(test(weights)){
        if(total(draws)>=50){done(why);temp.disabled=true;}
        else count.textContent+=' · Die Chance passt. Ziehe insgesamt mindestens 50 Wörter.';
      }else count.textContent+=' · Prüfe die blaue Chance. Eine neue Temperatur startet eine neue Stichprobe.';
    }
    temp.oninput=adjust;adjust();
    slot.querySelector('[data-one]').onclick=()=>sample(1);
    slot.querySelector('[data-batch]').onclick=()=>sample(50);
  },finish);

  const feedTopics=[['Skaten','skate'],['Musik','musik'],['Natur','bahn0']];
  function distribute(scores,minimum){
    const portions=scores.map(x=>x/total(scores)*(6-3*minimum));
    const slots=portions.map(v=>minimum+Math.floor(v));
    const order=portions.map((v,i)=>[i,v-Math.floor(v)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
    for(let i=0;total(slots)<6;i++)slots[order[i][0]]++;
    return slots;
  }
  extras.feed=(root,finish)=>{
    root.innerHTML=`<div class="two-feeds"><div class="click-deck"><h2>Was schaust du bis zum Ende?</h2>
      <p>Alle Themen starten mit einem Punkt. Pro Klick kommt einer dazu.</p>
      ${feedTopics.map(([name,art],i)=>`<button class="secondary" data-view="${i}"><img src="${asset(art+'.jpg')}" alt=""><b>${name}</b><span></span></button>`).join('')}
      <div class="actions"><button class="secondary" data-undo>Zurück</button><button class="secondary" data-clear>Neu beginnen</button></div></div>
      <div class="feeds-output"><div class="feed-test"></div>
      ${['A · Nur nach Punkten','B · Mindestens ein Platz je Thema'].map(title=>`<section><h3>${title}</h3><div class="feed-strip"></div><p></p></section>`).join('')}
      <p role="status"></p><details><summary>So werden sechs Plätze verteilt</summary><p>Jedes Thema bekommt seinen Anteil an den freien Plätzen. Erst zählen ganze Plätze. Was übrig bleibt, geht an die größten Nachkommareste. Bei Gleichstand gilt die Reihenfolge der Themen.</p></details></div></div>`;
    const history=[],buttons=[...root.querySelectorAll('[data-view]')],status=root.querySelector('[role=status]');
    let phase=0;
    function draw(){
      const points=buttons.map((btn,i)=>1+history.filter(x=>x===i).length);
      buttons.forEach((btn,i)=>btn.querySelector('span').textContent=points[i]+(points[i]===1?' Punkt':' Punkte'));
      root.querySelector('[data-undo]').disabled=!history.length;
      const rows=[distribute(points,0),distribute(points,1)];
      root.querySelectorAll('.feed-strip').forEach((bar,n)=>{
        const amounts=rows[n];
        bar.innerHTML=amounts.map((v,i)=>Array.from({length:v},()=>`<img src="${asset(feedTopics[i][1]+'.jpg')}" alt="${feedTopics[i][0]}">`).join('')).join('');
        bar.nextElementSibling.textContent=amounts.map((v,i)=>v+' × '+feedTopics[i][0]).join(' · ');
      });
      if(!phase&&Math.max(...rows[0])>=5)phase=1;
      else if(phase===1&&history.length&&rows[0].every(v=>v===2)){phase=2;finish();}
      root.querySelector('.feed-test').textContent=['1 · Bring ein Thema in Feed A auf mindestens fünf Plätze.','2 · Bring mit weiteren Klicks alle drei Themen in A auf je zwei Plätze.','Beide Aufgaben gelöst. Wie schnell kippt es wieder?'][phase];
      status.textContent=['Tipp · Schau mehrere Clips zum selben Thema.','Die erste Reihe ist einseitig geworden. In B kann kein Thema ganz verschwinden.','Du hast die Auswahl mit neuen Signalen verändert. In echten Apps bestimmen auch andere Regeln, welche Beiträge auftauchen.'][phase];
    }
    buttons.forEach((b,i)=>b.onclick=()=>{history.push(i);draw();});
    root.querySelector('[data-undo]').onclick=()=>{history.pop();if(!history.length)phase=0;draw();};
    root.querySelector('[data-clear]').onclick=()=>{history.length=0;phase=0;draw();};draw();
  };

  extras.quellencheck=(root,finish)=>rounds(root,RL.evidence,(slot,[,claim,sources,why],done)=>{
    slot.innerHTML=`<h2 class="statement">„${claim}“</h2><div class="sources-pick">
      ${sources.map(([title,text],i)=>`<button class="secondary" data-source="${i}" aria-pressed="false"><span>${String.fromCharCode(i+65)}</span><b>${title}</b><small>${text}</small></button>`).join('')}</div>
      <div class="source-review">${action('verify','Belege abgleichen')}<p role="status">Wähle zwei Belege.</p></div>`;
    const picked=new Set(),buttons=[...slot.querySelectorAll('[data-source]')],status=slot.querySelector('[role=status]');
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      if(picked.has(i))picked.delete(i);
      else if(picked.size<2)picked.add(i);
      else {RL.ui.mark(status);status.textContent='Wähle einen Beleg wieder ab, um ihn auszutauschen.';return;}
      RL.ui.mark(status);
      btn.setAttribute('aria-pressed',String(picked.has(i)));status.textContent=picked.size+' von 2 ausgewählt';
    });
    slot.querySelector('[data-verify]').onclick=()=>{
      if(picked.size<2){status.textContent='Es fehlen noch '+(picked.size?'ein Beleg.':'zwei Belege.');return;}
      const [a,b]=[...picked].map(i=>sources[i]),bad=[a,b].find(item=>!item[2]);
      RL.ui.mark(status,!bad&&a[2]!==b[2]);
      if(bad){status.textContent=bad[3];return;}
      if(a[2]===b[2]){status.textContent='Beide Texte gehen auf denselben Ursprung zurück. Suche eine eigene Messung oder Beobachtung.';return;}
      status.textContent=a[3]+' '+b[3];slot.querySelectorAll('button').forEach(b=>b.disabled=true);done(why);
    };
  },finish);

  extras.lerncoach=(root,finish)=>rounds(root,RL.coachTasks,(slot,[,problem,attempts,hints,full,transfer,answers,correct,why],done)=>{
    const groups=[['Dein Stand',attempts],['Hilfe',['Rechne oder löse alles für mich.','Gib mir einen Hinweis zu meinem Versuch.']],['Danach',['Warte auf meine Antwort.','Zeig mir sofort die Auflösung.']]];
    const selected=[1,0,1];
    slot.innerHTML=`<div class="coach-build"><div><h2>${problem}</h2>
      ${groups.map(([label,opts],j)=>`<fieldset><legend>${label}</legend>${choices(opts,'piece-'+j)}</fieldset>`).join('')}</div>
      <div class="coach-response"><span>Deine Nachricht</span><p></p><span>Antwort der Simulation</span><blockquote></blockquote>
        <p class="coach-status" role="status"></p>${action('transfer','An neuer Aufgabe testen')}</div></div>
      <section class="follow-up" hidden><h3>${transfer}</h3>${choices(answers,'answer')}<p role="status"></p></section>`;
    const launch=slot.querySelector('[data-transfer]'),next=slot.querySelector('.follow-up');
    function update(){
      groups.forEach(([,options],j)=>press(slot.querySelectorAll('[data-piece-'+j+']'),selected[j]));
      slot.querySelector('.coach-response p').textContent=groups.map(([,options],j)=>options[selected[j]]).join(' ');
      slot.querySelector('blockquote').textContent=selected[1]?[hints[selected[0]],selected[2]?full:''].join(' '):full;
      launch.disabled=!!selected[0]||!selected[1]||!!selected[2];
      slot.querySelector('.coach-status').textContent=!selected[1]?'Du hast schon die Lösung vor dir. Probiere stattdessen einen Hinweis.':selected[2]?'Ein guter Hinweis. Aber die Auflösung kommt zu früh.':selected[0]?'Mit deinem eigenen Versuch kann der Chat genauer auf deinen Denkfehler eingehen.':'Jetzt hast du eine gezielte Frage und Zeit zum Nachdenken.';
    }
    groups.forEach((_,j)=>slot.querySelectorAll('[data-piece-'+j+']').forEach((b,i)=>b.onclick=()=>{selected[j]=i;update();}));
    launch.onclick=()=>{
      next.hidden=false;slot.querySelectorAll('fieldset button,[data-transfer]').forEach(b=>b.disabled=true);
      const title=next.querySelector('h3');title.tabIndex=-1;title.focus();
    };
    next.querySelectorAll('[data-answer]').forEach((b,i)=>b.onclick=()=>{
      press(next.querySelectorAll('button'),i);
      RL.ui.mark(next.querySelector('p'),i===correct);
      if(i!==correct){next.querySelector('p').textContent='Schau dir den Hinweis oben noch einmal an. Was ist in der neuen Aufgabe anders?';return;}
      next.querySelector('p').textContent='';next.querySelectorAll('button').forEach(x=>x.disabled=true);done(why);
    });
    update();
  },finish);

  extras.ranking=(root,finish)=>rounds(root,[
    ['Große Reichweite','Bringe das Video mit den meisten Likes auf Platz eins. Berücksichtige alle Clips.',0,0,'Der Skatepark hat 180 Likes. Er liegt mit 15 % Zustimmung trotzdem hinter mehreren kleineren Videos.'],
    ['Kleine Stichprobe','Welches Video hat den größten Anteil an Likes? Lass auch die kleinsten Clips zu.',1,0,'Vier Likes bei fünf Aufrufen ergeben 80 %. Der nächste einzelne Aufruf kann viel verändern.'],
    ['Eine neue Regel','Werte nur Videos mit mindestens 100 Aufrufen. Wer gewinnt jetzt nach dem Anteil an Likes?',1,100,'Das Beat-Tutorial hat 70 Likes bei 200 Aufrufen. 35 % reichen nach dem Ausschluss der kleinen Stichproben für Platz eins.']
  ],(slot,[,task,metric,threshold,why],done,n)=>{
    let rule=n===0?1:0;
    slot.innerHTML=`<div class="rate-game"><div><h2>${task}</h2><div class="rate-options">${choices(['Zahl der Likes','Anteil der Likes'],'metric')}</div>
      <label class="dial"><span>Mindestens so viele Aufrufe <output></output></span><input type="range" min="0" max="200" value="${n===0?50:0}" step="5"></label>
      <p>Stell beide Regeln ein und wähle dann den Spitzenreiter in der Liste.</p><p role="status"></p></div><div class="rate-list"></div></div>`;
    const slider=slot.querySelector('input'),list=slot.querySelector('.rate-list'),status=slot.querySelector('[role=status]');
    const switches=slot.querySelectorAll('[data-metric]');
    function render(){
      press(switches,rule);status.textContent='';slot.querySelector('output').textContent=slider.value;
      const pool=RL.rankData.map(([name,img,views,likes])=>({name,img,views,likes,score:rule?likes/views:likes,active:views>=+slider.value}));
      pool.sort((a,b)=>b.active-a.active||b.score-a.score);
      list.innerHTML=pool.map(({name,img,views,likes,active,score},i)=>`<button class="secondary" data-clip="${i}" ${active?'':'disabled'}><strong>${active?i+1:'–'}</strong><img src="${asset(img+'.jpg')}" alt=""><span><b>${name}</b><small>${likes} Likes · ${number(views)} Aufrufe</small></span><em>${active?(rule?percent(score,1):likes+' ♥'):'entfällt'}</em></button>`).join('');
      list.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        RL.ui.mark(status,rule===metric&&+slider.value===threshold&&i===0);
        if(rule!==metric){status.textContent='Prüfe, ob die Anzahl oder der Anteil der Likes gefragt ist.';return;}
        if((threshold===0&&+slider.value!==0)||threshold!==0&&+slider.value!==threshold){status.textContent=threshold?'Setze die Grenze genau auf '+threshold+' Aufrufe.':'Mit dem Regler auf null zählen alle Clips.';return;}
        if(i!==0){status.textContent='Welcher Clip steht nach deiner Regel ganz oben?';return;}
        b.classList.add('approved');slot.querySelectorAll('button,input').forEach(x=>x.disabled=true);done(why);
      });
    }
    switches.forEach((b,i)=>b.onclick=()=>{rule=i;render();});slider.oninput=render;render();
  },finish);
})();
