(() => {
  const {icon,progress,experiments:labs,asset}=RL;
  const {claims,voices,coaching,clips}=RL.fieldwork;
  const button=(label,i)=>`<button class="secondary" data-pick="${i}">${label}</button>`;
  const note=(title,copy)=>`<section class="reading-card"><h2>${title}</h2>${copy}</section>`;
  function series(root,id,items,render,reading){
    let n=0,ended=false;
    const stop=()=>root.querySelector('audio')?.pause();
    function show(){
      stop();ended=false;
      root.innerHTML=`<section class="episode"><header><b tabindex="-1">${items[n][0]}</b><span>${n+1} von ${items.length}</span></header>
        <div class="meter"><i style="width:${n/items.length*100}%"></i></div><div class="scene"></div>
        <div class="case-end" hidden><span>${icon('check')} <b></b></span><button>${n===items.length-1?'Noch einmal':'Weiter →'}</button></div></section>${reading}`;
      const end=root.querySelector('.case-end');
      function finish(message){
        if(ended)return;
        ended=true;
        root.querySelector('.meter i').style.width=(n+1)/items.length*100+'%';
        end.querySelector('b').textContent=message;
        end.hidden=false;
        if(n===items.length-1)progress.finish(id);
        else RL.celebrate(end.querySelector('span'));
      }
      end.querySelector('button').onclick=()=>{
        n=(n+1)%items.length;show();
        root.querySelector('header b').focus({preventScroll:true});
        root.scrollIntoView({block:'start',behavior:RL.gentle()});
      };
      render(root.querySelector('.scene'),items[n],finish,n);
    }
    show();return stop;
  }
  labs.quellencheck=root=>series(root,'quellencheck',claims,(panel,[,question,title,source,lines],finish)=>{
    let index=0;
    const decisions=['Belegt','Widerspricht der Quelle','Offen'];
    const done=new Set();
    panel.innerHTML=`<div class="receipt-paper"><span>${icon('book')} Original</span><h2>${title}</h2><p>${source}</p></div>
      <div class="claim-chat"><span>${icon('chat')} Deine Frage</span><h2>${question}</h2><div class="claims">${lines.map(([text],i)=>`<button data-claim="${i}">${text}</button>`).join('')}</div></div>
      <div class="check-line"><b id="inspect-line"></b><div class="actions">${decisions.map(button).join('')}</div><p role="status"></p></div>`;
    const rows=[...panel.querySelectorAll('[data-claim]')],label=panel.querySelector('#inspect-line'),feedback=panel.querySelector('[role=status]');
    function choose(i){
      index=i;
      rows.forEach((row,j)=>row.setAttribute('aria-pressed',String(i===j)));
      label.textContent='Satz '+(i+1)+' · '+lines[i][0];
    }
    rows.forEach((row,i)=>row.onclick=()=>{choose(i);RL.ui.mark(feedback);feedback.textContent=done.has(i)?lines[i][2]:'';});
    panel.querySelectorAll('[data-pick]').forEach((b,i)=>b.onclick=()=>{
      const [,answer,why]=lines[index];
      RL.ui.mark(feedback,answer===i);
      feedback.textContent='Satz '+(index+1)+(answer===i?' stimmt mit deiner Auswahl überein. ':' · Prüf noch einmal. ')+why;
      if(answer!==i)return;
      done.add(index);
      rows[index].innerHTML=lines[index][0]+'<small>✓ '+decisions[answer]+'</small>';
      const next=lines.findIndex((_,j)=>!done.has(j));
      if(next<0){panel.querySelector('.actions').hidden=true;finish('Alle drei Aussagen geprüft.');}
      else choose(next);
    });
    choose(0);
  },note('Wann erfindet ein Chatbot etwas?', '<p>Ein Sprachmodell berechnet, welche Wörter gut zum bisherigen Text passen. Eine Uhrzeit wie „10 Uhr“ kann gut klingen, obwohl sie in der Mitteilung fehlt. So eine erfundene Angabe nennt man <strong>Halluzination</strong>.</p><p>Probier beim nächsten Mal diese Rückfrage aus. „Zeig mir zu jeder Angabe die Stelle im Original. Lass alles offen, was dort fehlt.“ Vergleiche die Stellen anschließend selbst.</p>'));
  labs.stimmen=root=>series(root,'stimmen',voices,(panel,[,transcript,checks,answer,why],finish,n)=>{
    panel.innerHTML=`<div class="voice-card"><img src="${asset('mikro.jpg')}" alt=""><section><span>Weitergeleitete Sprachnachricht</span>
      <audio controls preload="metadata" aria-label="Sprachnachricht" src="${asset('ansage'+n+'.mp3')}"></audio>
      <details><summary>Mitlesen</summary><p>${transcript}</p></details></section></div>
      <section class="verify"><h2>Wie prüfst du die Meldung?</h2>${checks.map(([s],i)=>button(s,i)).join('')}<p role="status"></p></section>
      <section class="check-line" hidden><h3>Was steht jetzt fest?</h3><div class="actions">${['Inhalt bestätigt','Inhalt widerlegt','Noch unklar'].map((s,i)=>`<button class="secondary" data-decide="${i}">${s}</button>`).join('')}</div><p role="status"></p></section>`;
    const verdict=panel.querySelector('.check-line');
    const actions=panel.querySelectorAll('[data-pick]');
    actions.forEach((b,i)=>b.onclick=()=>{
      actions.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      RL.ui.mark(panel.querySelector('.verify p'),checks[i][2]);
      panel.querySelector('.verify p').textContent=checks[i][1];
      if(checks[i][2]){verdict.hidden=false;actions.forEach(x=>x.disabled=true);}
    });
    panel.querySelectorAll('[data-decide]').forEach((b,i)=>b.onclick=()=>{
      RL.ui.mark(verdict.querySelector('p'),i===answer);
      verdict.querySelector('p').textContent=i===answer?why:'Was sagt die zweite Quelle über den Inhalt? Achte darauf, was sie wirklich bestätigt.';
      if(i===answer){
        verdict.querySelector('.actions').hidden=true;
        panel.querySelector('audio').pause();
        finish('Die Meldung ist eingeordnet.');
      }
    });
  },note('Kannst du eine kopierte Stimme hören?', '<p>Ein Stimmenklon ahmt den Klang einer Person anhand von Aufnahmen nach. Eine täuschend echte Fälschung nennt man <strong>Deepfake</strong>. Du kannst sie am Klang allein leicht verwechseln.</p><p>Alle drei Hörbeispiele sind künstlich gesprochen. Auch eine künstliche Stimme kann eine richtige Information vorlesen. Prüfe deshalb die Nachricht über einen bekannten Kontakt oder eine unabhängige Quelle.</p><a href="https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/deepfake-betrug/" target="_blank" rel="noopener">Tipps der Polizei zum Umgang mit Deepfakes</a>'));
  labs.lerncoach=root=>series(root,'lerncoach',coaching,(panel,[,question,tips,options,correct],finish)=>{
    panel.innerHTML=`<section class="school"><span>${icon('book')} Aufgabe</span><h2>${question}</h2>
      <p>Wie soll der Chat helfen?</p><div class="actions">${['Stell eine Gegenfrage','Zeig ein anderes Beispiel','Erklär einen Denkfehler'].map(button).join('')}</div><blockquote aria-live="polite">Wähle einen Tipp aus.</blockquote></section>
      <section class="verify"><h2>Dein Versuch</h2>${options.map(([s],i)=>`<button data-solve="${i}" class="secondary" disabled>${s}</button>`).join('')}<p role="status"></p></section>`;
    let solved=false;
    const choices=panel.querySelectorAll('[data-solve]');
    panel.querySelectorAll('[data-pick]').forEach((b,i)=>b.onclick=()=>{
      panel.querySelectorAll('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      panel.querySelector('blockquote').textContent=tips[i];
      if(!solved)choices.forEach(x=>x.disabled=false);
    });
    choices.forEach((b,i)=>b.onclick=()=>{
      RL.ui.mark(panel.querySelector('.verify p'),i===correct);
      panel.querySelector('.verify p').textContent=options[i][1];
      choices.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      if(i===correct){solved=true;choices.forEach(x=>x.disabled=x!==b);finish('Selbst gelöst.');}
    });
  },note('Wie gut war die Hilfe?', '<p>Schau weg und versuche, den nächsten Schritt mit eigenen Worten zu erklären. Wenn du hängen bleibst, lass dir eine ähnliche Aufgabe geben und vergleiche die Rechenwege oder Begründungen.</p><p>Hier sind die Antworten vorbereitet. In einem echten Chat kannst du schreiben „Gib mir erst einen Hinweis und warte auf meine Antwort.“</p>'));
  labs.ranking=root=>{
    const tasks=[
      ['Bring „Gitarre und Bass“ auf Platz 1.',order=>order[0].i===3,'Dieser Clip passt am besten zu den Interessen. Schon eine andere Gewichtung kann ihn nach oben bringen.'],
      ['Schaffe drei verschiedene Themen auf den ersten drei Plätzen.',order=>new Set(order.slice(0,3).map(x=>clips[x.i][1])).size===3,'Ähnliche Clips können sich gegenseitig verdrängen. Viele Punkte für ein einzelnes Signal machen die Liste oft einseitig.'],
      ['Bring „Die Erde vom Mond aus“ in die ersten zwei, während „Kickflip“ in den ersten drei bleibt.',order=>order.slice(0,2).some(x=>x.i===5)&&order.slice(0,3).some(x=>x.i===0),'Hier brauchen sowohl Entdeckungen als auch die bisherige Sehzeit Gewicht. Eine Liste kann mehrere Ziele verfolgen.']
    ];
    root.innerHTML=`<div class="rank-lab"><section><div class="mission"><small></small><h2></h2></div>${['Bisherige Sehzeit','Deine Interessen','Neues entdecken'].map((s,i)=>`<label>${s}<output></output><input type="range" min="0" max="10" value="${[9,1,0][i]}" data-weight="${i}"></label>`).join('')}<p id="rank-status" role="status"></p><button id="rank-next">Reihenfolge prüfen</button></section>
      <div class="video-order"><h2>Als Nächstes</h2><ol>${clips.map(([title,kind,art],i)=>`<li data-video="${i}"><button><i></i><img alt="" src="${asset(art+'.jpg')}"><span>${title}<small>${kind}</small></span><b></b></button></li>`).join('')}</ol><p id="calculation" aria-live="polite">Tippe einen Clip an, um seine Punkte zu sehen.</p></div></div>${note('Wie entsteht die Reihenfolge?','<p>Jeder Clip hat drei Beispielwerte. Jeder Regler bestimmt, wie stark ein Wert zählt. Der Rechner multipliziert die Werte mit den Reglern und addiert die Ergebnisse. Bei Gleichstand zählt die ursprüngliche Reihenfolge.</p><p>Echte Apps schätzen solche Werte aus vielen Signalen. Wenn du lange zusiehst, weil dich ein Video ärgert, kann die App das als Interesse deuten.</p>')}`;
    const weights=[...root.querySelectorAll('input')],rows=[...root.querySelectorAll('li')],result=root.querySelector('#rank-status'),next=root.querySelector('#rank-next');
    let task=0,selected=-1,order=[],passed=false;
    function refresh(){
      const w=weights.map(input=>{input.previousElementSibling.textContent=input.value;return Number(input.value);});
      const old=rows.map(row=>row.getBoundingClientRect().top);
      order=clips.map((c,i)=>({i,score:c.slice(3).reduce((sum,v,j)=>sum+v*w[j],0)})).sort((a,b)=>b.score-a.score);
      order.forEach(({i,score},n)=>{
        const row=rows[i];row.querySelector('i').textContent=n+1;row.querySelector('b').textContent=score;
        row.querySelector('button').setAttribute('aria-pressed',String(selected===i));
        row.parentNode.append(row);
        if(selected===i)root.querySelector('#calculation').textContent=clips[i][0]+' · '+clips[i].slice(3).map((v,j)=>v+' × '+w[j]).join(' + ')+' = '+score;
      });
      if(RL.gentle()==='smooth'&&rows[0].animate)rows.forEach((row,i)=>{const y=old[i]-row.getBoundingClientRect().top;if(y)row.animate([{transform:'translateY('+y+'px)'},{transform:'none'}],{duration:270,easing:'ease-out'});});
      root.querySelector('.mission small').textContent='Auftrag '+(task+1)+' von 3';
      root.querySelector('.mission h2').textContent=tasks[task][0];
      if(!passed)RL.ui.mark(result);
      if(!passed)result.textContent=w.every(x=>!x)?'Alle Clips haben null Punkte. Gib einem Signal mehr Gewicht.':'';
    }
    rows.forEach((row,i)=>row.querySelector('button').onclick=()=>{selected=i;refresh();rows[i].querySelector('button').focus({preventScroll:true});});
    weights.forEach(input=>input.oninput=refresh);
    next.onclick=()=>{
      if(passed){task=(task+1)%tasks.length;passed=false;weights.forEach((el,i)=>{el.disabled=false;el.value=[9,1,0][i]});next.textContent='Reihenfolge prüfen';refresh();return;}
      const success=tasks[task][1](order)&&order[0].score>0;
      RL.ui.mark(result,success);
      if(!success){result.textContent=['Erhöhe das Gewicht der Interessen.','Sind Sportclips doppelt vertreten? Gib den Interessen oder neuen Themen mehr Gewicht.','Teste ähnliche Werte für Sehzeit und Entdeckungen. Lass Interessen erst einmal auf null.'][task];return;}
      passed=true;weights.forEach(el=>el.disabled=true);
      result.textContent=tasks[task][2];next.textContent=task===2?'Neu beginnen':'Nächster Auftrag →';
      if(task===2)progress.finish('ranking');else RL.celebrate(next);
    };
    refresh();
  };
})();
