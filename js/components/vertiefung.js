(() => {
  const esc = RL.escape;
  const paragraphs = text => text.split('\n\n').map(part=>'<p>'+esc(part)+'</p>').join('');
  const button = (label, action, primary=false) =>
    '<button type="button" class="'+(primary?'primary':'secondary')+'" data-depth-action="'+action+'">'+label+'</button>';
  const result = () => '<p class="feedback" data-depth-result role="status"></p>';
  const reveal = (title, text) => '<details><summary>'+title+'</summary>'+paragraphs(text)+'</details>';
  const selectOptions = options => '<option value="">Bitte wählen</option>'+options.map((opt,i)=>'<option value="'+i+'">'+esc(opt)+'</option>').join('');

  const formats = {
    choose: {
      render(activity, id) {
        return '<fieldset><legend>Wie entscheidest du?</legend>'+
          activity.options.map(([label],i)=>'<label class="tick"><input type="radio" name="'+id+'" value="'+i+'"><span>'+esc(label)+'</span></label>').join('')+
          '</fieldset>'+button('Entscheidung prüfen','check',true)+result();
      },
      bind(root, activity, report) {
        root.querySelector('[data-depth-action="check"]').onclick=()=>{
          const answer=root.querySelector('input:checked');
          if (!answer) return report('Wähle zuerst eine Antwort.');
          const index=Number(answer.value);
          report((index===activity.correct?'Das passt. ':'Prüfe deine Wahl. ')+activity.options[index][1],index===activity.correct);
        };
      }
    },
    match: {
      render(activity, id) {
        return '<div class="depth-matches">'+activity.rows.map(([prompt],i)=>{
          const label=id+'-'+i;
          return '<div><label for="'+label+'">'+esc(prompt)+'</label><select id="'+label+'">'+selectOptions(activity.options)+'</select><p class="depth-row-result"></p></div>';
        }).join('')+'</div>'+button('Zuordnungen prüfen','check',true)+result();
      },
      bind(root, activity, report) {
        const fields=[...root.querySelectorAll('select')];
        const notes=root.querySelectorAll('.depth-row-result');
        fields.forEach((field,i)=>{
          const [,correct,reason]=activity.rows[i];
          notes[i].setAttribute('role','status');
          field.onchange=()=>{
            const right=field.value!==''&&Number(field.value)===correct;
            RL.ui.mark(notes[i],field.value===''?null:right);
            notes[i].textContent=field.value===''?'':(right?'Passt. ':'Schau noch einmal hin. ')+reason;
            field.parentElement.classList.toggle('is-right',right);
            report('');
          };
        });
        root.querySelector('[data-depth-action="check"]').onclick=()=>{
          let hits=0,wrong=0;
          activity.rows.forEach(([,correct,reason],i)=>{
            const value=fields[i].value;
            RL.ui.mark(notes[i],value===''?null:Number(value)===correct);
            if(value==='') {notes[i].textContent='Hier fehlt noch eine Auswahl.';return;}
            const pass=Number(value)===correct;
            if(pass) hits++;else wrong++;
            notes[i].textContent=(pass?'Passt. ':'Vorschlag: '+activity.options[correct]+'. ')+reason;
          });
          report(hits+' von '+activity.rows.length+' Zuordnungen passen.',wrong?false:hits===activity.rows.length||null);
        };
      }
    },
    order: {
      render() {
        return '<ol class="depth-order"></ol>'+button('Reihenfolge prüfen','check',true)+result();
      },
      bind(root, activity, report) {
        const list=root.querySelector('.depth-order');
        const sequence=activity.steps.map((_,i)=>i);
        sequence.unshift(sequence.pop());
        [sequence[1],sequence[2]]=[sequence[2],sequence[1]];
        function show() {
          list.innerHTML=sequence.map((step,i)=>
            '<li draggable="true" data-order="'+step+'"><span>'+esc(activity.steps[step])+'</span><span class="depth-order-controls">'+
            '<button type="button" class="secondary" data-depth-move="-1" data-depth-step="'+step+'" '+(i===0?'disabled ':'')+'aria-label="'+esc(activity.steps[step])+' nach oben">↑</button>'+
            '<button type="button" class="secondary" data-depth-move="1" data-depth-step="'+step+'" '+(i===sequence.length-1?'disabled ':'')+'aria-label="'+esc(activity.steps[step])+' nach unten">↓</button></span></li>'
          ).join('');
        }
        let dragged=null;
        list.ondragstart=e=>{
          const row=e.target.closest('li');
          if(!row)return;
          dragged=Number(row.dataset.order);e.dataTransfer.setData('text/plain',String(dragged));
        };
        list.ondragover=e=>{
          const row=e.target.closest('li');
          if(!row||dragged===null)return;
          e.preventDefault();row.classList.add('landing');
        };
        list.ondragleave=e=>e.target.closest('li')?.classList.remove('landing');
        list.ondragend=()=>{dragged=null;list.querySelectorAll('.landing').forEach(el=>el.classList.remove('landing'));};
        list.ondrop=e=>{
          const row=e.target.closest('li');
          if(!row||dragged===null)return;
          e.preventDefault();
          const target=sequence.indexOf(Number(row.dataset.order));
          sequence.splice(sequence.indexOf(dragged),1);sequence.splice(target,0,dragged);
          report('„'+activity.steps[dragged]+'“ steht auf Platz '+(target+1)+'.');
          dragged=null;show();
        };
        list.onclick=event=>{
          const control=event.target.closest('button[data-depth-move]');
          if(!control) return;
          const step=Number(control.dataset.depthStep);
          const delta=Number(control.dataset.depthMove);
          const index=sequence.indexOf(step);
          [sequence[index],sequence[index+delta]]=[sequence[index+delta],sequence[index]];
          show();
          const moves=[...list.querySelectorAll('[data-depth-step="'+step+'"]:not(:disabled)')];
          (moves.find(item=>Number(item.dataset.depthMove)===delta)||moves[0])?.focus();
          report('„'+activity.steps[step]+'“ steht auf Platz '+(index+delta+1)+'.');
        };
        root.querySelector('[data-depth-action="check"]').onclick=()=>{
          const first=sequence.findIndex((value,i)=>value!==i);
          report(first===-1?'Der Ablauf passt. '+activity.why:'Prüfe Platz '+(first+1)+'. Dort gehört „'+activity.steps[first]+'“ hin.',first===-1);
        };
        show();
      }
    },
    numbers: {
      render(activity, id) {
        return '<div class="fields">'+activity.fields.map(([label],i)=>'<label>'+esc(label)+'<input type="text" inputmode="decimal" autocomplete="off" id="'+id+'-'+i+'"></label>').join('')+
          '</div>'+button('Rechnung prüfen','check',true)+result();
      },
      bind(root, activity, report) {
        const fields=[...root.querySelectorAll('input')];
        root.querySelector('[data-depth-action="check"]').onclick=()=>{
          const values=fields.map(field=>field.value.trim().replace(',','.'));
          if(values.some(value=>!/^-?\d+(?:\.\d+)?$/.test(value))) return report('Gib zu jedem Feld eine Zahl ein. Du kannst Komma oder Punkt verwenden.');
          const hits=activity.fields.filter(([,answer],i)=>Math.abs(Number(values[i])-answer)<0.001).length;
          const expected=activity.fields.map(([label,value])=>label+': '+value.toLocaleString('de-DE')).join(' · ');
          report(hits+' von '+values.length+' Werten passen. '+expected+'. '+activity.why,hits===values.length);
        };
      }
    },
    mark: {
      render(activity) {
        return '<div class="depth-mark" role="group" aria-label="Textstellen markieren">'+activity.phrases.map(([text])=>
          '<button type="button" class="secondary" data-depth-mark aria-pressed="false">'+esc(text)+'</button>').join('')+
          '</div>'+button('Markierungen prüfen','check',true)+result();
      },
      bind(root, activity, report) {
        const marks=[...root.querySelectorAll('[data-depth-mark]')];
        marks.forEach(mark=>mark.onclick=()=>mark.setAttribute('aria-pressed',String(mark.getAttribute('aria-pressed')!=='true')));
        root.querySelector('[data-depth-action="check"]').onclick=()=>{
          if(marks.every(mark=>mark.getAttribute('aria-pressed')==='false')) return report('Markiere zuerst die passenden Stellen.');
          const right=activity.phrases.every(([,target],i)=>(marks[i].getAttribute('aria-pressed')==='true')===target);
          const target=activity.phrases.filter(([,highlight])=>highlight).map(([text])=>'„'+text+'“').join(', ');
          report(right?'Passend markiert. '+activity.why:'Schau noch einmal auf '+target+'. '+activity.why,right);
        };
      }
    },
    reflect: {
      render: activity => reveal('Beispielantwort ansehen',activity.example)
    },
    experiment: {
      render: activity => '<button type="button" class="depth-jump" data-page-jump="aufgabe">↑ Zum Werkzeug auf dieser Seite</button>'+reveal('Beobachtung abgleichen',activity.observation)
    },
    thresholds: {
      render(activity, id) {
        return '<div class="fields"><div><label for="'+id+'-profile">Situation</label><select id="'+id+'-profile">'+
          activity.cases.map(([label],i)=>'<option value="'+i+'">'+esc(label)+'</option>').join('')+
          '</select></div><div><label for="'+id+'-slider">Entscheidungsschwelle <output data-threshold-for></output></label>'+
          '<input id="'+id+'-slider" type="range" min="0" max="2" step="1" value="1"></div></div>'+
          '<p data-profile></p><div class="table-wrap"><table><caption>Testfälle mit bekannter Lösung</caption><thead><tr><th>Ergebnis</th><th>Anzahl</th></tr></thead>'+
          '<tbody><tr><th>Fehler erkannt</th><td data-rate="0"></td></tr><tr><th>Fehler übersehen</th><td data-rate="1"></td></tr>'+
          '<tr><th>Fehlalarm</th><td data-rate="2"></td></tr><tr><th>Unauffällig, richtig erkannt</th><td data-rate="3"></td></tr></tbody></table></div>'+
          button('Mit einer Empfehlung vergleichen','check',true)+result();
      },
      bind(root, activity, report) {
        const [profile,slider]=root.querySelectorAll('select,input');
        const thresholdNames=['Niedrig','Mittel','Hoch'];
        function draw() {
          const [,description,tables]=activity.cases[Number(profile.value)];
          const threshold=Number(slider.value);
          root.querySelector('[data-threshold-for]').textContent=thresholdNames[threshold];
          slider.setAttribute('aria-valuetext',thresholdNames[threshold]);
          root.querySelector('[data-profile]').textContent=description;
          tables[threshold].forEach((value,i)=>root.querySelector('[data-rate="'+i+'"]').textContent=value);
          report('');
        }
        profile.onchange=draw;
        slider.oninput=draw;
        root.querySelector('[data-depth-action="check"]').onclick=()=>{
          const [, , ,advice]=activity.cases[Number(profile.value)];
          report(advice[Number(slider.value)]);
        };
        draw();
      }
    }
  };

  RL.depth.renderActivity = function(activity,id) {
    return paragraphs(activity.situation)+formats[activity.type].render(activity,id);
  };

  RL.depth.bindActivity = function(root,activity) {
    const target=root.querySelector('[data-depth-result]');
    formats[activity.type].bind?.(root,activity,(text,correct)=>{RL.ui.mark(target,correct);target.textContent=text;});
  };

  RL.depth.render = function(entry) {
    const page=RL.depth.pages[entry.id];
    if(!page) return '';
    const cards=page.activities.map((activity,i)=>{
      const id='depth-'+entry.id+'-'+i;
      return '<section class="depth-activity depth-'+activity.type+'" aria-labelledby="'+id+'-title" data-depth-activity="'+i+'">'+
        '<h3 id="'+id+'-title">'+esc(activity.title)+'</h3>'+RL.depth.renderActivity(activity,id)+'</section>';
    }).join('');
    return '<section class="depth" id="vertiefung" tabindex="-1" aria-labelledby="depth-heading"><div class="depth-intro">'+
      '<p class="depth-kicker">Vertiefung</p><h2 id="depth-heading">'+esc(page.title)+'</h2>'+paragraphs(page.explanation)+'</div>'+
      '<aside class="depth-example"><h3>Ein Beispiel</h3>'+paragraphs(page.example)+'</aside><div class="depth-practice">'+cards+'</div></section>';
  };

  RL.depth.bind = function(entry) {
    const page=RL.depth.pages[entry.id];
    if(!page) return;
    document.querySelectorAll('[data-depth-activity]').forEach(root=>{
      RL.depth.bindActivity(root,page.activities[Number(root.dataset.depthActivity)]);
    });
    document.querySelectorAll('[data-page-jump]').forEach(button=>{
      button.onclick=()=>{
        const target=document.getElementById(button.dataset.pageJump);
        target?.focus({preventScroll:true});
        target?.scrollIntoView();
      };
    });
  };
})();
