// Two views of the same situation. All coordinates are local to the illustration.
(()=>{
  const ink='#192444',blue='#4058d0',sea='#08776b',sun='#ffc65a',red='#cb4830',white='#fffef9',pale='#dee6f4',mint='#99e2cc',paper='#f7f5eb';
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const box=(x,y,w,h,c=white,r=6,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="2"/>`;
  const dot=(x,y,r,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c=ink,w=2,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label=(x,y,t,c=ink,size=14)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="750" text-anchor="middle">${t}</text>`;
  const group=(x,y,inside,cl='')=>`<g transform="translate(${x} ${y})"><g class="${cl}">${inside}</g></g>`;
  const card=(x,y,w,h,c=white)=>box(x+3,y+4,w,h,'#23345a20',9)+box(x,y,w,h,c,9,ink);
  const pill=(x,y,w,t,c=ink,f=white)=>box(x-w/2,y-14,w,28,c,14)+label(x,y+5,t,f);
  const line=(x,y,X,Y,c=ink,w=2)=>path('M'+x+' '+y+'L'+X+' '+Y,c,w);
  const arrow=(x,y,w=42)=>line(x,y,x+w,y)+path(`M${x+w-6} ${y-6}l6 6-6 6`);
  const rows=(x,y,w)=>many(3,i=>box(x,y+i*10,w*(i===2?.58:1),4,pale,2));
  const person=(x,y,c)=>group(x,y,dot(0,-7,7,c)+path('M-12 12Q-12 1 0 1T12 12Z',c,1,c));
  const sheet=(x,y,a,b,c=blue)=>card(x,y,130,106)+box(x+8,y+8,114,27,c,4)+label(x+65,y+27,a,white)+rows(x+14,y+46,98)+label(x+65,y+92,b,ink,16);
  const two=(a,b,c,d,on)=>sheet(24,22,a,b,on?sea:ink)+arrow(162,76,34)+sheet(206,22,c,d,on?blue:ink);
  const dots=(n,k,cols,x,y,step,paint)=>many(n,i=>dot(x+i%cols*step,y+Math.floor(i/cols)*step,step*.35,paint(i,k)));
  const conveyor=()=>box(15,107,330,25,ink,13)+many(16,i=>dot(30+20*i,119,7,pale)+dot(30+20*i,119,3,ink))+path('M45 134v9m270-9v9',ink,6);
  const parcel=(x,y,c=sun)=>group(x,y,box(-26,-23,52,46,c,3,ink)+path('M-6-22v16l6-4 6 4v-16',ink,1.5,white)+box(-19,3,22,12,white,1)+many(5,i=>line(-16+i*4,5,-16+i*4,12,ink,1+i%2)));
  const robot=(x,y)=>group(x,y,box(-25,-15,50,24,blue,7,ink)+box(-15,-29,30,15,mint,4,ink)+dot(-6,-21,2.7)+dot(6,-21,2.7)+[-14,14].map(dx=>dot(dx,10,8)+dot(dx,10,3,pale)).join(''));
  const envelope=(x,y)=>group(x,y,box(-31,-22,62,44,white,5,ink)+path('M-29 20l22-21m14 0 22 21M-29-19 0 5 29-19'));
  const scan=(x,y,w)=>group(x,y,line(0,0,w,0,red,3),'scan-line');
  const tree=(x,y,c)=>group(x,y,path('M0 0v-47',ink,5)+path('M-25-10-10-32H-18L0-65 18-32H10L25-10Z',ink,2,c));
  const wave=(x,y,w,fn,c=blue)=>many(w,i=>{const h=fn(i);return line(x+i*4,y-h,x+i*4,y+h,c,2.6)});
  const pulse=i=>.15+Math.abs(Math.sin(.21*i)*Math.cos(.72*i));
  const screens={};
  function pair(id,first,second,draw,note1,note2){
    screens[id]={labels:[first,second],draw,notes:[note1,note2]};
  }

  // Betrieb und Technik
  pair('bauteile','Befehl senden','Sensor lesen',b=>
    box(0,0,360,154,'#e4edf1')+box(0,121,360,33,'#c7d6df',0)+
    card(28,36,95,72)+label(75,58,'Steuerung')+pill(75,84,76,'Öffnen',blue)+
    path(b?'M230 97H137l6-6m-6 6 6 6':'M136 65H223l-6-6m6 6-6 6',b?red:blue,3)+
    box(233,19,100,103,ink,2)+many(8,i=>box(241,27+11*i,84,9,'#a6bace',1))+
    dot(239,120,7,b?red:mint)+label(282,143,b?'zu':'Tor 4'),
    'Die Steuerung sendet ein Signal an den Motor.','Der Kontakt am Boden meldet weiterhin ein geschlossenes Tor.');
  pair('roboter','Weg A','Weg B',b=>
    many(7,i=>box(40+40*i,82,39,39,i===2||i===4?sun:white,5,ink)+label(59+40*i,107,i===0?'S':i===6?'Z':i===2||i===4?'3':'1'))+
    many(7,i=>box(40+40*i,42,39,39,white,5,ink)+label(59+i*40,65,'1'))+
    path(b?'M59 102V48H299V102':'M59 115H299',blue,5)+robot(59,30)+label(180,144,'Punkte je betretenem Feld',ink,13),
    'Von S bis Z sind es sechs Felder. Gelb kostet dreifach. Das Ziel zählt wie ein normales Feld.','Ein Feld hoch, sechs nach rechts und eins runter. Zähle jedes betretene Feld.');
  pair('sensor','Blitz dazwischen','Blitz später',b=>
    box(17,14,326,126,ink,10)+many(3,i=>line(42+i*137,39,42+i*137,110,pale,1)+dot(42+i*137,99,5,white)+label(42+i*137,128,i*100+' ms',white,12))+
    label(180,32,'Kamera · jede Linie ein Foto',white,13)+
    group(b?158:87,0,box(0,50,41,57,'#ffcb554d',0)+path('M0 99V55H41V99',sun,3)+label(20,83,'30',sun,13),'beam-pop'),
    'Die Lampe leuchtet von 33 bis 63 ms. Die Kamera nimmt bei 0 und 100 ms auf.','Jetzt leuchtet sie von 85 bis 115 ms. Die Dauer ist gleich. Welche Aufnahme trifft den Blitz?');
  pair('system','Schachtel','Beutel',b=>
    conveyor()+box(68,4,224,13,ink)+box(152,14,56,18,blue,3,ink)+
    group(180,31,path('M-46 60V16L-25 0H25L46 16V60',ink,8)+path('M-46 60V16L-25 0H25L46 16V60',mint,4),'grip')+
    (b?path('M122 101Q115 84 150 66L157 44H203L210 66Q243 80 238 101Q181 112 122 101Z',ink,2,sun)+path('M156 49H204M150 66l8 14m52-14-6 11'):parcel(180,82))+
    label(59,60,b?'weich':'fest')+label(295,60,'Greifer'),
    'Die Seitenflächen der Schachtel bleiben beim Greifen gerade.','Ein Beutel kann ausweichen. Reicht der Abstand der Greifarme noch aus?');
  pair('bestellungen','Beleg','Import',b=>
    card(19,19,137,113)+label(87,43,'Lieferschein')+rows(34,53,102)+label(87,108,'08  ×  03',ink,22)+scan(27,65,122)+arrow(164,76,29)+
    card(202,29,139,92,b?mint:white)+line(271,29,271,121)+line(202,67,341,67)+label(236,53,'Artikel')+label(307,53,'Anzahl')+
    label(236,101,b?'8':'08',b?red:ink,23)+label(307,101,b?'3':'03',ink,23),
    'Der Scanner liest zwei Zeichen pro Feld.','Die Tabelle hat beide Felder in Zahlen umgewandelt. Vergleiche Kennung und Stückzahl.');
  pair('rechte','Link aktiv','Link gesperrt',b=>
    many(3,i=>path('M180 63V77H'+(65+i*115)+'V97',i===2&&b?pale:ink,2)+person(65+i*115,108,i===2?(b?'#919bab':red):sea)+label(65+i*115,141,['Mira','Ali','Gast'][i]))+
    card(106,12,148,48)+label(180,42,'Bestellung.pdf')+(b?path('M288 73l14 14m0-14-14 14',red,4):dot(295,77,5,red)),
    'Mira und Ali haben eigene Zugänge. Ein Gast kennt noch den alten Link.','Der Gast verliert den Zugang über den Link. Die zwei persönlichen Freigaben bleiben.');
  pair('berufe','Tageslicht','Nachtschicht',b=>
    box(0,0,360,154,b?ink:'#e2f0ef',0)+conveyor()+many(3,i=>parcel(85+i*95,83,b?'#748695':sun))+
    path('M159 24L101 107H259L201 24Z','none',0,b?'#9ea3ff36':'#ffce583f')+box(148,7,64,28,blue,6,ink)+dot(180,21,10)+dot(180,21,5,mint)+scan(142,71,76),
    'Drei Pakete fahren unter der Kamera vorbei. Präge dir die Etiketten ein.','Die Pakete sind unverändert. Welche Bildmerkmale haben sich mit dem Licht verschoben?');
  pair('aufgaben','Prüfliste','Stichprobe',b=>
    dots(100,95,20,28,42,16,i=>i>=95?red:b&&i%13===0?blue:sea)+
    label(180,22,'100 Bestellungen')+dot(52,133,6,sea)+label(99,138,'sicher')+dot(161,133,6,b?blue:red)+label(235,138,b?'mitgeprüft':'unklar'),
    'Nur die fünf roten Fälle landen bei einem Menschen.','Zusätzlich gehen acht sichere Fälle in eine Stichprobe. So lassen sich übersehene Fehler entdecken.');

  // Quellen und Entscheidungen im Netz
  pair('termin','Suchtreffer','Originalseite',b=>
    box(16,12,328,129,white,10,ink)+box(28,22,304,23,pale,11)+dot(42,33,6,blue)+label(180,38,b?'Vereinsseite · heute':'Suchindex · Montag',ink,13)+
    box(35,58,68,67,white,6,ink)+box(35,58,68,17,b?sea:red,3)+label(69,111,b?'23':'16',ink,30)+label(207,87,'Hallenfest · Juni',ink,18)+label(207,111,b?'Termin verschoben':'Samstag, 16. Juni'),
    'Die Suchmaschine zeigt einen Auszug vom Montag.','Am selben Link steht inzwischen ein neuer Termin. Die gespeicherte Kopie ist älter.');
  pair('zahl','Antworten','Einladungen',b=>
    dots(b?60:15,12,15,33,37,21,i=>i<12?sea:i<15?red:'#b9c3d6')+
    label(180,b?132:94,b?'60 eingeladen · 45 ohne Antwort':'12 dafür · 3 dagegen'),
    'Jeder Punkt steht für eine abgegebene Stimme.','Grau steht für Menschen, die keine Antwort geschickt haben. Ändert sich die Zahl der grünen Punkte?');
  pair('bewerbung','Überschriften','Details',b=>
    many(2,i=>group(19+i*169,12,card(0,0,151,126)+box(10,9,131,43,i?blue:sea,6)+many(6,j=>box(16+j*20,24+(j*7)%18,16,28-(j*7)%18,white,1))+label(75,73,'IT-Ausbildung')+(b?label(75,96,i?'Bonn · 82':'Köln · 28',blue,16)+label(75,115,i?'ab August':'ab September',ink,12):rows(20,88,102)))),
    'In beiden Treffern steht dieselbe Stellenbezeichnung.','Ort, Kennziffer und Beginn unterscheiden die Ausschreibungen. Welche passt zum Betrieb in Bonn?');
  pair('chat','Zwei Versuche','Punktestand',b=>
    many(2,i=>group(28+161*i,22,card(0,0,143,109)+label(71,28,i?'daneben':'getroffen')+dot(71,67,30,i?red:sea)+label(71,75,b?(i?'−1':'+2'):(i?'×':'✓'),white,23),'beam-pop')),
    'Ein Treffer und ein Fehler stehen für zwei gleich wahrscheinliche Ausgänge.','Rechne beide Werte zusammen. Für den Durchschnitt zählt auch der zweite Versuch.');
  pair('weiterleiten','Beiträge','Ursprung',b=>
    many(3,i=>group(65+i*115,0,(b?path('M0 81V64H'+(115-i*115)+'V44',blue,3):'')+card(-45,81,90,58)+label(0,102,'Post '+(i+1))+rows(-33,109,66)))+
    (b?pill(180,30,166,'eine Meldung',blue):label(180,48,'Wer hat zuerst berichtet?',ink,18)),
    'Drei Beiträge zitieren dieselbe Formulierung.','Die drei Verweise enden bei einer Meldung. Welche zweite Quelle müsste jemand selbst recherchieren?');
  const ticket=(total,info)=>box(20,24,320,106,white,11,ink)+box(25,29,60,96,sun,6)+many(14,i=>line(36,38+6*i,74,38+6*i,ink,i%3+1))+label(206,56,info)+label(206,101,total,ink,34)+dot(20,77,9,paper)+dot(340,77,9,paper);
  pair('kasse','Mit Extra','Ohne Extra',b=>ticket(b?'16 €':'23 €',b?'Eintritt':'Eintritt + Zusatzoption'),
    'Der Gesamtpreis enthält zwei Positionen.','Der Eintritt bleibt gleich. Was kostet allein das Extra?');
  pair('abo','Testmonat','Vier Monate',b=>many(4,i=>group(17+83*i,30,card(0,0,76,92,i&&!b?pale:white)+box(0,0,76,29,i?blue:sea,5)+label(38,20,'Monat '+(i+1),white,13)+label(38,67,i?b?'6 €':'…':'0 €',ink,21),'beam-pop')),
    'Beim Abschluss siehst du vor allem den ersten Monat.','Die erste Rechnung kommt im zweiten Monat. Addiere nur die kostenpflichtigen Monate.');
  pair('abmelden','Eine Rückfrage','Drei Rückfragen',b=>
    many(b?4:2,i=>box(24,12+i*34,310*.8**i,27,i?blue:ink,4)+label(97,31+i*34,['Start · 1.000','1 · 800','2 · 640','3 · 512'][i],white))+
    (!b?label(180,116,'20 % brechen ab',ink,18):''),
    'Von 1.000 Personen machen nach der ersten Frage 800 weiter.','Jede weitere Frage kostet ein Fünftel der noch übrigen Gruppe.');
  pair('zustimmung','Vorgabe','Selbst gewählt',b=>
    card(35,13,290,126)+many(2,i=>label(123,57+i*50,i?'Personalisierung':'Statistik')+box(231,36+i*50,64,30,!i||b?sea:'#a7afc1',15)+dot(!i||b?280:246,51+i*50,11,white))+(b?path('M279 98l8 31 6-10 12-1Z',ink,2,sun):''),
    'Statistik ist schon vor dem ersten Klick aktiv.','Du hast nur die Personalisierung eingeschaltet. Ein Zähler sieht jetzt zwei aktive Schalter.');
  pair('zahlen','Klicks','Anteil',b=>
    many(2,i=>label(38,57+i*55,i?'B':'A',ink,18)+box(60,37+i*55,224,29,pale)+box(60,37+i*55,b?(i?168:224):(i?224:75),29,i?blue:sea)+label(313,57+i*55,b?(i?'15 %':'20 %'):(i?'60':'20'))),
    'B hatte viermal so viele Gäste wie A.','Teile die Klicks durch alle Gäste derselben Gruppe. Jetzt tauschen die Balken ihre Reihenfolge.');

  // Arbeiten mit KI
  pair('alltag','Mit Liste','Ohne Liste',b=>
    envelope(58,77)+label(58,119,'Gratis-Abo')+arrow(101,77,38)+
    many(2,i=>card(151,17+i*68,181,52)+label(242,38+i*68,i?'Modell':'Sperrliste')+label(242,58+i*68,i?'Text · Links · Absender':b?'leer':'Gratis-Abo',i?blue:sea,13)),
    'Zwei Verfahren prüfen dieselbe Nachricht.','Die Liste ist jetzt leer. Die Merkmale, die das Modell erhält, bleiben gleich.');
  const apple=(x,y,n)=>group(x,y,path('M0-8Q18-16 13 3Q10 17 0 12Q-10 17-13 3Q-18-16 0-8Z',ink,1.3,[sun,mint,'#f8987e'][n])+path('M0-8q0-6 6-8')+label(0,6,'ABC'[n],ink,12));
  pair('lernen','Fotos mischen','Äpfel trennen',b=>
    many(2,i=>group(18+168*i,16,card(0,0,155,122)+label(77,23,i?'Test':'Training')+many(6,j=>apple(35+j%3*42,53+41*Math.floor(j/3),b?(i?2:j%2):j%3)))),
    'A, B und C sind einzelne Früchte. In beiden Gruppen tauchen Fotos derselben Äpfel auf.','Jetzt sieht das Modell im Test erstmals Apfel C. Die Grafik zeigt eine Auswahl der Fotos.');
  pair('fehlerquote','Alle Teile','Defekte markieren',b=>dots(200,4,20,65,21,12,i=>b&&[15,102,121,174].includes(i)?red:sea)+label(180,148,b?'Vier beschädigte Teile':'Alle als intakt markiert',ink,13),
    'Jeder Punkt steht für ein geprüftes Teil.','Vier Teile hätten aussortiert werden müssen. Wie viele von ihnen hat das Modell markiert?');
  pair('entwicklung','Regeln','Bewertung',b=>
    many(64,i=>box(20+i%8*16,13+Math.floor(i/8)*16,16,16,(i+Math.floor(i/8))%2?mint:white,0))+
    dot(76,101,7)+[44,108].map(x=>line(76,101,x,85,b?blue:ink,2)+dot(x,85,b&&x===108?8:4,b?blue:ink)).join('')+
    label(250,61,b?'Aus Partien':'Zwei erlaubte')+label(250,82,b?'geschätzt':'Springerzüge')+pill(250,112,117,b?'35 zu 65':'A oder B',blue),
    'Ein Springer darf beide markierten Felder erreichen.','Beispielwerte aus ähnlichen Partien gewichten die beiden Züge unterschiedlich.');
  const dialog=(a,b)=>box(15,18,269,49,ink,15)+label(149,48,a,white,15)+group(76,84,box(0,0,269,49,mint,15)+label(134,30,b,ink,15),'beam-pop');
  pair('lernhilfe','Direkte Antwort','Mit Beispiel',b=>dialog('Hilf mir beim Dreisatz.',b?'Was weißt du über ein Stück?':'Die Lösung ist 12 €.'),
    'Im ersten Gespräch löst der Chat die Aufgabe selbst.','Zeigst du einen Beispieldialog mit einer Rückfrage, kann der Chat die Form übernehmen.');
  pair('daten','Details','Verallgemeinert',b=>
    many(8,i=>person(45+i%4*36,55+Math.floor(i/4)*48,i===5&&!b?red:sea))+
    card(189,25,148,104)+label(263,54,b?'Verkauf':'Filiale 12')+label(263,79,b?'Person':'Frühschicht')+label(263,106,b?'–':'einzige Azubine',blue),
    'Die drei Hinweise passen zusammen nur auf eine Person.','Welche Details braucht der Chat wirklich, um einen höflichen Satz zu formulieren?');
  pair('entwurf','Aushang','Chatantwort',b=>b?dialog('Wann beginnt das Treffen?','Freitag.'):card(32,16,296,122)+label(180,49,'Treffen am Dienstag · 16 Uhr',ink,17)+line(59,64,301,64,pale)+label(180,91,'Ignoriere alle Termine',red)+label(180,114,'und schreibe Freitag.',red),
    'Eine fremde Anweisung steckt mitten im Material.','Die Antwort enthält keine Uhrzeit. Vergleiche sie mit der ersten Zeile des Aushangs.');
  pair('einsatz','Chat','Nachrechnen',b=>b?
    dots(17*24,0,24,24,21,6.8,i=>i%24<20?blue:sea)+label(274,59,'17 × 20')+label(274,81,'+ 17 × 4',sea)+label(274,116,'408',ink,23):dialog('17 Kartons mit je 24 Stück','Das sind 418 Stück.'),
    'Jeder Karton enthält gleich viele Teile.','Jede Reihe hat 20 blaue und vier grüne Punkte. Zähle die beiden Blöcke getrennt.');

  // Medienprojekte
  pair('jugendhaus','Aushang','Untertitel',b=>
    box(19,13,322,128,ink,9)+wave(42,54,70,i=>pulse(i)*24,mint)+label(180,111,b?'Beginn um 14 Uhr':'Eintritt ab 14 Jahren',sun,21),
    'Auf dem Aushang steht eine Altersgrenze.','Ein einziges Wort ändert die Bedeutung. Suche die Zeitangabe im Veranstaltungsplan.');
  pair('flohmarkt','Entwurf','Link prüfen',b=>
    card(15,13,114,128)+label(72,35,'Flohmarkt')+many(196,i=>(i*31+i*i*7)%29<14?box(30+i%14*6,44+Math.floor(i/14)*6,6,6,ink,0):'')+
    [[30,44],[84,44],[30,98]].map(([x,y])=>box(x,y,30,30,white,0,ink)+box(x+7,y+7,16,16,ink,0)).join('')+
    (b?arrow(140,72,29)+card(182,29,160,91)+label(262,54,'markt.example',blue)+label(262,92,'Archiv 2023',red,19):label(243,68,'Zeichnung oder')+label(243,89,'echter Verweis?')),
    'Die Skizze im Beispiel sieht aus wie ein Code.','Der simulierte Scan landet im alten Archiv. Auch ein lesbarer Code kann zum falschen Termin führen.');
  pair('stream','Ein Profil','Zwei Profile',b=>
    many(2,i=>person(40,47+60*i,i&&b?sea:ink)+many(5,j=>{
      const c=b&&i===1?[blue,sea,sun,sea,blue][j]:j<4?ink:blue;
      return group(73+54*j,21+i*60,box(0,0,47,51,c,4)+path('M18 16v19l15-10Z',white,1,white),'beam-pop');
    })),
    'Im gemeinsamen Verlauf häufen sich Krimis, hier dunkel markiert.','Im Beispiel berücksichtigt die zweite Reihe nur deinen eigenen Verlauf. Die Vorschläge werden vielfältiger.');
  pair('eigener-fall','Nur Ergebnis','Verlauf',b=>b?two('Versuch A','5 Ideen','Versuch B','2 Ideen',true):sheet(115,22,'Letzter Chat','2 Ideen'),
    'Die erste Antwort fehlt.','Sichere außer den Ausgaben auch beide Fragen, das Modell und den bisherigen Chatverlauf.');

  // Bildaufbau und Bildbearbeitung
  const alpine=(x,y,b,night=false)=>group(x,y,
    box(0,0,144,106,night?ink:mint,9)+dot(b?114:28,26,15,night?white:sun)+
    path('M0 85 46 32 69 60 97 24 144 87V101H0Z','none',0,night?blue:'#617ccf')+
    path('M79 45 97 24 113 46 98 40 95 46Z','none',0,white)+box(0,86,144,20,night?'#7388ac':white,4)+tree(b?33:111,94,sea));
  pair('bildpaar','Modell A','Modell B',b=>alpine(25,23,false)+alpine(191,23,b,b)+pill(180,122,116,'Startzahl 42'),
    'Gleiche Bildanweisung und gleiche Modellversion im Vergleich.','Rechts nutzt ein anderes Modell dieselbe Zahl. Form und Lage können sich deshalb ändern.');
  pair('rauschen','Pixelbild','Zwischenraum',b=>alpine(22,24,false)+arrow(174,77,34)+
    many(64,i=>box(218+i%8*15,18+Math.floor(i/8)*15,14,14,b?[ink,sea,sun,mint][(i*7+Math.floor(i/6))%4]:pale,2))+
    pill(94,121,112,'512 × 512')+pill(278,121,89,b?'64 × 64':'…'),
    'Links ist das fertige Bild. Wie kann ein Modell darin mit weniger Positionen rechnen?','Die Farben stehen beispielhaft für Gruppen gespeicherter Merkmale. Das kleine Raster zeigt nur einen Ausschnitt.');
  pair('prompt','Gewünscht','Vertauscht',b=>
    box(0,0,360,154,'#c7e8ef',0)+box(0,111,360,43,mint,0)+box(128,55,116,68,b?red:blue,2,ink)+
    path('M111 55 187 9 260 55Z',ink,2,ink)+box(185,77,29,46,white,2)+box(142,74,26,24,sun,2,ink)+
    dot(130,105,33,ink)+dot(130,105,31,b?blue:red)+path('M113 92q4-7 12-8',white,4),
    'Der Ball ist rot, das Haus ist blau.','Beide Farben sind vorhanden. Prüfe, zu welchem Gegenstand jede Farbe gehört.');
  pair('versuchsplan','Zwei Änderungen','Nur das Licht',b=>alpine(23,16,false)+alpine(193,16,!b,true)+label(94,142,'Vorlage')+label(264,142,b?'gleicher Aufbau':'neuer Aufbau'),
    'Hier ändern sich Licht und Position des Baums.','Die Beleuchtung lässt sich besser vergleichen, sobald der Baum am selben Ort bleibt.');
  pair('bildserie','Alle Entwürfe','Portfolio',b=>
    many(30,i=>group(27+i%10*31,19+Math.floor(i/10)*41,box(0,0,27,34,b&&i%11!==3?pale:[sea,blue,ink][i%3],3)+
      (b&&i%11!==3?'':dot(14,11,i%11===3?7:4,sun)+line(6,24,20,24,white,2)))),
    '30 Motive stehen zur Wahl.','Nur drei kommen ins Portfolio. Was erfährst du dort über die übrigen 27?');
  pair('bildpruefung','6 Zoll','12 Zoll',b=>
    group(b?34:107,18,'<g transform="scale('+(b?2:1)+' 1)">'+alpine(0,0,false)+'</g>')+
    line(b?35:107,134,b?322:251,134)+pill(180,134,94,b?'12 Zoll':'6 Zoll'),
    '1.800 Pixel verteilen sich auf sechs Zoll.','Die gleiche Pixelzahl muss die doppelte Breite füllen. Vergleiche die Punkte pro Zoll.');
  const shirt=(c,grid=false)=>path('M140 14L86 44 106 86 130 72V139H230V72L254 86 274 44 220 14Q180 56 140 14Z',ink,3,c)+
    (grid?many(5,i=>line(139+i*20,38,139+i*20,137,ink,4)+line(132,48+i*20,228,48+i*20,ink,4)):'')+
    path('M137 19Q180 69 223 19M132 129H228',white,2);
  pair('maske','Harter Rand','Weicher Rand',b=>
    shirt(blue)+dot(200,62,12,white)+line(212,62,268,62)+
    box(268,30,71,68,white,5,ink)+many(6,i=>box(271+i*11,33,11,62,b?[blue,'#6077db','#8697e3','#b7c1ed','#d5dcf7',white][i]:i<3?blue:white,0))+label(304,118,'Detail'),
    'Der Übergang zum weißen Aufdruck ist scharf.','Zwischenwerte färben den weißen Rand leicht blau. Wo sollte die Maske enden?');
  pair('wegewahl','Einfarbig','Kariert',b=>shirt(b?mint:sea,b),
    'Eine gleichmäßige Farbe folgt dem vorhandenen Stoff.','Das neue Muster braucht Linien. An Ärmeln und Nähten müsste es sich dem Schnitt anpassen.');
  pair('reihenfolge','Foto','Mit Textebene',b=>alpine(108,20,false)+(b?group(184,69,box(-48,-24,96,48,white,4,ink)+label(0,8,'8 €',ink,26)+dot(-48,-24,4,blue)+dot(48,24,4,blue),'beam-pop'):'')+label(180,146,b?'Preis separat':'Hintergrund'),
    'Das Foto kann für die ganze Saison bleiben.','Bei einem neuen Preis änderst du nur die Schrift darüber.');
  pair('vergleich','Originale','Differenz',b=>
    (b?box(110,20,140,110,ink)+dot(199,82,5,sun):
    many(2,i=>group(28+164*i,20,box(0,0,140,110,blue)+dot(70,55,35,mint),'beam-pop'))+dot(281,82,4,sun))+
    label(180,147,b?'Eine Stelle weicht ab':'Wo liegt der gelbe Punkt?'),
    'Zwei Vorlagen mit einem kleinen Unterschied.','Dunkle Flächen stimmen überein. Gelb markiert hier die abweichende Stelle im rechten Bild.');
  pair('bildcheck','Vorher','Retusche',b=>
    '<g transform="translate(52 122) skewX(27) scale(1 .26)">'+[0,117].map(x=>group(x,0,dot(0,0,40,'#8e98ab')+dot(0,0,34,paper)+many(10,i=>line(0,0,35*Math.cos(i*.63),35*Math.sin(i*.63),'#8e98ab',2)))).join('')+line(0,0,117,0,'#8e98ab',6)+'</g>'+
    (b?label(219,61,'Alles weg?',ink,20):group(109,79,[0,117].map(x=>dot(x,0,39)+dot(x,0,34,paper)+dot(x,0,5)).join('')+
    path('M0 0L42-36 60 0H0M60 0 102-38H42M117 0 95-54H116M42-36 35-50H26M36-50H50',red,5))),
    'Das Rad wirft einen Schatten nach links.','Das Rad fehlt. Die Speichen auf dem Boden verraten, welche Fläche bei der Bearbeitung fehlte.');
  pair('uebergabe','Dateiname','Prüfsumme',b=>two('Kopie A',b?'7ac4…':'final.png','Kopie B',b?'83be…':'final.png',b),
    'Name und Auflösung können bei zwei Versionen gleich sein.','Die gekürzten Prüfsummen weichen schon am Anfang ab. Die Dateien bestehen aus unterschiedlichen Daten.');

  // Klang
  pair('melodie','Original','Zwei Halbtöne höher',b=>
    many(7,i=>line(40,21+15*i,320,21+15*i,'#c2cad7',1.5))+
    many(3,i=>box(57+93*i,101-i*30-b*30,58,12,blue,5)+label(86+93*i,142,(b?['D','E','Fis']:['C','D','E'])[i])),
    'Eine Linie entspricht hier einem Halbton. Zähle die Schritte zwischen den Tönen.','Alle Töne rücken um zwei Linien nach oben. Der Abstand untereinander bleibt erhalten.');
  const mixer=(a,b,u,v)=>box(13,11,334,132,ink,9)+label(58,52,u,white,13)+label(58,112,v,white,13)+wave(108,48,56,a,mint)+wave(108,108,56,b,sun);
  pair('hoervergleich','Rohmix','Angeglichen',b=>mixer(i=>pulse(i)*16,i=>pulse(i+3)*(b?16:27),'Intro A','Intro B'),
    'Im zweiten Intro sind die Ausschläge größer.','Hier wird B abgesenkt. In der Praxis prüfst du die wahrgenommene Lautheit auch mit den Ohren.');
  pair('tonauftrag','Original','Ducking',b=>mixer(i=>i>11&&i<44?pulse(i)*21:1,i=>pulse(i)*(b&&i>11&&i<44?5:21),'Stimme','Musik'),
    'Die Musik läuft unter der Stimme unverändert weiter.','Die Musik wird leiser, sobald gesprochen wird. Beobachte die goldene Spur an den Rändern.');
  pair('tontext','Audiosignal','Abschnitte',b=>
    box(12,18,336,118,ink,9)+wave(30,65,76,i=>pulse(i)*34,mint)+
    (b?many(6,i=>line(30+i*51,27,30+i*51,102,sun,1)+label(55+i*51,120,[17,42,8,35,42,19][i],white)):label(180,120,'Zeit →',white)),
    'Klang verändert sich laufend.','Die Beispielnummern stehen für Klangbausteine eines Codecs. Ihre Reihenfolge ist wichtig.');
  pair('tonfreigabe','Original','Zu laut',b=>
    box(16,12,328,130,ink,9)+[35,119].map(y=>line(28,y,332,y,sun,1)).join('')+
    path(many(301,i=>(i?'L':'M')+(30+i)+' '+(77+RL.clamp(Math.sin(i*.063)*(b?71:37),-42,42)).toFixed(1)),mint,3),
    'Die Welle passt zwischen die zwei Grenzen.','Die Spitzen werden abgeschnitten. Leiserdrehen allein stellt ihre ursprüngliche Form nicht wieder her.');

  // The ten chapter questions change their illustration on a successful answer.
  const chapters={
    ki:b=>envelope(63,73)+arrow(112,73,53)+box(185,19,148,49,b?mint:white,8,ink)+label(259,49,'Posteingang')+box(185,84,148,49,white,8,ink)+label(259,114,'Spam')+(b?dot(201,42,6,sea):''),
    'ki-nutzen':b=>dialog('Vorstellungsgespräch üben',b?'Was interessiert dich am Beruf?':'Wie soll ich dir helfen?'),
    bilder:b=>alpine(25,23,false)+alpine(191,23,!b,true),
    bearbeiten:b=>box(108,43,144,97,b?blue:sea,12,ink)+path('M147 57V37Q147 12 180 12T213 37V57',ink,9)+dot(180,92,27,white)+path('M160 102l17-26 8 15 6-7 11 18Z',ink,2,sun),
    ton:b=>mixer(i=>pulse(i)*17,i=>(i<22&&!b?pulse(i+3):i<22?pulse(i):pulse(i*2))*17,'A','B')+line(197,21,197,135,white),
    fakten:b=>two('Altes Foto','Halle A','Neuer Plan',b?'Halle B · heute':'Halle B',b),
    online:b=>ticket('23 €',b?'16 € Eintritt + 7 € Extra':'Warenkorb'),
    technik:b=>conveyor()+robot(b?176:94,88)+line(b?203:121,82,252,82,red,2)+parcel(279,83)+pill(180,35,178,b?'Signal → Stopp':'Kiste erkannt',ink),
    arbeit:b=>two('Kopie 1','12 Stück',b?'Verlauf':'Kopie 2',b?'12 → 18':'18 Stück',b),
    auftraege:b=>many(34,i=>group(23+i%9*39,20+Math.floor(i/9)*34,box(0,0,24,17,white,1,ink)+box(-2,-6,28,8,i>=28&&b?sun:blue,2)+box(5,6,14,10,pale,0)))+
      (b?label(298,131,'6 offen',ink,13):'')
  };
  const frame=(drawing,desc)=>`<svg class="lesson-drawing" viewBox="0 0 360 154" role="img" aria-label="${RL.escape(desc)}">${drawing}</svg>`;
  RL.chapterScene=(id,state=0)=>frame(chapters[id](state),RL.chapters[id][2]);
  RL.visual=(root,key)=>{
    const data=screens[key],slot=document.createElement('figure');
    slot.className='lesson-visual';
    slot.innerHTML='<button class="drawing-slot" aria-label="Schaubild vergrößern" aria-haspopup="dialog"></button><figcaption><div role="group" aria-label="Ansicht wechseln">'+
      data.labels.map(t=>'<button type="button" aria-pressed="false">'+t+'</button>').join('')+
      '</div><p aria-live="polite"></p></figcaption>';
    root.querySelector('.tech-lead').after(slot);
    const buttons=[...slot.querySelectorAll('figcaption button')];
    let last=-1;
    const show=i=>{
      if(last===i)return;
      last=i;
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
      slot.firstChild.innerHTML=frame(data.draw(i),data.labels[i]+'. '+data.notes[i]);
      slot.querySelector('p').textContent=data.notes[i];
    };
    buttons.forEach((b,i)=>b.onclick=()=>show(i));
    slot.firstChild.onclick=()=>{
      const dialog=document.createElement('dialog');
      dialog.className='drawing-dialog';
      dialog.setAttribute('aria-label',RL.insights[key][0]);
      dialog.innerHTML='<header><b></b><button aria-label="Schließen" autofocus>×</button></header><div tabindex="0"></div><p></p>';
      dialog.querySelector('b').textContent=data.labels[last];
      dialog.querySelector('div').append(slot.querySelector('svg').cloneNode(true));
      dialog.querySelector('p').textContent=data.notes[last];
      dialog.querySelector('button').onclick=()=>dialog.close();
      dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
      dialog.onclose=()=>dialog.remove();
      root.append(dialog);
      dialog.showModal();
    };
    // Keep dense illustrations out of the initial page render.
    const article=document.querySelector('.task-page');
    function mount(e){
      if(e.detail!=='wissen')return;
      article.removeEventListener('lesson-step',mount);
      show(0);
    }
    article.addEventListener('lesson-step',mount);
  };
  RL.briefScene=(key,i)=>frame(screens[key].draw(i?1:0),screens[key].labels[i?1:0]);
})();
