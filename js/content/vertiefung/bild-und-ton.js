(() => {
  const {add, choose, match, order, numbers, mark, reflect, experiment}=RL.depth;

  add('bildpaar','Woran du eine wiederholbare Einstellung erkennst',
    'Reproduzierbar heißt, dass du einen Versuch mit denselben Bedingungen wiederholen und sein Ergebnis nachprüfen kannst. Im Werkzeug hier umfasst das Startzahl, Bildbeschreibung und das fest eingebaute Modell. Bei einem anderen Bildprogramm können außerdem Modellversion, Bildgröße und weitere Einstellungen eine Rolle spielen. Der Seed ist ein Teil dieses Versuchsprotokolls.',
    'Du willst morgen ein Bild aus deiner Entwurfsreihe wiederfinden. „Der Baum war links“ reicht bei vielen ähnlichen Varianten kaum aus. Wenn du das fertige Bild und seine Einstellungen gemeinsam ablegst, kannst du eine Version direkt verwenden und bei Bedarf weiter experimentieren.',
    experiment('Eine Änderung, zwei Durchläufe','Halt zuerst eine Fassung mit Startzahl 24 und grünem Baum fest. Erzeuge sie erneut. Ändere danach nur die Beschreibung auf einen blauen Baum und vergleiche die Bilder. Wiederhole die Farbänderung mit einer anderen Startzahl. Welche Eigenschaften kannst du in jeder Paarung fair vergleichen?',
      'Die erste Wiederholung testet die Nachstellbarkeit. Bei der zweiten Paarung bleibt der Seed gleich, deshalb kannst du die Veränderung mit der geänderten Beschreibung in Verbindung bringen. Bei einer anderen Startzahl kann dieselbe Beschreibung wieder ein anderes Motiv ergeben.'),
    mark('Ein Bild später nachstellen','Markiere, was du für eine möglichst genaue Wiederholung mit einem Bildgenerator sichern würdest.',
      [['Die Bilddatei als Referenz',true],['Die vollständige Beschreibung',true],['Seed, Modellversion und übrige Einstellungen',true],['Nur den Namen der Person, die das Bild schön fand',false]],
      'Die Datei zeigt das gesuchte Ergebnis. Die Einstellungen machen den Versuch nachvollziehbar.'));

  add('rauschen','Was ein Zwischenbild zeigt',
    'Beim Training bekommt ein Diffusionsmodell verrauschte Beispiele. Es lernt, aus einem verrauschten Zustand Hinweise darauf abzuleiten, wie der Rauschanteil entfernt werden kann. Beim Erzeugen kann es mit einem neuen Zufallsmuster beginnen. Jede Schätzung verändert den aktuellen Zustand ein Stück in Richtung eines plausiblen Bildes. Die Beschreibung beeinflusst diesen Weg.',
    'Stell dir eine Bildbeschreibung mit „rote Mütze“ vor. Das System kopiert dafür keine feste Mütze auf ein leeres Blatt. Das entstehende Gesamtbild entwickelt Farbe, Form und Lage gemeinsam. Eine Beschreibung kann beeinflussen, was sich abzeichnet, während Details offenbleiben.',
    order('Training und Erzeugen auseinanderhalten','Ordne zuerst die Lernphase, dann den Ablauf bei einer neuen Bilderzeugung.',
      ['Im Training verrauschte Beispielbilder zum Lernen verwenden','Mit neuem Zufallsmuster und Bildbeschreibung starten','Den Bildzustand schrittweise verändern','Das Ergebnis ansehen und prüfen'],
      'Das Lernverfahren findet vorher statt. Bei einem neuen Bild nutzt das bereits gelernte Verfahren das aktuelle Rauschen und den Prompt.'),
    experiment('Die ersten drei Zustände vergleichen','Stell den Regler auf 0, einen mittleren Wert und 24. Wiederhole den Versuch mit derselben Startzahl und anderer Beschreibung. Merk dir für jede Position, ob Muster, Motiv und Details ähnlich bleiben.',
      'Das anfängliche Zufallsmuster ist bei gleichem Seed gleich. In der Mitte können Bildstrukturen erkennbar werden. Das spätere Ergebnis kann sich mit der Beschreibung verändern. In der kleinen Simulation gibt es nur wenige mögliche Szenen, deshalb bleiben einzelne Ergebnisse besonders ähnlich.'));

  add('prompt','Was in einen Bildauftrag gehört',
    'Ein guter Bildauftrag macht überprüfbare Wünsche deutlich. Trenne Motiv, Bildausschnitt, Anordnung und Dinge, die Platz brauchen. Seitenverhältnis beschreibt die Form des Bildes, Auflösung die Zahl seiner Bildpunkte. „Hochformat“ hilft bei der Form, sagt aber noch wenig darüber, ob das Bild später scharf gedruckt werden kann.',
    'Für ein Veranstaltungsplakat brauchst du vielleicht rechts Platz für Datum und Adresse. „Hochformat, Fahrrad links, ruhige Fläche rechts“ benennt diesen Auftrag besser als „modern und auffällig“. Die Schrift setzt du anschließend als eigenes Feld. So kannst du sie gegen die Veranstaltungsdaten prüfen und bei Änderungen einzeln ersetzen.',
    match('Welche Vorgabe fehlt?','Der Entwurf ist grob passend. Ordne jeder Beobachtung eine hilfreiche Präzisierung zu.', ['Position des Motivs','Freie Fläche im Bild','Format der Ausgabe'],
      [['Das Rad verdeckt rechts den vorgesehenen Text.',0,'Beschreibe, dass das Rad links stehen soll.'],['Rechts liegt ein auffälliges Muster unter der Schrift.',1,'Die Fläche für den Text soll ruhig und frei sein.'],['Das Motiv passt nur quer auf ein schmales Hochformat-Plakat.',2,'Verlange das passende Seitenverhältnis und prüfe den Beschnitt.']]),
    reflect('Eine zweite Fassung für einen anderen Kanal planen','Der aufrechte Aushang braucht ein zweites Motiv für einen breiten Bildschirm. Welche Angaben änderst du, welche sollen von der ersten Fassung mitkommen?',
      'Wechsle ins Querformat und plane die Textfläche neu. Halte Thema, gewünschte Bildsprache und korrekte Veranstaltungsdaten fest. Prüfe, ob das Motiv nach dem Formatwechsel noch genug Platz hat.'));

  add('versuchsplan','Eine einzige Änderung sichtbar machen',
    'Beim fairen Vergleich hältst du die Bedingungen fest, die dein Ergebnis beeinflussen können. Die bewusst geänderte Eigenschaft nennt man Variable. Wenn zwei Einstellungen gleichzeitig wechseln, kannst du einen Unterschied schwerer erklären. Ein einzelnes Vergleichspaar kann außerdem zufällig besonders auffällig sein. Eine Wiederholung prüft, ob die Beobachtung auch bei einem zweiten Beispiel gilt.',
    'Die Gruppe vergleicht ein dunkles Bild von Werkzeug A und ein helles Bild von Werkzeug B. Gleichzeitig hat jemand „helles Fenster“ in die Beschreibung aufgenommen. Um die Werkzeuge zu vergleichen, braucht ihr beide mit derselben Bildidee und möglichst vergleichbaren Einstellungen. Um den Zusatz „helles Fenster“ zu prüfen, benutzt ihr dasselbe Werkzeug und ändert den Text.',
    match('Wo bleibt genau eine Variable übrig?','A ist „rotes Rad“, Version 1, Seed 4. B ist „blaues Rad“, Version 1, Seed 4. C ist „blaues Rad“, Version 2, Seed 4. D ist „blaues Rad“, Version 2, Seed 8.', ['A und B','B und C','C und D'],
      [['Die Beschreibung vergleichen.',0,'Nur die Farbe im Text ändert sich.'],['Die Modellversion vergleichen.',1,'Nur die Version ändert sich.'],['Die Startzahl vergleichen.',2,'Nur der Seed ändert sich.']]),
    reflect('Eine zweite Prüfung planen','Ein Vergleichspaar deutet an, dass ein kurzer Prompt bessere Bilder liefert. Wie testest du die Behauptung an einem zweiten Motiv, ohne „besser“ nur nach Gefühl zu entscheiden?',
      'Lege vorab Prüfpunkte fest, etwa Motiv vorhanden, freie Textfläche und richtiger Bildausschnitt. Erzeuge für zwei Motive jeweils eine kurze und eine längere Fassung mit kontrollierten Einstellungen. Vergleiche an denselben Kriterien.'));

  add('bildserie','Was eine Stichprobe aussagt',
    'Eine Bildserie ist eine Stichprobe aus möglichen Ergebnissen. In dieser Simulation ist der Raum möglicher Szenen absichtlich klein. Wenn du mehr Bilder erzeugst, können deshalb Duplikate auftauchen. Du kannst innerhalb der Reihe zählen, wie viele unterschiedliche Motive erkennbar sind. Für ein anderes Werkzeug oder einen anderen Prompt kann diese Zahl ganz anders ausfallen.',
    'Für Grußkarten sind genügend gut unterscheidbare Entwürfe wichtig. Für eine Serie von Hinweisschildern möchtest du vielleicht stattdessen eine erkennbare Einheit. Gleiche Farben sind dann hilfreich, während unterschiedliche Schriftpositionen stören können.',
    numbers('Duplikate in einer kleinen Serie','Eine Testreihe enthält die Motive A, B, B, C, A, D. Eine zweite Reihe enthält A, A, C, C, C, E. Wie viele unterschiedliche Motive enthält jede Reihe?',
      [['Unterschiedliche Motive in Reihe 1',4],['Unterschiedliche Motive in Reihe 2',3]],'Zähle jedes Motiv pro Reihe einmal. Eine hohe Zahl unterschiedlicher Motive sagt noch nicht, ob die Entwürfe zum Auftrag passen.'),
    experiment('Zwei Reihen mit gleicher Startzahl vergleichen','Erzeuge erst eine Reihe aus sechs Bildern mit einem grünen Baum. Lass die erste Startzahl stehen und ändere nur die Beschreibung. Suche gleiche Bildpositionen in beiden Reihen und bildhafte Wiederholungen innerhalb einer Reihe.',
      'Die Position in der Reihe steht für dieselbe Startzahl in beiden Versuchen. Damit lässt sich die Veränderung der Beschreibung vergleichen. Die Hinweistexte unter den Bildern zeigen identische Ergebnisse in der jeweiligen Reihe.'));

  add('bildpruefung','Was auf Papier bestehen muss',
    'Eine Druckfreigabe umfasst Inhalt und Form. Namen, Zeiten, Preise oder Wege müssen zu den freigegebenen Angaben passen. Danach prüfst du, ob Lesende die Information in der geplanten Größe und Entfernung erkennen. Kontrast und Abstand helfen dabei. Die Panelansicht am großen Bildschirm kann eine zu kleine Schrift verdecken.',
    'Auf einem Aushang steht im Entwurf die richtige Haltestelle, aber kleine hellgraue Schrift macht sie kaum lesbar. Ein Testausdruck im Originalformat zeigt das Problem. Eine größere Schrift und ein ruhigerer Hintergrund können helfen, ohne die restliche Gestaltung neu anzufangen.',
    mark('Was hat Vorrang vor dem Export?','Das Plakat soll morgen in den Eingangsbereich. Markiere die Probleme, die die Freigabe aufhalten sollten.',
      [['Der QR-Code führt zum Entwurf statt zur Anmeldung.',true],['Das Datum weicht von der bestätigten Einladung ab.',true],['Die richtige Adresse ist aus zwei Metern kaum lesbar.',true],['Eine Person bevorzugt eine andere Zierfarbe, Inhalt und Lesbarkeit passen.',false]],
      'Zieladresse, Termin und Lesbarkeit wirken sich direkt darauf aus, ob der Aushang seinen Zweck erfüllt.'),
    reflect('Ein Test mit einer unbeteiligten Person','Zeig einen Ausdruck für einen kurzen Blick. Lass die Person Anlass, Ort und nächsten Schritt nennen. Welche Änderung wäre sinnvoll, wenn der Anlass erkannt wird, die Anmeldung aber nicht?',
      'Mach den Anmeldeschritt dort sichtbar, wo der Blick nach Anlass und Ort hingeht. Benenne ihn klar, prüfe einen gegebenen Link oder Code und lass die Person noch einmal am Ausdruck suchen.'));

  add('maske','Die Kante gehört zur Änderung',
    'Eine Maske trennt bearbeitbare und geschützte Flächen. In dieser Simulation folgt die Auswahl einem Raster. Grafikprogramme können häufig feinere Kanten oder abgestufte Übergänge verwenden. Die passende Grenze hängt vom Motiv ab. Ein Schatten darf mitbearbeitet werden, wenn er zum Objekt gehört. Eine angrenzende Schrift möchtest du dagegen meist schützen.',
    'Soll eine Tasche auf einem Foto grün statt blau sein, liegt die Wunschfarbe in der Tasche. Ihre Schatten und Reflexe erklären aber, wie sie im Raum wirkt. Eine eng gesetzte Maske schützt den Hintergrund gut. Am Rand kann ein blauer Rest sichtbar bleiben, den du beim Gegenvergleich findest.',
    experiment('Enge Maske, weite Maske','Wende die Geschenkmarkierung an. Vergleiche die Änderung mit der größeren Auswahl, während Startzahl und Stärke gleich bleiben. Achte auf den Bereich um das Geschenk und auf die Zahl der geänderten Punkte.',
      'Der Unterschied kann im Werkzeug bei beiden Masken klein sein, wenn die erzeugte Änderung gut zum Original passt. Wichtiger ist, dass die größere Auswahl mehr Fläche freigibt. Teste danach die komplette Neugenerierung und prüfe Hintergrund und Baum erneut.'),
    choose('Die falsche Stelle wird mitbearbeitet','Die Maske umfasst bei einer Schildkorrektur auch einen Teil des Logos. Das Logo ist freigegeben und soll exakt erhalten bleiben. Was würdest du versuchen?',
      [['Der KI zusätzlich sagen, das Logo solle gleich aussehen.','Diese Beschreibung ist keine genaue Begrenzung der bearbeiteten Fläche.'],['Die Maske so verkleinern, dass das Logo frei bleibt, und den Export mit dem Original prüfen.','Du verringerst die bearbeitbare Fläche und kontrollierst die geforderte Erhaltung im Ergebnis.'],['Das ganze Schild neu generieren.','Damit können weitere bereits freigegebene Teile wechseln.']],1));

  add('wegewahl','Wann ein kleines Werkzeug genügt',
    'Eine neue Bilderzeugung kann Varianten liefern. Eine Bearbeitung mit Vorlage hilft bei Stiländerungen, bei denen der Aufbau ähnlich bleiben soll. Eine Maske begrenzt eine KI-Änderung auf einen Bereich. Für Namen, Maße und feste Ausschnitte ist eine direkt kontrollierbare Funktion oft schneller und zuverlässiger.',
    'Im Aushang ist der Name falsch geschrieben. Wenn er als bearbeitbares Textfeld vorliegt, änderst du die Zeichen dort genau. Wenn nur ein Foto des fertigen Aushangs existiert, brauchst du unter Umständen eine neue Textfläche und eine lokale Korrektur des alten Textes.',
    match('Werkzeug zum Auftrag wählen','Das Team hat die ursprüngliche Bilddatei und einen Layoutentwurf.', ['Direkt im Layout ändern','Bereich markieren und bearbeiten','Neue Varianten erzeugen'],
      [['Die Webadresse ist im Textfeld falsch.',0,'Das Textfeld lässt sich exakt korrigieren.'],['Ein kleiner Fleck soll aus einer Wand verschwinden.',1,'Die lokale Bearbeitung schützt das übrige Motiv.'],['Für einen neuen Monat werden drei unabhängige Titelbilder gebraucht.',2,'Hier soll das Werkzeug gerade neue Motive vorschlagen.']]),
    reflect('Einen Bearbeitungsweg mit Plan B begründen','Auf einem Gruppenbild soll ein störendes Schild verschwinden. Dafür gibt es kein separates Textfeld. Welche Bearbeitung würdest du versuchen und woran erkennst du, dass sie nicht sauber genug war?',
      'Markiere nur das Schild und einen kleinen passenden Rand. Vergleiche Gesichter, Kanten und Hintergrund mit dem Original. Wenn das Ergebnis nicht sauber in die Umgebung passt, ändere die Maske oder wechsle zu manueller Korrektur.'));

  add('reihenfolge','Zwischenfassung und freigegebene Datei',
    'Eine Arbeitsdatei darf sich verändern. Eine freigegebene Datei sollte eindeutig erkennbar und auffindbar bleiben. Versionsnamen wie „Plakat_02_Korrektur“ und „Plakat_03_freigegeben“ helfen mehr als „neu_final_final“. Wenn eine Änderung misslingt, kannst du zur letzten bestätigten Fassung zurückgehen.',
    'Zwei Personen bearbeiten denselben Aushang gleichzeitig. Eine korrigiert die Adresse, die andere ändert die Farben und speichert über die alte Datei. Ohne getrennte Versionen kann eine Korrektur verloren gehen. Eine gemeinsame Arbeitsdatei mit Änderungsverlauf und eine klare Zuständigkeit für den Export helfen.',
    order('Eine Korrektur im Team weitergeben','Ordne die Schritte vom Fehlerfund bis zum gemeinsamen Austausch der alten Fassung.',
      ['Die veröffentlichte Datei und den Fehler benennen','Aus der Arbeitskopie eine neue Version erstellen','Änderung gegen Freigabe und Original prüfen','Die neue Fassung mit Freigabevermerk ablegen','Alten Verteilhinweis durch die neue Datei ersetzen'],
      'Der neue Export wird geprüft, bevor er die bisher verteilte Fassung ersetzt.'),
    reflect('Eine Kollision auflösen','Zwei Änderungen sind korrekt, liegen aber in verschiedenen Dateien. Wie kannst du beide erhalten und eine einzige aktuelle Fassung freigeben?',
      'Sichere beide Zwischenfassungen. Übernimm die bestätigten Änderungen gemeinsam in eine neue Arbeitsversion. Vergleiche beide Stellen mit den ursprünglichen Aufgaben und verteile nur den geprüften neuen Export.'));

  add('vergleich','Was einen Bildvergleich verlässlich macht',
    'Ein Vorher-Nachher-Vergleich klappt am besten mit demselben Ausschnitt und derselben Bildgröße. Schon eine Verschiebung um wenige Bildpunkte lässt Kanten verschieden aussehen. Zwei unterschiedlich komprimierte Dateien können sich ebenfalls leicht unterscheiden. Entscheidend für die Abnahme sind die relevanten Bildteile, etwa Schrift, Logo oder Gesichter.',
    'Beim Wechsel zu einem neuen Exportformat kann ein Ausschnitt leicht versetzt sein. Bevor du daraus eine inhaltliche Änderung ableitest, prüfe Bildmaße und Beschnitt. Wenn beide Fassungen ausgerichtet sind, zeigt der Wechsel an der Trennlinie genauer, welche Details sich tatsächlich verändert haben.',
    experiment('Die unveränderten Teile gezielt prüfen','Zieh den Regler erst über das Geschenk und anschließend über Baumschmuck, Schneeflocken und Bildrand. Benenne je eine Stelle, an der der Wechsel deutlich zu sehen ist, und eine, an der er kaum auffällt.',
      'Am Geschenk sollte der Farbwechsel erkennbar werden. Außerhalb des gewählten Bereichs erhält die Simulation das Original. Bei eigenen Exporten können Format, Beschnitt und Kompression die Vergleichbarkeit beeinflussen.'),
    choose('Zwei Bilder liegen beim Wechsel versetzt','Auf allen Kanten entstehen beim Wechsel Sprünge, obwohl sich laut Auftrag nur der Aufdruck ändern sollte. Was prüfst du zuerst?',
      [['Den Bildausschnitt und die Ausrichtung beider Fassungen.','So lässt sich eine globale Verschiebung von einer lokalen Änderung unterscheiden.'],['Nur die Stelle am neuen Aufdruck, weil der Rest stimmen muss.','Die Sprünge können auf eine Verschiebung hinweisen, die auch die Beurteilung am Aufdruck verfälscht.'],['Ob die Startzahl bei der Erzeugung sehr groß war.','Die Zahl sagt nichts darüber, ob zwei fertige Exporte aufeinander ausgerichtet sind.']],0));

  add('bildcheck','Eine Abnahme braucht klare Kriterien',
    'Bei der Abnahme prüfst du das Ergebnis gegen den Auftrag. Eine sichtbare Veränderung kann erwünscht, tolerierbar oder ein Fehler sein. Das klärst du anhand des Textes und der Referenz. „Sieht gut aus“ reicht nicht, wenn ein Markenlogo, ein Preis oder eine Öffnungszeit unverändert bleiben muss.',
    'Ein Plakat soll einen blauen statt roten Rucksack zeigen. Im neuen Export sind Farbe und Helligkeit passend, aber auf dem Preisschild steht jetzt ein anderer Betrag. Die neue Farbe erledigt den Auftrag. Der geänderte Preis ist ein eigener, wichtiger Mangel.',
    mark('Was muss korrigiert werden?','Der Änderungsauftrag lautet: „Nur die Überschrift stärker setzen. Text, Preis und Logo bleiben.“ Markiere alle nicht freigabefähigen Änderungen.',
      [['Überschrift ist kräftiger gesetzt.',false],['Eintrittspreis wechselt von 5 auf 8 Euro.',true],['Das Logo ist am Rand abgeschnitten.',true],['Im Untertitel fehlt ein Wort.',true]],
      'Der gewünschte Schriftschnitt ist Teil des Auftrags. Preis, Logo und Wortlaut waren geschützt.'),
    reflect('Eine verständliche Rückmeldung an die Gestaltung geben','Formuliere eine kurze Rückmeldung, die gute Umsetzung, Fehler und nächsten Prüfschritt getrennt benennt.',
      '„Die kräftigere Überschrift passt. Bitte stell den Preis von 5 Euro und das vollständige Logo wieder her. Prüfe danach den Untertitel Wort für Wort gegen die Freigabe und gib mir den neuen Export.“'));

  add('uebergabe','Was die nächste Person wissen muss',
    'Eine Übergabe ist brauchbar, wenn jemand mit den Angaben selbst weiterarbeiten kann. Dazu gehören die richtige Vorlage, die gewünschte Änderung, geschützte Teile und ein Kriterium für die Prüfung. Wenn die Änderung nur die Freigabe für einen bestimmten Kanal betrifft, nenn auch das Ziel, zum Beispiel Druck oder Onlinepost.',
    '„Datei Plakat_A3_02: Adresse im Fuß ändern. Datum und Logo unverändert lassen. Ausdruck im Originalformat gegen die Einladung prüfen.“ Damit sind Quelle, Eingriff und Abnahme erkennbar. Für das Team ist das hilfreicher als eine Bilddatei mit dem Hinweis „bitte fixen“. ',
    match('Welcher Satz erfüllt welche Funktion?','Ordne die drei Sätze nach ihrem Zweck.', ['Vorlage identifizieren','Geschützte Angaben nennen','Ergebnis prüfen'],
      [['„Arbeite mit der Datei Aushang_03.pdf.“',0,'Der Name bezeichnet die Ausgangsfassung.'],['„Datum und Vereinslogo bleiben.“',1,'Diese Bestandteile stehen ausdrücklich unter Schutz.'],['„Kontrolliere die neue Adresse im Ausdruck.“',2,'Das ist ein Kriterium für die Abnahme.']]),
    reflect('Eine Übergabe ohne langes Schreiben','Eine Kollegin übernimmt die letzte Korrektur. Du hast die Links zur Arbeitsdatei und zu den freigegebenen Daten. Sprich eine Übergabe in drei kurzen Sätzen.',
      '„Nimm die Arbeitsdatei aus diesem Ordner. Ersetze nur die Haltestelle und lass Preis und Logo stehen. Öffne vor dem Export den bestätigten Wegeplan und lies die Haltestelle genau ab.“'));

  add('melodie','Tonhöhe, Klangfarbe und Rhythmus getrennt hören',
    'Tonhöhe beschreibt, wie hoch oder tief ein Ton klingt. Klangfarbe lässt denselben Ton etwa nach Glocke oder Klavier klingen. Rhythmus beschreibt, wann Töne beginnen und wie sie sich mit Pausen verteilen. In dieser Simulation bleiben beim Sperren zunächst die ersten Tonhöhen der Folge erhalten. Bei einem echten Clip kannst du die Audiospur selbst festhalten, wenn auch Rhythmus und Klang gleich bleiben sollen.',
    '„Gleiche Melodie mit anderen Instrumenten“ kann sich deutlich anders anhören, obwohl die Tonhöhen wiedererkennbar sind. Wenn ein gesprochener Beitrag genau nach dem dritten Schlag einsetzt, ist außerdem die Position dieses Schlags wichtig. Gleiche Tonfolge und gleicher Audioausschnitt sind unterschiedliche Prüfaufgaben.',
    experiment('Eine Änderung nur am Ende testen','Hör die Ausgangsfassung an oder lies die Tonfolge. Sperre die ersten acht Töne und erzeuge zwei Fortsetzungen. Vergleiche jeweils Anfang und Ende mit der vorigen Fassung. Heb die Sperre anschließend auf und teste noch einmal.',
      'Mit Sperre bleiben die ersten acht Einträge genau erhalten. Die Fortsetzung kann wechseln. Ohne Sperre kann auch der Anfang neu gewählt werden. Einzelne Töne können zufällig gleich bleiben.'),
    match('Was bleibt erhalten?','Ordne je eine Anforderung der Eigenschaft zu, die du direkt vergleichen solltest.', ['Reihenfolge der Tonhöhen','Zeitpunkte und Pausen','Klang der Aufnahme'],
      [['„Der Anfang soll dieselben Noten behalten.“',0,'Achte auf die Reihenfolge der Tonhöhen.'],['„Die Stimme soll weiterhin auf derselben Pause einsetzen.“',1,'Vergleiche Rhythmus und genaue Einsatzstelle.'],['„Die Glocke soll genau wie in der freigegebenen Aufnahme klingen.“',2,'Vergleiche die Audiospur oder bewahre den Ausschnitt selbst.']]));

  add('hoervergleich','Hörurteil und Einstellung im Blindtest',
    'Beim Blindvergleich kennst du die Einstellungen während der Beurteilung noch nicht. Dadurch kann eine Erwartung wie „hohe Temperatur muss aufregend klingen“ dein Urteil weniger beeinflussen. Achte jeweils auf eine konkrete Eigenschaft. Vergleiche die größten Sprünge, die Zahl gleicher Töne hintereinander oder die Ruhe am Schluss.',
    'Zwei Folgen können gleich viele direkte Wiederholungen haben und trotzdem verschieden wirken. Eine wiederholt dieselbe Note am Anfang. Die andere hält am Schluss inne. Wenn du „gefällt mir besser“ auswählst, beschreibe anschließend, an welcher hörbaren Stelle du den Unterschied festmachst.',
    experiment('Drei Paare ohne Etikett beurteilen','Wähle für drei Paare vor dem Aufdecken, welche Folge mehr Wiederholungen hat. Decke anschließend auf. Prüfe beim zweiten Paar zusätzlich, welche Folge als leiser Hintergrund geeignet wäre. Kann eine Folge mehr Wiederholungen haben und trotzdem besser passen?',
      'Ja. Wiederholung beschreibt hier nur ein Merkmal. Die Lautstärke, das Tempo und die Einbettung im Clip beeinflussen, ob eine Folge unter Sprache gut funktioniert. Die höhere Temperatur garantiert nicht in jedem Paar weniger Wiederholungen.'),
    reflect('Eine faire Hörprobe vorbereiten','Eine Fassung ist deutlich lauter. Zwei Personen halten sie deshalb für klarer. Was änderst du beim Vergleich, bevor du über die Tonfolge entscheidest?',
      'Hör beide Fassungen bei ähnlicher Wiedergabelautstärke und möglichst mit derselben Ausrüstung. Wechsle bei einer zweiten Person die Reihenfolge. Frage nach einer konkreten Beobachtung statt nur nach dem beliebteren Titel.'));

  add('tonauftrag','Musik erfüllt an verschiedenen Stellen andere Aufgaben',
    'Ein Eröffnungston kann Aufmerksamkeit wecken. Unter einer Ansage soll die Musik Platz für Sprache lassen. Ein Abschluss zeigt, dass ein Abschnitt zu Ende ist. Der gleiche Klang kann daher im Vorspann passen und unter einer gesprochenen Ortsangabe stören. Beurteile Musik zusammen mit dem übrigen Clip.',
    'Ein kurzer hoher Ton vor einer Ansage setzt einen klaren Auftakt. Wenn er genau gleichzeitig mit dem ersten Wort kommt, kann er es verdecken. Eine Pause oder eine etwas frühere Platzierung kann helfen, ohne das Motiv auszutauschen.',
    match('Für welche Stelle eignet sich die Idee?','Ordne die Tonidee ihrem naheliegenden Einsatz zu.', ['Auftakt','Unter der Stimme','Schlusssignal'],
      [['Ein erkennbarer Klang beginnt vor dem ersten Wort.',0,'Der Einsatz kann den Anfang markieren.'],['Leise Töne mit Lücken lassen die Ansage frei.',1,'Der Klang tritt im richtigen Moment zurück.'],['Eine kurze Folge landet hörbar auf einem ruhigen letzten Ton.',2,'Das Ende wird als Abschluss verständlich.']]),
    reflect('Von der Hörprobe zur Änderung','Kopfhörer lassen den gesprochenen Ortsnamen gut erkennen, ein kleiner Lautsprecher nicht. Welche Änderung würdest du testen und wie hörst du nach?',
      'Versuche zuerst, die Musik an genau dieser Stelle abzusenken oder eine kurze Lücke zu setzen. Hör den fertigen Export erneut auf beiden Geräten und lass jemanden den Ortsnamen wiederholen.'));

  add('tontext','Warum ein Prompt nur einen Teil vorgibt',
    'Audiotokens sind kompakte Codes für Teile einer Tonaufnahme. Sie umfassen mehr als die Namen gespielter Noten. Je nach Modell können sie beispielsweise Klangfarbe und zeitlichen Verlauf mitbeschreiben. Eine Textbedingung kann die Richtung eines Stücks vorgeben. Die endgültige Klangfolge bleibt oft offen, weil viele Ergebnisse auf dieselbe Beschreibung passen.',
    '„Ruhige Musik mit hellen Glocken“ kann zu verschiedenen Tonhöhen, Harmonien oder Tempi führen. Wenn du eine ganz bestimmte Melodie behalten sollst, sichere sie in der Aufnahme. Beschreibe für den neuen Teil zusätzlich, wo er einsetzen und welche Funktion er im Clip erfüllen soll.',
    order('Von der Beschreibung zur Tonaufnahme','Ordne die vereinfachten Schritte eines Modells wie MusicGen.',
      ['Eine gewünschte Klangbeschreibung als Eingabe angeben','Einen passenden Verlauf aus Audiocodes erzeugen','Die Audiocodes in hörbaren Ton übersetzen','Den Ton mit Sprache und dem bisherigen Ausschnitt vergleichen'],
      'Das Modell arbeitet mit kompakten Codes. Erst der Decoder macht daraus die hörbare Aufnahme.'),
    reflect('Eine Anweisung für eine Fortsetzung formulieren','Der Auftakt mit drei Glockenschlägen muss exakt bleiben. Ab der Ansage wünschst du dir einen sparsameren Klang. Beschreibe, was im Editor und was in der Beschreibung erledigt wird.',
      'Der Editor behält die drei originalen Glockenschläge als eigene Spur. Für den neuen Abschnitt beschreibst du wenige leise Töne mit Pausen unter der Stimme. Beim Export prüfst du, ob der Übergang sauber ist und die Ansage zu verstehen bleibt.'));

  add('tonfreigabe','Was am Export geprüft werden muss',
    'Beim Abmischen wirken Musik und Sprache zusammen. Wenn zwei Spuren gleichzeitig um Aufmerksamkeit konkurrieren, reicht der Test jeder Spur für sich nicht. Prüfe den vollständigen Export. Für die Verwendung kommen außerdem die Bedingungen der konkreten Datei hinzu, etwa eine Freigabe für den vorgesehenen Kanal.',
    'Im Schnittprojekt ist die Ansage klar. Im Export beginnt die Musik ein Stück früher und verdeckt den Namen des Veranstaltungsorts. Gleichzeitig ist unklar, ob die Musikvorschau veröffentlicht werden darf. Beides sind getrennte Gründe, den Beitrag vorerst weiterzuprüfen.',
    match('Was ist das für ein Problem?','Ordne die Beobachtung dem nächsten Prüfschritt zu.', ['Mix im Export prüfen','Nutzungsbedingungen prüfen','Freigegebene Fassung sichern'],
      [['Die ersten Wörter sind im exportierten Beitrag kaum verständlich.',0,'Hör die kritische Stelle mit und ohne Musik.'],['Die Musik stammt aus einem Vorschau-Tarif mit unklarer Nutzung.',1,'Prüfe die Regelung für die Datei und den Einsatzort.'],['Die bestätigte Tonmischung heißt genauso wie drei Entwürfe.',2,'Lege eine eindeutig benannte Freigabe an.']]),
    reflect('Eine Freigabe an eine zweite Person übergeben','Welche drei Angaben sollten ein anderes Team in die Lage versetzen, den richtigen Ton zu verwenden und Probleme noch einmal zu prüfen?',
      'Nenne den Namen des finalen Exports, die Stelle, an der Musik und Sprache gleichzeitig laufen, und die Fundstelle zur beabsichtigten Nutzung. Sag dazu, welche Dateifassung bereits bestätigt wurde.'));
})();
