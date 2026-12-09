(() => {
  const esc = RL.escape;
  const tasks = Object.create(null);

  RL.mainPractice = {
    tasks,
    add(id, heading, explanation, steps, review) {
      tasks[id] = {heading, explanation, steps, review};
    },
    plan(entry) {
      const task = tasks[entry.id];
      if (!task) return '';
      return '<section class="task-method"><h2>'+esc(task.heading)+'</h2><p>'+esc(task.explanation)+'</p><ol>'+
        task.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol></section>';
    },
    review(entry) {
      const task = tasks[entry.id];
      if (!task) return '';
      return '<section class="task-review" id="aufgabe-auswertung" aria-labelledby="aufgabe-auswertung-titel"><h2 id="aufgabe-auswertung-titel">'+
        esc(task.review.title)+'</h2>'+RL.depth.renderActivity(task.review,'haupt-'+entry.id)+'</section>';
    },
    bind(entry) {
      const task = tasks[entry.id];
      if (!task) return;
      RL.depth.bindActivity(document.getElementById('aufgabe-auswertung'),task.review);
    }
  };
})();
