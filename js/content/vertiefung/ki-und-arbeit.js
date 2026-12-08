(() => {
  const {add, choose, match, order, numbers, mark, reflect, experiment, thresholds}=RL.depth;

  add('alltag','Eingabe, Verarbeitung, Ausgabe',
    'An einer App sieht man selten, wie sie zu einem Ergebnis kommt. Ein einfaches Modell zum Erklären heißt EVA: Eingabe, Verarbeitung, Ausgabe. Die Eingabe ist das, was das System bekommt. Bei einer automatischen Übersetzung sind das zum Beispiel der Text und die gewünschte Zielsprache. Die Ausgabe ist der übersetzte Text. Die Verarbeitung liegt dazwischen.',
    'Eine Wetterwarnung kann automatisch erscheinen, sobald ein Messwert über einer festgelegten Grenze liegt. Eine andere App kann aus Messreihen abschätzen, ob später Sturm wahrscheinlich ist. Auf beiden Displays steht am Ende vielleicht dasselbe Wort. Die Systeme sind trotzdem unterschiedlich gebaut.',
    match('Was ist in diesem Fall die Ausgabe?','Ordne jeweils das Ergebnis des beschriebenen Systems zu.', ['Eine Summe','Eine Kategorie','Ein neuer Text'],
      [['Ein Schulkiosk addiert die Einkaufspreise.',0,'Die Ausgabe ist ein berechneter Zahlenwert.'],['Ein Musikdienst ordnet eine Aufnahme dem Genre Jazz zu.',1,'Das Ergebnis ist eine Kategorie.'],['Eine App schreibt drei Alternativen für eine Einladung.',2,'Die App formuliert neue Inhalte.']]),
    reflect('Zwei Apps, dieselbe Meldung','Ein Fahrradverleih zeigt „Kaum Räder verfügbar“. App A prüft die aktuelle Zahl am Standort. App B schätzt die Zahl für die nächste Stunde. Sag für beide, welche Eingabe du erwarten würdest und wie du die Meldung überprüfst.',
      'A benötigt aktuelle Bestandsdaten. Die Meldung lässt sich mit dem derzeitigen Bestand vergleichen. B kann frühere Ausleihen und aktuelle Daten verwenden. Ihre Prognose kannst du erst mit dem späteren Bestand prüfen. Die Anzeige allein verrät nicht, welchen Ansatz die App verwendet.'));

  add('lernen','Was beim Test neu sein muss',
    'Trainingsdaten enthalten Beispiele, an denen ein Modell aufgebaut wird. Testdaten sollen zeigen, ob es bei neuen Fällen funktioniert. Wenn dasselbe Foto in beiden Sammlungen vorkommt, kann die Prüfung zu gut aussehen. Diese Art der Überschneidung zwischen Lernen und Prüfen heißt Datenleck.',
    'Eine Werkstatt fotografiert jede Schachtel von drei Seiten. Zwei Bilder derselben zerdrückten Schachtel fürs Training und das dritte fürs Testen zu verwenden ist riskant. Das Modell kann Merkmale dieser Schachtel wiedererkennen. Ein besserer Test nutzt andere Schachteln, die das Modell vorher nie gesehen hat.',
    experiment('Eine Fehlerursache eingrenzen','Prüfe zunächst „Wenige, ähnliche Beispiele“ mit Farbe und Form. Stell danach auf mehr Varianten um. Ändere erst im dritten Versuch das Merkmal auf „nur die Farbe“. Finde jeweils das Testbild, bei dem sich die Einordnung ändert.',
      'Das gelbe, runde Testbild lässt sich mit den vielfältigeren Beispielen besser einordnen. Nur über die Farbe sind gelbe Äpfel und gelbe Bananen schwer auseinanderzuhalten. Die Eingabe muss die Merkmale enthalten, die für die Aufgabe einen Unterschied machen.'),
    choose('Fotostapel richtig trennen','Du hast von zwölf verschiedenen Werkzeugen je drei Fotos. Welcher Test hilft am ehesten, die Leistung bei einem völlig neuen Werkzeug zu prüfen?',
      [['Je ein Foto jedes Werkzeugs testen.','Die anderen Ansichten desselben Werkzeugs wären im Training. Damit wäre es kein wirklich neues Stück.'],['Acht Werkzeuge vollständig fürs Training nutzen und vier vollständig fürs Testen zurückhalten.','Die Testbilder stammen von neuen Werkzeugen. Achte zusätzlich darauf, dass wichtige Bildbedingungen in beiden Mengen vorkommen.'],['Alle 36 Fotos erst zum Üben und danach zur Kontrolle nutzen.','Der Kontrolltest misst dann vor allem, wie das Modell mit bekannten Beispielen umgeht.']],1));

  add('fehlerquote','Übersehen und Fehlalarm unterscheiden',
    'Auf der ersten Tabelle zeigen alle Fotos echte Materialfehler. Sie sagt, wie viele davon erkannt werden. Das heißt Trefferquote unter den tatsächlichen Fehlern, auch Recall. Um Fehlalarme zu zählen, brauchst du zusätzlich Bilder von unbeschädigten Teilen. Ein Fehlalarm liegt vor, wenn ein intaktes Teil als beschädigt markiert wird. Die beiden Fehlerarten können unterschiedliche Folgen haben.',
    'Ein Sieb an einer Recyclinganlage sortiert beschädigte Dosen aus. Ein übersehener Defekt gelangt zur nächsten Station. Bei einem Fehlalarm muss jemand eine einwandfreie Dose zusätzlich prüfen. Meldet das System schon bei kleinen Hinweisen einen Fehler, steigt meist die Zahl der Treffer und der Fehlalarme. Die Grenze, ab der ein Hinweis zur Meldung führt, heißt Entscheidungsschwelle.',
    numbers('Gleich viel Gewicht für beide Lichtlagen','Im ersten Versuch erkannte die App 84 von 90 Fehlern bei gutem Licht und 6 von 10 bei Dämmerung. Rechne die Dämmerungsquote aus. Stell dir dann einen Test mit jeweils 100 echten Fehlern bei beiden Lichtlagen vor. Die Trefferquoten bleiben gleich. Wie viele von 200 Fehlern würde die App ungefähr erkennen? Runde auf ganze Fälle.',
      [['Trefferquote bei Dämmerung in Prozent',60],['Erkannte Fehler im ausgeglichenen Test',153]],
      '84 von 90 entsprechen ungefähr 93 von 100. Mit 60 von 100 in der Dämmerung sind das rund 153 von 200. Die Leistungswerte je Lichtlage bleiben gleich, die neue Mischung ergibt insgesamt ungefähr 76,7 Prozent.'),
    thresholds('Wie viel Kontrolle ist sinnvoll?','Verstell für beide Situationen die Schwelle. Vergleiche, was mit übersehenen Fehlern und Fehlalarmen passiert. Jede Tabelle enthält 20 beschädigte und 80 intakte Teile. Die Werte sind Beispieldaten.',
      [
        ['Sichtprüfung vor der Auslieferung','Ein übersehener Defekt wäre teuer. Eine zusätzliche Sichtprüfung ist gut möglich.',
          [[19,1,18,62],[17,3,7,73],[13,7,2,78]],
          ['Eine niedrige Schwelle passt als zusätzliche Kontrolle: ein übersehener Fehler, aber 18 intakte Teile müssen geprüft werden.','Das Team muss weniger Teile nachprüfen. Dafür passieren drei beschädigte Teile den Filter.','Nur zwei Fehlalarme, dafür sieben übersehene Defekte. Das passt schlecht zu diesem Auftrag.']],
        ['Vorsortierung vor einer zweiten Prüfung','Ein weiterer Test folgt sowieso. Eine Person hat Kapazität für höchstens fünf Fehlalarme.',
          [[20,0,20,60],[18,2,9,71],[15,5,4,76]],
          ['Die neue Prüfschleife wäre mit 20 Fehlalarmen überlastet.','Auch neun Fehlalarme liegen über der Kapazität.','Vier Fehlalarme bleiben unter der Grenze. Die zweite Prüfung muss die fünf übersehenen Fehler abfangen können.']]
      ]));

  add('entwicklung','Was sich bei KI-Verfahren verändert hat',
    'Ein Suchverfahren probiert mögliche Lösungen aus und bewertet sie. Ein Klassifikationsmodell weist etwas einer Gruppe zu. Ein generatives Modell erzeugt einen neuen Inhalt. Diese Vorgehensweisen gehören nicht einfach zu drei abgelösten Generationen. Je nach Aufgabe kann ein aktuelles Werkzeug mehrere davon verbinden.',
    'Ein Navigationsdienst kann Wege aus einem Straßennetz berechnen, Verzögerungen aus Daten schätzen und einen Satz zur Umleitung formulieren. Die Vorschläge zu prüfen bedeutet in jedem Schritt etwas anderes: Existiert der Weg? Stimmt die Schätzung? Gibt der Satz die Route richtig wieder?',
    match('Drei Ansätze in einem Werkzeug','Eine App unterstützt eine Reparaturwerkstatt. Ordne jeder Funktion den hier wichtigsten Ansatz zu.',
      ['Geeignete Lösung suchen','In eine Gruppe einordnen','Neuen Inhalt formulieren'],
      [['Sie ermittelt, welche Routenkombination alle Abholorte mit wenigen Kilometern verbindet.',0,'Sie sucht in möglichen Reihenfolgen nach einer guten Route.'],['Sie weist eingesandte Fotos den Kategorien Fahrrad, Lampe oder anderes zu.',1,'Sie gibt eine Kategorie aus.'],['Sie formuliert für Kunden eine kurze Erklärung zum Ablauf.',2,'Sie erzeugt einen neuen Text.']]),
    reflect('Was wäre ein guter Test?','Wähle die Routenfunktion oder die Fotoerkennung. Denk dir je einen einfachen Fall, einen Grenzfall und eine Beobachtung aus, an der du Erfolg erkennst.',
      'Für die Fotoerkennung: ein Fahrrad im Ganzen, dann nur ein Rad vor dunklem Hintergrund. Ein Erfolg wäre, wenn das ganze Fahrrad richtig erkannt wird und die App bei der Teilaufnahme eine Überprüfung zulässt. Ein einziger Test sagt wenig über Fotos mit anderen Hintergründen.'));

  add('lernhilfe','Vom Antwortgenerator zum Übungspartner',
    'Für ein Bewerbungsgespräch brauchst du Gelegenheit, eigene Antworten abzurufen und sie zu verbessern. Das klappt mit einem Auftrag, der Situation, Ablauf und Art der Rückmeldung beschreibt. Wenn du sowohl sofortige Lösungen als auch eine Prüfung ohne Hilfen verlangst, konkurrieren zwei Aufgaben im selben Auftrag.',
    '„Stelle eine Frage zum Umgang mit Kunden. Warte auf meine Antwort. Frage nach einem Erlebnis, falls ich zu allgemein bleibe.“ So bekommst du eher eine Übung als eine Liste fertiger Aussagen. Gute Rückmeldung kann dir zeigen, wo ein Beispiel fehlt oder welche Aussage unklar bleibt.',
    order('Ein Übungsgespräch aufbauen','Ordne die Schritte so, dass du zuerst selbst antwortest und erst danach eine gezielte Rückmeldung bekommst.',
      ['Lernziel und fiktives Stellenprofil angeben','Eine Frage stellen lassen','In eigenen Worten antworten','Um eine konkrete Rückfrage zum Beispiel bitten','Antwort überarbeiten und erneut vortragen'],
      'Die erste eigene Antwort zeigt, was du ohne Vorlage sagen kannst. Die Nachfrage hilft gezielt an der schwachen Stelle.'),
    reflect('Aus einer Behauptung ein Beispiel machen','Im Gespräch sagt jemand: „Ich bin zuverlässig.“ Formuliere eine Rückfrage, die nach einer beobachtbaren Handlung fragt. Du kannst sie zu zweit ausprobieren.',
      '„Wann hat jemand auf dich gezählt, was hast du konkret gemacht und woran hat die Person gemerkt, dass sie sich auf dich verlassen konnte?“ Eine passende Rückfrage verlangt keine ausgeschmückte Geschichte, sondern eine überprüfbare Handlung.'));

  add('daten','Was sich aus mehreren Angaben erkennen lässt',
    'Datenminimierung heißt hier: Gib für einen bestimmten Zweck nur weiter, was du dafür brauchst. Schon mehrere harmlose Einzelheiten können zusammen auf eine Person zeigen. Das Weglassen eines Namens allein reicht deshalb manchmal nicht. Überlege auch, ob einer Person eine bestimmte Rolle, ein seltenes Ereignis oder ein genauer Ort zugeordnet werden kann.',
    'Für eine Übungsmail zur Terminverschiebung reicht „Ein Termin soll verlegt werden. Biete zwei Alternativen an.“ Den Grund, eine Telefonnummer und die vollständige Einladung braucht ein beliebiger Schreibdienst dafür nicht. In der fertigen Mail kannst du die benötigten Angaben am richtigen Ort selbst hinzufügen.',
    mark('Was bleibt intern?','Ein externer Dienst soll einen neutralen Rückblick für ein Praktikum formulieren. Markiere die Angaben, die du dafür weglassen solltest.',
      [['Vollständiger Name des Kunden',true],['Lagerbestand kontrolliert',false],['Private Mobilnummer eines Mitarbeiters',true],['Doppelte Einträge gefunden',false],['Grund der Krankmeldung einer Kollegin',true]],
      'Die Tätigkeit und das Ergebnis helfen bei der Zusammenfassung. Identität, Kontaktdaten und persönliche Gründe haben für diesen Entwurf keine Funktion.'),
    reflect('Die Eingabe trotz weniger Daten brauchbar machen','Du willst eine Reklamationsmail sprachlich verbessern. Der Entwurf enthält die vollständige Adresse und eine Bestellnummer. Erstelle mündlich eine Eingabe mit Platzhaltern, die trotzdem eine klare Bitte enthält.',
      '„Schreib eine kurze Nachricht zu einer verspäteten Lieferung mit [Bestellnummer]. Bitte höflich um einen bestätigten Liefertermin und biete als Rückkanal [Kontakt] an.“ Die fehlenden Angaben lassen sich in der fertig geprüften Mail einsetzen.'));

  add('entwurf','Ein Satz kann eine neue Zusage enthalten',
    'Beim Gegenlesen hilft es, den Entwurf in einzelne Behauptungen zu zerlegen. Ein Satz wie „Ihr bekommt morgen garantiert Ersatz“ enthält mindestens einen Termin und eine Zusage. Auch kleine Wörter wie „jedes“, „alle“ und „garantiert“ ändern, was der Anbieter verspricht. Vergleiche diese Wörter mit der Vorlage.',
    'Ein Betrieb sagt „Rückmeldung innerhalb von drei Werktagen“. Der Textentwurf schreibt „Die Reparatur ist innerhalb von drei Tagen erledigt“. Hier wechseln Vorgang und Zeitangabe zugleich. Den neuen Satz kann man auch dann nicht übernehmen, wenn er lesbarer klingt.',
    match('Welche Abweichung ist das?','Die Freigabe lautet: Anmeldung erforderlich. Das Team prüft Fahrräder. Ersatzteile können Kosten verursachen.', ['Nicht belegte Leistung','Falsche Teilnahmebedingung','Falsche Kostenaussage'],
      [['„Bring jedes Elektrogerät zur Reparatur.“',0,'Die Vorlage begrenzt das Angebot auf Fahrräder.'],['„Komm einfach vorbei.“',1,'Die Vorlage verlangt Anmeldung.'],['„Es fallen garantiert keine Kosten an.“',2,'Für Ersatzteile können Kosten anfallen.']]),
    reflect('Eine brauchbare Kurzfassung formulieren','Erkläre die Reparaturwerkstatt in zwei Sätzen für eine Chatgruppe. Erhalte Teilnahmebedingung und Hinweis zu Kosten.',
      '„Melde dich für die Fahrradprüfung in der Werkstatt an. Das Team schaut sich das Fahrrad gemeinsam mit dir an. Ersatzteile können etwas kosten.“ Je nach Platz kannst du die ersten beiden Sätze zusammenziehen.'));

  add('einsatz','Entwurf, Nachschlagefrage oder Entscheidung',
    'Eine gute Hilfe passt zur Art der Aufgabe. Bei Formulierungen kannst du den Entwurf meist direkt prüfen. Für eine Zusage brauchst du die gültigen Angaben und mitunter eine Freigabe. Bei einem fest definierten Rechenschritt kann ein einfacher Rechner genügen. Überlege, wenn du ein Werkzeug wählst, was du am Ergebnis selbst überprüfen kannst.',
    'Für einen Aushang zur Schließung eines Jugendhauses kann KI drei freundliche Formulierungen vorschlagen. Öffnungstage kommen aus dem freigegebenen Plan. Wer über eine Schließung entscheidet und sie veröffentlicht, hängt von den Zuständigkeiten vor Ort ab.',
    match('Mit welchem Schritt beginnst du?','Ordne drei Anfragen dem jeweils passenden ersten Schritt zu.', ['Rechnen','Originalquelle prüfen','Entwurf formulieren'],
      [['Gesamtpreis für drei identische Eintrittskarten à 12 Euro.',0,'Hier genügt eine klare Multiplikation.'],['Ob euer Raum nächste Woche verfügbar ist.',1,'Prüfe den aktuellen Belegungsplan oder frage die verantwortliche Person.'],['Eine bestätigte Absage besonders verständlich formulieren.',2,'Die Fakten stehen fest. Ein Schreibentwurf hilft beim Ton.']]),
    reflect('Eine praktische Grenze setzen','Ein Praktikumsteam plant ein KI-Tool, das Reklamationsmails sortiert und Antworten vorschlägt. Entscheidet mündlich, was das Werkzeug vorbereiten darf und wer eine verbindliche Zusage bestätigt.',
      'Die Software kann ähnliche Anliegen bündeln und neutrale Textvorschläge liefern. Die Person mit Zuständigkeit prüft den Vorgang, Zahlungsdaten und mögliche Zusagen. Das Team legt vorher fest, welche Daten es im Werkzeug verwenden darf.'));

  add('bauteile','Eine Rückmeldung verändert den nächsten Schritt',
    'Bei einer Steuerung gibt es einen Ausgangsbefehl. Eine Rückmeldung sagt zusätzlich etwas über das Ergebnis. Wenn eine Anlage einen Messwert immer wieder mit einem Zielwert vergleicht und reagiert, spricht man von einer Regelung. Dann beeinflusst die gemessene Wirkung den nächsten Befehl.',
    'Bei einer Raumheizung ist die eingestellte Temperatur der Sollwert. Die gemessene Raumtemperatur ist der Istwert. Ein Regler kann auf den Unterschied reagieren, indem er die Heizleistung ändert. Eine einfache Zeitschaltuhr folgt dagegen einem Plan, ohne dafür die Raumtemperatur messen zu müssen.',
    match('Was ist Sollwert, Messwert oder Wirkung?','Die Modellheizung hat einen Regler und einen Raumfühler.', ['Sollwert','Istwert','Wirkung des Aktors'],
      [['Du stellst 20 Grad ein.',0,'Den Wert wünscht du dir.'],['Der Fühler misst gerade 17 Grad.',1,'Das ist der gemessene Zustand.'],['Ein Stellventil öffnet und lässt mehr Heizwasser durch.',2,'Das Ventil setzt den Befehl in eine Änderung um.']]),
    reflect('Wenn das Signal nicht ankommt','Eine Tür hat sich geöffnet. Der Positionsschalter meldet weiterhin „geschlossen“. Nenne eine Beobachtung, die zeigt, was die Tür wirklich getan hat, und eine getrennte Beobachtung für das Messsignal.',
      'Beobachte am Modell die tatsächliche Türstellung. Vergleiche sie mit dem Signal des Positionsschalters. So lässt sich unterscheiden, ob die Bewegung ausgeblieben ist oder nur die Rückmeldung falsch ist.'));

  add('roboter','Ein Programm hat einen Startpunkt',
    'Schrittfolgen passen zu der Umgebung, für die sie geplant wurden. Wird das Fahrzeug versetzt oder steht plötzlich eine Kiste im Weg, kann die gleiche Befehlsfolge anders enden. Bei automatischen Fahrwegen prüft man deshalb Startbedingungen, Hindernisse und das gewünschte Verhalten am Ende.',
    'Ein Transportwagen fährt eine feste Reihe entlang. Ein Abstandssensor kann melden, dass die Reihe blockiert ist. Die Steuerung kann darauf stoppen. Einen freien Nebenweg kennt sie nur, wenn dafür eine Regel oder Wegplanung vorgesehen ist.',
    experiment('Drei Fahrten mit demselben Programm','Speichere vier Schritte nach rechts. Führe erst einen Lauf ohne Kiste aus. Schalte danach die Kiste mit aktivem Sensor ein. Deaktiviere den Sensor für einen dritten Lauf, ohne das Programm zu verändern. Erkläre, was in jedem Lauf den Unterschied macht.',
      'Ohne Kiste kommt das Fahrzeug an. Mit Kiste und Sensor hält es davor. Ohne Sensor stößt es im Modell an. Die Befehlsliste bleibt in allen drei Fällen gleich. Umgebung und Reaktion auf die Umgebung unterscheiden sich.'),
    reflect('Einen brauchbaren Testbericht geben','Euer Umweg funktioniert. Welche Angaben sollte ein anderes Team bekommen, damit es den gelungenen Lauf nachstellen und auch einen Fehlerfall prüfen kann?',
      'Notiert Startfeld, Zielfeld, Position der Kiste, Sensorzustand und Befehlsfolge. Beschreibt zusätzlich den erwarteten Stopp auf der direkten Route bei aktivem Sensor. Das zweite Team soll Ergebnis und Protokoll gegen diese Erwartung halten.'));

  add('sensor','Messung und Anzeige können auseinanderliegen',
    'Bei der Fehlersuche hilft es, drei Dinge zu trennen: das beobachtbare Ereignis, das Signal in der Steuerung und den Befehl an den Antrieb. Eine Anzeige „läuft“ kann sich auf den Befehl beziehen. Ein Drehgeber könnte zusätzlich melden, ob die Welle tatsächlich rotiert. Lies nach, welche Bedeutung die Meldung im konkreten System hat.',
    'Der Zähler einer Modellanlage bleibt bei null, obwohl Pakete vorbeifahren. Wenn sich das Sensorsignal im Protokoll ändert, der Zähler aber nicht, lohnt der Blick auf die Auswertung. Wenn sich das Signal gar nicht ändert, beginnt die Suche an der Messung.',
    order('Vom beobachteten Fehler zur Ursache','Zwei Kisten laufen am Modell vorbei, der Bildschirm zeigt trotzdem null. Ordne eine sinnvolle Prüfungsfolge.',
      ['Sollverhalten und beobachtetes Verhalten festhalten','Prüfen, ob beim Vorbeifahren ein Signal entsteht','Prüfen, ob die Steuerung das Signal zählt','Das Ergebnis mit einer bekannten Kiste erneut testen'],
      'Durch die Reihenfolge kannst du Messung und Verarbeitung einzeln prüfen.'),
    choose('Eine passende Gegenprobe','Der Sensor reagiert auf helle Schachteln, dunkle werden manchmal übersehen. Welcher Vergleich macht die Ursache besser sichtbar?',
      [['Nur noch helle Schachteln verwenden und den Fehlerbericht schließen.','Das umgeht den beobachteten Fall.'],['Gleich große helle und dunkle Schachteln bei gleichem Abstand vergleichen.','So lässt sich der Einfluss der Oberfläche besser isolieren.'],['Abstand, Größe und Farbe gleichzeitig ändern.','Dann bleibt offen, welche Änderung sich auf das Signal ausgewirkt hat.']],1));

  add('system','Was ein Problem mechanisch oder im Programm löst',
    'Ein mechanisches Problem lässt sich nicht beliebig mit Software ausgleichen. Ein zu schweres Paket belastet den Antrieb auch dann, wenn das Programm langsamer fährt. Umgekehrt schützt ein kräftigerer Motor nicht zuverlässig vor falschen Befehlen. Schau deshalb auf das Zusammenspiel aus Last, Bewegung, Messung und Reaktion.',
    'Ein weicher Greifer verteilt den Druck auf eine empfindliche Schachtel. Wenn die Schachtel aber schief liegt, kann der Greifer danebenfassen. Die Lage zu prüfen und bei einer Abweichung anzuhalten löst ein anderes Problem als die Auswahl der Greiffläche.',
    match('Planung für drei Abweichungen','Welche Idee passt am besten zu welchem beobachteten Problem?', ['Greiffläche ändern','Last und Antrieb neu abstimmen','Lage prüfen und nur bei passender Position greifen'],
      [['Die Greifbacken hinterlassen Druckstellen.',0,'Eine weichere oder größere Kontaktfläche kann die Belastung verteilen.'],['Schwerere Schachteln rutschen bei jeder Bewegung ab.',1,'Der Aufbau muss für die tatsächliche Last ausgelegt werden.'],['Mehrere Schachteln liegen neben der vorgesehenen Markierung.',2,'Das Programm braucht Information über die tatsächliche Position.']]),
    reflect('Einen Prüfplan für das Modell ausdenken','Wählt drei Testfälle: eine passende Schachtel, eine leere Ablage und eine schief liegende Schachtel. Was soll euer Modell in jedem Fall tun?',
      'Bei der passenden Schachtel ausführen, bei leerer Ablage anhalten und „leer“ melden. Bei schiefer Lage erst prüfen und bei nicht sicherer Ausrichtung stoppen. Eine Empfehlung aus dem Plan muss durch Beobachtung am Modell überprüft werden.'));

  add('bestellungen','Warum eine eindeutige Nummer hilfreich ist',
    'Digital erfasste Daten lassen sich filtern, sortieren und auswerten. Dafür braucht ein Ablauf feste Datenfelder und einen eindeutigen Bezug. Bei zwei Bestellungen desselben Kunden wäre der Kundenname kein guter Schlüssel. Eine eindeutige Bestellnummer hilft, eine Korrektur an die richtige Bestellung zu hängen.',
    'Im Lager liegen zwei Zettel mit „Müller, vier Stück“. In einer Liste stehen Bestellnummer, Artikelnummer, Menge und Status. Wenn Bestellung 27 geändert wird, bleibt Bestellung 28 sichtbar getrennt. Eine gemeinsame Liste verhindert trotzdem nicht automatisch Tippfehler und braucht eine verantwortliche Person.',
    match('Welches Feld löst welches Problem?','Ein Team plant seine Liste neu. Ordne jeder Frage das Feld zu, das sie am besten beantwortet.', ['Bestellnummer','Artikelnummer','Status'],
      [['Welche der zwei Bestellungen muss geändert werden?',0,'Die Bestellnummer unterscheidet einzelne Aufträge.'],['Welche von zwei ähnlich benannten Lampen ist gemeint?',1,'Die Artikelnummer bezeichnet den konkreten Artikel.'],['Hat das Lager die Sendung bereits gepackt?',2,'Der Status beschreibt, in welchem Schritt die Bestellung steht.']]),
    reflect('Wenn die Liste ausfällt','Das Team notiert bei einem Netzausfall fünf neue Aufträge auf Papier. Beschreibe, wie es nach dem Ausfall verhindert, dass Bestellungen doppelt bearbeitet werden.',
      'Eine Person übernimmt die Liste. Bereits vorhandene Aufträge werden über ihre Bestellnummer abgeglichen. Die Papierfälle erhalten eindeutige Referenzen. Erst nach dem Abgleich wird markiert, was das Lager noch bearbeiten soll.'));

  add('rechte','Lesen, bearbeiten und weitergeben',
    'Zugriffsrechte beantworten unterschiedliche Fragen. Lesen bedeutet, eine Datei ansehen zu dürfen. Bearbeiten erlaubt Änderungen. In manchen Diensten lässt sich gesondert festlegen, wer andere einladen darf. Eine Datei an eine bestimmte Person freizugeben ist etwas anderes, als einen Link für alle zu öffnen, die ihn erhalten.',
    'Ein Projektpartner soll Mengen prüfen und Auffälligkeiten melden. Ein Leselink für diesen Partner reicht. Die Arbeitsfassung mit internen Notizen bleibt beim Team. Für eine öffentliche Vorstellung lässt sich bei Bedarf eine eigene freigegebene Fassung verwenden.',
    match('Rechte aus dem Auftrag ableiten','Ordne die knappste passende Berechtigung für die Arbeitsdatei zu.', ['Ansehen','Bearbeiten','Kein Zugriff'],
      [['Die Lagerleitung korrigiert Stückzahlen.',1,'Sie muss Einträge ändern können.'],['Der Lieferbetrieb prüft die freigegebenen Mengen.',0,'Für den Vergleich genügt Lesen.'],['Eine Chatgruppe bekommt nur eine öffentliche Zusammenfassung.',2,'Sie braucht keinen Zugriff auf die Arbeitsdatei.']]),
    choose('Ein Link wurde weitergeleitet','Euer interner Link ist für „jede Person mit Link“ geöffnet. Er steht jetzt in einem größeren Chat. Was ist der sinnvollste nächste Schritt im freigegebenen Projektkonto?',
      [['Nur die Nachricht aus dem Chat entfernen.','Der Link kann bereits kopiert worden sein und bleibt womöglich nutzbar.'],['Die Linkfreigabe einschränken und den Zugang der vorgesehenen Personen überprüfen.','Damit änderst du den tatsächlichen Zugriff. Kläre mit der zuständigen Stelle, was mit dem alten Link passiert ist.'],['Allen, die den Link haben, Schreibrechte geben.','Das vergrößert den Zugriff, obwohl nur wenige Personen beteiligt sind.']],1));

  add('berufe','Dieselbe Anlage, unterschiedliche Aufgaben',
    'Berufsprofile beschreiben typische Tätigkeiten. Wie sie verteilt sind, hängt vom Betrieb, vom Team und vom Auftrag ab. Bei einer neuen Anlage kann jemand die Mechanik prüfen, jemand die Steuerung einrichten und eine weitere Person die Auswirkungen auf Bestellprozesse klären. Die Rollen überschneiden sich an den Übergaben.',
    'Eine Schachtel wird falsch einsortiert. Die Instandhaltung prüft, ob der Greifer das Stück richtig hält. Die Automatisierung prüft Eingänge und Regeln. Eine Person aus dem Digitalisierungsmanagement klärt, wie das Lager den Fehler in seinem Arbeitsablauf meldet und nachvollzieht.',
    match('Wer hilft bei welchem Teil?','Ordne für diesen Betrieb die am ehesten passende Rolle zu.', ['Instandhaltung / Mechatronik','Automatisierungstechnik','Digitalisierungsmanagement'],
      [['Die Schachtel verrutscht im Greifer.',0,'Hier geht es zunächst um Mechanik und Antrieb.'],['Der richtige Farbwert löst den falschen Fahrbefehl aus.',1,'Hier lohnt der Blick auf die verknüpfte Steuerungsregel.'],['Die richtige Bestellnummer fehlt in der Rückmeldung ans Büro.',2,'Hier braucht der betriebliche Ablauf eine verlässliche Datenübergabe.']]),
    reflect('Ein Praktikumsgespräch vorbereiten','Wähle zwei Berufe aus der Vergleichstabelle. Formuliere je eine Frage, bei der du nach einer konkreten Tätigkeit und ihrer Übergabe fragst.',
      '„Welche Messung macht ihr zuerst, wenn eine Station stoppt, und wer braucht das Ergebnis?“ oder „Wer entscheidet, welche Felder in eure Bestellung kommen, und wie probiert ihr die neue Liste im Lager aus?“ Fragen nach einem wirklichen Auftrag liefern greifbarere Antworten als ein einzelnes Schlagwort.'));

  add('aufgaben','Wo mit der Automatisierung neue Arbeit entsteht',
    'Ein Arbeitsschritt kann durch Software schneller werden und trotzdem mehr Kontrolle an anderer Stelle brauchen. Wenn eine App ein Formular automatisch ausliest, muss jemand unlesbare Felder und Ausnahmen prüfen. Wenn eine KI eine Antwort vorbereitet, braucht der Betrieb eine Freigabe für Zusagen. Die Veränderung betrifft mehrere Schritte im Ablauf.',
    'Ein Betrieb lässt Rechnungsdaten automatisch abtippen. Das Team vergleicht in auffälligen Fällen Bild und Eintrag. Neue Aufgaben sind das Prüfen von Ausnahmen und das Verbessern der Regeln. Ob der Ablauf insgesamt Zeit spart, hängt unter anderem davon ab, wie häufig solche Ausnahmen vorkommen.',
    numbers('Aufwand vor und nach der Umstellung','Früher brauchte das Team für 40 Belege je 3 Minuten. Jetzt benötigt es insgesamt 12 Minuten für den Import, 1 Minute für die Kontrolle jedes Belegs und 5 zusätzliche Minuten für jeden der sechs Problemfälle. Wie hoch ist der alte und der neue Aufwand in Minuten?',
      [['Alter Aufwand',120],['Neuer Aufwand',82]],'40 × 3 = 120. Nach der Umstellung kommt 12 + 40 + 6 × 5 = 82 heraus. Ob sich das dauerhaft lohnt, hängt vom künftigen Anteil schwieriger Belege ab.'),
    reflect('Einen fairen Vergleich im Betrieb planen','Ein Team meldet, dass ein Programm „die halbe Arbeit übernimmt“. Welche zwei Dinge würdest du vor und nach der Einführung messen?',
      'Miss die Arbeitszeit über den gesamten Vorgang, einschließlich Nachprüfung und Korrektur. Erfasse zusätzlich die Zahl und Art der Fehler oder offenen Fälle. Erst dann lässt sich beurteilen, ob weniger Zeit zu brauchbaren Ergebnissen führt.'));
})();
