RL.ui = {
  get: id => document.getElementById(id),
  buttons: (entries, style='') => '<div class="actions">'+entries.map(([id,label],i)=>'<button type="button" class="'+(style || (i===0?'primary':'secondary'))+'" id="'+id+'">'+label+'</button>').join('')+'</div>',
  status: () => '<p id="activity-status" class="feedback" role="status"></p>',
  saveButton: (title, text) => '<button class="save secondary" type="button" data-note-title="'+RL.escape(title)+'" data-note="'+RL.escape(text)+'">In den Werkzeugkasten legen</button>',
  select: (id, label, options) => '<label for="'+id+'">'+label+'</label><select id="'+id+'"><option value="">Bitte wählen</option>'+options.map(([key,value])=>'<option value="'+key+'">'+value+'</option>').join('')+'</select>'
};
