// The first interaction of every lesson. Keys are stable task IDs.
(() => {
  const box=RL.starts={};
  const sort=(key,title,bins,items,why)=>box[key]={kind:'sort',title,bins,items,why};
  const spot=(key,title,context,doc,lines,why)=>box[key]={kind:'spot',title,context,doc,lines,why};
  const chain=(key,title,items,why)=>box[key]={kind:'chain',title,items,why};
  const scale=(key,title,label,initial,max,unit,values,test,hint,why)=>box[key]={kind:'scale',title,label,initial,max,unit,values,test,hint,why};
  const wipe=(key,title,art,other,before,after,answers,correct,why)=>box[key]={kind:'wipe',title,art,other,before,after,answers,correct,why};
  const rhythm=(key,title,goal,initial,why)=>box[key]={kind:'rhythm',title,goal,initial,why};

  sort('alltag','Was passiert in deiner Musik-App?',['Feste Regel','Vorhersage','Neuer Inhalt'],[
    ['Abo-Preis mal zwölf',0,'Der Rechenweg steht fest.'],['Nächster Song nach Hörverlauf',1,'Die App schätzt, was dir gefällt.'],['Neue Strophe für dein Lied',2,'Hier entsteht ein neuer Text.'],['Zufällige Reihenfolge per Los',0,'Auch das Losen kann fest programmiert sein.']
  ],'Eine einzige App kann ganz verschiedene Verfahren kombinieren.');
  sort('lernen','Was gehört in den ersten Test?',['Zum Lernen','Für den Test','Aussortieren'],[
    ['Bereits zum Üben genutztes Foto',0,'Das Modell kennt dieses Bild.'],['Neue Aufnahme einer anderen Flasche',1,'Mit fremden Beispielen prüfst du, ob das Gelernte übertragbar ist.'],['Kopie desselben Fotos im Testsatz',2,'Die Kopie macht den Test zu leicht.'],['Unbekanntes Foto aus der Dämmerung',1,'Ein anderer Aufnahmeort oder anderes Licht hilft, Schwächen zu finden.']
  ],'Eine gute Testaufgabe enthält auch ungewohnte Beispiele.');
  scale('fehlerquote','Wie kann ein guter Schnitt täuschen?','Richtige Treffer in der Dämmerung',9,10,' von 10',
    x=>[['Alle Fotos',90+x,100],['Nur Dämmerung',x,10]],x=>x===5,'Stell genau 95 richtige Treffer insgesamt ein. Bei Tag stimmen alle 90.','95 von 100 klingt gut. In der Dämmerung ist trotzdem jedes zweite Ergebnis falsch.');
  chain('entwicklung','Wie wird aus Beispielen ein Spamfilter?',['Mails sammeln','Als Spam oder normale Post markieren','Modell mit den markierten Mails trainieren','An unbekannten Mails prüfen'],'Bei einem festen Filter hätte jemand die einzelnen Regeln selbst formuliert. Hier liefern die markierten Beispiele die Grundlage.');
  chain('lernhilfe','Baue eine Probe fürs Bewerbungsgespräch.',['Rolle festlegen','Eine Frage stellen lassen','Selbst antworten','Feedback anfordern','Antwort verbessern'],'Eine eigene Antwort vor der Rückmeldung zeigt dir, was du schon kannst.');
  spot('daten','Welche Angaben kannst du streichen?','Du möchtest nur eine höfliche Frage zu den Arbeitszeiten formulieren.','Entwurf an den Lernchat',[
    ['Mein Name ist Sami Winter.',1,'Den Namen kannst du später selbst ergänzen.'],['Es geht um ein Schulpraktikum.',0,'Die Art des Praktikums hilft beim Ton.'],['Meine private Handynummer steht im Anhang.',1,'Zum Formulieren ist keine Nummer nötig.'],['Ich möchte nach dem Schichtbeginn fragen.',0,'Das ist der eigentliche Auftrag.']
  ],'Ergänze persönliche Angaben erst in deiner eigenen fertigen Nachricht.');
  spot('entwurf','Wo weicht der Aushang vom Auftrag ab?','Freigegeben sind Freitag, Hof B, Eintritt frei. Die Anmeldung ist freiwillig.','Schulkonzert',[
    ['Freitag · Hof B',0,'Tag und Ort stimmen.'],['Eintritt ab 3 €',1,'Der Eintritt ist frei.'],['Nur mit Anmeldung',1,'Eine freiwillige Anmeldung ist keine Pflicht.'],['Live auf dem Schulhof',0,'Der Veranstaltungsort ist der Hof.']
  ],'Prüfe besonders Wörter wie „nur“, „ab“ und „garantiert“. Sie ändern den Sinn.');
  sort('einsatz','Welche Hilfe passt zur Bewerbung?',['Chat als Schreibhilfe','Betrieb fragen','Selbst entscheiden'],[
    ['Satz höflicher machen',0,'Der Inhalt steht schon fest.'],['Letzte Bewerbungsfrist klären',1,'Verbindliche Termine kennt der Betrieb.'],['Zwischen zwei Plätzen wählen',2,'Die Wahl hängt von deinen Zielen ab.'],['Wiederholungen finden',0,'Lies die Vorschläge vor der Übernahme noch einmal.']
  ],'Beim Schreiben, Prüfen und Entscheiden helfen dir verschiedene Quellen.');

  wipe('bildpaar','Gleiche Bildidee, neuer Versuch','zug0','zug1','','',['Anderes Fahrzeug','Anderes Licht','Anderer Ort'],1,'Die Zugfront bleibt ähnlich. Himmel und Schatten verraten den Wechsel zum Abend. Eine ähnliche Szene kann viele Fassungen haben.');
  wipe('rauschen','Was erkennst du zuerst?','bahn0','bahn0','','',['Die rote Kabine','Schrift auf dem Wagen','Menschen am Bahnsteig'],0,'Große Farbflächen erkennt man früh. Kleine Details bleiben im Rauschen länger verborgen.');
  wipe('prompt','Welcher Zusatz erklärt die neue Fassung?','rad0','rad2','','',['Als Siebdruck','Bei Nacht','Aus der Luft'],0,'Klare Farbflächen und wenige Abstufungen prägen den Druckstil. Der Blickwinkel bleibt fast gleich.');
  sort('versuchsplan','Welche Paare testen nur das Licht?',['Fairer Vergleich','Mehreres geändert'],[
    ['Tag → Abend, sonst alles gleich',0,'Nur das Licht wechselt.'],['Tag → Abend und Foto → Druck',1,'Nun ändert sich auch der Stil.'],['Tag → Abend und neue Startzahl',1,'Ein anderes Zufallsmuster kann die Szene verschieben.'],['Mittag → Dämmerung, gleiche Einstellungen',0,'Das ist ein zweiter Versuch mit einer einzigen Änderung.']
  ],'Ändere eine Sache pro Vergleich. Wiederhole ihn mit mehreren Startzahlen.');
  scale('bildserie','Wie oft taucht ein Fahrrad auf?','Bilder mit Fahrrad',2,12,' von 12',x=>[['Mit Fahrrad',x,12],['Andere Motive',12-x,12]],x=>x===9,'Stell eine Serie ein, in der drei Viertel der Bilder ein Fahrrad zeigen.','9 von 12 sind 75 %. In einer zweiten Serie kann der Anteil anders ausfallen.');
  spot('bildpruefung','Finde die Druckfehler.','Der Verein hat „Radtag · 16. Mai · Tor 3 · Eintritt frei“ freigegeben.','Entwurf für den Druck',[
    ['Radtag',0,'Der Titel stimmt.'],['18. Mai',1,'Die 6 ist zur 8 geworden.'],['Treffpunkt Tor 8',1,'Der Treffpunkt ist Tor 3.'],['Eintritt frei',0,'Der Preis stimmt.']
  ],'Setze wichtige Schrift nach der Bildgenerierung als eigene Textebene ein.');
  box.bildpruefung.art='rad1';
  box.maske={kind:'mask',title:'Welche Fläche darf sich ändern?',why:'Die Maske schützt den Himmel und den Boden. Prüfe nach dem Bearbeiten gerade die Ränder der Zugfront.'};
  sort('wegewahl','Wie rettest du das Poster?',['Neu erzeugen','Lokal ausbessern','Textwerkzeug'],[
    ['Das ganze Motiv soll wechseln',0,'Kein Teil muss erhalten bleiben.'],['Ein Fleck auf der Jacke',1,'Markiere den Fleck mit einem schmalen Rand.'],['Tippfehler auf eigener Textebene',2,'Direktes Tippen erhält das Bild.'],['Kleines Schild im Hintergrund entfernen',1,'Die Umgebung liefert Hinweise zum Füllen.']
  ],'Je genauer etwas gleich bleiben soll, desto kleiner sollte der Eingriff sein.');
  chain('reihenfolge','Korrigiere das Plakat ohne Risiko.',['Original kopieren','Fehlerstelle markieren','Markierte Stelle neu füllen','Mit dem Original vergleichen','Geprüfte Kopie exportieren'],'Mit der Kopie kannst du immer wieder zum Startpunkt zurück.');
  wipe('vergleich','Eine Änderung war nicht bestellt.','turm1','turm1','Hafenfest · Tor 3','Hafenfest · Tor 8',['Das Meer','Die Tornummer','Die Lichtfarbe'],1,'Der Hintergrund ist identisch. Nur die kleine Ziffer ändert sich. Bei einem schnellen Blick fällt das kaum auf.');
  wipe('bildcheck','Nur „Tag“ sollte zu „Nacht“ werden.','zug0','zug1','Zug 7 · Tag','Zug 1 · Nacht',['Die Zugnummer stimmt nicht','Das Bild blieb hell','Die Schrift fehlt'],0,'Aus 7 wurde 1. Diese kleine Änderung reicht, um die Fassung zurückzugeben.');
  spot('uebergabe','Welche Angaben sind zu ungenau?','Jemand anderes soll nur das Logo links unten ersetzen.','Übergabe an die nächste Schicht',[
    ['Nimm das neueste Bild.',1,'Ein eindeutiger Dateiname fehlt.'],['Ersetze das Logo links unten.',0,'Ort und Ziel sind klar.'],['Mach den Rest etwas schöner.',1,'Der Rest soll unverändert bleiben.'],['Vergleiche danach die Schrift mit der Vorlage.',0,'Eine klare Kontrolle für die Abnahme.']
  ],'Nenne Datei, Stelle, Änderung und alles, was gleich bleiben soll.');

  rhythm('melodie','Baue die zweite Hälfte nach.',[1,0,1,1,1,0,1,1],[1,0,1,1,0,1,0,0],'Die letzten vier Schritte wiederholen den Anfang. Die gleiche Folge gibt dem Stück Wiedererkennungswert.');
  rhythm('hoervergleich','Wo fehlt im zweiten Takt ein Schlag?',[1,1,0,1,1,1,0,1],[1,1,0,1,1,0,0,1],'Ein einziger fehlender Schlag ändert die Betonung, obwohl das Tempo gleich bleibt.');
  scale('tonauftrag','Die Ansage geht im Song unter.','Musikpegel',8,10,'',x=>[['Stimme',7,10],['Musik',x,10]],x=>x===4,'Stell die Musik in diesem Modell genau drei Stufen unter die Stimme.','So entsteht Platz für die Worte. Ob die Ansage verständlich bleibt, hörst du am fertigen Clip.');
  rhythm('tontext','Wie klingt „regelmäßig, mit Pausen“?',[1,0,1,0,1,0,1,0],[1,0,1,0,0,1,1,1],'Der Text lässt viele Rhythmen zu. Mit einer konkreten Tonfolge hast du die Abstände genau festgelegt.');
  spot('tonfreigabe','Was hält den Upload noch auf?','Der Clip soll öffentlich hörbar sein. Die Ansage muss klar bleiben.','Protokoll des letzten Exports',[
    ['Intro und Ende sauber',0,'Kein Schnittfehler vermerkt.'],['Song nur für private Nutzung freigegeben',1,'Für den öffentlichen Clip fehlt die Freigabe.'],['Ortsname unter Musik kaum hörbar',1,'Ein wichtiges Wort geht verloren.'],['Auf zwei Handys getestet',0,'Mehrere Geräte helfen beim Abhören.']
  ],'Freigabe und Verständlichkeit sind zwei getrennte Prüfungen.');

  spot('termin','Was lässt sich jetzt schon ausschließen?','Gesucht ist der aktuelle Termin für das Sommerfest der Schule Nord in diesem Jahr.','Treffer aus der Suche',[
    ['Schule Nord · Sommerfest · Vorjahr',1,'Die Ausgabe ist veraltet.'],['Schule Süd · Sommerfest · dieses Jahr',1,'Der Name der Schule passt nicht.'],['Schule Nord · aktueller Festkalender',0,'Diese Quelle passt. Prüfe hier den Termin.']
  ],'Ein passender Titel reicht nicht. Jahr und Veranstalter zählen mit.');
  scale('zahl','Was steckt hinter „80 Prozent“?','Zustimmung unter 25 Antworten',12,25,' Stimmen',x=>[['Zustimmung',x,25],['Übrige Antworten',25-x,25]],x=>x===20,'Stelle die Zahl der Ja-Stimmen so ein, dass 80 % der 25 Antworten zustimmen.','20 von 25 haben zugestimmt. Wenn 100 eingeladen waren, fehlen noch 75 Meinungen.');
  sort('bewerbung','Was gehört in die Bewerbung?',['Bestätigt','Noch prüfen'],[
    ['Frist auf der aktuellen Ausschreibung',0,'Die Ausschreibung nennt genau diesen Platz.'],['Stundenzahl aus einem alten Forum',1,'Das kann für einen anderen Jahrgang gelten.'],['Kontakt aus der aktuellen Einladung',0,'Die Einladung bezieht sich auf dich.'],['Gehalt aus einer Chatantwort ohne Quelle',1,'Eine Zahl ist noch kein Beleg.']
  ],'Frage bei offenen Angaben direkt beim Betrieb nach.');
  scale('chat','Wann lohnt sich blindes Raten?','Abzug je Fehler',0,4,' Punkte',x=>[['Zwei Treffer zu je 3 Punkten',6,12],['Drei Fehler mit Abzug',3*x,12]],x=>x===2,'Ab welchem Abzug bringt Raten bei zwei Treffern und drei Fehlern genau null Punkte?','Zweimal 3 minus dreimal 2 ergibt 0. Die Bewertung ändert den Anreiz zu raten, aber sie liefert kein Wissen.');
  chain('weiterleiten','Korrigiere eine falsche Nachricht.',['Weiterleiten stoppen','Original suchen','Aktuellen Stand abgleichen','Korrektur mit Quelle in denselben Chat stellen'],'Wer die erste Nachricht gelesen hat, sollte auch die Korrektur sehen.');

  spot('kasse','Welche Posten sind abwählbar?','Du willst nur die Eintrittskarte als Handy-Ticket.','Warenkorb · Gesamt 23 €',[
    ['Eintritt · 16 €',0,'Die Karte brauchst du.'],['Pflichtgebühr · 2 €',0,'Laut Angebot bleibt sie im Preis.'],['Papierticket zusätzlich · 3 €',1,'Die digitale Karte reicht.'],['Freiwilliger Beitrag · 2 €',1,'Du darfst selbst über die Spende entscheiden.']
  ],'Ohne die beiden Extras zahlst du 18 €.');
  scale('abo','Ab wann lohnt sich das Jahresticket?','Genutzte Monate',3,12,' Monate',x=>[['Monatlich · 6 €',x*6,72],['Jahrespreis',48,72]],x=>x===9,'Finde den ersten Monat, in dem das Jahresticket günstiger ist.','Bei acht Monaten zahlst du gleich viel. Ab dem neunten sparst du mit dem Jahresticket.');
  chain('abmelden','Ein Klick fehlt noch.',['Abo in den Einstellungen öffnen','Kündigung auswählen','Rückholangebot ablehnen','Kündigung bestätigen','Bestätigung sichern'],'Eine Seite mit einem Rabattangebot kann wie das Ende des Vorgangs aussehen. Prüfe den bestätigten Endtermin.');
  box.zustimmung={kind:'toggle',title:'Gestalte ein faires Cookie-Fenster.',why:'Beide Wege sind direkt sichtbar, gleich auffällig und die Auswahl ist offen.'};
  scale('zahlen','Mehr Klicks, mehr zufriedene Leute?','Beschwerden bei Variante B',14,30,' Beschwerden',x=>[['A · 60 Abschlüsse',6,60],['B · 80 Abschlüsse',x,80]],x=>x===8,'Bei A beschweren sich 6 von 60. Erzeuge für B denselben Anteil.','8 von 80 und 6 von 60 sind jeweils 10 %. Die Zahl der Beschwerden allein kann täuschen.');
  chain('bauteile','Schick das Signal durch die Tür.',['Sensor erkennt Bewegung','Steuerung prüft die Freigabe','Motor erhält das Signal','Tür fährt auf'],'Eine Messung löst erst dann etwas aus, wenn die Steuerung darauf reagiert.');
  box.roboter={kind:'path',title:'Komm mit vier Zügen zur Ladestation.',why:'Du hast die Kiste umfahren. Ein festes Programm braucht bei einer neuen Kiste auch einen neuen Weg.'};
  sort('sensor','Wo würdest du zuerst nachsehen?',['Sensor','Steuerung','Antrieb'],[
    ['Leerer Weg, Messwert „belegt“',0,'Prüfe zuerst, ob der Messwert zur Szene passt.'],['Weg frei, Startsignal fehlt trotz Freigabe',1,'Die Messung stimmt. Die Steuerung muss den Befehl erzeugen.'],['Startsignal da, Motor steht',2,'Der Befehl ist da. Die Bewegung fehlt.']
  ],'Die Zuordnung ist ein erster Verdacht. Danach musst du die Ursache prüfen.');
  sort('system','Welches Teil hilft hier?',['Greifer','Sensor','Programm'],[
    ['Weiches Obst schonend halten',0,'Eine weiche Auflage verteilt den Druck.'],['Abstand zur Kiste messen',1,'Dafür brauchst du einen Messwert.'],['Bei roter Markierung stoppen',2,'Die Regel setzt das Farbsignal in einen Befehl um.']
  ],'Mechanik, Messung und Regeln übernehmen unterschiedliche Aufgaben.');
  chain('bestellungen','Vom Anruf bis zum Paket',['Bestellung aufnehmen','Menge in der gemeinsamen Liste speichern','Ware nach der Liste packen','Versand im selben Eintrag bestätigen'],'Eine gemeinsame Liste macht sichtbar, welcher Schritt schon erledigt ist.');
  sort('rechte','Vergib so wenig Zugriff wie möglich.',['Lesen','Bearbeiten','Kein Zugriff'],[
    ['Redaktion soll Tippfehler korrigieren',1,'Sie muss den Text ändern können.'],['Druckerei soll nur die Druckdatei sehen',0,'Lesen oder Herunterladen reicht.'],['Ehemaliges Teammitglied ohne Aufgabe',2,'Die Mitarbeit ist beendet.'],['Leitung soll nur gegenlesen',0,'Die Leitung braucht hier keine Bearbeitungsrechte.']
  ],'Entscheidend ist die aktuelle Aufgabe der Person.');
  sort('berufe','Wer übernimmt welchen Auftrag?',['Mechatronik','Automatisierung','Digitales Management'],[
    ['Mechanischen Greifer instand setzen',0,'Hier kommen Mechanik und Elektrik zusammen.'],['Programm der Bandsteuerung ändern',1,'Im Mittelpunkt steht die Ablaufsteuerung.'],['Bestellprozess im Betrieb neu organisieren',2,'Hier geht es um Abläufe, Kosten und Software im Betrieb.']
  ],'Das sind typische Schwerpunkte. In echten Teams überschneiden sich die Aufgaben.');
  sort('aufgaben','Was darf automatisch weiterlaufen?',['Feste Regel','Vorschlag prüfen','Mensch entscheidet'],[
    ['Stückzahl mal Einzelpreis',0,'Der Rechenweg steht fest.'],['Entwurf für eine Kundenmail',1,'Prüfe Wortwahl und Zusagen vor dem Versand.'],['Ausnahme bei einer Beschwerde erlauben',2,'Die Entscheidung braucht eine verantwortliche Person.']
  ],'Ein Vorschlag ist noch keine Freigabe.');
  spot('jugendhaus','Welche Stellen blockieren den Post?','Freigegeben sind Samstag, Jugendhaus West und das neutrale Plakat.','Vorschau · Beitrag',[
    ['Samstag im Jugendhaus West',0,'Ort und Tag passen.'],['Foto mit Gästen ohne geklärte Zustimmung',1,'Nimm das freigegebene Plakat.'],['Dazu der neue Chartsong, Freigabe offen',1,'Nutze nur Ton mit geklärter Freigabe.']
  ],'Ein korrekter Text reicht nicht, wenn Bild oder Ton ungeklärt sind.');
  wipe('flohmarkt','Prüfe die neue Plakatfassung.','rad2','rad2','Flohmarkt · 28 Stände','Flohmarkt · 34 Stände',['Nur die Farbe ist anders','Die Warteliste wurde mitgezählt','Der Titel fehlt'],1,'28 bestätigte Stände plus 6 auf der Warteliste ergeben keine 34 Zusagen.');
  box.flohmarkt.context='28 Stände sind bestätigt, 6 weitere warten.';
  scale('stream','Wann ist das Budget ausgeschöpft?','Zusätzliche Profile',1,5,' Profile',x=>[['Grundpreis plus Extras',8+x*3,24],['Monatliches Budget',17,24]],x=>x===3,'Der Tarif kostet 8 € plus 3 € je Profil. Nutze das Budget genau aus.','Drei Extras kosten zusammen 9 €. Mit den 8 € Grundpreis sind es 17 €.');
  chain('eigener-fall','Wie prüfst du einen Fund aus deinem Feed?',['Originalbeitrag sichern','Konkrete Behauptung herauslösen','Unabhängige Belege suchen','Unsicherheit benennen','Über das Teilen entscheiden'],'Mit diesem Ablauf kannst du auch ein eigenes Beispiel prüfen, ohne persönliche Daten hochzuladen.');
})();
