(() => {
  const {add} = RL.mainPractice;
  const {choose, match, order, mark, reflect} = RL.depth;

  add('bildpaar', 'Nimm eine Fassung als Maßstab',
    'Die Startzahl legt den Anfang des Zufallsverfahrens fest. Mit dem linken Vergleichsbild kannst du erkennen, ob eine sichtbare Änderung wirklich mit der Einstellung zusammenhängt, die du verändert hast.',
    ['Erzeuge das Bild mit Startzahl 24 und halte es links fest. Erzeuge es noch einmal. Lies die Meldung zu den Bildpunkten.',
     'Ändere nur die Startzahl. Suche nach einer Änderung am Bildaufbau, etwa bei der Position des Baums. Probiere weitere Startzahlen, wenn dein erster Versuch ähnlich aussieht.',
     'Setze die Startzahl wieder auf 24 und ändere nur die Farbe des Geschenks in der Beschreibung. Vergleiche bewusst auch zwei Stellen, die laut Auftrag gleich bleiben sollten.'],
    choose('Kollegin soll genau diese Fassung verwenden',
      'Ihr wollt in einer Woche mit dem gewählten Motiv weiterarbeiten. Welche Übergabe macht euch unabhängig davon, ob das Werkzeug inzwischen aktualisiert wurde?', [
        ['Nur die Beschreibung und ein Bildschirmfoto der Einstellungen.','Damit kannst du einen Versuch erklären. Die ursprüngliche Bilddatei fehlt.'],
        ['Die Originaldatei plus Beschreibung, Startzahl und Modellversion sichern.','Die Datei ist sofort nutzbar. Die Einstellungen helfen zusätzlich beim Nachvollziehen.'],
        ['Nur die Startzahl speichern.','Eine Startzahl enthält weder die Beschreibung noch das fertige Bild.']
      ],1));

  add('rauschen', 'Vergleiche denselben Schritt in zwei Verläufen',
    'Zwischenbilder sind Zustände einer laufenden Berechnung. Ein Modell zeichnet dabei nicht erst den Baum und dann das Geschenk. Es berechnet wiederholt, wie der aktuelle Zustand besser zu einem möglichen Bild und zur Beschreibung passt.',
    ['Betrachte den Verlauf bei 0, 6, 12, 18 und 24. Halte im Kopf fest, wann du erstmals eine grobe Form und wann du ein farbiges Detail benennen kannst.',
     'Halte ein Zwischenbild zum Vergleich fest. Berechne mit derselben Startzahl und einem anderen Text einen neuen Verlauf. Prüfe am Anfang und dann an demselben Schritt wie im festgehaltenen Bild. Wo siehst du einen Unterschied?',
     'Stelle den ursprünglichen Text wieder her und wechsle nur die Startzahl. Vergleiche den Anfang. Korrigiere danach die Erklärung einer Person, die behauptet, am Anfang liege ein fertiges, verschwommenes Bild vor.'],
    order('Training und einen neuen Versuch auseinanderhalten',
      'Die vier Karten beschreiben den Ablauf eines einfachen Text-zu-Bild-Modells. Sortiere sie vom Training bis zum fertigen Ergebnis.', [
        'An gestörten Beispielbildern lernen, Rauschen einzuschätzen.',
        'Für einen neuen Bildauftrag mit einem Zufallsmuster beginnen.',
        'Den aktuellen Zustand wiederholt mithilfe der Bildbeschreibung verändern.',
        'Den letzten berechneten Zustand als fertiges Bild ausgeben.'
      ],'Ein neues Bild wird aus einem neuen Anfang berechnet. Das Training bestimmt, welche Strukturen das Modell in einem gestörten Zustand erkennen kann.'));

  add('prompt', 'Mache aus dem Wunsch überprüfbare Vorgaben',
    'Ein Prompt beschreibt, was erzeugt werden soll. „Professionell“ lässt viele Möglichkeiten offen. „Motiv links, Platz für die Überschrift rechts“ gibt dir nachher eine Stelle, an der du den Entwurf prüfen kannst.',
    ['Baue einen vollständigen Auftrag. Ändere danach nur die Beleuchtung und lies beide Fassungen. Welche Vorgaben gelten unabhängig vom Licht weiter?',
     'Probiere den quadratischen Ausschnitt. Prüfe die Beschreibung gegen den Druckauftrag und erkläre, welche konkrete Anforderung das Quadrat verletzt.',
     'Ändere den Auftrag gedanklich für ein Querformat: Fahrrad rechts, Platz für Text links. Welche beiden Bausteine müssten gemeinsam geändert werden, damit der Text sich nicht widerspricht?'],
    mark('Ein Bildauftrag für einen Vereinsstand', 'Markiere die Zeilen, die eine konkrete, nachprüfbare Anforderung an genau dieses Bild nennen.', [
      ['Im oberen Drittel bleibt Platz für eine Überschrift.',true],['Das Motiv soll richtig gut aussehen.',false],
      ['Auf dem Tisch liegen zwei sichtbare Anmeldeformulare ohne lesbare Namen.',true],['Das Bild ist gepackt mit Stil.',false],
      ['Die Ausgabe hat ein Seitenverhältnis von 4 zu 5.',true]
    ],'Platz, sichtbare Gegenstände und Seitenverhältnis lassen sich am Ergebnis prüfen. Wenn ein Text exakt stimmen muss, setze ihn nach dem Erzeugen separat.'));

  add('versuchsplan', 'Trenne drei mögliche Ursachen',
    'Ein Vergleich sagt am meisten aus, wenn genau eine Bedingung wechselt. Bei einem Bildgenerator gehören dazu auch die Version des Modells und die Startzahl, selbst wenn du sie auf dem Bild nicht ablesen kannst.',
    ['Nenne vor dem Auswählen die beiden Unterschiede zwischen A und B. Warum reicht dieses Paar zur Ursachenklärung nicht aus?',
     'Suche zu jeder der drei Fragen ein Paar. Sag jeweils laut, welche Angaben du festhältst. Prüfe die Auswahl mit der Tabelle.',
     'Entwirf einen fünften Versuch E, der mit A nur bei der Modellversion abweicht. Überlege, was du aus A und E ableiten könntest, wenn die Bilder gleich aussehen.'],
    match('Welche Aussage tragen die gespeicherten Vergleiche?', 'Wähle zu jedem Paar die Einstellung, deren Einfluss sich damit untersuchen lässt.', [
      'Nur der Text','Nur die Modellversion','Mehrere Einstellungen, keine eindeutige Zuordnung'
    ], [
      ['A gegen C',0,'Startzahl und Version sind gleich, von grün zu blau wechselt der Text.'],
      ['C gegen D',1,'Beschreibung und Startzahl sind bei beiden gleich.'],
      ['A gegen D',2,'Text und Version wechseln gleichzeitig.']
    ]));

  add('bildserie', 'Wiederhole den Vergleich mit einer zweiten Reihe',
    'Sechs ähnliche Ergebnisse geben einen besseren Eindruck als ein einziges. Trotzdem gilt deine Beobachtung erst für diese Startzahlen und diese Einstellungen.',
    ['Erzeuge eine Reihe mit 24 als erster Startzahl. Lies die Zahl verschiedener Motive. Wähle gegebenenfalls zwei Positionen mit gleichem Motiv und vergleiche die Startzahlen.',
     'Lass bei der zweiten Reihe die Startzahl stehen und wechsle nur die Beschreibung. Vergleiche dieselbe Position in beiden Reihen. Achte auf Farbe und auf den Bildaufbau.',
     'Wechsle nun bei gleichbleibendem Text den Startbereich auf 100 bis 105. Ist deine Aussage über die Vielfalt für beide Reihen richtig? Beschreibe sie so, dass jemand sie nachprüfen kann.'],
    reflect('Eine Serie richtig beschreiben',
      'Jemand möchte die Aussage „Neue Startzahl erzeugt immer ein neues Motiv“ auf eure Karten schreiben. Formuliere eine genauere Aussage, die eine Beobachtung aus deinen Reihen und eine Grenze des Versuchs enthält.',
      '„Bei sechs Startzahlen aus demselben Bereich erhielten wir in dieser Simulation mehrere Motive. Einzelne Motive wiederholten sich. Ob das in einer anderen Bildsoftware ähnlich ist, haben wir mit dieser Reihe nicht geprüft.“ Ergänze die Zahl aus deinem Versuch.'));

  add('bildpruefung', 'Entscheide nach Lesbarkeit und Freigabe',
    'Ein Plakat muss nicht nur aus der Nähe überzeugen. Verbindliche Angaben müssen stimmen, und mit der Freigabe muss klar sein, welches Bild oder Logo ihr verwenden dürft.',
    ['Lies den Auftrag und die Entwürfe. Sortiere gedanklich: Was ist klar falsch, was muss jemand bestätigen, was ließe sich direkt freigeben?',
     'Prüfe deine Zuordnungen. Gib zu zwei Entwürfen je eine möglichst kleine Korrektur oder Rückfrage an. Lass den übrigen Entwurf stehen.',
     'Wähle einen Entwurf für einen Lesetest. Beschreibe, welche drei Informationen jemand im Vorbeigehen wiedergeben können soll.'],
    match('Zwei Prüfungen und eine Freigabe', 'Der Auftrag verlangt „Kulturhof · ab 15 Uhr“ und ein freigegebenes Foto. Was tust du mit den drei Fassungen?', [
      'Schrift gegen die bestätigte Information korrigieren','Nutzungsfreigabe abklären','Nach bestandenem Lesetest freigeben'
    ], [
      ['Scharfes, freigegebenes Foto. Kulturhof steht richtig, darunter „ab 16 Uhr“.',0,'Die Zeit ist falsch und lässt sich im Layout gezielt ändern.'],
      ['Ort und Zeit stimmen. Das neue Foto wurde aus einem privaten Album übernommen.',1,'Die korrekte Gestaltung klärt die Verwendung des Fotos nicht.'],
      ['Ort und Zeit stimmen, das freigegebene Foto sitzt im Druckbereich. Eine Person hat die Angaben aus der vorgesehenen Entfernung gelesen.',2,'In diesem Fall sind Fakten, Bildfreigabe und Lesbarkeit geprüft.']
    ]));

  add('maske', 'Vergleiche Grenze, Stärke und Bearbeitungsweg',
    'Die Maske legt fest, wo eine Änderung erlaubt ist. Die Stärke legt beim bildbasierten Berechnen fest, wie viel von der Vorlage als Orientierung bleibt. Mehr Stärke erweitert die Maske nicht.',
    ['Wende die enge Auswahl für das Geschenk an. Wechsle zur größeren Auswahl, lass die Stärke gleich und vergleiche Kante, Baum und die Zahl veränderter Bildpunkte.',
     'Stelle die enge Auswahl wieder her. Probiere bei gleicher Startzahl 0 %, 35 % und 90 %. Prüfe besonders die Zahl der Veränderungen außerhalb der Markierung.',
     'Teste „Gesamtes Bild als Vorlage nutzen“ mit 90 %. Vergleiche mit der engen Auswahl. Formuliere, für welche Stellen du beim fertigen Export einen weiteren Vergleich brauchst.'],
    choose('Der blaue Rand fällt beim Druck auf',
      'Im Ergebnis ist fast das ganze Geschenk blau. An einer Ecke siehst du einen roten Rest, der knapp außerhalb deiner Auswahl liegt. Schrift und Logo dürfen sich nicht ändern. Was ist der sinnvollste nächste Versuch?', [
        ['Stärke auf 100 % setzen und dieselbe Maske verwenden.','Die Ecke liegt außerhalb der Maske. Sie bleibt auch bei größerer Stärke geschützt.'],
        ['Das ganze Plakat mit höherer Stärke als Vorlage verwenden.','So entsteht ein unnötiges Risiko für Schrift, Logo und andere Bereiche.'],
        ['Die Auswahl knapp um die Ecke ergänzen und den Rand gegen das Original prüfen.','Die Auswahl macht die fehlende Stelle bearbeitbar. Die Kontrolle zeigt, ob dabei etwas daneben geändert wurde.']
      ],2));

  add('wegewahl', 'Wähle den kleinstmöglichen Eingriff',
    'Ein guter Bearbeitungsweg passt zu dem, was exakt erhalten bleiben muss. Wenn du bereits Textfelder oder Ebenen hast, können sie eine punktgenaue Änderung einfacher machen.',
    ['Ordne die vorhandenen Aufträge zu und benenne jeweils ein Detail, das nachher unverändert sein muss.',
     'Suche zwei Fälle, bei denen mehrere Wege denkbar wären. Entscheide, bei welchem eine Abweichung im Hintergrund unwichtig wäre und bei welchem sie die Freigabe gefährden würde.',
     'Löse die neuen Fälle unten. Stell dir dazu vor, dass nach Abgabe jemand exakt prüfen muss, was sich geändert hat.'],
    match('Bearbeitungsweg für vier Aufträge','Welcher Eingriff passt jeweils zum genannten Ziel?', [
      'Neu aus Text','Mit Bildvorlage variieren','Mit kleiner Maske bearbeiten','Direkt in der Layoutdatei korrigieren'
    ], [
      ['Die Ausgangsdatei fehlt. Ihr braucht drei unterschiedliche Motive für eine Entwurfsrunde.',0,'Ohne Vorlage und mit Spielraum für Varianten ist neu erzeugen zweckmäßig.'],
      ['Der Ausschnitt eines Referenzfotos darf ungefähr bleiben. Eine neue Jahreszeit ist gewünscht.',1,'Die Vorlage kann als Orientierung für die Bildanlage dienen.'],
      ['Ein kleiner störender Fleck sitzt auf dem fotografierten Hintergrund unter freigegebener Schrift.',2,'Die Umgebung des Flecks liefert Kontext, die Schrift bleibt geschützt.'],
      ['In der vorhandenen Layoutdatei stimmt eine Ziffer bei der Telefonnummer nicht.',3,'Korrigiere das editierbare Textfeld exakt und prüfe die Nummer.']
    ]));

  add('reihenfolge', 'Plane auch den Rückweg',
    'Wenn eine Korrektur in der falschen Datei landet, helfen eine erkennbare Vorlage und ein getrennt gespeicherter Export. Eine Abnahme bezieht sich auf die Datei, die nachher tatsächlich verwendet wird.',
    ['Sortiere die ersten Schritte und überlege, an welcher Stelle das Original noch als Vergleich verfügbar sein muss.',
     'Stell dir vor, im Export ist am Namen einer Person ein Buchstabe geändert. Zu welchem Schritt kehrst du zurück und welche Datei öffnest du?',
     'Ergänze gedanklich eine Übergabe nach dem Export. Jemand muss daran erkennen, welche Datei freigegeben ist und welches Protokoll die letzte Änderung belegt.'],
    order('Eine fehlerhafte Fassung ersetzen',
      'Drei Fassungen liegen im Gruppenchat. Im zuletzt geteilten Export ist der Titel beschädigt. Ordne die Schritte vom Fehlerbericht bis zur Weitergabe.', [
        'Letzte verlässliche Arbeitsdatei und gewünschten Titel bestätigen.',
        'Defekte Stelle in einer Arbeitskopie korrigieren.',
        'Den neuen Export öffnen und Titel, Person und Bildausschnitt gegen die Vorlage prüfen.',
        'Den geprüften Export eindeutig markieren und die alte Fassung im Chat als ersetzt benennen.'
      ],'Die Prüfung gilt für den Export selbst. Die Nachricht verhindert, dass das Team versehentlich die ältere Datei verwendet.'));

  add('vergleich', 'Kontrolliere drei getrennte Bildstellen',
    'Eine Trennlinie hilft dir, an derselben Stelle zwischen zwei Versionen zu wechseln. Wenn Größe oder Ausschnitt abweichen, kann ein Gegenstand beim Wechsel springen, obwohl er selbst gleich geblieben ist.',
    ['Zieh die Linie weit nach rechts und dann nach links. Schau zuerst ganz bewusst nur auf den Hintergrund. Bewege die Linie danach durch Geschenkband und Geschenkfläche.',
     'Wähle eine Stelle, die gleich bleiben sollte, und eine, die sich ändern durfte. Sag zu beiden, woran du das im Vergleich erkennen kannst.',
     'Wenn du zwei eigene Fassungen hast, probiere sie zusätzlich aus. Prüfe zuerst, ob eine feste Ecke oder Kante an derselben Position liegt. Sonst bleib beim Beispielpaar.'],
    choose('Beide Fassungen springen an derselben Kante',
      'Beim Umblättern zwischen zwei Exporten wandern Schrift, Bildrand und Baum jeweils ein Stück in dieselbe Richtung. Was prüfst du zuerst?', [
        ['Ob die Dateien auf dieselbe Größe und auf denselben Ausschnitt gebracht wurden.','Ein Versatz an mehreren Stellen kann vom Export oder einem anderen Bildausschnitt stammen.'],
        ['Ob der Baum an einer Stelle heller wurde.','Ein Helligkeitsvergleich lässt sich erst nach dem räumlichen Abgleich sauber beurteilen.'],
        ['Ob die Farbe des Geschenks in beiden Fassungen dieselbe ist.','Die Geschenkfarbe erklärt keinen gemeinsamen Versatz von Schrift und Bildrand.']
      ],0));

  add('bildcheck', 'Kontrolliere die Fassung mit dem Auftrag in der Hand',
    'Eine Abnahme prüft gewünschte Änderungen und geschützte Details getrennt. Ein ansprechend aussehender Export kann trotzdem eine falsche Eintrittsangabe oder ein geändertes Logo enthalten.',
    ['Lies den Änderungswunsch und benenne den einzigen Teil, der anders sein darf.',
     'Gleiche Original und Export zuerst anhand der sichtbaren Unterschiede ab. Entscheide anschließend für jede Abweichung, ob sie beauftragt war.',
     'Formuliere eine Freigabenotiz in einem Satz: Was ist bereits erledigt und was muss die nächste Person korrigieren? Prüfe dann eine zweite Fassung.'],
    mark('Abnahme eines weiteren Exports', 'In einer zweiten Fassung soll nur der Hintergrund heller werden. Markiere alle Beobachtungen, die eine Korrektur oder erneute Freigabe brauchen.', [
      ['Der Hintergrund ist heller als im Original.',false],['Der Preis steht jetzt als 8 statt 6 Euro im Bild.',true],
      ['Der Ausschnitt ist wie in der Druckvorlage.',false],['Das Logo hat gegenüber dem Original einen zusätzlichen Buchstaben.',true],
      ['Am rechten Rand ist ein Teil des Absenders abgeschnitten.',true]
    ],'Der hellere Hintergrund erfüllt die Änderung. Preis, Logo und Absender gehören zu den Teilen, die unverändert bleiben sollen.'));

  add('uebergabe', 'Lass die nächste Person den Auftrag wiedergeben',
    'Eine brauchbare Übergabe nennt die genaue Datei, die Einzeländerung und die Merkmale, an denen du das Ergebnis prüfst. Die andere Person sollte denselben Auftrag daraus verstehen können.',
    ['Erzeuge eine Übergabe für die Korrektur des Druckplakats. Lies die Vorschau aus Sicht einer Person, die den bisherigen Chat nicht kennt.',
     'Stell eine zweite Übergabe für den Clip zusammen. Welcher Satz muss sich ändern, damit die Person nicht stattdessen die Ansage kürzt?',
     'Gib eine Fassung probeweise weiter oder lies sie selbst nach kurzer Unterbrechung noch einmal. Ergänze mündlich eine erkennbare Stelle, an der man die Änderung kontrolliert.'],
    reflect('Eine missverständliche Nachricht reparieren',
      'Im Projektchat steht „Mach die Stelle leiser, die Stimme soll gleich bleiben.“ Die Person findet Clip_Schnitt_v1.m4a und Clip_Schnitt_v2.m4a. Gib ihr einen eindeutigen Auftrag, wenn v2 gelten soll und der Ortsname in der Ansage untergeht.',
      '„Öffne Clip_Schnitt_v2.m4a als Vorlage. Senke nur die Musik während des Ortsnamens. Lass den gesprochenen Text unverändert. Hör den neuen Export auf dem Handy und prüfe, ob der Ortsname dort vollständig verständlich ist.“'));

  add('melodie', 'Sichere einen Anfang und suche einen neuen Schluss',
    'Ein Motiv ist eine erkennbare Tonfigur. Du kannst einen festen Anfang als Bedingung für die nächste Berechnung verwenden. Dann erzeugt das Werkzeug die Fortsetzung neu, während die gespeicherten Töne bestehen bleiben.',
    ['Höre die Fassung an oder lies die Tonliste. Erzeuge bei gleicher Startzahl und gleicher Einstellung eine Vergleichsfassung. Lies die Meldung zu geänderten Tönen.',
     'Verändere nur die Temperatur. Suche in beiden Fassungen je eine Wiederholung oder einen Sprung. Prüfe danach, ob ein anderes Muster das Ergebnis verändert.',
     'Schalte „Erste acht Töne behalten“ ein. Erzeuge zwei weitere Schlüsse. Wähle den, der für dich besser endet, und benenne, wo eine andere Person den erhaltenen Teil nachprüfen kann.'],
    choose('Auftrag für dieselbe Erkennungsmelodie',
      'Die ersten acht Töne eines Clips sind freigegeben. Der Schluss soll neu klingen. Welcher Weg hält die Freigabe am zuverlässigsten ein?', [
        ['Den gleichen Namen in die Beschreibung schreiben und die Startzahl ändern.','Das kann eine ähnliche Fassung liefern, sichert aber keine konkreten Töne.'],
        ['Am bestehenden Anfang nichts ändern, nur die Fortsetzung erzeugen und die ersten acht Töne im Export vergleichen.','Der unveränderte Abschnitt bleibt als Grundlage erhalten. Die Kontrolle bezieht sich auf die Datei, die ihr später verwendet.'],
        ['Eine niedrige Temperatur für das ganze Stück verwenden.','Das verändert die Auswahlwahrscheinlichkeiten, ohne den Anfang zu sperren.']
      ],1));

  add('hoervergleich', 'Werte mehrere Paare aus, bevor du urteilst',
    'Bei einem Blindvergleich erfährst du die Einstellungen erst nach deinem Urteil. Die Zahl der direkten Wiederholungen ist ein messbares Merkmal. Welche Fassung du bevorzugst, ist eine andere Frage.',
    ['Höre oder lies beim ersten Paar beide Versionen. Entscheide vor dem Aufdecken, welche mehr Wiederholungen hat. Vergleiche deinen Eindruck mit dem angezeigten Wert.',
     'Prüfe vier weitere Paare. Sag vor jedem Aufdecken voraus, welche Fassung mehr Wiederholungen hat. Vergleiche danach im Protokoll, wie oft die niedrigere Temperatur mehr Wiederholungen zeigt.',
     'Nenne für einen Clip deinen Favoriten und begründe die Wahl mit einer konkreten Tonfolge. Wie unterscheidet sich diese Begründung von der bloßen Temperaturangabe?'],
    reflect('Ein Vergleich mit fairem Ergebnis',
      'In deiner Stichprobe können Unterschiede oder Gleichstände vorkommen. Formuliere zwei Sätze für einen Bericht: einen über das beobachtete Muster, den zweiten über das, was deine fünf Paare offenlassen.',
      'Nenne die Zahl der beobachteten Paare und Gleichstände. Zum Beispiel: „Bei drei von fünf Paaren hatte die niedrigere Temperatur mehr direkte Wiederholungen, einmal waren beide gleich.“ Auch bei einer Tendenz kann ein einzelnes Paar anders ausfallen.'));

  add('tonauftrag', 'Prüfe auch den Übergang zur Ansage',
    'Musik und Stimme brauchen im fertigen Mix beide Platz. Eine Melodie mit vielen Pausen kann helfen, trotzdem kann ein einzelner lauter Ton genau auf einem wichtigen Wort liegen.',
    ['Höre alle drei Entwürfe oder lies die Tonfolgen. Ordne sie zu und nenne je eine hörbare oder sichtbare Eigenschaft, die deine Auswahl trägt.',
     'Sprich zu deinem gewählten Hintergrund die Zeile „Treffpunkt ist der Eingang im Hof“. Wiederhole sie ohne Musik. Prüfe dieselben Wörter in beiden Durchläufen.',
     'Wechsle den Hintergrund probeweise. Sag, wo du bei deiner ersten Wahl eine Pause verschieben oder die Musik senken würdest.'],
    match('Musik für drei weitere Stellen','Ordne jeder Stelle die wichtigste Anforderung zu.', [
      'Eine wiedererkennbare Figur setzen','Platz für Sprache lassen','Hörbar ausklingen'
    ], [
      ['Eine kurze Serie soll immer mit demselben Tonsignal beginnen.',0,'Ein unveränderter Auftakt macht die Folge wiedererkennbar.'],
      ['Die Musik läuft unter der Ansage eines Ortsnamens.',1,'Hier zählt vor allem, ob der Ortsname verständlich bleibt.'],
      ['Das letzte Bild steht noch kurz, bevor der Beitrag endet.',2,'Ein Schluss mit Pause lässt den Übergang zum Ende klar werden.']
    ]));

  add('tontext', 'Lies den Text mit zwei unterschiedlichen Aufträgen',
    'Modelle können musikalische Merkmale aus einer Beschreibung ableiten. Ob ein bestimmter Abschnitt exakt erhalten bleibt, prüfst du am vorhandenen Audio oder an den gespeicherten Noten.',
    ['Finde im Text je einen Hinweis darauf, was ein Modell als Eingabe braucht und welche Entscheidungen es bei der Ausgabe selbst trifft.',
     'Vergleiche „ein ruhiges Stück mit Pausen“ mit „dieselbe Aufnahme, nur schneller“. Erkläre, was in den Fällen jeweils erhalten oder überprüft werden soll.',
     'Denke dir eine hörbare Probe für das Wort „ruhig“ aus. Welche Stellen würdest du mit der Beschreibung vergleichen?'],
    match('Was wurde wirklich verändert?','Ordne die geschilderte Arbeit der passenden Methode zu.',[
      'Neuer Entwurf aus einer Beschreibung','Vorhandenes Stück gezielt weiterbearbeiten','Ergebnis mit einem Hörtest prüfen'
    ],[
      ['Ein Werkzeug erstellt drei neue Tracks zu „heller Klang, ruhiger Einstieg“.',0,'Die Beschreibung lässt mehrere mögliche Ergebnisse zu.'],
      ['Im vorhandenen Projekt bleibt die Melodie stehen. Nur das Tempo der Spur wird geändert.',1,'Der genaue Ausgangspunkt bleibt als Spur verfügbar.'],
      ['Zwei Personen hören die neue Fassung und vergleichen, ob der Auftakt wiedererkennbar ist.',2,'Die Beobachtung am Audio beantwortet die Frage, ob das gewünschte Merkmal erhalten blieb.']
    ]));

  add('tonfreigabe', 'Prüfe die fertige Mischung in zwei Durchläufen',
    'Technische Qualität und Nutzungserlaubnis sind zwei getrennte Fragen. Auch wenn jedes Wort verständlich ist, muss feststehen, ob die Musik im geplanten Kanal verwendet werden darf.',
    ['Lies die Angaben zu den getrennten Spuren und zum Export. Entscheide zuerst, was du verbessern kannst, und anschließend, welche Information jemand bestätigen muss.',
     'Vergleiche bei einem Hörtest die Fassung mit und ohne Musik bei ähnlicher Wiedergabelautstärke. Wie würdest du das Wort finden, das auf dem Handy undeutlich bleibt?',
     'Stell dir vor, die Musik wurde leiser und die Ansage ist klar. Benenne den einen offenen Punkt, der trotzdem noch vor der Veröffentlichung geklärt werden muss.'],
    order('Vom Problem zur Freigabe',
      'Im Clip ist ein Ortsname schwer verständlich. Die Musik ist in der Datei noch als Vorschau gekennzeichnet. Ordne den Ablauf so, dass die Freigabe am Schluss steht.',[
        'Die unverständliche Stelle im fertigen Mix lokalisieren.',
        'Die Musik an dieser Stelle auf ihrer eigenen Spur absenken.',
        'Den neuen Export anhören und Nutzung der Musik für den Kanal klären.',
        'Die geprüfte Fassung erst nach beiden Prüfungen freigeben.'
      ],'Die Freigabe bezieht sich sowohl auf den hörbaren Export als auch auf die erlaubte Verwendung der Musik.'));
})();
