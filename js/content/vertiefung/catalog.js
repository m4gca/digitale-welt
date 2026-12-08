(() => {
  const pages = Object.create(null);
  RL.depth = {
    pages,
    add(id, title, explanation, example, ...activities) {
      if (pages[id]) throw new Error('Doppelte Vertiefung: '+id);
      pages[id] = {title, explanation, example, activities};
    },
    choose: (title, situation, options, correct) => ({type:'choose', title, situation, options, correct}),
    match: (title, situation, options, rows) => ({type:'match', title, situation, options, rows}),
    order: (title, situation, steps, why) => ({type:'order', title, situation, steps, why}),
    numbers: (title, situation, fields, why) => ({type:'numbers', title, situation, fields, why}),
    mark: (title, situation, phrases, why) => ({type:'mark', title, situation, phrases, why}),
    reflect: (title, situation, example) => ({type:'reflect', title, situation, example}),
    experiment: (title, situation, observation) => ({type:'experiment', title, situation, observation}),
    thresholds: (title, situation, cases) => ({type:'thresholds', title, situation, cases})
  };
})();
