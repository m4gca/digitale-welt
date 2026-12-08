RL.evidenceCases = {
  date: {
    story:'Im Gruppenchat steht: „Das Hafenfest läuft am Samstag ab 14 Uhr an der alten Werft. Die Tickets kosten 3 Euro, der Zugang ist stufenlos.“ Du sollst die Infos auf die Vereinsseite übernehmen.',
    docs:[
      ['A','Foto vom alten Aushang','Hafenfest am alten Werfttor. Beginn 14 Uhr. Eintritt 3 Euro. Auf dem unteren Rand steht „Ausgabe 2025“.'],
      ['B','Aktueller Veranstaltungsplan','Hafenfest 2026: Ausweichort Kulturhof. Einlass Samstag ab 15 Uhr. Der Eintritt ist frei.'],
      ['C','Antwort des Kulturhofs','Der Innenhof hat am Haupteingang eine Rampe. Über die Zugänge zu den einzelnen Ständen liegen uns noch keine Angaben vor.']
    ],
    claims:[
      ['Samstag ab 14 Uhr an der alten Werft.','B','widerspricht','Der aktuelle Veranstalter nennt einen neuen Ort und einen anderen Einlass.'],
      ['Der Eintritt kostet 3 Euro.','B','widerspricht','Der alte Preis steht tatsächlich auf A. Für das aktuelle Fest gilt ausdrücklich freier Eintritt.'],
      ['Der Haupteingang zum Innenhof hat eine Rampe.','C','belegt','Die Antwort bezieht sich genau auf diesen Eingang.'],
      ['Alle Stände sind stufenlos erreichbar.','C','offen','Die Aussage über den Haupteingang deckt die einzelnen Stände nicht ab.']
    ]
  },
  job: {
    story:'Nuri möchte sich für eine Ausbildung im fiktiven Betrieb Nordwerk bewerben. Ein Chatbot liefert eine Liste mit Voraussetzungen. Die Angaben unten beziehen sich auf die aktuelle Ausschreibung.',
    docs:[
      ['A','Aktuelle Ausschreibung','Bewerbung über das Stellenportal. Reiche Lebenslauf und letztes Zeugnis ein. Ein separates Anschreiben ist freiwillig.'],
      ['B','Ältere Ausschreibung als PDF','Ein vollständiges Anschreiben ist Voraussetzung. Bitte alle Unterlagen per E-Mail einreichen. Archivversion aus dem Vorjahr.'],
      ['C','Hinweis des Betriebes','Der Ausbildungsbetrieb bietet nach Absprache Schnuppertage an. Ob ein Reisekostenzuschuss möglich ist, beantworten wir auf Anfrage.']
    ],
    claims:[
      ['Das Anschreiben ist Pflicht.','A','widerspricht','Die aktuelle Stelle bezeichnet es als freiwillig.'],
      ['Lebenslauf und letztes Zeugnis gehören ins Portal.','A','belegt','Beide Unterlagen und die Einreichung über das Portal werden ausdrücklich genannt.'],
      ['Nordwerk übernimmt die Anreise zum Schnuppertag.','C','offen','Das Unternehmen lässt die Frage offen und bietet eine direkte Nachfrage an.'],
      ['Man schickt die aktuelle Bewerbung per E-Mail.','A','widerspricht','Die alte Ausschreibung erklärt, woher die Angabe kommen kann. Der aktuelle Weg ist das Portal.']
    ]
  }
};

