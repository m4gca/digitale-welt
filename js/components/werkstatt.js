(() => {
  const {escape: esc} = RL;
  const paragraphs = text => text.split('\n\n').map(part=>'<p>'+esc(part)+'</p>').join('');
  const reveal = (title, text) => '<details><summary>'+esc(title)+'</summary>'+paragraphs(text)+'</details>';

  function table({caption, heads, rows}) {
    const grid = '<div class="table-wrap workshop-table" tabindex="0" role="region" aria-label="'+esc(caption)+'"><table><caption>'+esc(caption)+'</caption>'+
      '<thead><tr>'+heads.map(value=>'<th scope="col">'+esc(value)+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(row=>'<tr>'+row.map((value,i)=>i===0?'<th scope="row">'+esc(value)+'</th>':'<td>'+esc(value)+'</td>').join('')+'</tr>').join('')+
      '</tbody></table></div>';
    const records = '<div class="workshop-records"><p><strong>'+esc(caption)+'</strong></p><ul>'+
      rows.map(([heading,...values])=>'<li><strong>'+esc(heading)+'</strong><dl>'+
        values.map((value,i)=>'<div><dt>'+esc(heads[i+1])+'</dt><dd>'+esc(value)+'</dd></div>').join('')+
        '</dl></li>').join('')+'</ul></div>';
    return grid+records;
  }

  function flow({caption, steps}) {
    return '<figure class="workshop-flow"><figcaption>'+esc(caption)+'</figcaption><ol>'+
      steps.map(([title,text])=>'<li><strong>'+esc(title)+'</strong><span>'+esc(text)+'</span></li>').join('')+'</ol></figure>';
  }

  function documentView(doc) {
    return '<details class="workshop-document"'+(doc.open?' open':'')+'><summary>'+esc(doc.title)+'</summary>'+
      (doc.text?paragraphs(doc.text):'')+(doc.table?table(doc.table):'')+(doc.flow?flow(doc.flow):'')+'</details>';
  }

  function options(question, key) {
    return '<fieldset class="workshop-question"><legend>'+esc(question.prompt)+'</legend>'+
      question.options.map(([label],i)=>'<label class="tick"><input type="radio" name="'+key+'" value="'+i+'"><span>'+esc(label)+'</span></label>').join('')+
      '<p class="feedback" data-workshop-feedback></p></fieldset>';
  }

  function picture(image) {
    const file = image.file.endsWith('.jpg') ? image.file.slice(0,-4)+'.webp' : image.file;
    const src = RL.workshopAssets?.[file] || RL.workshopAssets?.[image.file] || 'assets/werkstatt/'+file;
    const source = ' src="'+esc(src)+'" width="'+image.width+'" height="'+image.height+'" loading="lazy"';
    const crops = image.crops?.map(({label,alt},index)=>'<figure class="workshop-crop"><img'+source+' data-crop="'+index+'" alt="'+esc(alt)+'"><figcaption>'+esc(label)+'</figcaption></figure>').join('');
    return '<div class="workshop-visual"><figure class="workshop-photo"><img'+source+' alt="'+esc(image.alt)+'">'+
      '<figcaption>'+esc(image.caption)+' <span>KI-erzeugtes Lehrbild.</span></figcaption></figure>'+
      (crops?'<details class="workshop-crops"><summary>Zwei Ausschnitte vergleichen</summary><div>'+crops+'</div></details>':'')+'</div>';
  }

  RL.workshop = {
    has(id) { return Object.hasOwn(RL.workshopCases,id); },
    render(entry) {
      const current = RL.workshopCases[entry.id];
      const checkpoint = RL.workshopCheckpoints[entry.id];
      const extra = checkpoint ? '<aside class="counter-case" aria-labelledby="counter-heading"><h2 id="counter-heading">Was ändert sich jetzt?</h2>'+
        paragraphs(checkpoint[0])+reveal('Begründung vergleichen',checkpoint[1])+'</aside>' : '';
      if (!current) return extra;
      return '<section class="workshop" id="werkstatt" tabindex="-1" aria-labelledby="workshop-heading"><header class="workshop-head">'+
        '<p class="depth-kicker">Praxisfall</p><h2 id="workshop-heading">'+esc(current.title)+'</h2>'+paragraphs(current.briefing)+'</header><div class="workshop-material">'+
        (current.image?picture(current.image):'')+
        '<section class="workshop-docs"><h3>Unterlagen</h3>'+current.documents.map(documentView).join('')+'</section></div>'+
        '<section class="workshop-choices"><h3>'+esc(current.decisionsTitle||'Entscheidungen für den Fall')+'</h3>'+
        current.questions.map((question,i)=>options(question,'workshop-'+entry.id+'-'+i)).join('')+
        '<button type="button" class="primary" data-workshop-check>Entscheidungen abgleichen</button><p class="feedback" data-workshop-summary role="status"></p></section>'+
        '<section class="workshop-conclusion"><h3>'+esc(current.finishTitle)+'</h3>'+paragraphs(current.finish)+
        reveal('Mögliche Lösung ansehen',current.solution)+'</section></section>'+extra;
    },
    bind(entry) {
      const current = RL.workshopCases[entry.id];
      if (!current) return;
      const root=document.getElementById('werkstatt');
      const fields=[...root.querySelectorAll('fieldset')];
      const status=root.querySelector('[data-workshop-summary]');
      root.querySelector('[data-workshop-check]').onclick=()=>{
        let matched=0, unanswered=0;
        fields.forEach((field,i)=>{
          const chosen=field.querySelector('input:checked');
          const response=field.querySelector('[data-workshop-feedback]');
          if(!chosen) {
            RL.ui.mark(response);
            unanswered++;
            response.textContent='Wähle zu diesem Punkt eine Antwort.';
            return;
          }
          const index=Number(chosen.value);
          const question=current.questions[i];
          RL.ui.mark(response,index===question.correct);
          if(index===question.correct) matched++;
          response.textContent=question.options[index][1];
        });
        RL.ui.mark(status,matched+unanswered<fields.length?false:unanswered?null:true);
        status.textContent=matched+' von '+fields.length+' Entscheidungen passen zu den Unterlagen.'+
          (unanswered?' '+unanswered+' noch offen.':'');
      };
      fields.forEach(field=>field.onchange=()=>{
        field.querySelector('[data-workshop-feedback]').textContent='';
        status.textContent='';
      });
    }
  };
})();
