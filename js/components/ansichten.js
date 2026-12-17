(()=>{
 const {icon,asset,number,percent}=RL;
 const labels={file:'Belege auswählen',timeline:'Spuren verbinden',chart:'Durchrechnen',score:'Hörprobe',panel:'Einstellungen testen'};
 const btn=(text,action)=>`<button type="button" class="secondary" data-v-action="${action}">${text}</button>`;
 const eq=(set,keys)=>set.size===keys.length&&keys.every(i=>set.has(i));
 const map=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 function listen(pane,s,submit,clear){
   const selected=new Set();
   const notes=(pattern,mode)=>`<div class="roll">${[...pattern].map((n,i)=>{
     const body=`<i style="--pitch:${n==='-'?0:+n}" class="${n==='-'?'rest':''}"></i><b>${i+1}</b>`;
     return mode==='A'?`<span>${body}</span>`:`<button type="button" data-note-b="${i}" aria-pressed="false" aria-label="Schlag ${i+1}, ${n==='-'?'Pause':'Ton '+(+n+1)}">${body}</button>`;
   }).join('')}</div>`;
   pane.innerHTML=['A','B'].map((m,i)=>btn(icon('play')+' Fassung '+m,m)+notes(i?s.second:s.first,m)).join('')+'<p>Höher im Raster bedeutet höher im Klang. Ein Strich ist eine Pause. Wähle die Stellen unten in B.</p>';
   const rolls=[...pane.querySelectorAll('.roll')];
   let ac,timer;
   function stop(){
     clearInterval(timer);ac?.close().catch(()=>{});ac=null;
     rolls.forEach(r=>[...r.children].forEach(c=>c.classList.remove('playing')));
   }
   pane.querySelectorAll('[data-v-action]').forEach((el,j)=>el.onclick=()=>{
     stop();const pattern=j?s.second:s.first;
     const Audio=window.AudioContext||window.webkitAudioContext;
     if(Audio){
       ac=new Audio();ac.resume().catch(()=>{});
       [...pattern].forEach((note,i)=>{
         if(note==='-')return;
         const o=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+i*.31;
         o.type='triangle';o.frequency.value=261.63*2**([0,2,4,5,7,9,11,12][+note]/12);
         gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.14,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.30);
         o.connect(gain);gain.connect(ac.destination);o.start(t);o.stop(t+.31);
       });
     }
     let i=0;
     const tick=()=>{if(!pane.isConnected||!pane.offsetWidth||i===8){stop();return;}
       [...rolls[j].children].forEach((c,n)=>c.classList.toggle('playing',n===i));i++;};
     timer=setInterval(tick,310);tick();
   });
   selectMany(pane,'[data-note-b]',selected,clear);
   return {check:()=>submit(eq(selected,s.answer),'Vergleiche Schlag für Schlag. Achte auch auf die Stellen ohne Ton.'),stop};
 }
 function selectMany(pane,query,selected,clear){
   pane.querySelectorAll(query).forEach((b,i)=>b.onclick=()=>{
     if(selected.has(i))selected.delete(i);else selected.add(i);
     b.setAttribute('aria-pressed',String(selected.has(i)));clear();
   });
 }
 function file(pane,s,submit,clear){
   const selected=new Set();
   pane.classList.toggle('album',s.items.every(item=>item[2]));
   pane.innerHTML=s.items.map(([label,txt,src])=>`<button type="button" aria-pressed="false" class="source-slip">${src?`<img loading="lazy" decoding="async" src="${asset(src+'.jpg')}" alt="">`:''}<strong>${label}</strong><span>${txt}</span><i>${icon('check')}</i></button>`).join('');
   selectMany(pane,'button',selected,clear);
   return {check:()=>submit(eq(selected,s.keys),selected.size===2?s.hint:'Markiere genau zwei Einträge. '+s.hint)};
 }
 function graph(pane,s,submit,clear){
   pane.innerHTML=`<div class="bars"></div><label>${s.label} <output></output><input type="range" min="${s.min}" max="${s.max}" value="${s.start}"></label><div class="nudge">${btn('− 1','less')}${btn('+ 1','more')}</div>`;
   const slider=pane.querySelector('input'),out=pane.querySelector('output'),bars=pane.querySelector('.bars');
   const refresh=()=>{
     const n=+slider.value;clear();out.textContent=number(n)+s.unit;
     bars.innerHTML=s.rows(n).map(([label,v,max])=>{
       const value=s.money?number(v)+' €':s.suffix?number(v)+s.suffix:max===100?percent(v,max):number(v)+' / '+max+' · '+percent(v,max);
       return `<div><div><span>${label}</span><strong>${value}</strong></div><div class="rail"><i style="width:${v*100/max}%"></i></div></div>`;
     }).join('');
   };
   slider.oninput=refresh;
   pane.querySelector('[data-v-action=less]').onclick=()=>{slider.stepDown();refresh();};
   pane.querySelector('[data-v-action=more]').onclick=()=>{slider.stepUp();refresh();};
   refresh();return {check:()=>submit(s.test(+slider.value),s.hint)};
 }
 function diagram(art,[a,b,c]){
   const svg=(label,d)=>`<svg role="img" aria-label="${label}" viewBox="0 0 360 176">${d}</svg>`;
   const line=(x,y,t)=>`<text x="${x}" y="${y}" fill="#f3f6ff" text-anchor="middle" font-weight="680" font-size="13">${t}</text>`;
   const rect=(x,y,w,h,fill='#435673')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"/>`;
   const mint='#74e6bd',gold='#ffd470',ink='#182343';
   if(art==='route'){

     // Columns separated by a single move. One row above or below the middle aisle.
     return svg('Fahrweg mit Hindernissen',map(15,i=>rect(32+i%5*55,17+Math.floor(i/5)*45,33,33,i===11||i===12?'#c9495c':'#304264'))+
       `<path d="${b?'M48 124H268':a?'M48 124V79H268V124':'M48 124H158V79H268V124'}${c?'H323H268':''}" fill="none" stroke="${mint}" stroke-width="5" stroke-dasharray="7 4"/><circle cx="48" cy="124" r="10" fill="white"/><circle cx="268" cy="124" r="11" fill="${gold}"/>`+line(180,164,(b?4:6)+(c?2:0)+' Schritte'+(c?' · über Regal':'')));
   }
   if(art==='door'){
     const gap=a&&b?55:0;
     return svg('Schiebetür mit Lichtgitter',rect(82,12,196,126)+rect(92,23,176,115,ink)+rect(93-gap,24,85,110,'#82bce0')+rect(182+gap,24,85,110,'#82bce0')+rect(153,101,54,34,gold)+rect(63,97,234,3,c?'#66748b':'#f05367')+line(180,162,(gap?'Tür offen':'Tür geschlossen')+' · '+(c?'Gitter aus':'Gitter aktiv')));
   }
   if(art==='grip'){
     const x=b?(c?137:125):93;
     return svg('Greifer und Dose',rect(170,0,20,28)+rect(72,21,216,20)+rect(x-25,37,18,79)+rect(360-x+7,37,18,79)+rect(x-7,71,7,45,a?mint:'#adb4cd')+rect(360-x,71,7,45,a?mint:'#adb4cd')+rect(c&&b?137:125,b&&a?51:78,c&&b?86:110,69,gold)+line(180,164,!b?'Offen':c?'Dose eingedrückt':!a?'Dose rutscht':'Hält'));
   }
   if(art==='share')return `<div class="directory"><b>Gastansicht</b>${(c?['Flyer.pdf','Kontakte.csv','Entwurf.svg']:a?['Flyer.pdf']:['Keine Datei']).map(n=>`<div>${icon('book')} ${n}<small>${!a&&!c?'':b?'Bearbeiten':'Lesen'}</small></div>`).join('')}</div>`;
   if(art==='consent')return `<div class="consent-model"><b>Werbung personalisieren?</b><p>${c?'☑':'□'} Interessen verwenden</p><div><span>Erlauben</span><span class="${b?'':'muted'}">${a?'Ablehnen':'Mehr …'}</span></div></div>`;
   const tags={align:'turm0',poster:'bahn2',market:'rad2',sign:a?'zug1':'zug0',mask:'zug0',focus:'turm0',rad0:'rad0'};
   const photo=tags[art]||art+((a?1:0)+(b?2:0));
   const src=asset(photo+'.jpg');
   const img=`<img loading="lazy" decoding="async" src="${src}" alt="${({rad:'Fahrrad',zug:'Zug am Berg',bahn:'Seilbahn',turm:'Leuchtturm'})[photo.slice(0,-1)]}">`;
   let inside='',cls='',style='';
   switch(art){
     case 'align':
       inside=`<div class="registration" style="transform:translateX(${b?0:7}%) scale(${a?1:1.2})">${img}</div><b>Tor ${c?'8 statt 3':'3'}</b>`;break;
     case 'rad0': inside=`<b>${a?'██████':'Mia Nord'}</b><small>${b?'Ort entfernt':'GPS · Schulhof West'}</small>`;cls=c?'crop':'';break;
     case 'focus': style=`filter:blur(${!a?24:b?0:4}px)`;if(!c)inside='<canvas class="grain" width="300" height="180"></canvas>';break;
     case 'market':inside=`<b>Hofflohmarkt</b><small>${a?'12.':'21.'} Mai · Hof ${b?3:2} · ${c?34:28} Stände</small>`;break;
     case 'sign':inside=`<b>Linie ${b?7:1}</b>${c?'<small>STUDIO</small>':''}`;break;
     case 'mask':inside=[a,b,c].map((on,i)=>on?`<div class="recolor mask-${i}">${img}</div>`:'').join('');break;
     case 'poster':cls='poster '+(c?'upright ':'')+(a?'':'inset');inside=`<b style="left:${b?13:0}%">BERGBAHN</b>`;break;
     default:cls=c?art==='turm'?'square':'crop':'';if(art==='turm')inside='<b>WESTWIND</b>';
   }
   return `<div class="mock-photo ${cls}"><div style="${style}">${img}</div>${inside}</div>`;
 }
 function panel(pane,s,submit,clear){
   const state=['align','focus','consent','door','market','share','grip','route','sign'].includes(s.art)?[0,0,1]:[0,0,0];
   pane.innerHTML=`<div class="panel-visual"></div><div class="switches">${s.levers.map((t,i)=>`<button type="button" aria-pressed="${!!state[i]}">${t}</button>`).join('')}</div>`;
   const draw=()=>{
     const visual=pane.querySelector('.panel-visual');visual.innerHTML=diagram(s.art,state);
     const grain=visual.querySelector('canvas');
     if(grain){
       const ctx=grain.getContext('2d'),d=ctx.createImageData(300,180),r=RL.rng(9);
       for(let i=0;i<d.data.length;i++)d.data[i]=i%4===3?255:r()*255;
       ctx.putImageData(d,0,0);
     }
   };
   pane.querySelectorAll('.switches button').forEach((b,i)=>b.onclick=()=>{
     state[i]=1-state[i];b.setAttribute('aria-pressed',String(!!state[i]));clear();draw();
   });
   draw();return {check:()=>submit(state.every((n,i)=>n===s.check[i]),s.hint)};
 }
 const types={file,timeline:file,score:listen,panel,chart:graph};
 RL.investigate=(root,id)=>{
   const s=RL.investigations[id];let run;
   root.className='investigation v-'+s.kind;
   root.innerHTML=`<div class="v-brief"><div class="v-label">${icon({panel:'cursor',file:'search',score:'headphones',chart:'grid',timeline:'book'}[s.kind])} ${labels[s.kind]}</div><h3>${s.title}</h3><p>${s.goal}</p>${s.items?'<small>Zwei Einträge auswählen.</small>':''}</div><div class="v-pane"></div><div class="v-controls"><button type="button" data-check-visual>Prüfen</button>${btn(icon('rewind')+' Zurücksetzen','reset')}</div><div class="v-response" role="status"></div>`;
   const pane=root.querySelector('.v-pane'),msg=root.querySelector('.v-response');
   const clear=()=>{msg.textContent='';RL.ui.mark(msg);};
   function submit(pass,hint){
     RL.ui.mark(msg,pass);msg.textContent=pass?'Richtig. '+s.why:'Noch nicht ganz. '+hint;
     if(pass)RL.celebrate(msg);
   }
   function start(){run?.stop?.();clear();run=types[s.kind](pane,s,submit,clear);}
   start();root.querySelector('[data-check-visual]').onclick=()=>run.check();root.querySelector('[data-v-action=reset]').onclick=start;
   return ()=>run.stop?.();
 };
})();