RL.workflowCases = [
  ['Für euer Profil braucht ihr drei neue Motive. Vorgaben gibt es nur für Farbe und Format.','neu','Ein neuer Entwurf bietet hier Spielraum. Ihr müsst keine Teile eines Originals erhalten.'],
  ['Auf dem fertigen Titelbild soll ein Fleck aus der Wand verschwinden. Gesicht und Text sind bereits freigegeben.','maske','Markiere die Umgebung des Flecks und vergleiche Gesicht und Text mit dem Original.'],
  ['Ein vorhandenes Foto soll insgesamt wie eine alte Zeichnung aussehen. Die Anordnung der Personen darf ähnlich bleiben.','variante','Eine Variante mit Bildvorlage bindet den Stilwechsel an das vorhandene Motiv.'],
  ['Im fehlerfreien Plakat ist nur der Nachname der Musikerin falsch geschrieben. Die Textdatei ist vorhanden.','direkt','Nutze das vorhandene Textfeld. So kannst du die Buchstaben exakt setzen.'],
  ['Für eine Shop-Übersicht sollen gleich fünf Produktfotos jeweils einen exakt gleich großen Ausschnitt haben.','direkt','Eine feste Schnittvorlage liefert fünf kontrollierbare Ausschnitte.'],
  ['Der Rand einer Illustration ist beschädigt. Das Motiv in der Mitte soll unverändert bleiben.','maske','Gib den Rand frei und kontrolliere Übergänge sowie den unveränderten Mittelteil.']
];

RL.posterCases = [
  ['Entwurf A','Das Foto ist kontrastreich. Die Öffnungsinfo lautet „ab 15 Uhr“. Der Name der Location ist handschriftlich im Bild und liest sich als „Kulturbof“.','korrigieren','Der Ortsname ist wichtig. Setze ihn als eigenes Textfeld und lies ihn gegen die Freigabe.'],
  ['Entwurf B','Die freigegebene Aufnahme, deutliche Schrift, korrekter Ort und Öffnungsinfo. Im Hintergrund sind die Gesichter zweier Besucher erkennbar. Ihr habt ausschließlich eine Freigabe für das Teamfoto.','klaeren','Ob ihr dieses Bild mit Gästen verwenden dürft, ist offen. Klärt die Freigabe oder wählt einen unkritischen Ausschnitt.'],
  ['Entwurf C','Das Foto zeigt nur die leere Bühne. Alle Texte stehen auf einer ruhigen Fläche und stimmen mit der Vorlage überein. Format und Bildfreigabe passen.','frei','Dieser Entwurf erfüllt die konkrete Druckvorgabe.'],
  ['Entwurf D','Alle Angaben sind richtig. Der Aushang wird auf A4 gedruckt. Öffnungsinfo und Adresse stehen hellgrau in sehr kleiner Schrift ganz unten.','korrigieren','Lesbarkeit ist Teil der Aufgabe. Prüfe den Ausdruck aus realistischer Entfernung.']
];

