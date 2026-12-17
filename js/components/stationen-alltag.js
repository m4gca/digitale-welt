(() => {
  const {games,options,choose}=RL.station;
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const pct=(n,total)=>(100*n/total).toLocaleString('de-DE',{maximumFractionDigits:1})+' %';
  games.ki={
    missions:[
      ['Schütze alle echten Mails. Sortiere dabei so viel Spam wie möglich aus.','Bei einer Grenze über 70 bleibt die Bewerbung sichtbar. Drei von fünf Spam-Mails werden aussortiert. Dafür rutschen zwei Spam-Mails durch.'],
      ['Jetzt muss jede Spam-Mail in den Filter. Verliere dabei möglichst wenige echte Mails.','Bis einschließlich 35 erwischst du auch das falsche Paket. Zwei echte Mails landen ebenfalls im Filter. Das Modell hat sich dabei nicht verändert.'],
      ['Dein Team erlaubt einen Fehlalarm. Fange damit vier von fünf Spam-Mails ab.','Vier Treffer und ein Fehlalarm ergeben fünf markierte Mails. Vier von fünf Markierungen stimmen. Das nennt man Präzision.']
    ],
    explain:'Ein Modell vergibt hier erfundene Punktwerte. Ein separater Vergleich entscheidet, ab welcher Punktzahl eine Mail im Filter landet. Für den Test kennen wir die richtige Einordnung jeder Mail. Im echten Posteingang müsste sie erst jemand prüfen.',
    mount({board,controls,round,dirty,$}){
      const mail=[['Klassenliste',10,0],['Training',25,0],['Paket-Trick',35,1],['Rechnung',45,0],['Fake-Gewinn',55,1],['Bewerbung',70,0],['Kettenbrief',75,1],['Fake-Shop',85,1],['Spam-Link',95,1]];
      board.innerHTML='<div class="st-mail">'+mail.map(([name,score,type])=>`<div><b>${name}</b><span>${type?'Spam':'Echt'} · ${score}</span><small></small></div>`).join('')+'</div>';
      controls.innerHTML='<label>Filtern ab <output></output><input type="range" min="0" max="100" step="5" value="60"></label><p class="st-result"></p>';
      let good,bad;
      const draw=()=>{
        dirty();good=bad=0;const limit=+$('input').value;$('output').textContent=limit+' Punkten';
        mail.forEach(([,score,type],i)=>{
          const flag=score>=limit,tile=$('.st-mail').children[i];
          if(flag)type?good++:bad++;
          tile.className=+flag!==type?'mistake':flag?'caught':'';
          tile.lastElementChild.textContent=flag?(type?'✓ Gefiltert':'! Fehlalarm'):(type?'! Verpasst':'✓ Postfach');
        });
        $('.st-result').textContent=good+' von 5 erkannt · '+bad+' von 4 echten Mails blockiert';
      };
      controls.oninput=draw;draw();
      return {check:()=>bad>[0,2,1][round]?'Die Grenze liegt zu niedrig. Welche echte Mail wurde gerade noch aussortiert?':good<[3,5,4][round]?'Senke die Grenze bis zur nächsten übersehenen Spam-Mail. Beobachte, ob dabei eine echte Mail mitrutscht.':''};
    }
  };
  games['ki-nutzen']={
    missions:[
      ['Lass den Chat einen Treffpunkt formulieren. Er braucht nur Ort und aktuelle Uhrzeit.','Der alte Termin passte ins Fenster, widersprach aber der Korrektur. Mit zwei passenden Notizen bekommt der Chat eine eindeutige Grundlage.'],
      ['Entwirf eine barrierearme Anfahrt ab der Haltestelle. Wähle nur die drei nötigen Hinweise aus.','Die drei Bausteine verbinden einen Startpunkt mit einem Ziel und dem stufenlosen Zugang. Die Uhrzeit hätte bloß Platz verbraucht.'],
      ['Für die Gruppe fehlen nur die neue Zeit und die Ausrüstung. Bewahre private Details für dich.','Auch ein technisch kleiner Text kann unnötige Angaben enthalten. Prüfe jede Notiz auf ihren Zweck, bevor du sie einem Dienst übergibst.']
    ],
    explain:'Dieses Fenster misst Platz vereinfacht in Wörtern. Sprachmodelle rechnen mit Textstücken, den Tokens. Je nach System werden ältere Nachrichten gekürzt oder zusammengefasst. Hier siehst du genau, welche Notizen der kleine Textgenerator bekommt.',
    mount({board,controls,round,dirty,$}){
      const cards=['Alter Plan um zwölf','Treffpunkt ist Halle B','Korrektur auf halb zwei','Leas private Telefonnummer','Aufzug am Seiteneingang','Station ist Westpark','Hallenschuhe mitbringen'];
      const target=['12','145','26'][round],picked=new Set();
      board.innerHTML=`<div class="st-notes">${cards.map((v,i)=>`<button aria-pressed="false" data-note-id="${i}">${v}</button>`).join('')}</div><div class="st-dialog" aria-live="polite"></div>`;
      controls.innerHTML='<div class="st-space"></div><small>Das Fenster fasst 10 Wörter. Tippe auf die Notizen, die der Chat sehen soll.</small>';
      let used;
      function draw(){
        dirty();
        const lines=cards.filter((_,i)=>picked.has(i));used=lines.reduce((s,t)=>s+t.split(' ').length,0);
        $('.st-space').innerHTML=`<b>${used} / 10 Wörter</b><div class="meter"><i style="width:${Math.min(100,used*10)}%;background:${used>10?'#cc4734':'#374ce7'}"></i></div>`;
        $('.st-dialog').textContent=used>10?'Zu viel Text. Entferne eine Notiz.':!used?'Deine Nachricht erscheint hier.':picked.has(0)&&picked.has(2)?'Ich sehe zwei Uhrzeiten. Welche gilt?':lines.map(l=>['Wir treffen uns um zwölf.','Wir treffen uns an Halle B.','Es geht um halb zwei los.','Ich hänge Leas Nummer an.','Benutzt den Aufzug am Seiteneingang.','Steigt am Westpark aus.','Bringt Hallenschuhe mit.'][cards.indexOf(l)]).join(' ');
      }
      board.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{picked.has(i)?picked.delete(i):picked.add(i);btn.setAttribute('aria-pressed',String(picked.has(i)));draw();});
      draw();
      return {check:()=>picked.has(3)?'Braucht die Gruppe wirklich eine private Telefonnummer?':used>10?'Kürze den Kontext auf höchstens zehn Wörter.':[...picked].sort().join('')===target?'':([...picked].some(i=>!target.includes(i))?'Eine Notiz passt nicht zum Auftrag. Vergleiche die Antwort mit dem, was die Gruppe braucht.':'Es fehlt noch eine Angabe. Lies die Nachricht aus Sicht einer Person, die zum ersten Mal kommt.')};
    }
  };
  games.fakten={
    missions:[
      ['Ein Chat nennt den Termin. Öffne den entscheidenden Beleg und korrigiere die Antwort.','Die Aktualisierung vom Verein ersetzt den Entwurf. Ein Treffer mit vielen passenden Wörtern kann trotzdem veraltet sein.'],
      ['Prüfe, für wen die Zahl gilt. Wähle den Originalbericht und die passende Formulierung.','Die 48 Stimmen stammen aus 60 abgegebenen Antworten. Über die übrigen 140 Eingeladenen wissen wir nichts.'],
      ['Der Chat setzt Anführungszeichen. Finde den besten Beleg und entscheide, was du zitieren darfst.','Eine Zusammenfassung belegt das Thema. Für ein wörtliches Zitat brauchst du den tatsächlichen Wortlaut.']
    ],
    explain:'Bei der Suche nach Belegen kann ein System die ähnlichsten Textstellen zuerst zeigen. Die Reihenfolge unten ist erfunden. Ein hoher Platz garantiert weder Aktualität noch Richtigkeit. Prüfe die Fundstelle, auf die sich der konkrete Satz stützt.',
    mount({board,controls,round:r,dirty,$}){
      const cases=[
        ['Das Finale ist Samstag in Halle A. [1]',[['Entwurf · Februar','Samstag in Halle A ist vorgemerkt.'],['Fanblog · April','Angeblich wurde der Ort geändert.'],['Verein · März','Korrektur zum Februarplan. Finale am Sonntag in Halle A.']],['Samstag, Halle A','Sonntag, Halle A','Sonntag, Halle B'],2,1],
        ['80 % aller 200 Schüler kommen mit dem Rad. [1]',[['Interview','Die meisten Befragten fahren Rad.'],['Daten der Schule','200 eingeladen, 60 Antworten, davon 48 Fahrrad.'],['Chatnachricht','Es wurden wohl fast alle befragt.']],['48 von 60 Antwortenden','160 von 200 Eingeladenen','80 % aller Eingeladenen'],1,0],
        ['Die Trainerin sagte „Wir gewinnen locker.“ [1]',[['Sitzungsprotokoll','Sinngemäß zeigte sich die Trainerin zuversichtlich. Es gibt keine Aufnahme.'],['Kommentar','Das klang nach einem leichten Sieg.'],['Automatische Vorschau','„Wir gewinnen locker“, fasst der Bot das Treffen zusammen.']],['Zitat unverändert lassen','„Leichter Sieg“ zitieren','Zuversicht in eigenen Worten'],0,2]
      ];
      const [claim,docs,answers,d,a]=cases[r];let source=-1,answer=-1;
      board.innerHTML=`<div class="st-bubble"><small>Chatantwort</small><p>${claim}</p></div><b>Suchtreffer</b><div class="st-sources">${options(docs.map(([title],i)=>'['+(i+1)+'] '+title),-1)}</div><p class="st-paper">Öffne eine Fundstelle.</p>`;
      controls.innerHTML='<b>Deine Fassung</b><div class="st-options">'+options(answers,-1)+'</div>';
      choose($('.st-sources'),i=>{dirty();source=i;$('.st-paper').textContent=docs[i][1];});
      choose($('.st-options'),i=>{dirty();answer=i;});
      return {check:()=>source!==d?['Welcher Veranstalter hat die Änderung ausdrücklich bestätigt?','Wer nennt die tatsächliche Zahl der Antworten?','Welche Quelle war bei der Besprechung dabei?'][r]:answer!==a?['Prüfe Tag und Ort getrennt.','Wer ist mit den 100 Prozent gemeint?','„Sinngemäß“ bedeutet, dass der Wortlaut offenbleibt.'][r]:''};
    }
  };
  games.online={
    missions:[
      ['Der Shop zählt jeden Klick auf „Testen“. Wähle die passende Zielgröße und die beste Variante pro 100 Besuche.','A gewinnt nach Klickrate. In B klicken insgesamt mehr Personen, aber dort gab es doppelt so viele Besuche.'],
      ['Der Anbieter zählt jetzt nur Abschlüsse, die bestehen bleiben. Zieh Rücknahmen ab und finde den höchsten Anteil pro 100 Besuche.','C bringt 29 bleibende Abschlüsse pro 100 Besuche. Eine andere Zielgröße kehrt die Reihenfolge um.'],
      ['Jetzt soll die Software den Anteil der Rücknahmen unter allen Klicks möglichst klein halten. Welche Kasse erfüllt das am besten?','Nur zwei der 31 Klicks in C werden zurückgenommen. Das sind rund 6,5 %. Für die Frage nach Verständnis bräuchtest du zusätzlich Antworten der Nutzer.']
    ],
    explain:'Bei einem A/B-Test sehen zufällig zugeteilte Gruppen verschiedene Oberflächen. Hier vergleichst du drei erfundene Varianten. Ein Algorithmus kann eine Kennzahl maximieren, auch wenn dabei die falsche Sache belohnt wird. Kleine Stichproben können zudem täuschen.',
    mount({board,controls,dirty,round,$}){
      const rows=[[100,42,21],[200,72,18],[100,31,2]];
      let metric=-1,winner=-1;
      board.innerHTML=`<small>Besuche · Klicks · Rücknahmen</small><div class="st-shop">${rows.map(([n,c,b],i)=>`<button aria-pressed="false" data-opt="${i}"><strong>${'ABC'[i]}</strong><span>${['Preis im Kleingedruckten','Preis beim Startknopf','Preis und Laufzeit direkt sichtbar'][i]}<small>${n} · ${c} · ${b}</small></span><b></b><i></i></button>`).join('')}</div><small>Tippe auf die Variante, die gewinnt.</small>`;
      controls.innerHTML='<div class="st-options">'+options(['Klicks je Besuch','Bleibende Abschlüsse je Besuch','Rücknahmen je Klick'],-1)+'</div>';
      choose($('.st-shop'),v=>{winner=v;dirty();});
      choose($('.st-options'),v=>{
        dirty();metric=v;
        rows.forEach(([n,c,b],i)=>{
          const node=$('.st-shop').children[i], [a,total]=[[c,n],[c-b,n],[b,c]][v];
          node.querySelector('b').textContent=pct(a,total);
          node.querySelector('i').style.width=100*a/total+'%';
        });
      });
      return {check:()=>metric!==round?'Prüfe zuerst die Rechenregel. Ist der Bezugspunkt ein Besuch oder ein Klick?':winner!==[0,2,2][round]?(round===2?'Hier gewinnt der kleinste Anteil.':'Vergleiche die Anteile, nicht die absoluten Zahlen.'):''};
    }
  };
  games.technik={
    missions:[
      ['Das Licht im Proberaum soll ab 60 Punkten einschalten. Lass nur das längere Lichtsignal durch. Glätte die Messung.','Der Median von 10, 100 und 10 ist 10. Der Mittelwert liegt bei 40. Beide bleiben unter 60, obwohl der Rohwert die Grenze sprengt.'],
      ['Für eine zweite Lampe liegt die Grenze bei 30. Unterdrücke den Blitz und erfasse das echte Signal ab Messung 6.','Beim Mittelwert hebt der Blitz seine Nachbarn auf 40. Der Median ignoriert die einzelne Spitze und erkennt das längere Signal.'],
      ['Ein Fotostand soll auf genau den kurzen Blitz bei Messung 3 reagieren. Lass das längere, schwächere Licht weg.','Diesmal ist der Ausreißer das gesuchte Ereignis. Ein zu glatter Verlauf würde genau die Information entfernen, die du brauchst.']
    ],
    explain:'Hier wertest du eine fertige Aufnahme aus. Mittelwert und Median verwenden den Punkt davor und danach. An den Rändern wird der äußere Wert verdoppelt. Bei einer Live-Messung musst du auf den nächsten Wert warten oder frühere Werte nutzen.',
    mount({board,controls,round:r,dirty,$}){
      const data=[10,10,100,10,10,70,70,70,10,10];let mode=0,hits=[];
      board.innerHTML='<div class="st-trace"></div><small>Grau · Messung &nbsp; Blau · Auswertung &nbsp; Gestrichelt · Grenze</small><div class="st-lights"></div><p class="st-summary"></p>';
      controls.innerHTML=`<div class="st-options">${options(['Rohwerte','Mittelwert','Median'])}</div><label>Grenze <output></output><input type="range" min="20" max="100" step="10" value="${r===1?30:60}"></label>`;
      function draw(){
        dirty();const limit=+$('input').value;$('output').textContent=limit;
        const line=data.map((n,i)=>{
          const a=[data[i-1]??n,n,data[i+1]??n];
          return [n,a.reduce((x,y)=>x+y)/3,a.sort((x,y)=>x-y)[1]][mode];
        });
        const points=arr=>arr.map((v,i)=>(21+36*i)+','+(133-v)).join(' ');
        $('.st-trace').innerHTML=`<svg viewBox="0 0 366 164" aria-label="Messreihe" role="img"><path d="M21 133H345M21 33V133" stroke="#a9b5c8" fill="none"/>
          <path stroke="#b14817" stroke-dasharray="6 4" d="M21 ${133-limit}H345"/>
          <polyline points="${points(data)}" stroke="#a5adc1" fill="none" stroke-width="5"/><polyline points="${points(line)}" stroke="#374ce7" stroke-width="3" fill="none"/>
          ${line.map((v,i)=>`<circle cx="${21+36*i}" cy="${133-v}" r="5" fill="#374ce7"/><text text-anchor="middle" x="${21+36*i}" y="${119-v}" font-size="12">${v.toLocaleString('de-DE',{maximumFractionDigits:1})}</text>`).join('')}</svg>`;
        hits=line.flatMap((v,i)=>v>=limit?[i+1]:[]);
        $('.st-lights').innerHTML=many(10,i=>`<i class="${hits.includes(i+1)?'on':''}">${i+1}</i>`);
        $('.st-summary').textContent='Licht an bei Messung '+(hits.join(', ')||'–');
      }
      choose($('.st-options'),i=>{mode=i;draw();});controls.oninput=draw;draw();
      return {check:()=>r<2&&+$('input').value!==[60,30][r]?'Stelle die im Auftrag genannte Grenze wieder ein.':r===2?(hits.join()==='3'?'':'Der kurze Blitz erreicht 100, das Dauerlicht nur 70. Prüfe Grenze und Filter.'):(r===0?hits.length>0&&hits.every(i=>i>=6&&i<=8):hits.join()==='6,7,8')?'':'Der Blitz darf keine der Lampen 1 bis 5 aktivieren. Vergleiche die Filter.'};
    }
  };
  games.arbeit={
    missions:[
      ['Auf dem Lieferschein stehen 8 Kartons. Ergänze den fehlenden Bildpunkt im Scan.','Ein Fleck oder ein Loch kann aus einer Ziffer eine andere machen. Ein Blick auf das Original hilft mehr als blindes Vertrauen in den Vorschlag.'],
      ['Auf dem Papier steht 0. Öffne die Mitte der 8 mit einem Klick.','Die 8 war ein perfekter Treffer für das fehlerhafte Bild. Trotzdem war die Zahl für die Bestellung falsch. Musterähnlichkeit ersetzt keine Kontrolle.'],
      ['Die Werkstatt hat 3 Teile bestellt. Im Scan sind zwei Punkte vertauscht. Korrigiere beide.','Der Mustervergleich zählt abweichende Bildpunkte. Bei gleicher Entfernung brauchst du Kontext. Reale Texterkennung nutzt oft Modelle, die viele Schreibweisen gelernt haben.']
    ],
    explain:'Das kleine Lesegerät kennt nur fünf Schablonen aus je 15 Bildpunkten. Für jede davon zählt es die Unterschiede zum Scan. Diese einfache Methode kommt ohne Training aus und versagt bereits bei verschobenen Zeichen.',
    mount({board,controls,dirty,round:r,$}){
      const digits={0:'111101101101111',3:'111001111001111',5:'111100111001111',8:'111101111101111',9:'111101111001111'};
      const target=[8,0,3][r],bits=digits[[9,8,5][r]].split('').map(Number);
      board.innerHTML=`<div class="st-scan"><div><b>Scan</b><div class="st-pixels">${many(15,i=>`<button aria-label="Zeile ${1+Math.floor(i/3)}, Spalte ${i%3+1}"></button>`)}</div></div><div><b>Abweichungen</b><div class="st-matches"></div></div></div><div class="st-readout"></div>`;
      controls.innerHTML='<small>Tippe auf einen Bildpunkt, um ihn umzuschalten. Die Zahlen rechts zeigen die Anzahl der Unterschiede.</small>';
      function draw(){
        dirty();
        [...$('.st-pixels').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(!!bits[i])));
        const scores=Object.entries(digits).map(([k,v])=>[k,bits.filter((b,i)=>+v[i]!==b).length]);
        const min=Math.min(...scores.map(s=>s[1]));
        $('.st-matches').innerHTML=scores.map(([k,n])=>`<div class="${n===min?'best':''}"><span>${k}</span><b>${n} Fehler</b></div>`).join('');
        $('.st-readout').textContent='Vorschlag · '+scores.filter(s=>s[1]===min).map(s=>s[0]).join(' oder ');
      }
      board.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{bits[i]^=1;draw();});draw();
      return {check:()=>digits[target]===bits.join('')?'':['Schau auf die untere linke Seite der Ziffer.','Die 0 ist innen leer. Was steht in der Mitte?','Prüfe die zweite Zeile. Wo hat eine 3 ihren senkrechten Strich?'][r]};
    }
  };
  const rooms=[
    [14,29,'Bildschirm','Im Titelbild hat die Bild-KI einen Berg ergänzt. Wo kannst du das Original deckungsgleich mit dem Entwurf vergleichen?',['Beide Ebenen abwechselnd zeigen','Den Entwurf schärfen'],0,'Bei gleicher Größe deckt ein Ebenenwechsel Verschiebungen auf. Schärfen verstärkt nur die sichtbaren Kanten.'],
    [87,53,'Kamera','Die Probe klingt übersteuert, obwohl die Regler am DJ-Pult im grünen Bereich bleiben. Wo prüfst du den Eingangspegel der Videoaufnahme?',['Fertiges Video leiser machen','Aufnahmepegel senken und neu testen'],1,'Wenn die Aufnahme die höchsten Spitzen abschneidet, bleiben sie auch in einer leiseren Kopie abgeschnitten.'],
    [49,66,'Mischpult','Der KI-Beat überdeckt die Moderation. An welcher Station kannst du die getrennten Audiospuren mischen?',['Gesamten Mix leiser stellen','Nur die Musik unter Sprache absenken'],1,'Ein gemeinsamer Lautstärkeregler hält das Verhältnis gleich. Getrennte Spuren lassen dir Spielraum.'],
    [12,78,'Transportroboter','Ein Paket bleibt unterwegs stehen. Welches mobile Gerät muss seine Strecke neu berechnen?',['Nur freie Wege in der Karte zulassen','Nur die kürzeste Luftlinie verwenden'],0,'Ein Wegplaner braucht neben dem Ziel auch die befahrbaren Flächen. Ein kürzerer Weg durch einen Tisch ist unbrauchbar.'],
    [88,17,'Greifarm','Eine Kiste steht bereit. Welches Gerät soll sie vom Tisch heben?',['Den Erfolg aus dem Befehl ableiten','Eine Rückmeldung zur Greifposition prüfen'],1,'Ein Befehl sagt, was passieren soll. Eine Rückmeldung zeigt, ob die erwartete Bewegung stattgefunden hat. Das Bild ist eine Illustration, keine Aufbauanleitung.']
  ];
  games.auftraege={
    missions:[3,0,4,2,1].map(i=>[rooms[i][3],rooms[i][6]]),
    explain:'Die fünf Stationen zeigen verschiedene Fehlerquellen. Ein Modell liefert einen Entwurf, ein Sensor liefert Messwerte und ein Programm gibt Befehle. Bei der Fehlersuche hilft der Vergleich zwischen Eingang und Ausgang jedes Geräts.',
    mount({board,controls,round:r,dirty,$}){
      const order=[3,0,4,2,1],row=rooms[order[r]];let device=-1,answer=-1;
      board.innerHTML=`<div class="st-map"><img src="${RL.asset('atelier.jpg')}" alt="Studio mit Bildschirm, Kamera, Mischpult, Transportroboter und Greifarm">${rooms.map(([x,y,name],i)=>`<button class="st-pin" data-opt="${i}" style="left:${x}%;top:${y}%" aria-label="${i+1} · ${name}" aria-pressed="false">${i+1}</button>`).join('')}</div><p class="st-location" role="status">Wähle ein Gerät im Bild.</p><small>KI-Illustration · fiktives Studio</small>`;
      controls.innerHTML='<div class="st-options">'+options(row[4],-1)+'</div>';
      choose($('.st-map'),i=>{dirty();device=i;$('.st-location').textContent=rooms[i][2];});
      choose($('.st-options'),i=>{dirty();answer=i;});
      return {check:()=>device!==order[r]?'Tippe im Bild auf das Gerät, an dem du diesen Schritt prüfen kannst.':answer!==row[5]?['Wie kannst du die Änderung sichtbar machen?','Kannst du fehlende Tonspitzen durch Absenken zurückholen?','Was muss lauter bleiben als die Musik?','Wie berücksichtigt der Roboter die Möbel?','Ein gesendeter Befehl kann auch ohne Wirkung bleiben.'][order[r]]:''};
    }
  };
})();
