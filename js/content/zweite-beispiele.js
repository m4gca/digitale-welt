// A second, independent task for every introduction. Each key matches a lesson.
(() => {
  const cases=RL.moreStarts={};
  function find(id,title,context,doc,lines,why){cases[id]={kind:'spot',title,context,doc,lines,why};}
  function sort(id,title,bins,items,why){cases[id]={kind:'sort',title,bins,items,why};}
  function order(id,title,items,why){cases[id]={kind:'chain',title,items,why};}
  function pair(id,title,context,turns,why){cases[id]={kind:'pair',title,context,turns,why};}
  function scale(id,title,label,max,unit,hint,values,test,why,format){cases[id]={kind:'scale',title,label,initial:0,max,unit,hint,values,test,why,format};}
  function wipe(id,title,context,art,other,before,after,answers,correct,why){cases[id]={kind:'wipe',title,context,art,other,before,after,answers,correct,why};}
  function budget(id,title,context,limit,items,why){cases[id]={kind:'budget',title,context,limit,items,why};}

  pair('alltag','Hat der Bus wirklich Verspätung?','Eine App meldet „Ankunft in 8 Minuten“. Auf dem Papierfahrplan steht eine andere Zeit.',[
    ['Womit findest du heraus, wie die App rechnet?',['Die Uhrzeit auf beiden Handys vergleichen','In der App nach der Herkunft der Zeit schauen'],1,'Zwei Geräte können dieselbe Berechnung anzeigen.'],
    ['Die App verwendet den Standort des Busses und frühere Fahrzeiten. Was passiert nach einer Umleitung?',['Die Schätzung kann sich ändern.','Die App muss bei acht Minuten bleiben.'],0,'Die Umleitung kann die verbleibende Strecke verändern.']
  ],'Eine Prognose wird aus den verfügbaren Daten berechnet. Ob dafür KI eingesetzt wird, erkennst du an der Anzeige allein noch nicht.');
  find('lernen','Wo schummelt der Fototest?','Eine App soll Äpfel und Birnen auf fremden Fotos unterscheiden. Entferne alle Bilder, die dem Modell schon aus dem Training bekannt sein könnten.','Testordner',[
    ['Spiegelung von Trainingsfoto 18',1,'Die Früchte und die Lichtreflexe sind identisch.'],['Birne aus einem anderen Garten',0,'Diese Aufnahme ist neu.'],['Ausschnitt aus Trainingsfoto 7',1,'Auch dieser Ausschnitt kam schon im Training vor.'],['Apfel auf einem neuen Küchentisch',0,'Ein anderer Hintergrund ist ein sinnvoller Test.']
  ],'Wenn fast identische Bilder auf beiden Seiten auftauchen, wirkt ein Modell im Test oft stärker, als es im Alltag ist.');
  sort('fehlerquote','Welche Art von Fehler macht der Filter?',['Fehlalarm','Übersehen','Richtig entschieden'],[
    ['Echte Paketbestätigung landet im Spam',0,'Eine erwünschte Mail wurde fälschlich blockiert.'],['Werbemüll landet im Posteingang',1,'Der Filter hat Spam durchgelassen.'],['Schulmail erreicht die Klasse',2,'Die gewünschte Nachricht kam an.'],['Unerwünschte Massenmail wird abgefangen',2,'Spam wurde richtig erkannt.']
  ],'Ein einziger Prozentwert verrät dir nicht, ob du wichtige Nachrichten verpasst oder mehr Werbung lesen musst.');
  pair('entwicklung','Was hat sich beim Übersetzen verändert?','Ein altes Programm ersetzt „Bank“ immer durch „bank“. Das neue System kennt Beispiele mit Parkbänken und Geldinstituten.',[
    ['Welches Satzpaar testet den Einfluss des Zusammenhangs?',['„Ich sitze auf der Bank“ und „Ich zahle bei der Bank ein“','„Ich sitze auf der Bank“ und „Ich sitze auf einem Stuhl“'],0,'Halte das mehrdeutige Wort gleich und ändere seine Umgebung.'],
    ['Beide Sätze stimmen. Was brauchst du für einen fairen Vergleich beider Programme?',['Einen besonders schwierigen Satz nur für das neue Programm','Weitere unbekannte Satzpaare für beide Programme'],1,'Beide brauchen dieselben Bedingungen.']
  ],'Ein Beispiel zeigt, was möglich ist. Viele unabhängige Beispiele zeigen, wie verlässlich das Verfahren ist.');

  order('lernhilfe','Lernen, ohne die Lösung abzuschreiben',['Einen eigenen Lösungsweg ausprobieren','Die erste unklare Stelle markieren','Genau dafür einen Hinweis anfordern','Ohne Chat weiterrechnen','Mit einer neuen Aufgabe prüfen'],'Erst die neue Aufgabe zeigt dir, ob du das Verfahren selbst anwenden kannst.');
  sort('daten','Was braucht die Übersetzung wirklich?',['Beibehalten','Durch Kürzel ersetzen','Ganz weglassen'],[
    ['„Könnten Sie mir den Termin bestätigen?“',0,'Die Aussage soll übersetzt werden.'],['Name der Ansprechperson in der Anrede',1,'Ein Kürzel hält die Stelle für den Namen frei.'],['Angehängte Ausweiskopie',2,'Die Kopie hat mit der Formulierung nichts zu tun.'],['Gewünschte Sprache und höflicher Ton',0,'Beides beeinflusst die Übersetzung.']
  ],'Anrede und Namen kannst du nach dem Übersetzen wieder einsetzen. Auch eine Kombination aus Ort und Rolle kann jemanden erkennbar machen.');
  pair('entwurf','Ein Satz macht aus einer Idee eine Zusage','Im Protokoll steht „Die AG könnte bei trockenem Wetter draußen proben.“ Der Chat schreibt „Wir proben ab jetzt draußen.“',[
    ['Was ist verloren gegangen?',['Nur der Name der AG','Die Bedingung und die Unsicherheit'],1,'„Könnte“ und „bei trockenem Wetter“ sind entscheidend.'],
    ['Die Leitung gibt nur eine Möglichkeit frei. Welche Nachricht passt?',['Bei trockenem Wetter könnten wir draußen proben.','Bei trockenem Wetter proben wir immer draußen.'],0,'„Immer“ legt eine Regel fest, die niemand zugesagt hat.']
  ],'Prüfe bei einer Zusammenfassung auch kleine Wörter wie „kann“, „muss“ und „vielleicht“.');
  find('einsatz','Was hat der Chat dazuerfunden?','Du hast einmal einer Jugendgruppe beim Aufbau geholfen. Du nutzt privat eine Tabellen-App. Markiere alle übertriebenen Behauptungen.','Aus der Bewerbung',[
    ['Ich habe beim Aufbau einer Veranstaltung geholfen.',0,'Das ist belegt.'],['Ich leite seit Jahren ein Veranstaltungsteam.',1,'Aus einer Mithilfe wurde Leitungsverantwortung.'],['Privat arbeite ich mit einer Tabellen-App.',0,'Das entspricht der Angabe.'],['Ich erstelle beruflich Monatsabschlüsse.',1,'Dafür gibt es keinen Beleg.']
  ],'Eine gute Bewerbung hält Nachfragen stand. Ersetze eine große Behauptung durch eine konkrete Tätigkeit.');

  find('bildpaar','Welche Versuche taugen als Wiederholung?','Ausgangsbild mit Modell A, Startzahl 81, Text „Zug im Schnee“ und Querformat. Streiche alle Läufe, bei denen etwas verändert wurde.','Vergleichsprotokoll',[
    ['A · 81 · Zug im Schnee · quer',0,'Alle vier Angaben stimmen überein.'],['A · 18 · Zug im Schnee · quer',1,'Die Startzahl ist vertauscht.'],['B · 81 · Zug im Schnee · quer',1,'Ein anderes Modell kann anders rechnen.'],['A · 81 · Zug im Schnee · hoch',1,'Ein neues Seitenverhältnis verändert den Bildraum.']
  ],'Die Startzahl heißt auch Seed. Sie legt den Ausgangszufall fest. Software und weitere Einstellungen können das Ergebnis trotzdem beeinflussen.');
  order('rauschen','Wie kommt der Leuchtturm ins Bild?',['Zufallsmuster aus der Startzahl erzeugen','Erste Schätzung mit der Bildbeschreibung berechnen','Das Muster um einen kleinen Schritt verändern','Mit der neuen Fassung weitere Schritte berechnen','Das Ergebnis als Bild ausgeben'],'Bei vielen Bildmodellen laufen diese Schritte in einer kompakten Darstellung ab. Die sichtbaren Pixel entstehen erst am Ende.');
  sort('prompt','Was gehört in den Bildauftrag?',['Motiv','Bildaufbau','Separat setzen'],[
    ['Ein rotes Fahrrad an einer Hafenmauer',0,'Das ist der Gegenstand.'],['Rechts Platz für die Überschrift lassen',1,'Das steuert die Verteilung der Flächen.'],['Die genaue Anmeldeadresse',2,'Ein Textfeld lässt sich Buchstabe für Buchstabe prüfen.'],['Kamera knapp über dem Boden',1,'Der Blickwinkel ändert die Wirkung des Motivs.']
  ],'Lass dir eine passende Bildfläche erzeugen. Genaue Schrift lässt sich in einem Grafikprogramm zuverlässiger korrigieren.');
  wipe('versuchsplan','Kann das Licht allein den Unterschied erklären?','Beide Versuche nutzen dieselbe Startzahl.','bahn0','bahn3','Foto · Tag','Druck · Abend',['Nur die Tageszeit wechselt','Licht und Darstellungsstil wechseln','Nur der Ausschnitt wechselt'],1,'Wiederhole den Versuch mit derselben Stilvorgabe. Sonst kannst du den Einfluss des Lichts nicht trennen.');
  pair('bildserie','Ein Motiv fehlt in der Auswahl','Du erzeugst zwölf Bilder zu „Menschen im Beruf“. Eine Person wählt die drei besten aus. Nur diese drei sind im Beitrag zu sehen.',[
    ['Welche Bilder brauchst du, um die Häufigkeit von Arbeitskleidung zu zählen?',['Alle zwölf ursprünglichen Entwürfe','Die drei veröffentlichten Bilder'],0,'Die Auswahl kann Arbeitskleidung bevorzugen oder aussortieren.'],
    ['In neun von zwölf Bildern ist Arbeitskleidung zu sehen. Was folgt daraus?',['Das Modell zeichnet immer zu 75 % solche Kleidung.','In dieser Serie lag der Anteil bei 75 %.'],1,'Ein anderer Auftrag oder andere Startzahlen können anders ausfallen.']
  ],'Die Auswahl der gezeigten Bilder kann ein zweiter Filter sein. Dokumentiere auch die verworfenen Ergebnisse.');
  wipe('bildpruefung','Passt die Freigabe noch?','Der Auftrag lautet „Logo unverändert, Termin auf den 16. Mai verschieben“.','rad0','rad0','RADCAMP · 14. Mai','RADCLUB · 16. Mai',['Nur der Termin ist falsch','Auch der Vereinsname wurde geändert','Alles ist freigegeben'],1,'Ein korrekter Termin kann einen zweiten Fehler verdecken. Prüfe jedes geschützte Element einzeln.');

  find('maske','Wo ist die Auswahl zu groß?','Nur ein Fleck auf dem linken Ärmel soll verschwinden. Markiere die Bereiche, die aus der Maske herausmüssen.','Auswahlprotokoll',[
    ['Fleck auf dem Ärmel',0,'Das ist der Auftrag.'],['Schriftzug am Rücken',1,'Die Schrift liegt außerhalb der Reparatur.'],['Schmaler Stoffrand direkt um den Fleck',0,'Etwas Umgebung kann den Übergang erleichtern.'],['Zweite Person im Hintergrund',1,'Für den Ärmel ist sie unnötig.']
  ],'Beim Inpainting wird der markierte Teil neu gefüllt. Eine ungeprüfte Maske kann auch unbeteiligte Elemente verändern.');
  pair('wegewahl','Soll der Hintergrund wirklich neu entstehen?','Eine Person auf dem Teamfoto bittet darum, nicht im öffentlichen Beitrag zu erscheinen. Sie steht ganz außen.',[
    ['Welche Fassung kannst du direkt prüfen?',['Die Person und ihren Schatten vollständig abschneiden','Das ganze Team mit KI neu zeichnen'],0,'Beim Neuzeichnen können Gesichter und Kleidung aller Personen wechseln.'],
    ['Im Schaufenster ist noch das Spiegelbild zu sehen. Was jetzt?',['Nur das Gesicht im Vordergrund kontrollieren','Auch die Spiegelung entfernen oder ein anderes Foto wählen'],1,'Eine Spiegelung kann die Person weiterhin erkennbar machen.']
  ],'Prüfe den fertigen Ausschnitt in der Größe, in der du ihn veröffentlichst. Berücksichtige auch die Freigaben der übrigen Personen.');
  sort('reihenfolge','Welche Datei erfüllt welchen Zweck?',['Unberührte Vorlage','Weiterbearbeitung','Veröffentlichung'],[
    ['Direkte Kopie von der Kamera',0,'Sie bleibt als Rückweg erhalten.'],['Mehrere Ebenen und eine änderbare Maske',1,'In dieser Fassung kannst du Kanten verbessern.'],['Geprüftes, verkleinertes Webbild',2,'Diese Fassung passt in den Beitrag.'],['Datei mit separater Überschrift',1,'Die Schrift ist noch veränderbar.']
  ],'Halte Original, Arbeitsdatei und veröffentlichte Fassung auseinander. So musst du eine Korrektur nicht von vorn beginnen.');
  find('vergleich','Deckt der Vergleich dieselbe Stelle ab?','Du willst zwei Fassungen exakt übereinanderlegen. Streiche alle Schritte, die einen Versatz erzeugen.','Einstellungen',[
    ['Beide Bilder am gleichen Eckpunkt ausrichten',0,'Das ist eine gute gemeinsame Referenz.'],['Nur Fassung B um 5 % vergrößern',1,'Dadurch wandern die Außenkanten auseinander.'],['Beide auf dieselbe Größe bringen',0,'Gleiche Abmessungen helfen beim Vergleich.'],['Nur links den Rand wegschneiden',1,'Die Bildausschnitte unterscheiden sich danach.']
  ],'Ein Versatz kann wie eine inhaltliche Änderung aussehen. Richte beide Fassungen zuerst an festen Punkten aus.');
  order('bildcheck','Eine störende Kante im Druck',['Original und Export deckungsgleich öffnen','Den Rand der bearbeiteten Fläche vergrößern','Die helle Kante in der Maske korrigieren','Eine neue Druckdatei exportieren','Genau diesen Export im Zielformat prüfen'],'Auch beim Verkleinern oder Speichern entstehen sichtbare Kanten. Die finale Datei ist die entscheidende Probe.');
  wipe('uebergabe','Welche Fassung gehört in den Druck?','Freigegeben ist Fassung 7 mit Treffpunkt West.','turm2','turm2','V6 · Eingang Ost','V7 · Eingang West',['Die linke','Die rechte','Beide, der Turm ist gleich'],1,'Notiere Dateiname und Freigabe gemeinsam. Eine ähnliche Vorschau ist kein sicherer Versionsnachweis.');

  sort('melodie','Wie bleibt das Erkennungsmotiv erhalten?',['Genauer Erhalt','Neue Variante'],[
    ['Originalaufnahme am Anfang einsetzen',0,'Das Anfangssignal bleibt identisch.'],['„Klingt genauso“ in den Auftrag schreiben',1,'Eine Beschreibung enthält keine exakten Audiodaten.'],['Originalspur kopieren und sperren',0,'Die Kopie kann unverändert abgespielt werden.'],['Dieselben Noten mit einem neuen Instrument spielen',1,'Die Tonhöhen bleiben, die Klangfarbe wechselt.']
  ],'Ein Motiv kann wiedererkennbar sein, obwohl seine Aufnahme anders klingt. Kläre vorab, welche Art von Übereinstimmung zählt.');
  pair('hoervergleich','Lauter oder wirklich besser?','Zwei Versionen desselben Songs laufen im Kopfhörer. Die zweite ist deutlich lauter und bekommt mehr Stimmen.',[
    ['Was änderst du zuerst?',['Die Titel der Songs','Die Lautstärke auf ein ähnliches Niveau bringen'],1,'Lautstärke beeinflusst den ersten Eindruck.'],
    ['Wie prüfst du, ob die Reihenfolge mitentscheidet?',['Eine zweite Gruppe hört B zuerst.','Alle hören A dreimal vor B.'],0,'Wechsle die Reihenfolge zwischen den Gruppen.']
  ],'Ein Blindvergleich verdeckt die Namen. Vergleichbare Lautstärke und wechselnde Reihenfolge kontrollieren zwei weitere Einflüsse.');
  cases.tonauftrag={kind:'rhythm',title:'Ein kurzer Jingle vor der Ansage',goal:[1,1,1,0,1,1,1,0],initial:[1,1,1,0,1,0,0,1],why:'Die Pause am Ende lässt der Stimme Platz. Für Sprache kannst du zusätzlich die Musikspur absenken.'};
  find('tontext','Widersprüche im Musikauftrag','Das Intro soll rein instrumental sein, gleichmäßig laufen und leise ausklingen. Entferne alle Zusätze, die dagegen sprechen.','Auftrag für den Generator',[
    ['Ruhiges Klavier ohne Gesang',0,'Das ist instrumental.'],['Gesprochene Begrüßung im Intro',1,'Auch gesprochener Text ist eine Stimme.'],['Konstanter Puls',0,'Das passt zum gleichmäßigen Verlauf.'],['Am Schluss ein harter Abbruch',1,'Gewünscht ist ein sanftes Ausklingen.']
  ],'Ein klarer Musikauftrag nennt Klang, Verlauf und Platz für andere Spuren. Höre trotzdem das ganze Ergebnis an.');
  budget('tonfreigabe','Was passt in das Budget für den Clip?','Du brauchst Musik für eine öffentliche Vorführung und eine verständliche Tonmischung. Wähle die günstigste passende Kombination.',30,[
    ['Privatlizenz',6,false,'Die Vorführung ist öffentlich.'],['Lizenz für die Vorführung',18,true,'Die Vorführung ist abgedeckt.'],['Sprachmix und Hörprobe',9,true,'Die Ansage wird geprüft.'],['Zusätzlicher Klingelton',4,false,'Der Klingelton ist für den Clip entbehrlich.']
  ],'Die passende Auswahl kostet 27 €. Bei einem echten Auftrag vergleichst du den genauen Nutzungsumfang der Angebote.');
  order('termin','Ein neuer Termin im Gruppenchat',['Den betroffenen Kurs aus der Nachricht ermitteln','Die Kursseite dieses Jahrgangs öffnen','Die jüngste Mitteilung mit dem Kalender vergleichen','Bei einem Widerspruch die Kursleitung fragen','Die bestätigte Zeit mit Quelle teilen'],'Die neueste Nachricht im Chat kann ein alter Screenshot sein. Entscheidend ist das Datum der ursprünglichen Auskunft.');
  pair('zahl','Die Zahl im Titel hat sich verdoppelt','Eine Umfrage meldet „Doppelt so viele fahren Rad“. Letztes Jahr antworteten 20 Personen, diesmal 60. Die Anzahl der Radfahrenden stieg von 8 auf 16.',[
    ['Welche Rechnung prüft den Anteil?',['8 von 20 mit 16 von 60 vergleichen','Nur die Differenz 16 minus 8 ausrechnen'],0,'Bei verschiedenen Gruppengrößen brauchst du beide Nenner.'],
    ['Der Anteil sank von 40 % auf rund 26,7 %. Was trifft zu?',['Die Zahl und der Anteil sind gestiegen.','Mehr Nennungen, aber ein kleinerer Anteil unter den Antworten.'],1,'16 Nennungen stammen diesmal aus einer dreimal so großen Gruppe.']
  ],'Eine Überschrift kann rechnerisch stimmen und gleichzeitig einen falschen Eindruck erzeugen.');
  find('bewerbung','Das Praktikum in der falschen Filiale','Die Ausschreibung nennt Standort Mitte, Start im August, Bewerbung über das Portal. Entferne alle ungesicherten Behauptungen.','Antwort eines Chatbots',[
    ['Die Stelle beginnt im August.',0,'Das steht im Dokument.'],['Bewirb dich per Direktnachricht.',1,'In der Ausschreibung steht das Portal.'],['Für den Standort Nord gelten dieselben Bedingungen.',1,'Ein anderer Standort ist hier nicht beschrieben.'],['Die Stelle gehört zur Filiale Mitte.',0,'Der Ort stimmt.']
  ],'Ein Chat kann Regeln ähnlicher Angebote vermischen. Vergleiche Standort und Bewerbungsweg mit derselben Anzeige.');
  sort('chat','Welche Sätze trägt die Quelle?',['Belegt','Widersprochen','Offen'],[
    ['Quelle „30 Plätze“ · Chat „Es gibt 30 Plätze“',0,'Beide nennen die Kapazität.'],['Quelle „Anmeldung nötig“ · Chat „Ohne Anmeldung“',1,'Diese Voraussetzungen schließen sich aus.'],['Quelle „Anmeldung nötig“ · Chat „Es gibt eine Warteliste“',2,'Das Anmeldeverfahren sagt dazu nichts.'],['Quelle „30 Plätze“ · Chat „Schon ausgebucht“',2,'Die Zahl der Anmeldungen fehlt.']
  ],'Offen bedeutet, dass du weiterprüfen musst. Eine fehlende Angabe ist noch kein Beweis für das Gegenteil.');
  pair('weiterleiten','Das Gerücht steht schon im Klassenchat','Du hast „Morgen fällt Mathe aus“ geteilt. Die Schule meldet lediglich einen Raumwechsel.',[
    ['Welcher erste Schritt erreicht die bisherigen Leser?',['Nur den eigenen Beitrag löschen','Eine sichtbare Korrektur im selben Chat senden'],1,'Bereits gelesene Nachrichten verschwinden nicht aus dem Gedächtnis.'],
    ['Die Schule nennt Raum 14 für Kurs B. Was schreibst du?',['Kurs B hat Mathe in Raum 14. Hier ist die Mitteilung.','Alle Kurse wechseln in Raum 14.'],0,'Die Quelle nennt nur einen Kurs.']
  ],'Eine Korrektur ist am hilfreichsten, wenn sie den betroffenen Kreis und die richtige Information sofort nennt.');

  budget('kasse','Zwei Karten, ein gemeinsames Budget','Ihr wollt zu zweit hinein und habt 34 €. Das Portal verlangt die Buchungsgebühr einmal pro Bestellung. Nehmt nur das Nötige.',34,[
    ['Zwei reguläre Tickets',28,true,'Die beiden Karten gehören in die Bestellung.'],['Buchungsgebühr',3,true,'Sie fällt einmal für beide Karten an.'],['Papierversand',4,false,'Das Handyticket ist enthalten.'],['Zusatzschutz',2,false,'Der Schutz ist freiwillig.']
  ],'Mit 31 € bleibt ihr unter dem Limit. Dass noch Geld übrig ist, macht ein Extra nicht notwendig.');
  find('abo','Wirklich jederzeit kündbar?','Ein Monatsabo verlängert sich automatisch. Die Kündigung wirkt zum Ende des bezahlten Monats. Einen Testmonat gibt es nur für Neukunden. Markiere falsche Aussagen.','Kurzfassung der App',[
    ['Das Abo endet nach einem Monat von selbst.',1,'Es verlängert sich automatisch.'],['Auch bisherige Kunden testen kostenlos.',1,'Der Testmonat gilt nur für Neukunden.'],['Du kannst heute die nächste Verlängerung stoppen.',0,'Die bezahlte Zeit bleibt dabei bestehen.'],['Mit dem Klick bekommst du sofort den ganzen Preis zurück.',1,'Eine Erstattung wurde nicht zugesagt.']
  ],'Achte getrennt auf den Kündigungszeitpunkt, das tatsächliche Vertragsende und eine mögliche Erstattung.');
  pair('abmelden','Welche Bestätigung zählt?','Nach deiner Kündigung erscheint „Schade, dass du gehst“. Darunter stehen eine Pause und ein Link „Kündigung fortsetzen“.',[
    ['Was führt zum gewünschten Ende?',['Kündigung fortsetzen','Die angebotene Pause einschalten'],0,'Eine Pause kann das Abo später automatisch wieder starten.'],
    ['Du erhältst eine E-Mail. Welche Zeile bestätigt das Ende?',['„Wir haben deine Anfrage erhalten.“','„Dein Abo endet am 31. Juli. Es folgt keine Verlängerung.“'],1,'Der Eingang einer Anfrage sagt noch nichts über das Vertragsende.']
  ],'Sichere die Bestätigung mit eindeutigem Enddatum. So kannst du eine spätere Abbuchung leichter klären.');
  find('zustimmung','Was lenkt die Entscheidung?','Beide Möglichkeiten sollen gleich leicht erreichbar sein. Markiere die Gestaltungstricks.','Entwurf für die App',[
    ['Annehmen direkt auf der ersten Seite',0,'Ein direkter Weg ist sinnvoll, wenn es ihn für beide Optionen gibt.'],['Ablehnen nur im dritten Untermenü',1,'Der Weg ist unnötig lang.'],['„Nein, mir ist gute Musik egal“',1,'Der Text wertet die Ablehnung ab.'],['Zwecke einzeln und verständlich erklärt',0,'Das hilft beim Entscheiden.']
  ],'Die Reihenfolge der Klicks und die Wortwahl können eine Entscheidung genauso lenken wie Farben.');
  scale('zahlen','Welche Version führt zu mehr Beschwerden?','Beschwerden bei B',20,' Beschwerden','Version A hat 4 Beschwerden bei 40 Käufen. B hat 100 Käufe. Finde die kleinste Zahl, bei der B anteilig schlechter ausfällt.',x=>[['A · 40 Käufe',4,40],['B · 100 Käufe',x,100]],x=>x===11,'Bei 10 Beschwerden herrscht Gleichstand. Erst 11 von 100 liegen über den 10 % von A.');

  sort('bauteile','Warum bleibt die automatische Tür offen?',['Messung','Entscheidung','Bewegung'],[
    ['Lichtschranke meldet eine Person',0,'Das ist das Eingangssignal.'],['Steuerung wartet bis zum freien Durchgang',1,'Hier wird eine Bedingung geprüft.'],['Motor bewegt die Tür',2,'Der Antrieb setzt den Befehl um.'],['Kontakt meldet die Endposition',0,'Auch die Endposition kann gemessen werden.']
  ],'Ein Messwert kann eine Bewegung auslösen oder bestätigen, dass sie abgeschlossen ist.');
  order('roboter','Ein anderer Weg durch das Lager',['Start am Eingang festlegen','Bis zur ersten Abzweigung fahren','Dort zum freien Gang abbiegen','Im freien Gang bis zum Ziel fahren','Am Ziel den Stopp bestätigen'],'„Rechts“ ist nur mit einer bekannten Blickrichtung eindeutig. Notiere beim Planen auch die Startrichtung.');
  scale('sensor','Wann schlägt der Füllstandsmelder an?','Grenzwert',10,' Liter','Der Tank enthält 6 Liter. Die Anzeige leuchtet, sobald der Inhalt mindestens so groß ist wie der Grenzwert. Finde den höchsten Wert, bei dem sie noch leuchtet.',x=>[['Inhalt',6,10],['Grenzwert',x,10]],x=>x===6,'Bei genau 6 Litern ist die Bedingung noch erfüllt. „Größer als“ würde beim gleichen Wert anders entscheiden.','liter');
  pair('system','Zwei gleich schwere Pakete','Ein Förderband sortiert Kartons nach Gewicht. Eine kleine und eine große Schachtel wiegen beide 400 Gramm.',[
    ['Kann die Waage beide Größen sicher unterscheiden?',['Ja, wenn man genauer rundet.','Nein, beide liefern denselben Messwert.'],1,'Genaueres Runden fügt keine Größeninformation hinzu.'],
    ['Gesucht ist die Höhe. Welche Ergänzung passt?',['Abstand zur Oberseite bei fester Bandhöhe messen','Das Gewicht ein zweites Mal speichern'],0,'Die zweite Wägung beantwortet dieselbe Frage wie die erste.']
  ],'Eine bessere Auswertung kann ein fehlendes Merkmal nicht immer ersetzen. Manchmal braucht das System einen anderen Sensor.');

  find('bestellungen','Ein Fehler wandert durch die Lieferkette','Bestellt sind zwölf rote Mappen. Nach telefonischer Korrektur gelten fünfzehn blaue. Markiere alle Unterlagen mit veralteten Angaben.','Auftrag 318',[
    ['Zentrale Liste · 15 blau',0,'Beide Änderungen sind enthalten.'],['Packzettel · 15 rot',1,'Die Menge stimmt, die Farbe fehlt.'],['Rechnung · 12 blau',1,'Die Farbe stimmt, die Anzahl ist alt.'],['Versandfreigabe · 15 blau',0,'Die Daten entsprechen der Änderung.']
  ],'Eine zentrale Liste hilft nur dann, wenn Packzettel und Rechnung die aktuelle Fassung übernehmen.');
  order('rechte','Eine Gastfreigabe endet',['Die richtige Projektdatei bestimmen','Leserechte für den Gast einrichten','Die Gastansicht überprüfen','Nach der Abgabe den Zugriff entziehen','Mit der Gastansicht die Sperre prüfen'],'Ein verschickter Link kann weiter funktionieren, obwohl die Zusammenarbeit vorbei ist. Plane auch das Ende der Freigabe.');
  pair('berufe','Welche Ausbildung passt zum Interesse?','Elif interessiert sich für Technik. Im Praktikum gefiel ihr besonders, mit dem Team den Weg einer Bestellung durch die Firma zu verbessern.',[
    ['Welche Tätigkeit passt am ehesten?',['Geschäftsabläufe untersuchen und passende Software auswählen','Eine einzelne mechanische Baugruppe zusammensetzen'],0,'Das Beispiel dreht sich um die Verbindung von Abläufen und Software.'],
    ['Wie prüft Elif, ob die Stelle im Betrieb dazu passt?',['Nur auf den Berufstitel schauen','Nach einem typischen Auftrag für Auszubildende fragen'],1,'Ein Titel allein beschreibt den Arbeitsalltag kaum.']
  ],'Lass dir zeigen, welche Entscheidungen Auszubildende selbst treffen und womit sie im Betrieb arbeiten.');
  find('aufgaben','Welche Entscheidungen brauchen Rückfragen?','Die Software darf bestätigte Positionen addieren. Rabatte und Abweichungen müssen im Team geprüft werden. Markiere die beiden Grenzfälle.','Vorschläge im System',[
    ['Vier bestätigte Artikel zu je 8 € addieren',0,'Das ist eine freigegebene Rechenregel.'],['Einem Stammkunden 15 % Sonderrabatt versprechen',1,'Der Nachlass ist nicht freigegeben.'],['Zwei ähnliche Bestellungen automatisch zusammenlegen',1,'Beide könnten beabsichtigt sein.'],['Den bestätigten Gesamtbetrag auf den Lieferschein übertragen',0,'Die Angabe ist bereits geprüft.']
  ],'Ein Vorschlag darf sichtbar werden, bevor er ausgeführt wird. So kannst du Ausnahmen klären, ohne falsche Zusagen zu verschicken.');

  budget('jugendhaus','Der Freigabeplan fürs Sommerfest','Für 45 € braucht ihr ein freigegebenes Motiv und einen gedruckten Aushang. Eigene Musik ist für ein Plakat überflüssig.',45,[
    ['Geprüfte Illustration',14,true,'Das Motiv darf auf das Plakat.'],['Druck der Aushänge',26,true,'Die Aushänge müssen gedruckt werden.'],['Ungeklärtes Gruppenfoto',0,false,'Kostenlos bedeutet nicht automatisch freigegeben.'],['Musikpaket',5,false,'Ein Papierplakat braucht keine Tonspur.']
  ],'40 € erfüllen die Vorgaben. Die übrigen 5 € bleiben als Reserve.');
  scale('flohmarkt','Wie viele Zusagen sind möglich?','Zusätzliche Zusagen',6,' Zusagen','28 Plätze sind vergeben. In die Halle passen 32 Stände. Hol so viele Personen wie möglich von der Warteliste, ohne die Halle zu überbuchen.',x=>[['Standzusagen',28+x,34],['Plätze in der Halle',32,34]],x=>x===4,'Vier Personen können nachrücken. Zwei bleiben auf der Warteliste.','count');
  budget('stream','Welche Extras müssen mit?','Ihr braucht drei unabhängige Profile und Offline-Wiedergabe. Der Grundtarif enthält zwei Profile. Findet die günstigste passende Zusammenstellung.',17,[
    ['Grundtarif mit zwei Profilen',9,true,'Ohne Grundtarif lassen sich keine Extras buchen.'],['Ein weiteres Profil',3,true,'Damit sind alle drei Personen versorgt.'],['Offline-Wiedergabe',4,true,'Die Funktion ist ausdrücklich gewünscht.'],['Bildqualität Plus',1,false,'Mehr Bildqualität war nicht gefordert.']
  ],'16 € im Monat sind 192 € im Jahr. Ein kleines Extra verändert auch die Jahreskosten.');
  sort('eigener-fall','Wie belastbar ist der Fund?',['Direkter Beleg','Nur ein Hinweis','Kein unabhängiger Beleg'],[
    ['Aktuelle Terminseite des Veranstalters',0,'Sie nennt den fraglichen Termin selbst.'],['Foto einer alten Eintrittskarte',1,'Es hilft bei der Suche, kann aber veraltet sein.'],['Drei wortgleiche Kopien derselben Meldung',2,'Sie alle können denselben Fehler übernehmen.'],['Ein Chat verweist nur auf den ursprünglichen Post',2,'Der Verweis führt zum Ausgangspunkt zurück.']
  ],'Zähle unabhängige Ursprünge. Zehn geteilte Kopien können auf genau einer ungeprüften Aussage beruhen.');
})();
