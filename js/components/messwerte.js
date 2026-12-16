(() => {
  // A deliberately changed assumption, with the original answer left intact.
  const fmt=n=>n.toLocaleString('de-DE',{maximumFractionDigits:1});
  const examples={
    fehlerquote:['Defekte unter 200 Teilen',1,80,4,1,n=>[
      ['Richtige Antworten insgesamt',100-n/2,100,'%'],['Erkannte Defekte',0,100,'%']
    ],'Wie gut wirkt dasselbe Programm, wenn die Fehler häufiger werden?'],
    bildpruefung:['Druckbreite in Zoll',3,20,6,1,n=>[
      ['Pixel pro Zoll',1800/n,600,''],['Breite auf Papier',n*2.54,51,'cm']
    ],'Die Datei behält ihre 1.800 Pixel. Verdopple die Breite und beobachte die Auflösung.'],
    rauschen:['Verkleinerungsfaktor pro Seite',1,16,8,1,n=>[
      ['Positionen pro Seite',Math.ceil(512/n),512,''],['Positionen im Raster',Math.ceil(512/n)**2,512**2,'']
    ],'Ein angebrochener Rasterplatz zählt hier mit. Vergleiche Faktor 4 und 8.'],
    maske:['Anteil der neuen Farbe',0,100,50,5,n=>[
      ['Original',100-n,100,'%'],['Bearbeitung',n,100,'%']
    ],'Bei 50 % mischt ein Randpixel gleich viel aus beiden Ebenen. Beobachte die Naht.'],
    tonfreigabe:['Verstärkung in Prozent',50,200,125,5,n=>[
      ['Spitze vor der Begrenzung',.8*n,160,'%'],['Spitze in der Datei',Math.min(100,.8*n),160,'%']
    ],'Das Ausgangssignal hat 80 % Spitzenpegel. Ab wann verschwindet der Unterschied im Export?'],
    zahl:['Anzahl der Eingeladenen',15,120,60,5,n=>[
      ['Ja unter 15 Antworten',80,100,'%'],['Ja unter allen Eingeladenen',1200/n,100,'%']
    ],'Zwölf Personen sagen Ja. Welche Quote ändert sich, wenn du mehr Menschen einlädst und keine neue Antwort bekommst?'],
    chat:['Treffer unter 10 Versuchen',0,10,5,1,n=>[
      ['Pluspunkte',2*n,20,''],['Abgezogene Punkte',10-n,20,'']
    ],'Ein Treffer zählt doppelt, ein Fehler kostet einen Punkt. Wann lohnt sich Raten im Vergleich zu null Punkten?'],
    abo:['Monate insgesamt',1,24,4,1,n=>[
      ['Mit Gratismonat',6*(n-1),144,'€'],['Alternative für 5 € ab Start',5*n,144,'€']
    ],'Ab welchem Monat ist der günstigere Monatspreis wichtiger als der Gratisstart?'],
    abmelden:['Abbruch pro Rückfrage',0,60,20,5,n=>[
      ['Nach einer Rückfrage',1000*(1-n/100),1000,''],['Nach drei Rückfragen',Math.round(1000*(1-n/100)**3),1000,'']
    ],'Start mit 1.000 Personen. Die Abbruchquote bleibt pro Schritt gleich. Die erwarteten Personenzahlen sind gerundet.'],
    zahlen:['Besuche auf Seite B',100,600,400,20,n=>[
      ['A · 20 von 100',20,60,'%'],['B · 60 Klicks',6000/n,60,'%']
    ],'Halte die Klickzahlen fest. Bei wie vielen Besuchen liegt B genau gleichauf mit A?'],
    roboter:['Kosten pro schwierigem Feld',1,8,3,1,n=>[
      ['A · vier einfache, zwei schwierige',4+2*n,20,'Punkte'],['B · acht einfache',8,20,'Punkte']
    ],'Was passiert, wenn der Roboter auf beiden Böden gleich gut fährt?'],
    sensor:['Kamerabilder pro Sekunde',5,60,10,5,n=>[
      ['Abstand der Aufnahmen',1000/n,200,'ms'],['Dauer des Blitzes',30,200,'ms']
    ],'Vereinfacht als Momentaufnahmen. Wann ist die Zeit zwischen zwei Bildern kürzer als der Blitz?'],
    aufgaben:['Kontrollen in der sicheren Gruppe',0,95,5,5,n=>[
      ['Kontrolliert von 100 Fällen',n+5,100,''],['Ungeprüft',95-n,100,'']
    ],'Alle fünf unsicheren Fälle werden geprüft. Wie groß muss deine Stichprobe sein, damit höchstens die Hälfte ungeprüft bleibt?']
  };
  RL.numbers=(id,root)=>{
    if(!examples[id])return;
    const [label,min,max,start,step,series,question]=examples[id];
    const box=document.createElement('div');box.className='measure';box.hidden=true;
    box.innerHTML=`<h3>Was ändert sich?</h3><p>${question}</p>
      <label>${label} <output></output><input type="range" min="${min}" max="${max}" value="${start}" step="${step}"></label>
      <div class="measure-values" aria-live="polite"></div><button class="secondary">Ausgangswert</button>`;
    const slider=box.querySelector('input'),out=box.querySelector('.measure-values');
    if(id==='maske')box.querySelector('label').insertAdjacentHTML('afterend','<div class="swatch" aria-hidden="true"><i></i></div>');
    function draw(){
      const n=+slider.value;
      box.querySelector('output').textContent=fmt(n);
      box.style.setProperty('--mix',n/100);
      series(n).forEach(([title,value,top,unit],i)=>{
        if(!out.children[i])out.insertAdjacentHTML('beforeend',`<div>${title} <b></b><div class="meter"><i></i></div></div>`);
        const row=out.children[i];
        row.querySelector('b').textContent=fmt(value)+(unit?' '+unit:'');
        row.querySelector('i').style.width=(100*value/top)+'%';
      });
    }
    slider.oninput=draw;box.querySelector('button').onclick=()=>{slider.value=start;draw();};
    draw();root.querySelector('.tech-why').after(box);
  };
})();