RL.projectCases = {
  club:{
    brief:'Das Jugendhaus veröffentlicht einen Beitrag zum Winterfest. Vom Plakat soll nur die Farbe eines Details geändert werden. Der Anfang des Jingles ist schon freigegeben. Im Chat steht als Ort „Turnhalle“, der aktuelle Aushang nennt „Innenhof“.',
    documents:[['Plakat','Freigegebene Fassung mit rotem Geschenk. Neu gewünscht ist ein blaues Geschenk. Schrift, Logo und Bildausschnitt sind freigegeben.'],['Ton','Erste acht Töne stehen fest. Der Schluss überdeckt im Entwurf die gesprochene Ortsangabe.'],['Aushang','Interne Freigabe: Innenhof, bei Regen Eingang über die Nordseite. Der ältere Screenshot nennt die Turnhalle.']],
    tasks:[
      ['Bild ändern',['Neu beschreiben und hoffen','Detail markieren und Text sowie Logo mit Original vergleichen','Alle freigegebenen Teile neu wählen'],1,'Eine örtliche Bearbeitung mit anschließendem Vergleich schützt die freigegebenen Teile.'],
      ['Ton überarbeiten',['Alles schneller spielen','Intro festhalten und den Schluss unter der Sprache prüfen','Nur den Lautsprecher leiser drehen'],1,'Der Einstieg bleibt erkennbar. Entscheidend ist, ob der fertige Clip verständlich ist.'],
      ['Ort veröffentlichen',['Turnhalle','Innenhof mit dem Hinweis für Regen','Beide Orte ohne Erklärung'],1,'Der freigegebene Aushang enthält Ort und Ausnahme.'],
      ['Freigabe festhalten',['Geändertes Bild, Tonfassung und Fundstelle zusammen ablegen','Nur den allgemeinen Chatlink schicken','Die Vorversion überschreiben'],0,'Mit Version und Fundstelle kann ein anderes Team die Entscheidung nachvollziehen.']
    ],
    extra:'Lass jemand anderem allein deine Übergabe lesen. Kann die Person erkennen, welche Datei sie veröffentlichen soll und woher die Ortsangabe stammt?'
  },
  market:{
    brief:'Für einen Flohmarkt soll ein Plakat an den Eingang. Der aktuelle Standplan nennt 28 Stände, ein alter Post „über 35“. Außerdem soll die Telefonnummer ersetzt werden. Die Druckdatei hat ein bearbeitbares Textfeld.',
    documents:[['Standliste','28 bestätigte Stände. Sechs Interessierte auf der Warteliste.'],['Entwurf','In der Druckdatei gibt es ein separates Textfeld für die Telefonnummer.'],['Verbreitung','Der alte Post wurde bereits geteilt. Das neue Plakat soll auch im Gruppenchat weiterverbreitet werden.']],
    tasks:[
      ['Zahl auf dem Plakat',['Über 35 aus dem Post übernehmen','34 als garantierte Zahl schreiben','28 bestätigte Stände nennen'],2,'Interessierte ohne Bestätigung zählen nicht als bestätigte Stände.'],
      ['Telefonnummer ändern',['Textfeld ändern und die Ziffern abgleichen','Bild komplett neu generieren','Screenshot weichzeichnen'],0,'Das Textfeld erlaubt eine exakte Änderung ohne visuelle Nebenwirkungen.'],
      ['Korrektur teilen',['Neuen Post mit klarer Änderung und Hinweis auf alte Fassung teilen','Nur das Bild ersetzen und hoffen','Alte Zahl prominent wiederholen'],0,'Wer den alten Post kennt, braucht eine erkennbare Korrektur.'],
      ['Druck prüfen',['Farben nach Geschmack ändern','Lesbarkeit und die zwei geänderten Angaben im Ausdruck kontrollieren','Nur auf die Dateigröße schauen'],1,'Der Ausdruck zeigt, ob die entscheidenden Informationen im Einsatz lesbar sind.']
    ],
    extra:'Erkläre deinem Gegenüber, welche Angabe du auch dann weglassen würdest, wenn sie den Post attraktiver macht.'
  },
  stream:{
    brief:'Ein Freund schickt euch ein Abo-Angebot für Musik. Auf der ersten Seite steht „gratis“. Im nächsten Schritt kostet der Standardtarif monatlich 9 Euro. Die Familienoption kostet 4 Euro extra und ist schon angewählt.',
    documents:[['Kosten','Nur der erste Monat ist gratis. Danach kosten Standard 9 Euro und Familie zusätzlich 4 Euro je bezahltem Monat.'],['Datennutzung','Personalisierung ist optional. Die Zusatzoption eines Familienkontos braucht eine Einladung an weitere Personen.'],['Ausstieg','Der Dienst bietet unter Konto › Mitgliedschaft einen Weg zum Beenden.']],
    tasks:[
      ['Drei Monate mit Familienoption',['13 Euro','26 Euro','39 Euro'],1,'Bei einem Gratis- und zwei bezahlten Monaten ergeben sich 2 × 13 Euro.'],
      ['Aktive Entscheidung',['Vorauswahl als Zustimmung lesen','Familienoption ausschalten, wenn sie niemand will','Extra nur für die Vorschau ausblenden'],1,'Die Voreinstellung kann trotz fehlender Absicht Kosten auslösen.'],
      ['Daten anderer Personen',['Vor dem Einladen fragen','Namen ungefragt eintragen','Einladung als unwichtig ansehen'],0,'Andere Personen entscheiden mit, bevor du ihre Daten weitergibst.'],
      ['Vergleich an Freunde schicken',['Nur „gratis“ kopieren','Gesamtpreis und Fundstelle für den Ausstieg nennen','Nur das Startbild teilen'],1,'So sehen andere den Preis und den Weg zur Kündigung vor ihrer Auswahl.']
    ],
    extra:'Vergleicht mit einem Festpreis. Ab welcher Zahl bezahlter Monate wäre der Festpreis in eurem Beispiel günstiger?'
  },
  own:{
    brief:'Suche dir einen Entwurf, eine App-Abfrage oder eine KI-Antwort aus deinem Alltag. Du kannst einen Screenshot beschreiben oder die Aufgabe mündlich vorbereiten.',
    documents:[['Bild oder Musik','Welche Eigenschaft soll unbedingt gleich bleiben? Womit könntest du das prüfen?'],['Behauptung','Welche Aussage ist konkret überprüfbar? Finde die möglichst ursprüngliche Quelle.'],['Angebot','Welche Option ist schon aktiv? Wie unterscheiden sich die Wege zum Annehmen und Ablehnen?']],
    tasks:[],
    prompts:['Mein Beispiel','Was ich genau untersucht habe','Was ich beobachtet habe','Was noch offen ist'],
    extra:'Tauscht die Ergebnisse. Zeigt einander eine Stelle, an der der Schluss zu weit geht, und schlagt eine bessere Prüfung vor.'
  }
};

