(() => {
  const listing = (id, title, description, kind, component, extra = {}) => ({id, title, description, kind, component, ...extra});
  RL.topics = [
    {id:'bilder', label:'Bilder machen', title:'Warum sieht der zweite Versuch anders aus?', description:'Ein Auftrag, zwei Bilder. Probier aus, was am Zufall liegt und was du mit deiner Beschreibung steuern kannst.', start:'bildpaar', entries:[
      listing('bildpaar','Zwei Bilder aus derselben Beschreibung','Erzeuge mehrere Varianten und halte eine davon fest.','Vergleich','imagePair',{sources:['seed','ldm']}),
      listing('rauschen','Wie wird aus Rauschen ein Bild?','Schau dir die Zwischenbilder an.','Simulation','diffusion',{sources:['ddpm','ldm','ddim']}),
      listing('prompt','Ein brauchbarer Auftrag für ein Titelbild','Baue eine Bildbeschreibung, die auch jemand anderes verwenden kann.','Baukasten','prompt',{sources:['ldm']}),
      listing('versuchsplan','Warum ist Bild B anders?','Finde die Testreihe, bei der du eine Änderung wirklich zuordnen kannst.','Fehlersuche','investigate'),
      listing('bildserie','Wie viel Auswahl steckt in einer Bildserie?','Vergleiche eine ganze Bildserie mit zwei Beschreibungen.','Bildserie','contact'),
      listing('bildpruefung','Ein Vereinsplakat vor dem Druck prüfen','Entscheide anhand der Vorgaben, welche Entwürfe sich drucken lassen.','Druckprobe','poster')
    ]},
    {id:'bearbeiten',label:'Bilder bearbeiten', title:'Welche Stelle darf sich ändern?',description:'Wenn der Rest eines Bildes bleiben soll, brauchst du einen Weg, ihn zu schützen.',start:'maske',entries:[
      listing('maske','Das Geschenk umfärben','Markiere die Stelle und vergleiche die Änderung mit dem Original.','Bildbearbeitung','mask',{sources:['edit','img']}),
      listing('wegewahl','Wann lohnt sich ein neuer Entwurf?','Wähle für sechs Aufträge einen passenden Bearbeitungsweg.','Auftragskarten','workflow',{sources:['edit','img']}),
      listing('reihenfolge','Ein bestehendes Plakat korrigieren','Stelle die Arbeitsschritte in eine sinnvolle Reihenfolge.','Sortieraufgabe','order'),
      listing('vergleich','Eigene Bilder auf Änderungen prüfen','Schiebe die Trennlinie über zwei Versionen.','Vergleichswerkzeug','wipe'),
      listing('bildcheck','Eine Bearbeitung abnehmen','Prüfe Original, neue Version und Änderungswunsch gemeinsam.','Abnahme','inspection'),
      listing('uebergabe','Eine Änderung weitergeben','Erstelle eine kurze Übergabe, mit der jemand am richtigen Bild weiterarbeiten kann.','Vorlage','handoff')
    ]},
    {id:'ton',label:'Musik machen',title:'Was soll am Stück gleich bleiben?',description:'Hör, wie verschiedene Einstellungen eine Tonfolge verändern. Probiere dann aus, wie du einen Teil gezielt festhältst.',start:'melodie',entries:[
      listing('melodie','Eine Melodie erzeugen und weiterführen','Halte die erste Hälfte fest und ändere den Schluss.','Tonwerkzeug','melody',{sources:['music']}),
      listing('hoervergleich','Zwei Folgen blind vergleichen','Vergleiche, bevor du weißt, welche Einstellung dahintersteckt.','Hörvergleich','blind',{sources:['music']}),
      listing('tonauftrag','Musik für einen kurzen Clip auswählen','Ordne drei Hörbeispiele dem jeweiligen Einsatzzweck zu.','Hörprobe','audioBrief'),
      listing('tontext','Was ein Musikmodell aus Text macht','Lies nach, wie aus einer Beschreibung eine Tonaufnahme werden kann.','Lesestück','article',{article:'music',sources:['music']}),
      listing('tonfreigabe','Kann die Musik in den Beitrag?','Prüfe einen örtlichen Veranstaltungsclip auf Pegel, Inhalt und Nutzungsbedingungen.','Check vor Veröffentlichung','audioReview')
    ]},
    {id:'fakten',label:'Aussagen prüfen',title:'Woher kommt diese Behauptung?',description:'Verlass dich bei Terminen, Zahlen und Zitaten auf das, was die passenden Quellen tatsächlich sagen.',start:'termin',entries:[
      listing('termin','Ein Datum fürs Stadtteilfest finden','Vergleiche drei Dokumente, bevor du einen Termin weitergibst.','Quellenakte','evidence',{caseId:'date',sources:['blm']}),
      listing('zahl','Was ist von den 80 Prozent übrig?','Markiere, was in der Zahl wirklich steckt.','Belegwerkstatt','markup',{sources:['blm']}),
      listing('bewerbung','Eine Auskunft zur Bewerbung prüfen','Unterscheide eine aktuelle Regel, eine alte Regel und eine unbestätigte Behauptung.','Quellenakte','evidence',{caseId:'job',sources:['blm']}),
      listing('chat','Warum Chatbots raten','Untersuche, wie ein Bewertungssystem Antworten belohnt.','Punktetest','scores',{sources:['hall','blm']}),
      listing('weiterleiten','Einen Gruppenchat richtigstellen','Baue eine kurze Nachricht mit belegter Fassung, Quelle und offener Frage.','Nachricht bauen','correction')
    ]},
    {id:'online',label:'Online entscheiden',title:'Was bestätigst du mit diesem Klick?',description:'Schau in Abo- und Versanddetails, prüfe Voreinstellungen und finde heraus, welche Entscheidung eine Oberfläche nahelegt.',start:'kasse',entries:[
      listing('kasse','Für 16 Euro zur Show?','Geh durch eine fiktive Kasse und prüfe deinen Warenkorb.','Testkauf','checkout',{sources:['vz','types']}),
      listing('abo','Zwei Angebote durchrechnen','Rechne Testphase, Grundpreis und Extras zusammen.','Kostenrechner','cost'),
      listing('abmelden','Den Ausstieg finden','Vergleiche die Wege zum Abschluss und zur Kündigung.','Ablaufvergleich','cancel',{sources:['vz','types']}),
      listing('zustimmung','Eine faire Auswahl bauen','Überarbeite eine Abfrage und prüfe, ob beide Wege verständlich sind.','Umbau','fair',{sources:['vz','edpb']}),
      listing('zahlen', 'Was sagt eine höhere Klickrate?', 'Vergleiche Abschlussquote, Verständnis und Beschwerden.', 'Datentabelle','metrics',{sources:['vz','edpb']})
    ]},
    {id:'auftraege',label:'Praxisfälle',title:'Was würdest du freigeben?',description:'Bearbeite einen vollständigen Fall. Vergleich deine Entscheidung mit der Prüfliste und nimm deinen Entwurf mit.',start:'jugendhaus',entries:[
      listing('jugendhaus','Ein Beitrag fürs Jugendhaus','Bild, Ton und Termin sollen gemeinsam veröffentlicht werden.','Praxisfall','project',{caseId:'club'}),
      listing('flohmarkt','Ein Plakat für den Flohmarkt','Korrigiere einen Druckentwurf und kläre widersprüchliche Angaben.','Praxisfall','project',{caseId:'market'}),
      listing('stream','Ein Streamingangebot im Freundeskreis','Vergleiche Gesamtkosten und prüfe, auf wessen Daten es ankommt.','Praxisfall','project',{caseId:'stream'}),
      listing('eigener-fall','Etwas Eigenes prüfen','Nimm eine echte Anzeige, einen Entwurf oder eine KI-Antwort unter die Lupe.','Eigene Untersuchung','project',{caseId:'own'})
    ]}
  ];
  RL.glossary = [
    ['Token','Ein Textstück, das ein Sprachmodell verarbeitet. Aus einem Wort können mehrere solcher Stücke werden.'],
    ['Feed','Die Folge von Beiträgen, die eine App für dich zusammenstellt.'],
    ['Filterblase','Wenn du immer wieder Ähnliches vorgeschlagen bekommst, begegnen dir andere Sichtweisen womöglich seltener.'],
    ['BPM','Schläge pro Minute. Bei 120 BPM hörst du zwei Grundschläge pro Sekunde.'],
    ['Tonspur','Ein Teil einer Aufnahme, den du einzeln anhören oder stummschalten kannst. In einem Song hat zum Beispiel der Bass eine eigene Spur.'],
    ['Prompt','Deine Beschreibung oder Anweisung. „Ein Saal mit leerer Bühne, ohne Schrift“ ist ein Bildprompt.'],
    ['Seed','Startzahl für den Zufallsgenerator. Mit demselben Werkzeug und denselben Einstellungen kannst du einen Versuch damit oft nachstellen.'],
    ['Rauschen','Ein Muster aus zufälligen Werten. Als Bild erinnert es an Schnee auf einem alten Bildschirm.'],
    ['Diffusion','Ein Verfahren, bei dem ein Modell gelernt hat, verrauschte Zustände schrittweise in Richtung eines Bildes zu verändern.'],
    ['Bedingung','Eine Eingabe, die das Ergebnis lenkt, etwa Text, ein Ausgangsbild oder eine vorhandene Melodie. Der Fachbegriff dafür lautet Konditionierung.'],
    ['Maske','Markierung im Bild, die den Bereich zur Änderung freigibt.'],
    ['Inpainting','Ein markierter Bildbereich wird mithilfe seiner Umgebung neu gefüllt oder bearbeitet.'],
    ['Image-to-image','Erzeugen einer Variante mit einem vorhandenen Bild als Ausgangspunkt.'],
    ['Temperatur','Einstellung, die bestimmt, wie stark eine zufällige Auswahl häufige Möglichkeiten bevorzugt.'],
    ['Halluzination','Eine plausibel formulierte, sachlich falsche KI-Angabe, etwa ein erfundenes Zitat. Fehlende Belege allein beweisen einen Fehler noch nicht.'],
    ['Originalquelle','Die Unterlage, auf die sich eine Aussage zurückführen lässt, etwa der aktuelle Plan des Veranstalters.'],
    ['Geltungsbereich','Welche Personen, Orte, Gegenstände oder Bedingungen eine Angabe tatsächlich abdeckt.'],
    ['Dark Pattern','Ein Design, das eine informierte Entscheidung erschwert und eine bestimmte Auswahl begünstigt.'],
    ['Voreinstellung','Eine Option, die bereits aktiv ist, bevor du etwas auswählst.']
  ];
})();
