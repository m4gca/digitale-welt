(() => {
  const less=matchMedia('(prefers-reduced-motion: reduce)');
  RL.gentle=()=>less.matches?'instant':'smooth';
  let observer;
  RL.motion=root=>{
    observer?.disconnect();
    if(less.matches||!('IntersectionObserver' in window))return;
    observer=new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach(({target},i)=>{
        observer.unobserve(target);
        if(less.matches||!target.animate)return;
        target.animate([{opacity:.48,translate:'0 13px'},{opacity:1,translate:'0 0'}],{duration:320,delay:Math.min(i,3)*42,easing:'cubic-bezier(.15,.65,.25,1)',fill:'backwards'});
      });
    },{rootMargin:'0px 0px 36px'});
    root.querySelectorAll('.lab-card,.chapter-tile,.topic-rows li,.review-list>section,.depth-activity,.reading-card,.mini-preview,.workshop-document,.award').forEach(el=>observer.observe(el));
  };
  RL.celebrate=anchor=>{
    if(!anchor||less.matches||!anchor.animate)return;
    const rect=anchor.getBoundingClientRect();
    if(rect.top>innerHeight||rect.bottom<0)return;
    const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
    anchor.animate([{scale:1},{scale:1.04},{scale:1}],{duration:310});
    for(let i=0;i<12;i++){
      const dot=document.createElement('i'),a=i*Math.PI/6;
      dot.setAttribute('aria-hidden','true');
      dot.className='sprinkle';
      dot.style.cssText='left:'+x+'px;top:'+y+'px;background:'+['#4251db','#fa7149','#f2b52f','#148b6c'][i%4];
      document.body.append(dot);
      const dx=Math.cos(a)*(45+i*3),dy=Math.sin(a)*44-25;
      const flight=dot.animate([{transform:'scale(.1)'},{opacity:1,offset:.55},{transform:'translate('+dx+'px,'+dy+'px) rotate(220deg)',opacity:0}],{duration:520+i*8,easing:'ease-out'});
      flight.onfinish=flight.oncancel=()=>dot.remove();
    }
  };
  document.addEventListener('input',e=>{
    if(e.target.type==='range'&&!less.matches){
      const label=e.target.closest('label')?.querySelector('output');
      if(label?.animate)label.animate([{scale:1.12},{scale:1}],{duration:195});
    }
  });
})();
