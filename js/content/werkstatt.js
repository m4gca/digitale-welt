(() => {
  const cases = {};
  const q = (prompt, correct, options) => ({prompt,correct,options});
  const image = (file,alt,caption,crops) => ({file,alt,caption,width:1180,height:787,crops});
  const table = (caption,heads,rows) => ({caption,heads,rows});
  const flow = (caption,steps) => ({caption,steps});

  cases.fehlerquote = {
    title:'Die Prüfkamera vor dem Schichtwechsel',
    briefing:'Eine Prüfkamera soll eingedrückte Dosen markieren, bevor sie verpackt werden. Der Lieferant schreibt: „95 Prozent der Entscheidungen stimmen.“ Das klingt gut. Eure Werkstatt hat im Nachtdienst jedoch weniger Licht und kann pro 100 Dosen höchstens acht intakte Dosen von Hand nachprüfen. Entscheidet, für welche Einstellung der Test eine Freigabe trägt, und was ihr zuerst nachtestet.',
    image:image('dosen-pruefung.jpg','Zwei leere Metalldosen auf einer grauen Ablage, links glatt, rechts deutlich eingedrückt.','Bei einem brauchbaren Test braucht ihr Beispiele mit und ohne Delle. Fragt euch auch, was sich ändert, wenn der Schatten über der Delle liegt.'),
    documents:[
      {title:'A · Testbogen für die Tagschicht',open:true,
        text:'Im ersten Test mit normalem Licht sind 20 der 100 Dosen tatsächlich beschädigt. 15 davon werden entdeckt. Fünf passieren die Kamera. Alle 80 intakten Dosen bleiben unbeanstandet. Damit sind 95 von 100 Entscheidungen richtig. Die Erkennungsquote für die beschädigten Dosen lautet dagegen 15 geteilt durch 20, also 75 Prozent.'},
      {title:'B · Vergleich im Nachtdienst',open:true,
        text:'Das Team betrachtet dieselben 100 Beispiele bei schwächerem Licht. Eine niedrige Schwelle löst eher einen Alarm aus. Eine hohe Schwelle wartet auf deutlichere Hinweise.',
        table:table('20 beschädigte und 80 intakte Dosen',['Schwelle','Fehler erkannt','Fehler übersehen','Intakte Dosen markiert'],[['Niedrig','19','1','13'],['Mittel','17','3','7'],['Hoch','13','7','2']])},
      {title:'C · Vorgabe für einen neuen Test',
        text:'Die Schichtleitung möchte bei höchstens acht Fehlalarmen so wenige Defekte wie möglich übersehen. Der zweite Test soll neue Dosen verwenden. Die Testperson kennt für jede Dose das tatsächliche Ergebnis einer unabhängigen Sichtprüfung. Die Beleuchtung und der Kamerawinkel sollen so sein wie im Betrieb.'}
    ],
    questions:[
      q('Welche Aussage trägt der erste Test?',1,[
        ['95 Prozent der Dellen werden erkannt.','Die Gesamtquote zählt auch die 80 Dosen, die das System richtig als unauffällig bewertet hat.'],
        ['75 Prozent der tatsächlich beschädigten Dosen werden erkannt.','15 von 20 sind 75 Prozent. Das beantwortet hier die Frage nach den Dellen.'],
        ['Die Kamera macht im Nachtdienst fünf Fehler.','Der erste Test beschreibt die Tagschicht. Der Vergleich bei schwachem Licht steht in Unterlage B.']
      ]),
      q('Welche Einstellung passt zur Vorgabe in C?',2,[
        ['Niedrig','Die Einstellung übersieht nur eine Delle, markiert aber 13 intakte Dosen. Das sind mehr als acht.'],
        ['Hoch','Zwei Fehlalarme liegen unter dem Limit. Mit der mittleren Schwelle könnt ihr mehr Dellen erkennen, ohne das Limit zu überschreiten.'],
        ['Mittel','Sieben Fehlalarme bleiben unter der Grenze. Unter den beiden passenden Einstellungen übersieht „mittel“ weniger Dellen.']
      ]),
      q('Welche neue Stichprobe ist als Gegenprobe am stärksten?',0,[
        ['Neue Dosen mit unterschiedlich starken Dellen und intakte Dosen bei betrieblichem Licht.','Der Test hält die Betriebsbedingungen ein und kann beide Fehlerarten sichtbar machen.'],
        ['Nur die 15 schon richtig erkannten Dosen erneut aufnehmen.','Dann fehlen sowohl die Grenzfälle als auch neue intakte Dosen.'],
        ['100 neue Fotos bei Tageslicht und nur die Gesamtquote vergleichen.','So lässt sich die Behauptung über die Nachtschicht nicht gezielt prüfen.']
      ])
    ],
    finishTitle:'Entscheidung an die nächste Schicht übergeben',
    finish:'Nenne eine vorläufige Einstellung und belege sie mit zwei Zahlen aus B. Formuliere außerdem, unter welcher Beobachtung ihr die Einstellung ändern würdet.',
    solution:'„Wir versuchen die mittlere Schwelle. Im Test bleiben sieben intakte Dosen zur Nachprüfung und drei Dellen werden übersehen. Wir wiederholen den Test mit neuen Dosen. Wenn dabei regelmäßig mehr als acht Fehlalarme auftreten, prüfen wir Beleuchtung und Schwelleneinstellung erneut.“ Eine Freigabe für dauerhaften Betrieb folgt erst aus der erneuten Prüfung.'
  };

  cases.entwurf = {
    title:'Eine hilfreiche Antwort aus zwei widersprüchlichen Notizen',
    briefing:'Du hilfst im Büro eines Lerncafés. Ein Chatbot erstellt einen Entwurf für den Gruppenchat mit Informationen zu einem offenen Werkstattabend. Die KI verarbeitet einen älteren Aushang und eine aktuelle E-Mail gemeinsam. Das Ergebnis soll freundlich sein und in drei Sätzen erklären, wer kommen kann, was es kostet und wie man sich anmeldet.',
    documents:[
      {title:'A · Alter Aushang',text:'Im letzten Durchgang war die Teilnahme ohne Anmeldung möglich. Stiftungsgelder deckten Materialien und Ersatzteile ab. Die Werkstatt benutzte damals den Eingang an der Straße.'},
      {title:'B · Aktuelle Nachricht der Leitung',open:true,text:'Dieser Durchgang findet am Hofeingang statt. Die Plätze sind begrenzt, eine bestätigte Anmeldung per Nachricht ist Voraussetzung. Die Teilnahme ist kostenlos. Ersatzteile bezahlt man bei Bedarf selbst. Der Zugang zur Werkstatt ist über den Hof stufenlos. Ob der Weg zu den Toiletten stufenlos ist, wurde noch nicht bestätigt.'},
      {title:'C · KI-Entwurf',open:true,text:'„Komm ohne Anmeldung zum barrierefreien Werkstattabend am Hofeingang. Teilnahme und Ersatzteile sind wie immer kostenlos. Bring dein kaputtes Gerät einfach mit, wir reparieren es auf jeden Fall.“',
        flow:flow('Vom Eingabetext zur Veröffentlichung',[['Fakten auswählen','Angaben aus B von älteren Angaben unterscheiden.'],['Entwurf formulieren','Kein zusätzliches Versprechen ergänzen.'],['Freigabe prüfen','Jede Aussage zur Quelle zurückverfolgen.']])}
    ],
    questions:[
      q('Welche Formulierung ist bei der Zugänglichkeit gedeckt?',0,[
        ['Die Werkstatt erreichst du über den Hof stufenlos.','Damit bleibt die Aussage auf den geprüften Bereich begrenzt.'],
        ['Das Gebäude ist vollständig barrierefrei.','Zu anderen Bereichen, besonders den Toiletten, liegt keine sichere Angabe vor.'],
        ['Der Eingang an der Straße ist stufenlos.','In B ist ausdrücklich der Hofeingang genannt.']
      ]),
      q('Welcher Satz trennt die Kosten richtig?',2,[
        ['Teilnahme und Teile kosten eventuell etwas.','Die Teilnahme ist ausdrücklich kostenlos. Nur die Ersatzteile können Kosten verursachen.'],
        ['Das Ersatzteil ist kostenlos, der Abend kostet etwas.','Die Angaben sind vertauscht.'],
        ['Die Teilnahme ist kostenfrei. Benötigte Ersatzteile bezahlst du selbst.','So bleiben Grundangebot und mögliche Zusatzkosten getrennt.']
      ]),
      q('Was soll der Schreibauftrag mit A und B machen?',1,[
        ['Widersprüche so zusammenfassen, dass sie möglichst locker klingen.','Das ändert nichts daran, welche Regeln tatsächlich gelten.'],
        ['Nur B für verbindliche Angaben verwenden und offengebliebene Punkte kennzeichnen.','Das verhindert, dass die alte Anmelderegel als aktuelle Zusage erscheint.'],
        ['Immer die konkrete Angabe wählen, auch bei unbekannter Herkunft.','Eine konkrete falsche Angabe ist für den Aushang besonders problematisch.']
      ])
    ],
    finishTitle:'Schreib die Nachricht neu',
    finish:'Erstelle drei verständliche Sätze. Wenn jemand nach einer barrierefreien Toilette fragt, ergänze knapp, was du zusätzlich klären müsstest.',
    solution:'„Melde dich für den Werkstattabend an und warte auf die Bestätigung. Die Teilnahme ist kostenlos, benötigte Ersatzteile bezahlst du selbst. Über den Hofeingang kommst du stufenlos zur Werkstatt.“ Ob dieser Zugang auch bis zu den Toiletten reicht, beantwortet die Leitung nach einem Check vor Ort.'
  };

  cases.prompt = {
    title:'Ein Motiv für Aushang und Handy',
    briefing:'Die Fahrradwerkstatt im Viertel plant einen Reparaturnachmittag. Das Team braucht zwei Fassungen desselben visuellen Auftritts: einen gedruckten Aushang und eine Story fürs Handy. Ort und Telefonnummer können sich kurzfristig ändern. Beschreibe für beide Fassungen ein Bild. Plane dann, an welcher Stelle die Redaktion die bestätigten Angaben einsetzt.',
    image:image('fahrrad-aushang.jpg','Blaues Fahrrad links in einer Werkstatt, rechts eine weitgehend freie helle Wand.','Die freie Wand passt zu einem breiten Motiv. Vergleiche, wie zwei Hochformat-Ausschnitte Fahrrad und Wand verändern.',[
      {label:'Hochformat · Mitte des Fotos',alt:'Der mittige Ausschnitt enthält viel freie Wand und nur einen Teil des Fahrrads.'},
      {label:'Hochformat · Linke Seite',alt:'Der linke Ausschnitt zeigt mehr vom Fahrrad und vom Werkzeug an der Wand.'}
    ]),
    documents:[
      {title:'A · Druckauftrag',open:true,text:'Der Aushang ist A4 im Hochformat und wird an eine Tür gehängt. Überschrift, Ort und Kontakt müssen schon aus dem Flur zu finden sein. Das Motiv soll einen Fahrradlenker und mindestens einen Teil des Rahmens zeigen.'},
      {title:'B · Handyansicht',open:true,text:'Die Story ist schmaler als A4. Oben und unten sitzen Bedienelemente der App. Die wichtigsten Angaben sollen in der Mitte gut lesbar bleiben. Das Fahrradmotiv darf in dieser Fassung kleiner erscheinen.'},
      {title:'C · Aktueller Gestaltungsstand',text:'Das Foto oben ist im Querformat geplant. Es hat rechts freie Fläche. Das Team kann ein separates Motiv im passenden Hochformat erzeugen oder das breite Bild neben eine eigene, ruhige Textfläche stellen.',
        table:table('Was nach dem Export geprüft wird',['Punkt','Druck','Story'],[['Bildmotiv','Lenker und Rahmen erkennbar','Motiv bleibt bei schmaler Ansicht erkennbar'],['Text','Aus dem Flur lesbar','Im mittleren Bereich frei sichtbar'],['Änderbarkeit','Ort und Kontakt als eigene Felder','Ort und Kontakt als eigene Felder']])}
    ],
    questions:[
      q('Welche Ergänzung macht den Bildauftrag für den Aushang genauer?',1,[
        ['„Mehr Details, fotorealistisch und professionell“.','Das beschreibt einen Stil, klärt aber Format und freien Platz nicht.'],
        ['„Hochformat, Fahrrad im unteren Teil, ruhige helle Fläche für die Überschrift.“','Die Position lässt sich im späteren A4-Entwurf direkt prüfen.'],
        ['„Bitte das vorhandene Querformat verwenden.“','Das Team muss vorher wissen, wie der notwendige Beschnitt ausfällt.']
      ]),
      q('Wo setzt du Ort und Telefonnummer?',0,[
        ['Als bearbeitbare Textfelder über oder neben dem Motiv.','Einzelne Änderungen bleiben möglich und lassen sich gegen die Freigabe kontrollieren.'],
        ['Im Bildgenerator zusammen mit dem Fahrrad.','Kleine Ziffern und genaue Namen sind so schwer zu kontrollieren und später einzeln zu ändern.'],
        ['Sehr klein am unteren Rand der Story.','Bedienelemente oder ein Beschnitt können die Information verdecken.']
      ]),
      q('Wie prüfst du beide Fassungen unter echten Bedingungen?',2,[
        ['Beide Dateien in voller Größe am gleichen Desktop öffnen.','Die spätere Größe, Entfernung und Handyoberfläche fehlen dann im Vergleich.'],
        ['Nur die Farben von A4 und Story vergleichen.','Der Auftrag umfasst zusätzlich die Lesbarkeit, wichtige Bildteile und die richtigen Daten.'],
        ['A4 ausdrucken und aus dem Flur lesen, die Story auf einem Handy mit sichtbaren Bedienelementen prüfen.','Dieser Test berücksichtigt die unterschiedlichen Bedingungen.']
      ])
    ],
    finishTitle:'Zwei Aufträge formulieren',
    finish:'Beschreibe für jede Fassung Motiv, Format und freie Fläche. Ergänze einen Satz zur Prüfung der eingefügten Angaben. Wenn ihr zu zweit arbeitet, prüft gegenseitig, ob eure Hinweise einen klaren Test ermöglichen.',
    solution:'„A4-Hochformat. Fahrradlenker und ein Teil des Rahmens unten, helle ruhige Fläche über dem Motiv.“ Für die Story: „Schmales Hochformat. Fahrrad leicht versetzt, in der Mitte Platz für große Schrift, oben und unten nichts Wesentliches.“ Beide Fassungen bekommen dieselben bestätigten Texte in eigenen Textfeldern.'
  };

  cases.maske = {
    title:'Die letzte Korrektur vor dem Druck',
    briefing:'Auf einem Werkstattplakat soll die Tasche eines Fahrrads von Blau zu Grün wechseln. Druckfläche, Schrift und Logo sind bereits freigegeben. Die Tasche liegt nahe an der Speiche und wirft einen bläulichen Schatten. Drei Bearbeitungen stehen zur Auswahl. Untersuche, welche Fassung du unter welcher Auflage weitergeben würdest.',
    documents:[
      {title:'A · Änderungsauftrag',open:true,text:'Die Tasche muss grün sein. Schrift, Logo und Bildausschnitt bleiben erhalten. Die Tasche soll auch am Rand natürlich wirken. Der Schatten darf angepasst werden, wenn er sonst sichtbar blau bleibt.'},
      {title:'B · Gegenvergleich der Exporte',open:true,table:table('Befund am fertigen Export',['Fassung','Tasche und Schatten','Geschützte Stellen'],[['1 · Enge Maske','Tasche grün, blauer Saum am Rand','Schrift, Logo und Ausschnitt unverändert'],['2 · Größere Maske','Tasche und Schatten plausibel','Zwei Speichen verschwunden, Schrift unverändert'],['3 · Neues Gesamtbild','Tasche grün','Logo und Kleintext abgewandelt; Fahrrad steht rechts']])},
      {title:'C · Korrekturmöglichkeiten',text:'Eine Arbeitskopie des Originals liegt vor. Die Bearbeitung kann mit einer feineren Maske wiederholt werden. Die Redaktion kann Schrift und Logo außerdem separat prüfen. Aus den drei Exporten lässt sich bei Bedarf eine Zwischenfassung wählen, solange sie als Entwurf gekennzeichnet bleibt.'}
    ],
    questions:[
      q('Welche Fassung ist der beste Ausgangspunkt für die nächste Korrektur?',0,[
        ['Fassung 1, den blauen Saum gezielt nachbearbeiten.','Sie erhält die geschützten Teile. Die lokale Abweichung ist klar begrenzt.'],
        ['Fassung 3, weil das Grün dort schon fertig ist.','Die Neugenerierung verletzt mehrere bestätigte Vorgaben.'],
        ['Fassung 2 sofort an die Druckerei schicken.','Die verschwundenen Speichen sind ein sichtbarer Schaden außerhalb des gewünschten Eingriffs.']
      ]),
      q('Welche Prüfung ist nach der Korrektur besonders wichtig?',1,[
        ['Nur die Anzahl geänderter Pixel','Eine kleine Zahl kann einen wichtigen Verlust an einer Speiche oder einem Buchstaben enthalten.'],
        ['Kanten, Speichen, Schrift und Ausschnitt gegen Original und Auftrag vergleichen.','Damit kontrollierst du sowohl den Übergang als auch die Teile, die erhalten bleiben sollen.'],
        ['Den Namen der Bilddatei ändern.','Ein neuer Name hilft bei der Versionierung. Er prüft das Bild nicht.']
      ]),
      q('Was ist ein guter Satz für die Arbeitsübergabe?',2,[
        ['„Nehmt das schönste Foto.“','Damit kann das Team den Aufgabenbezug nicht überprüfen.'],
        ['„Macht alles noch einmal besser.“','Das gibt keinen Anhaltspunkt für die gewünschte Bearbeitung.'],
        ['„Nehmt Fassung 1, korrigiert nur den blauen Saum an der Tasche und prüft die Speichen am Original.“','Fassung, Änderungsgrenze und Abnahme sind konkret.']
      ])
    ],
    finishTitle:'Probier den Rand im vorhandenen Maskenwerkzeug aus',
    finish:'Überspringe bei einer ersten Maske bewusst einen Farbrand. Decke ihn in einer zweiten Version mit ab. Vergleiche beide Ergebnisse in der Ansicht. Erkläre, wie du prüfen würdest, ob diese Methode auch mit einem Foto funktioniert.',
    solution:'Eine zu enge Auswahl kann einen Farbrand stehen lassen. Die weitere Auswahl schützt aber nur das, was tatsächlich außerhalb der Maske liegt. Vergleiche bei einem Foto auch feine Linien, Schrift und Schatten. Kleine Farbabweichungen am Rand fallen bei Vergrößerung leichter auf.'
  };

  cases.tonfreigabe = {
    title:'Der Ortsname verschwindet im fertigen Clip',
    briefing:'Das Jugendhaus veröffentlicht einen kurzen Beitrag zum Werkstatttag. Die Sprachspur ist verständlich, solange sie allein läuft. Im ersten Export überdeckt ein Glockenmotiv den Ortsnamen. Zwei alternative Mischungen und eine Notiz zur Nutzung liegen vor. Wählt eine Fassung, die ihr reparieren und anschließend zur Freigabe vorlegen könnt.',
    documents:[
      {title:'A · Ablauf im ersten Export',open:true,flow:flow('Abfolge im Clip',[['Auftakt','Drei helle Glockenschläge als Erkennungsmotiv.'],['Ansage','„Wir treffen uns im Hof des Jugendhauses Nord.“'],['Schluss','Zwei leise Töne nach Ende der Ansage.']]),text:'Beim dritten Schlag beginnt die Sprache. „Jugendhaus Nord“ ist auf dem Handy kaum zu verstehen. Der Auftakt selbst wurde bereits freigegeben.'},
      {title:'B · Hörprotokoll der drei Fassungen',open:true,table:table('Geprüft bei ähnlicher Wiedergabelautstärke',['Fassung','Handy','Kopfhörer','Auftakt'],[['M1','Ort unklar','Ort mit Mühe verständlich','unverändert'],['M2','Ort klar','Ort klar','unverändert'],['M3','Ort klar','Ort klar','neuer Klang und Beginn']]),text:'Für M2 wurde das Motiv nur unter der Ansage leiser gemacht. In M3 hat jemand die Musik komplett ersetzt.'},
      {title:'C · Dateinotiz',text:'Die Glockenspur ist als „Vorschau“, die Sprachaufnahme als „freigegeben“ gekennzeichnet. Die Person, die die Musik erstellt hat, muss noch prüfen, für welche Veröffentlichung sie die Datei verwenden darf.'}
    ],
    questions:[
      q('Welche Mischung passt am besten zum Auftrag?',1,[
        ['M1','Die freigegebene Eröffnung bleibt erhalten, die Ortsangabe geht auf dem Handy aber teilweise verloren.'],
        ['M2','Sie erhält die Eröffnung und verbessert die Verständlichkeit der Ansage.'],
        ['M3','Die Ansage ist klar, aber der bestätigte Auftakt wurde unnötig geändert.']
      ]),
      q('Was fehlt vor der Veröffentlichung?',2,[
        ['Die Bestätigung, dass dieselbe Person beide Spuren bearbeitet hat.','Entscheidend ist die Verwendung der Datei, nicht die Identität am Schnittplatz.'],
        ['Eine lautere Ausgabe auf allen Geräten.','Höhere Wiedergabelautstärke klärt die vorgesehene Nutzung nicht.'],
        ['Die Klärung, ob die konkrete Glockenspur für den öffentlichen Clip verwendet werden darf.','Der Vorschauvermerk allein ist kein Nachweis für die beabsichtigte Veröffentlichung.']
      ]),
      q('Wie prüfst du die verständliche Ansage am besten?',0,[
        ['Datei auf einem Handy abspielen und eine Person den Ortsnamen wiederholen lassen.','Das prüft genau den Inhalt, der im Zielgerät verloren ging.'],
        ['Nur das Wellenband in der Schnittsoftware ansehen.','Die Grafik zeigt Signalverlauf. Sie ersetzt nicht die Prüfung, ob eine Person den Namen versteht.'],
        ['Den Text der Ansage selbst lesen.','Die richtige Schreibweise hilft, ob man die Stelle im Export versteht bleibt aber offen.']
      ])
    ],
    finishTitle:'Eine Entscheidung für die Freigaberunde formulieren',
    finish:'Nenne die gewählte Dateifassung, eine bestandene Hörprobe und die noch offene Bedingung.',
    solution:'„M2 ist die geeignete Mischung. Das Erkennungsmotiv bleibt erhalten und der Ortsname ist auf dem Handy verständlich. Die Verwendung der Glockenspur ist noch zu bestätigen. Bis dahin behandeln wir die Datei als internen Entwurf.“'
  };

  cases.termin = {
    title:'Zwei Pläne und eine Meldung im Gruppenchat',
    briefing:'Das Nachbarschaftsfest wurde verlegt. Im Gruppenchat steht noch der alte Ort und ein neuer Einlass, den niemand belegen kann. Für einen Beitrag sollst du Ort, Eintritt und Zugänglichkeit prüfen. Die Quellen verwenden unterschiedliche Wörter: „Beginn“, „Einlass“ und „stufenlos“. Prüfe, welche Aussage jedes Dokument tatsächlich trägt.',
    documents:[
      {title:'A · Freigegebenes Programm',open:true,text:'„Nachbarschaftsfest, Ausgabe 2. Die Veranstaltung findet in der Halle Süd statt. Einlass 15 Uhr, Programmstart 16 Uhr. Der Eintritt ist frei. Für den Fahrradkurs ist eine vorherige Anmeldung nötig.“'},
      {title:'B · Nachricht der Halle',open:true,text:'„Der Haupteingang der Halle ist stufenlos. Die Empore ist nur über eine Treppe erreichbar. Ob der Fahrradkurs in der Halle oder auf der Empore liegt, entscheidet das Veranstaltungsteam.“'},
      {title:'C · Weitergeleiteter Screenshot',text:'„Fest im Hof, Beginn 14 Uhr. Für alle Programmpunkte gibt es einen stufenlosen Zugang.“ Der Screenshot nennt weder die Ausgabe noch die herausgebende Person.',
        table:table('Welche Auskunft brauchst du?',['Frage','Naheliegende Prüfstelle'],[['Wo und wann?','Freigegebene Programmausgabe'],['Welche Wege sind stufenlos?','Auskunft der Halle für den konkreten Bereich'],['Wo liegt der Fahrradkurs?','Aktuelle Raumplanung des Veranstaltungsteams']])}
    ],
    questions:[
      q('Was lässt sich zu Ort und Uhrzeit veröffentlichen?',2,[
        ['„Hof, Einlass ab 14 Uhr.“','Der Screenshot ist ungeklärt und widerspricht der freigegebenen Ausgabe.'],
        ['„Halle Süd, Einlass erst um 16 Uhr.“','16 Uhr ist der Programmstart. Reinkommen kann man laut A ab 15 Uhr.'],
        ['„Halle Süd, Einlass ab 15 Uhr, Programm ab 16 Uhr.“','Die zwei Angaben unterscheiden Zugang und offiziellen Beginn.']
      ]),
      q('Was ist zur Zugänglichkeit belegt?',0,[
        ['Der Haupteingang ist stufenlos erreichbar. Der Ort des Fahrradkurses ist noch ungeklärt.','Du gibst die klare Auskunft weiter und hältst die offene Frage sichtbar.'],
        ['Der Fahrradkurs ist stufenlos erreichbar.','Dazu fehlt der konkrete Raum.'],
        ['Die ganze Halle ist stufenlos.','Die Empore ist laut Mitteilung nur über eine Treppe erreichbar.']
      ]),
      q('Welche Aussage zum Eintritt stimmt?',1,[
        ['Das Programm kostet Geld, weil der Fahrradkurs eine Anmeldung verlangt.','Eine Anmeldung belegt keinen Preis.'],
        ['Der Eintritt ist frei. Für den Fahrradkurs muss man sich anmelden.','Gebühr und Teilnahmebedingung bleiben getrennt.'],
        ['Wer kostenlos reinkommt, darf ohne Anmeldung am Fahrradkurs teilnehmen.','A nennt für diesen Kurs eine zusätzliche Bedingung.']
      ])
    ],
    finishTitle:'Den Chat in drei Sätzen korrigieren',
    finish:'Beginne mit dem belegten Ort und Einlass. Ergänze Erreichbarkeit und Anmeldung. Nenne zum Schluss, wer die einzige offene Frage beantworten kann.',
    solution:'„Das Fest findet in Halle Süd statt. Einlass ist um 15 Uhr, das Programm startet um 16 Uhr. Der Eintritt ist frei, der Fahrradkurs braucht eine Anmeldung. Der Haupteingang ist stufenlos. Wo der Kurs liegt, klärt das Veranstaltungsteam.“'
  };

  cases.kasse = {
    title:'Welcher Warenkorb passt zu eurem Abend?',
    briefing:'Drei Personen möchten zusammen in eine Show. Ihr habt zusammen 60 Euro, wollt die Tickets auf dem Handy und braucht keine Stornierungsmöglichkeit. Zwei Anbieter zeigen verschiedene Einstiegspreise. Einer hat ein Flexpaket vorausgewählt und einer schlägt Papierzustellung vor. Rechne den Preis pro Bestellung aus und erstelle eine kurze Empfehlung an die Gruppe.',
    documents:[
      {title:'A · Kasse beim Veranstaltungsort',open:true,text:'16 Euro pro Karte plus 2 Euro Bearbeitungsgebühr pro Karte. Ein Flexpaket für 5 Euro ist einmal pro Bestellung vorausgewählt. Handytickets kosten nichts extra.'},
      {title:'B · Zweites Portal',open:true,text:'18 Euro pro Karte, keine zusätzliche Bearbeitungsgebühr. Das voreingestellte Papier-Ticket kostet 6 Euro pro Bestellung. Handytickets lassen sich kostenfrei wählen.'},
      {title:'C · Was vor der Bestätigung zählt',table:table('Positionen richtig zählen',['Art der Position','Beispiel','Rechenregel'],[['Pro Ticket','Bearbeitungsgebühr bei A','Mit der Kartenzahl multiplizieren'],['Pro Bestellung','Flexpaket oder Papierzustellung','Einmal auf die Summe rechnen'],['Optional','Flexpaket oder Papierzustellung','Nur einrechnen, wenn ausgewählt']])}
    ],
    questions:[
      q('Was kostet A mit den angezeigten Voreinstellungen?',2,[
        ['54 Euro','Das ist die Summe nach dem Abwählen des Flexpakets.'],
        ['69 Euro','Das Flexpaket gilt einmal pro Bestellung.'],
        ['59 Euro','3 × 18 Euro plus einmalig 5 Euro Flexpaket.']
      ]),
      q('Wie viel kosten beide Portale nach Auswahl der gewünschten Optionen?',1,[
        ['A 48 Euro, B 54 Euro','Bei A kommt die Bearbeitungsgebühr weiterhin pro Ticket hinzu.'],
        ['A 54 Euro, B 54 Euro','A: 3 × (16 + 2). B: 3 × 18. Bei der gewünschten Auswahl fallen für beide keine Extras an.'],
        ['A 59 Euro, B 60 Euro','Das sind die Beträge mit den jeweils voreingestellten Zusatzleistungen.']
      ]),
      q('Welche Information sollte deine Empfehlung zusätzlich enthalten?',0,[
        ['Dass bei A das Flexpaket und bei B Papierzustellung abgewählt werden müssen.','So kann die Gruppe deinen Preis nachvollziehen und die gewünschten Optionen direkt einstellen.'],
        ['Dass das günstigere Preisbanner automatisch bessere Bedingungen hat.','Das Banner enthält die späteren Gebühren nicht vollständig.'],
        ['Dass ihr die Zusatzoptionen behalten könnt, weil beide Voreinstellungen unter 60 Euro liegen.','Der Auftrag umfasst ausdrücklich Handytickets ohne Zusatzpaket.']
      ])
    ],
    finishTitle:'Die Rechnung im eigenen Kauf wiederfinden',
    finish:'Schreib in einem Satz auf, welche Position du im letzten Schritt sehen möchtest. Wähle anschließend im vorhandenen Probekauf genau die Optionen, die zur beschriebenen Situation passen.',
    solution:'„Wir nehmen bei einem der Portale drei Handytickets ohne Zusatz. Im letzten Warenkorb muss der Betrag 54 Euro lauten.“ Prüfe beim realen Kauf außerdem, ob der angezeigte Endbetrag zum genau gewählten Angebot gehört.'
  };

  cases.roboter = {
    title:'Abstand gemessen, aber trotzdem weitergefahren',
    briefing:'Ein Lernroboter soll am Zielpunkt eines Modellparcours ankommen. Bei der Vorführung schiebt jemand eine Kiste in die Strecke. Der Roboter fährt nach der Messung weiter. Das Team streitet darüber, ob der Sensor ausgefallen ist oder ob das Programm das Signal falsch verwendet. Verfolge erst das Protokoll und teste danach eine Gegenprobe im vorhandenen Raster.',
    image:image('robotermodell.jpg','Kleiner blau-grauer Lernroboter auf einer Werkbank vor einer braunen Kiste. Zwei runde Öffnungen des Abstandssensors zeigen nach vorn.','Der Abstandssensor schaut nach vorn. Die eigene Steuerung entscheidet, wie das Fahrzeug auf seine Messung reagiert.'),
    documents:[
      {title:'A · Sollverhalten aus dem Auftrag',open:true,text:'Wenn der Weg frei ist, fährt der Roboter zum Ziel. Meldet der Abstandssensor sechs Zentimeter oder weniger, soll das Programm vor der Kiste stoppen. Der Weg ist erst nach erneuter Prüfung frei. Diese Beschreibung gehört zu einem Lernmodell.'},
      {title:'B · Protokoll der Simulation',open:true,table:table('Ausschnitt aus zwei Durchläufen',['Lauf','Abstandssignal','Ausgegebener Befehl','Beobachtung'],[['Ohne Kiste','28 cm','Weiterfahren','Ziel erreicht'],['Mit Kiste','4 cm','Weiterfahren','Kiste berührt']])},
      {title:'C · Vom Signal zur Wirkung',flow:flow('Drei getrennte Prüfstellen',[['Sensor','Liefert den gemessenen Abstand.'],['Steuerung','Vergleicht den Abstand mit der Stoppgrenze.'],['Antrieb','Setzt den gewählten Fahrbefehl um.']])}
    ],
    questions:[
      q('Wo beginnt ihr mit der Fehlersuche?',2,[
        ['Im Motor, weil er sich bewegt hat.','Der Motor setzt hier den Befehl Weiterfahren um.'],
        ['Beim Austausch des Sensors.','Das Protokoll zeigt bereits ein plausibles Signal beim Hindernis. Ein Austausch ist mit diesen Daten nicht der erste Schritt.'],
        ['Bei der Regel, die trotz 4 cm den Fahrbefehl ausgibt.','Messung und Befehl stehen im Widerspruch zur Vorgabe aus A.']
      ]),
      q('Was testet ihr, um die Grenze aus A gezielt zu prüfen?',0,[
        ['Drei bekannte Abstände, etwa 5, 6 und 7 cm, bei identischen übrigen Bedingungen.','Damit prüft ihr Fälle unterhalb, genau an und oberhalb der Grenze.'],
        ['Drei Fahrten mit verschiedenen Farben der Kiste und veränderter Startposition.','Mehrere Änderungen gleichzeitig erschweren die Zuordnung.'],
        ['Nur eine Fahrt ohne Kiste.','Der freie Weg zeigt nicht, ob die Stoppregel richtig reagiert.']
      ]),
      q('Was darf man aus einem bestandenen Modelltest schließen?',1,[
        ['Der Roboter kann in jeder Umgebung automatisch ausweichen.','Der Test überprüft eine Stoppregel und keinen selbst gewählten Umweg.'],
        ['Der Roboter hält im getesteten Modellfall wie vorgegeben.','Diese Aussage bleibt auf die geprüften Bedingungen begrenzt.'],
        ['Die Messung ist bei jedem Abstand immer richtig.','Die getesteten Abstände sagen nichts über jede mögliche Messung.']
      ])
    ],
    finishTitle:'Zeigt dem anderen Team den Unterschied',
    finish:'Verwendet im Raster dieselbe Befehlsfolge mit aktivem und inaktivem Sensor. Nennt für beide Varianten die gleiche Kistenposition und vergleicht den letzten Eintrag im Protokoll.',
    solution:'Aktiv hält das Fahrzeug vor der Kiste. Inaktiv stößt es im Modell an. Die programmierte Richtung und die Lage des Hindernisses bleiben gleich. Die Reaktion an der Störstelle ist die untersuchte Veränderung.'
  };

  cases.bestellungen = {
    title:'Zwei Nummern, drei Dateien, eine Lieferung',
    briefing:'Das Lager arbeitet seit kurzem mit einer gemeinsamen Liste. Ein Teil des Teams leitet Änderungen aber weiterhin als PDF weiter. Heute gibt es zwei Bestellungen für den gleichen Kunden und eine Korrektur. Das Ziel ist, die richtige Lieferung fertigzustellen und am Ende nachvollziehen zu können, wer welche Menge geändert hat.',
    documents:[
      {title:'A · Gemeinsame Liste vor der Korrektur',open:true,table:table('Offene Bestellungen',['Bestellung','Kunde','Artikel','Menge','Status'],[['27','Mertens','Lampe L-41','2','Offen'],['28','Mertens','Lampe L-14','3','Offen'],['29','Özkan','Lampe L-41','1','Gepackt']])},
      {title:'B · Zwei Nachrichten',open:true,text:'Erste Nachricht aus dem Lager: „Mertens hat auf vier erhöht.“ Spätere bestätigte Nachricht aus dem Verkauf: „Bestellung 27, Artikel L-41, auf vier Stück ändern. Bestellung 28 bleibt gleich.“'},
      {title:'C · Regeln im Team',flow:flow('Von der Änderung zur Lieferung',[['Verkauf','Bestellnummer und Artikel bestätigen.'],['Verantwortliche Person','Gemeinsame Liste ändern und Änderung festhalten.'],['Lager','An der aktuellen Liste packen und Status übernehmen.']]),text:'Eine alte PDF bleibt als Beleg erhalten. Ob sie eine Bestellung auslöst, entscheidet die aktuelle gemeinsame Liste.'}
    ],
    questions:[
      q('Welche Zeile ändert ihr?',1,[
        ['Beide Zeilen für Mertens.','Der Name beschreibt zwei Bestellungen. Die bestätigte Nachricht bezieht sich nur auf Nummer 27.'],
        ['Bestellung 27: Menge von zwei auf vier.','Bestellnummer und Artikel stimmen mit der Bestätigung überein.'],
        ['Alle Zeilen für Artikel L-41.','Artikel L-41 steht auch in einer anderen Bestellung.']
      ]),
      q('Was gehört in die Änderungsnotiz?',2,[
        ['„Mertens erledigt“.','Die Notiz lässt offen, welche Änderung vorgenommen wurde.'],
        ['Nur der Name der Person.','Dann kann das Team die Änderung nicht nachvollziehen.'],
        ['Bestellnummer, alter und neuer Wert sowie Bezug zur bestätigten Nachricht.','Die Änderung lässt sich damit von beiden Seiten prüfen.']
      ]),
      q('Was hilft, wenn die Liste kurz nicht erreichbar ist?',0,[
        ['Änderungen unter eindeutigen Nummern zwischenhalten und vor dem Packen abgleichen.','Das sichert die Aufträge und verringert doppelte Bearbeitung.'],
        ['Alle eingegangenen PDFs sofort als neue Bestellung ansehen.','Eine PDF kann eine ältere Fassung derselben Bestellung sein.'],
        ['Die Namen der Kunden als einziges Merkmal verwenden.','Der gleiche Name kommt in mehreren Bestellungen vor.']
      ])
    ],
    finishTitle:'Eine saubere Notiz für den nächsten Dienst',
    finish:'Formuliere die kurze Lagerübergabe. Nenne, welche Zeile geändert wurde und welche ausdrücklich gleich bleibt.',
    solution:'„Bestellung 27, L-41, jetzt vier Stück laut bestätigter Nachricht aus dem Verkauf. Bestellung 28, L-14, bleibt bei drei Stück. Zum Packen die gemeinsame Liste verwenden und die PDF nur als Beleg ablegen.“'
  };

  cases.jugendhaus = {
    title:'Einmal freigeben, an drei Stellen prüfen',
    briefing:'Euer Jugendhaus veröffentlicht einen Beitrag zum Werkstattabend als Aushang, Handy-Post und Clip. Auf dem Aushang stimmt der Ort, im Post steht noch ein alter Termin. Im Clip wird eine erkennbare Musikvorschau verwendet und die Ansage ist an einer Stelle undeutlich. Das Team will eine einzige Freigabe, die für alle Fassungen belastbar ist.',
    documents:[
      {title:'A · Aktuell bestätigte Veranstaltungsdaten',open:true,text:'Werkstattabend im Saal Nord. Einlass ab 17 Uhr. Beginn um 18 Uhr. Teilnahme kostenlos, Anmeldung erforderlich. Der alte Abend fand im Innenhof statt und begann um 17 Uhr.'},
      {title:'B · Offene Punkte in den drei Fassungen',open:true,table:table('Was im Test auffällt',['Medium','Sicher','Offen oder falsch'],[['Aushang','Ort, Anmeldung und Text sind korrekt','Kontaktfeld ist auf dem Ausdruck kaum zu lesen'],['Handy-Post','Motiv und Kontakt stimmen','„Beginn 17 Uhr“ vermischt Einlass und Beginn'],['Clip','Richtiger Ort im gesprochenen Text','Ortsname wird überdeckt, Nutzung der Musikvorschau offen']])},
      {title:'C · So erfolgt die Freigabe',text:'Der Veranstalter bestätigt Daten und Teilnahmebedingungen. Die Gestaltungsgruppe prüft Aushang und Handyansicht. Die Tonredaktion prüft den vollständigen Export und die Bedingungen für die Musik im verwendeten Kanal.'}
    ],
    questions:[
      q('Welche Korrektur macht den Handy-Post sachlich richtig?',0,[
        ['„Saal Nord, Einlass 17 Uhr, Beginn 18 Uhr, Anmeldung nötig.“','Der Satz unterscheidet Einlass und Beginn und erhält die Teilnahmebedingung.'],
        ['„Werkstattabend ab 17 Uhr“ reicht.','Damit bleibt offen, ob das Programm bereits um 17 Uhr beginnt.'],
        ['„Innenhof, Beginn um 18 Uhr.“','Der alte Ort passt nicht zum bestätigten Plan.']
      ]),
      q('Welche Prüfung hilft beim Aushang?',2,[
        ['Nur die fertige Datei auf dem großen Bildschirm prüfen.','Das zeigt nicht, ob die Kontaktangabe aus realistischer Entfernung zu lesen ist.'],
        ['Den gesamten Aushang neu erzeugen.','Die Angaben sind korrekt. Das Kontaktfeld lässt sich gezielt überarbeiten.'],
        ['Kontaktfeld gezielt vergrößern und den Ausdruck erneut aus realistischer Entfernung lesen.','Das prüft genau den beobachteten Mangel.']
      ]),
      q('Wie verfahrt ihr mit dem Clip?',1,[
        ['Freigeben, sobald der erste Satz verständlich ist.','Der Ortsname und die Verwendung der Musik bleiben dabei ungeprüft.'],
        ['Musik unter der Ansage anpassen, den Export erneut hören und Nutzung klären.','Verständlichkeit und Freigabe werden getrennt geprüft.'],
        ['Die richtige Adresse nur im Post erwähnen.','Der Clip wird möglicherweise ohne den Post angesehen.']
      ])
    ],
    finishTitle:'Ein kurzes Abnahmeprotokoll schreiben',
    finish:'Ordne jedem Medium genau einen nächsten Prüfschritt und eine zuständige Person zu. Ergänze, welche Information ihr in allen Fassungen am Ende noch einmal abgleicht.',
    solution:'Die Gestaltungsgruppe prüft im Aushang das vergrößerte Kontaktfeld. Den korrigierten Post gleicht sie mit dem bestätigten Beginn ab. Die Tonredaktion prüft die Mischung und die Musikfreigabe. Danach vergleichen alle Ort, Einlass, Beginn und Anmeldung mit A.'
  };

  RL.workshopCases = cases;
})();