RL.musicArticle = [
  ['Warum der zweite Clip anders klingt', 'Eine Beschreibung wie „ruhige Glocken, ohne Gesang“ lässt viele mögliche Aufnahmen zu. Sie sagt nicht, welche Töne gespielt werden, wo genau die Glocken einsetzen oder wie lange ein Ton klingt. Schon bei gleichem Text kann die Aufnahme deshalb anders ausfallen. Wenn du zwei Versionen vergleichen willst, halte zuerst Beschreibung und Einstellungen fest. Ändere danach genau eine Sache.'],
  ['Wie ein Musikmodell mit Tönen umgeht', 'MusicGen ist ein Beispiel aus der Forschung. Es übersetzt Audio in kompakte Codes. Diese Codes heißen Audiotokens. Sie können Informationen über Tonhöhe, Klang und weitere Merkmale einer Aufnahme enthalten. Das Modell erzeugt aus dem bisherigen Verlauf und der Beschreibung eine Folge solcher Codes. Ein Decoder wandelt die Codes wieder in hörbares Audio um. Andere Musikmodelle können anders arbeiten, etwa mit Diffusion.'],
  ['Was „Melodie behalten“ praktisch bedeutet', 'Ein Modell kann eine Melodie hören oder eine Beschreibung lesen, je nach Werkzeug. Beides kann den Vorschlag beeinflussen. Soll dagegen ein bestimmter Anfang exakt gleich bleiben, sichere ihn als eigene Spur oder als unveränderte Audiodatei. Lege nur eine neue Fortsetzung dahinter. Dann kannst du den Übergang hören und den erhaltenen Teil bei Bedarf direkt gegen das Original prüfen.'],
  ['Die Hörprobe vor dem Export', 'Höre die Musik zusammen mit der Sprache, wenn beides im fertigen Clip zu hören sein soll. Auf kleinen Lautsprechern können leise Stimmen gegen helle, laute Töne untergehen. Vergleiche mit und ohne Musik bei etwa gleicher Wiedergabelautstärke. Wenn du ein Stück weiterveröffentlichen möchtest, lies die Bedingungen für genau dieses Werkzeug und genau diese Datei. Ein Testexport allein beantwortet die Frage der Nutzung nicht.']
];
