RL.ui = {
  // A missing choice is neutral. Avoid inferring correctness from translated text.
  mark(node, correct) {
    if (typeof correct === 'boolean') node.dataset.result = correct ? 'right' : 'wrong';
    else delete node.dataset.result;
  },
  get: id => document.getElementById(id),
  buttons: (entries, style='') => '<div class="actions">'+entries.map(([id,label],i)=>'<button type="button" class="'+(style || (i===0?'primary':'secondary'))+'" id="'+id+'">'+label+'</button>').join('')+'</div>',
  status: () => '<p id="activity-status" class="feedback" role="status"></p>',
  saveButton: () => '<button class="save secondary" type="button" data-note>In den Werkzeugkasten legen</button>',
  select: (id, label, options) => '<label for="'+id+'">'+label+'</label><select id="'+id+'"><option value="">Bitte wählen</option>'+options.map(([key,value])=>'<option value="'+key+'">'+value+'</option>').join('')+'</select>'
};
