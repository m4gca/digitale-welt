(() => {
  const {add} = RL.mainPractice;
  const {choose, match, order, numbers, mark, reflect} = RL.depth;

  add('alltag', 'Was macht das System eigentlich?',
    'Auf einem einzigen Bildschirm können feste Regeln, Schätzungen und generierter Text zusammenkommen. Am Wortlaut der Ausgabe allein erkennt man selten, wie sie zustande gekommen ist.',
    ['Lies zuerst nur die Überschriften der Beispiele. Wo bist du bei der Zuordnung unsicher? Lies dann die Beschreibung und suche den entscheidenden Hinweis.',
     'Prüfe deine Zuordnungen. Vergleiche besonders Kartenleser und Spamfilter: Beide geben eine Ja-Nein-Entscheidung aus. Welche Information entscheidet im jeweiligen Beispiel?',
     'Übertrage die Unterscheidung unten auf den Paketshop. Achte darauf, was im jeweiligen Schritt neu entsteht.'],
    match('Drei Schritte im selben Paketshop', 'Der Shop setzt die folgenden drei Funktionen ein. Ordne jede nach ihrer beschriebenen Arbeitsweise ein.',
      ['Feste Regel','Gelernte Einordnung oder Vorhersage','Neuer Inhalt'], [
        ['Das System lässt die Abholung zu, wenn der abgegebene Code in einer Liste offener Abholungen steht.',0,'Es prüft eine feste Bedingung anhand einer Liste.'],
        ['Aus bisherigen Abholungen schätzt das System, wie voll der Laden nach Feierabend sein wird.',1,'Die Auslastung ist eine Vorhersage aus früheren Beobachtungen.'],
        ['Aus einer bestätigten Verspätung formuliert ein Sprachmodell drei neue Nachrichten.',2,'Die Verspätung ist vorgegeben. Neu ist die Formulierung.']
      ]));

  add('lernen', 'Halte die Testbilder fest',
    'Trainingsdaten liefern die Beispiele, anhand derer das Modell entscheidet. Testdaten zeigen, wie es bei anderen Fällen abschneidet. Ein Merkmal ist hier eine einzelne Eigenschaft wie Farbe oder Form.',
    ['Teste die wenigen Lernbeispiele mit „Farbe und Form“. Merke dir die Nummer des falsch eingeordneten Testbildes.',
     'Wechsle nur die Lernbeispiele. Ist das zuvor falsche Bild jetzt richtig? Prüfe anschließend dieselben Testbilder einmal nur nach Farbe und einmal nur nach Form.',
     'Vergleiche bei einem Fehler die Zeile des Testbilds mit der Lerntabelle. Welche Gemeinsamkeit könnte das Modell auf die falsche Spur gebracht haben?'],
    choose('Ein Prüfset für den nächsten Durchlauf', 'Eine Kamera hat bisher nur rote Äpfel und gelbe Bananen gesehen. Welcher neue Test prüft gezielt, ob die Erkennung von der Farbe abhängt?', [
      ['Je zehn weitere rote Äpfel und gelbe Bananen.','Das liefert mehr Beispiele, hält aber die bisherige Verbindung zwischen Form und Farbe aufrecht.'],
      ['Gelbe Äpfel und gelbe Bananen bei derselben Beleuchtung.','Die Farbe ist hier ähnlich, die Form und die richtige Kategorie unterscheiden sich.'],
      ['Rote Äpfel im Dunkeln und gelbe Bananen im Hellen.','Licht und Obstart ändern sich gemeinsam. Ein Fehler wäre schwer zuzuordnen.']
    ],1));

  add('fehlerquote', 'Wie stark hängt die Gesamtzahl vom Licht ab?',
    'Eine Quote hat immer einen Bezugswert. Vier übersehene Stellen bedeuten etwas anderes bei zehn Testbildern als bei hundert. Die folgende Tabelle enthält ausschließlich Bilder mit einem tatsächlichen Fehler.',
    ['Lies den ungeteilten Bericht und berechne, wie viele von 100 Stellen übersehen wurden.',
     'Öffne die getrennte Ansicht. Vergleiche die absolute Fehlerzahl und die Fehler pro 100 Bilder für beide Lichtverhältnisse. Welche Gruppe fällt erst beim zweiten Vergleich auf?',
     'Denk an eine Schicht, in der mehr bei Dämmerung gearbeitet wird. Beurteile mit der folgenden Rechnung, wie sich das auf die insgesamt erwartete Quote auswirken könnte.'],
    numbers('Was ändert sich bei mehr Dämmerung?', 'Rechne mit 50 fehlerhaften Fotos bei gutem Licht und 50 bei Dämmerung. Verwende für die Rechnung die gerundeten Erkennungsquoten von 93 % und 60 % aus der Tabelle. Trage erwartete Werte ein. Ein halber Treffer kann dabei als rechnerischer Durchschnitt auftreten.',
      [['Bei gutem Licht erkannt',46.5],['Bei Dämmerung erkannt',30],['Erkennungsquote für alle 100 Fotos in Prozent',76.5]],
      'Die Gewichte ändern sich mit dem Anteil der Lichtverhältnisse. Für eine belastbare Aussage im Betrieb braucht ihr neue Fotos unter diesen Bedingungen.'));

  add('entwicklung', 'Drei Verfahren für eine einzige Nachrichten-App',
    'Viele Techniken existieren nebeneinander. Eine feste Regel lässt sich nachschlagen. Ein gelerntes Modell wird an Beispielen geprüft. Bei generierten Texten gehört außerdem ein Abgleich mit den Quellen dazu.',
    ['Finde im Text zu jedem Ansatz ein Beispiel. Sag jeweils in einem Satz, wer oder was bestimmt, wie aus der Eingabe eine Ausgabe wird.',
     'Stell dir eine Nachrichten-App vor, die bekannte Absender sperrt, Spam erkennt und eine Antwort entwirft. Welcher der drei Schritte könnte sinnvoll bleiben, wenn die App keine neuen Texte mehr erzeugt?',
     'Überlege, wie du die drei Funktionen getrennt prüfen würdest. Bearbeite dann die Fälle unten.'],
    match('Welche Prüfung passt zur Funktion?', 'Ordne jeder Beobachtung eine passende Prüfmethode zu.', [
      'Vorgabe und ausgeführte Regel vergleichen','An neuen, bereits eingeordneten Beispielen testen','Formulierte Aussagen mit dem Originaltext abgleichen'
    ], [
      ['Mail von einer gesperrten Adresse kam durch, obwohl die Adresse in der Sperrliste steht.',0,'Die App soll eine ausdrücklich gespeicherte Regel befolgen.'],
      ['Die App sortiert häufig Bestellbestätigungen als Werbung ein.',1,'Ein unabhängiges Set mit Bestellbestätigungen und Werbemails zeigt die Art der Verwechslung.'],
      ['Der Antwortentwurf nennt einen Termin, der in der empfangenen Mail fehlen könnte.',2,'Die Quelle muss die neue konkrete Angabe tragen.']
    ]));

  add('lernhilfe', 'Spiele den Auftrag einmal durch',
    'Ein gutes Übungsgespräch hilft dir, dich an ein konkretes Erlebnis zu erinnern. Die Antwort wird besser, wenn du Handlung und Ergebnis beschreibst. Ein fertiger Mustertext kann dir genau diese Arbeit abnehmen.',
    ['Baue den Lernauftrag und prüfe die Vorschau. Ändere probeweise nur das Vorgehen. Was würde sich im Gespräch ändern, obwohl das Stellenprofil gleich bleibt?',
     'Stelle dir die Frage „Wann hast du einer Person etwas erklärt?“ Beantworte sie mündlich aus einem echten Erlebnis, ohne erst eine Vorlage zu lesen.',
     'Suche die Stelle, die noch zu allgemein war. Wenn ihr zu zweit arbeitet, stellt euch jeweils eine Rückfrage zu Handlung oder Ergebnis.'],
    reflect('Eine Rückfrage statt einer Musterantwort',
      'Im Test sagt jemand: „Im Praktikum habe ich Kunden geholfen.“ Formuliere eine Rückfrage, die eine beobachtbare Handlung hervorholt, und eine zweite Frage für den Fall, dass das Ergebnis fehlt.',
      '„Jemand konnte ein Produkt nicht finden. Was hast du konkret gefragt oder gezeigt?“ Danach zum Beispiel: „Woran hast du gemerkt, dass deine Erklärung geholfen hat?“ Beide Fragen lassen der Person die Arbeit an der eigenen Antwort.'));

  add('daten', 'Erstelle eine brauchbare Kurzfassung',
    'Datensparsamkeit heißt, die Eingabe auf das zu beschränken, was für die Aufgabe gebraucht wird. Die Kombination mehrerer Angaben kann eine Person auch ohne Namensnennung erkennbar machen.',
    ['Lies die vollständige Vorschau. Unterscheide Sachangaben zur Arbeit, Kontaktmöglichkeiten und Angaben, die einen Zugang öffnen.',
     'Erzeuge zuerst eine Fassung nur mit der Tätigkeit und prüfe sie. Ergänze danach so wenig wie möglich, damit auch Ergebnis und Lernpunkt erhalten bleiben.',
     'Vergleiche die beiden Kurzfassungen: Welche Aussage wäre ohne den Lernpunkt unbegründet? Welche Angaben brauchst du für einen kurzen Absatz immer noch nicht?'],
    mark('Die Kurzfassung für einen Aushang', 'Der Aushang soll nur zeigen, was bei einer Inventur gelernt wurde. Markiere die Zeilen, die du einem externen Schreibwerkzeug für diesen Zweck NICHT geben würdest.', [
      ['Person: Auszubildende der einzigen Nachtschicht am Montag',true],['Tätigkeit: Werkzeuge nach Zustand sortiert',false],
      ['Privatnummer für Rückfragen',true],['Lernpunkt: Bestandsänderungen sofort erfassen',false],['Kennwort zur internen Liste',true]
    ],'Tätigkeit und Lernpunkt genügen für den Aushang. Schicht, Telefonnummer und Kennwort helfen bei diesem Schreibauftrag nicht.'));

  add('entwurf', 'Lies jede Zusage gegen die Freigabe',
    'Ein Entwurf lässt sich Satz für Satz prüfen. Wörter wie „jedes“, „kostenlos“ oder „ohne Anmeldung“ erweitern den Kreis der Personen oder Leistungen und können aus einer Hilfe ein Versprechen machen.',
    ['Lies zuerst den Entwurf. Sag voraus, an welchen Aussagen Besucherinnen und Besucher ihr Verhalten ausrichten würden.',
     'Vergleiche diese Aussagen mit der Freigabe. Markiere die Sätze, die du tatsächlich ändern musst, und lies danach im Abgleich jeweils die Begründung.',
     'Formuliere die geänderten Stellen mündlich. Bewahre dabei die Angaben zu Gegenständen und Ort, die bereits stimmen.'],
    match('Prüfe drei nachgereichte Sätze', 'Die Freigabe unter dem Aushang bleibt gültig. Ordne jeden Zusatz danach ein, ob er belegt, widerlegt oder noch offen ist.', [
      'Belegt','Widerlegt','Offen'
    ], [
      ['Wir helfen dir im Hof, den Fehler an einer kleinen Lampe zu finden.',0,'Ort, Gegenstand und Hilfe bei der Fehlersuche stehen in der Freigabe.'],
      ['Du kannst ohne vorherige Anmeldung kommen.',1,'Der Satz widerspricht der Voraussetzung für den Besuch.'],
      ['Am Hofeingang stehen zwei reservierte Fahrradständer.',2,'Dazu gibt es in der Freigabe keine Angabe.']
    ]));

  add('einsatz', 'Teile einen Auftrag in sinnvolle Arbeitsschritte',
    'Bei einer einzigen Anfrage können Formulieren, Faktenprüfung und Entscheidung zusammenfallen. Das Risiko hängt davon ab, welcher Teil ungeprüft übernommen wird und wie leicht sich ein Fehler rückgängig machen lässt.',
    ['Ordne die Fälle zu. Nenne vor dem Abgleich bei zwei ähnlichen Fällen den Unterschied, der deinen ersten Schritt bestimmt.',
     'Suche einen Fall, in dem ein Entwurf hilfreich wäre, obwohl zunächst eine Quelle oder eine Person nötig ist. Beschreibe, was du erst nach der Klärung in den Chat geben würdest.',
     'Vergleiche mit der Abfolge im Fall unten. Welche Stelle würde sich bei einem falsch bestätigten Termin zuerst bemerkbar machen?'],
    order('Ein Schreiben an mehrere Bewerbende vorbereiten',
      'Zwei Fristen sind im Umlauf. Sortiere die Schritte von der Klärung bis zur versandfertigen Nachricht.', [
        'Frist im offiziellen Portal oder beim zuständigen Team bestätigen.',
        'Aus der bestätigten Angabe zwei verständliche Formulierungen entwerfen.',
        'Datum und Bedeutung im Entwurf mit der Bestätigung vergleichen.',
        'Die geprüfte Fassung durch die zuständige Person versenden.'
      ],'Die Formulierung kann ein Werkzeug vorbereiten. Eine gültige Frist und die endgültige Freigabe kommen von der verantwortlichen Stelle.'));

  add('bauteile', 'Verfolge den Hin- und Rückweg',
    'Ein Sensor liefert Werte über den Zustand. Die Steuerung verarbeitet diese Werte. Ein Aktor setzt einen Befehl um. Wenn die Position der Tür danach gemessen wird, kommt ein neues Signal zurück.',
    ['Ordne die beschriebenen Schritte an der Tür zu. Vergleiche in der Rückmeldung den Motor und die Warnleuchte: Was führen beide aus?',
     'Beginne beim Abstand zur Tür und erzähle die Kette bis zur vollständig geöffneten Tür. Füge dann die Meldung über die tatsächliche Position hinzu.',
     'Übertrage den Ablauf auf die Bewässerung unten. Eine Temperaturanzeige oder ein Motor allein kann noch nicht bestimmen, wann gegossen wird.'],
    match('Bewässerung im Modellgewächshaus','Ordne Messung, Entscheidung und Ausführung zu.', ['Sensor','Steuerung','Aktor'], [
      ['Ein Bauteil liefert den aktuellen Feuchtewert.',0,'Es meldet den Zustand der Erde.'],
      ['Ein Programm vergleicht den Wert mit einer festgelegten Grenze.',1,'Hier fällt die Entscheidung, ob die Pumpe gestartet wird.'],
      ['Auf den Startbefehl hin befördert ein elektrisches Bauteil Wasser.',2,'Die Pumpe setzt den Befehl in eine Wirkung um.']
    ]));

  add('roboter', 'Fahre dasselbe Programm unter anderen Bedingungen',
    'Ein gespeicherter Befehl beschreibt eine geplante Bewegung. Erst das Protokoll und die erreichte Position zeigen, was im Test tatsächlich ausgeführt wurde.',
    ['Speichere vier Rechtsbefehle und führe sie bei freier Strecke aus. Öffne das Testprotokoll. An welcher Stelle endet der Lauf?',
     'Lass das Programm unverändert. Vergleiche die Fälle mit Kiste und eingeschalteter Stoppfunktion sowie mit Kiste und ausgeschalteter Stoppfunktion. Beobachte den Eintrag zum zweiten Befehl.',
     'Plane einen Umweg, der später als direkt am Start die Reihe wechselt. Prüfe, ob er zum Ziel führt. Erkläre, warum dieser Erfolg noch keinen selbstständig geplanten Umweg zeigt.'],
    choose('Ein neuer Test für einen unbekannten Weg',
      'Die Gruppe behauptet: „Wenn eine Kiste auftaucht, findet das geänderte Programm von allein eine andere Strecke.“ Welcher Test untersucht genau diese Behauptung?', [
        ['Die eingeübte Route dreimal ohne Kiste ausführen.','So prüfst du Wiederholbarkeit auf der freien Strecke.'],
        ['Den bereits bekannten Umweg unverändert noch einmal ausführen.','Ein fester Umweg kann auch ohne eigenständige Wegsuche funktionieren.'],
        ['Im Modell eine Kiste auf die bislang freie Route setzen und dieselben Befehle verwenden.','Erst eine neue Blockade zeigt, ob das System selber umplant oder nur anhält. Im vorhandenen Raster ist die Kistenposition fest.']
      ],2));

  add('sensor', 'Prüfe, an welcher Stelle die Kette abweicht',
    'Messwert, Befehl und beobachtete Bewegung sollten zusammenpassen. Wenn du sie getrennt festhältst, kannst du eine Fehlerstelle eingrenzen, bevor du über die Ursache urteilst.',
    ['Lies bei jedem Fall die Messung und den Befehl getrennt. Ordne die erste Stelle zu, die du untersuchen würdest.',
     'Vergleiche die Fälle „Stopp“ und „Antrieb läuft“. Welche Beobachtung fehlt, wenn du bisher nur den Bildschirm gesehen hast?',
     'Sprich zu einem Fall eine kurze Übergabe: Was wurde gemessen, welcher Befehl stand im Protokoll und was tat das Modell tatsächlich?'],
    match('Meldung vom zweiten Sortierband','Ordne jeder Meldung die Stelle zu, die du zuerst prüfen würdest.', [
      'Messung und Eingangssignal','Zuordnung in der Steuerung','Ausführung am Antrieb'
    ], [
      ['Die Anzeige misst eine rote Schachtel als rot. Der Befehl lautet trotzdem „zum blauen Behälter“.',1,'Die Eingabe stimmt, der Befehl passt nicht zur Regel.'],
      ['Die Anzeige zeigt keine Schachtel. Wenn das Modellfach geleert wird, bleibt der Wert identisch.',0,'Das Eingangssignal reagiert nicht auf die veränderte Lage.'],
      ['Der Befehl lautet „nach rechts“. Der Motor bewegt sich, die Klappe bleibt stehen.',2,'Der Fehler zeigt sich bei der Umsetzung der Bewegung.']
    ]));

  add('system', 'Teste den Entwurf gegen drei Anforderungen',
    'Ein Greifer muss die Schachtel fest genug halten und trotzdem heil lassen. Ein Entwurf, der mit einer Schachtel funktioniert, kann bei einer leeren Ablage oder im Dauerbetrieb scheitern.',
    ['Stelle eine Ausstattung zusammen und prüfe alle drei Anforderungen. Welche Einstellung hilft insbesondere bei einer leeren Ablage?',
     'Lass zwei Einstellungen unverändert. Probiere nacheinander einen zu harten Greifer und einen beweglichen Unterbau aus. Begründe jeweils, woran die Variante im Test scheitern könnte.',
     'Plane danach eine Abnahme für empfindliche Kartons. Sie soll neben einem leeren Fach auch eine ungünstig platzierte Schachtel abdecken.'],
    reflect('Drei Proben für die Abnahme',
      'Benenne drei unterschiedliche Proben und sag jeweils, welches Ergebnis dafür gelten soll. Verwende dabei die Begriffe Greifkraft, Position und Erkennung.',
      'Eine dünne Testschachtel darf weder beschädigt werden noch fallen. Bei einer schräg liegenden Schachtel prüft das Modell erst die Position und stoppt, wenn sie außerhalb des erlaubten Bereichs liegt. Bei leerem Fach meldet die Erkennung „leer“ und der Greifer fährt nicht hinein.'));

  add('bestellungen', 'Folge einer Änderung bis ins Lager',
    'Eine Datei kann digital sein, obwohl der Arbeitsablauf noch mehrere Abschriften verlangt. In einem Datenfeld kann man gezielt nach einer Bestellnummer suchen. Ein Scan zeigt oft nur das Aussehen des Originals.',
    ['Gehe die drei Abläufe jeweils bis zur geänderten Menge durch. Sag am jeweiligen Ende, wo das Lager die Zahl vier tatsächlich findet.',
     'Vergleiche PDF-Scan und gemeinsame Liste. Wie merkst du im jeweiligen Fall, dass nicht mehr die Menge zwei gilt? Wo kommt eine manuelle Übertragung hinzu?',
     'Entwirf eine Anweisung für den Moment nach dem Wiederanschalten einer ausgefallenen Liste. Verwende die Bestellnummer, damit die richtige Zeile korrigiert wird.'],
    order('Bestellung 27 nach einem Ausfall abgleichen',
      'Während des Ausfalls gab es eine separate Notiz. Sortiere den Ablauf bis zu einer verlässlichen neuen Packliste.', [
        'Notiz mit Bestellnummer, alter und geänderter Menge bereitlegen.',
        'Bestätigte Änderung mit dem aktuellen Eintrag 27 in der gemeinsamen Liste abgleichen.',
        'Eine nötige Korrektur und ihren Grund im Änderungsverlauf festhalten.',
        'Das Lager anhand der aktuellen gemeinsamen Liste packen lassen.'
      ],'So bleibt erkennbar, welche Änderung übernommen wurde. Das Team verhindert, dass dieselbe Änderung aus zwei Unterlagen doppelt übernommen wird.'));

  add('rechte', 'Prüfe jeden Zugriff aus Sicht der Empfänger',
    'Leserechte zeigen den Inhalt, Schreibrechte verändern ihn. Wer für ein Projekt vorübergehend etwas prüfen soll, braucht nur den Zugriff, der dafür tatsächlich nötig ist.',
    ['Richte die Rechte nach den Aufgaben ein. Öffne danach nacheinander alle drei Gruppenansichten, bevor du die Freigabe prüfst.',
     'Gib dem Partnerbetrieb probeweise Bearbeitungsrechte. Vergleiche die beiden Vorschauen. Welche neue Handlung ist möglich, obwohl sie für den Auftrag unnötig ist?',
     'Stelle die passende Freigabe wieder her. Überlege, wie sich Veröffentlichung und Widerruf unterscheiden, wenn es neben der Materialliste eine eigene Zusammenfassung gibt.'],
    match('Drei Freigaben nach Projektende','Die interne Liste darf für die Nacharbeit verfügbar bleiben. Wähle die passende Reaktion auf jede Anfrage.',[
      'Bearbeitungsrecht auf der internen Liste','Zeitlich begrenztes Leserecht auf der internen Liste','Nur die öffentliche Zusammenfassung'
    ],[
      ['Die zuständige Mitarbeiterin muss weiterhin falsch gebuchte Mengen korrigieren.',0,'Sie benötigt Zugriff zum Ändern der Liste.'],
      ['Ein eingeladener Prüfer sieht die internen Zahlen einmal zur Kontrolle durch.',1,'Ein befristeter Lesezugang deckt die Prüfung ab.'],
      ['Eine externe Gruppe möchte wissen, wie viele Stücke insgesamt beschafft wurden.',2,'Die freigegebene Summe genügt für diese Anfrage.']
    ]));

  add('berufe', 'Vergleiche zwei Übergaben aus demselben Betrieb',
    'Berufsbeschreibungen nennen typische Aufgaben. Was zwei Teams an einer Schnittstelle voneinander brauchen, wird deutlicher, wenn du ihre Beiträge zu demselben Auftrag vergleichst.',
    ['Lies die ersten zwei Berufsansichten. Benenne je eine Aufgabe, bei der beide Teams zusammenarbeiten könnten, und je eine Tätigkeit, die im Beispiel einen anderen Schwerpunkt hat.',
     'Wechsle zu Digitalisierungsmanagement und vergleiche es mit Instandhaltung. Wer klärt fehlende Auftragsdaten, wer untersucht die stehende Anlage?',
     'Formuliere eine Frage fürs Praktikum, die mit einer konkreten Beobachtung beantwortet werden kann, etwa an einem Auftrag, einem Messprotokoll oder einer Übergabe.'],
    reflect('Was braucht das nächste Team?',
      'Eine neue Sortierstation hält an, während im Lager die Zuordnung zwischen Artikelnummern und Fächern unklar ist. Gib der Werkstatt, dem Team für Automatisierung und dem Digitalisierungsmanagement jeweils einen ersten Prüfauftrag.',
      'Die Werkstatt prüft die tatsächliche Mechanik und den Antrieb. Die Automatisierung schaut auf Sensorsignale und ausgegebene Befehle. Das Team für Digitalisierungsmanagement klärt mit dem Lager, welche Artikel-Fach-Zuordnung verbindlich in den Daten stehen soll.'));

  add('aufgaben', 'Setze eine Grenze für die Automatisierung',
    'Dieselbe Software kann rechnen und einen Vorschlag formulieren. Bei einer Ausnahme zählt noch etwas anderes: Jemand muss den Kontext prüfen und die Entscheidung verantworten.',
    ['Ordne die Tätigkeiten zunächst nach dem beschriebenen Normalfall ein. Suche anschließend einen Fall, der sich mit einer klaren Regel bearbeiten lässt.',
     'Ändere die Bedingung dieses Falls: Statt eines vollständigen Datensatzes fehlt jetzt eine Menge oder dieselbe Nummer erscheint in zwei Zeilen. Welche Entscheidung würdest du aussetzen?',
     'Trenne bei den Fällen unten Berechnung, Vorschlag und Freigabe. Sag zu einem Beispiel, welche Information das Programm braucht und welche Person den Ausnahmefall klärt.'],
    match('Die nächste Reklamation bearbeiten','Ordne den beschriebenen Arbeitsschritt zu.', [
      'Fest definierte Prüfung','Entwurf als Unterstützung','Menschliche Freigabe'
    ], [
      ['Bestellnummer gegen die Liste offener Nummern abgleichen.',0,'Der Abgleich folgt einer eindeutigen Regel.'],
      ['Aus bestätigtem Termin und Artikel zwei Antworttexte vorschlagen.',1,'Der Schreibentwurf hilft. Das Team kontrolliert Inhalt und Ton.'],
      ['Einen Ersatz trotz abgelaufener Frist aus Kulanz genehmigen.',2,'Hier braucht es eine verantwortliche Entscheidung über eine Ausnahme.']
    ]));
})();
