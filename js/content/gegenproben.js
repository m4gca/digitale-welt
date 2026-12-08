RL.workshopCheckpoints = {
  alltag:[
    'Ein Ticketportal berechnet den festen Gesamtpreis, schätzt die Wartezeit und formuliert eine Nachricht bei Verspätung. Sag für jeden Teil, was hineingeht, was herauskommt und woran du einen Fehler erkennst. Wie würdest du die Rechnung prüfen, ohne dasselbe Programm noch einmal zu fragen?',
    'Die Summe lässt sich mit Stückzahl und Preisen nachrechnen. Die Wartezeit vergleicht man mit späteren Beobachtungen. Die Nachricht prüft man gegen die bestätigten Angaben. Dass alle Ausgaben in derselben App erscheinen, bedeutet nicht, dass sie mit demselben Verfahren entstehen.'
  ],
  lernen:[
    'Bei der neuen Bilderkennung gibt es nur gelbe Fotos von Bananen und nur rote Fotos von Äpfeln. Finde zwei möglichst aussagekräftige Testfotos. Was erfährst du aus einem Foto eines gelben Apfels im Vergleich zu einem Foto einer weiteren gelben Banane?',
    'Ein gelber Apfel trennt Farbe und Obstart. Eine weitere gelbe Banane bestätigt nur die Kombination, die es schon im Training gab. Ein grünes, längliches Bananenbild ergänzt eine neue Farbe unter ähnlicher Form.'
  ],
  fehlerquote:[
    'Die Kamera arbeitet in der Tagschicht auf Anhieb gut. In der Nachtschicht wechseln gleichzeitig Licht, Kamerawinkel und Dosengröße. Plane eine zweite Runde, mit der du zwischen den drei möglichen Ursachen unterscheiden könntest.',
    'Beginne mit denselben Dosen und demselben Winkel, variiere nur das Licht. Wiederhole das Vorgehen getrennt für Kamerawinkel und Dosengröße. Bei jeder Variante müssen intakte und beschädigte Dosen vorkommen. Sonst kann man zwar Treffer bei Dellen zählen, aber keine Fehlalarme.'
  ],
  entwicklung:[
    'Eine App markiert unpassende Antworten einer KI und schreibt eine neue Version. Ordne Kennzeichnung und Umschreiben jeweils einem Ansatz zu. Würde es genügen, für alle Fehler immer denselben Ersatztext zu nehmen?',
    'Die Markierung ist in diesem Beispiel eine Einordnung, der zweite Schritt erzeugt eine neue Formulierung. Ein fester Ersatztext ist sinnvoll, wenn immer derselbe klar definierte Hinweis gebraucht wird. Er hilft weniger, wenn eine Korrektur den konkreten Inhalt erklären soll.'
  ],
  lernhilfe:[
    'Der Chat gibt nach jeder Übungsantwort ein fertiges Skript zurück. Ändere einen Satz im Lernauftrag, damit zuerst eine Rückfrage zu deinem echten Beispiel kommt. Woran würdest du erkennen, dass die Änderung wirkt?',
    '„Stelle zuerst eine Rückfrage zum konkreten Ablauf meiner Erfahrung und warte auf meine Antwort.“ Eine passende Rückfrage bezieht sich auf etwas, das du gesagt hast. Ein neues Skript ohne Nachfrage erfüllt die Änderung nicht.'
  ],
  daten:[
    'Du sollst einen fiktiven Praktikumsbericht aus einer Notiz formulieren. Name, Team, genaue Schicht und eine seltene Verletzung stehen in einem Satz. Welche Angaben brauchst du für einen kurzen Absatz über die Sicherheitsunterweisung?',
    'Es genügt, welche Unterweisung stattfand und was gelernt wurde. Die Verletzung, konkrete Schicht und personenbezogene Rolle sind dafür unnötig. Auch ohne den Namen könnte die Kombination einer seltenen Verletzung und einer bestimmten Schicht jemanden erkennbar machen.'
  ],
  entwurf:[
    'Stell dir vor, eine neue Nachricht bestätigt den stufenlosen Weg zur Toilette, aber nur über den Hofausgang. Wo änderst du die Zusammenfassung? Welche Begriffe aus dem alten Entwurf solltest du hauptsächlich prüfen?',
    'Ergänze die konkrete Angabe zum Weg über den Hofausgang. Ein pauschaler Zusatz „barrierefreies Gebäude“ geht weiter als die bestätigte Information. Kosten, Anmeldung und Reparaturversprechen bleiben wie zuvor gegen die Freigabe zu prüfen.'
  ],
  einsatz:[
    'Ein Chatbot berechnet einen Preis, setzt eine Lieferfrist und schreibt daraus eine Kundenmail. Zerlege den Auftrag in drei Schritte. Welche zwei Angaben würdest du aus einer anderen Quelle übernehmen, bevor der Chat beim Formulieren hilft?',
    'Den Preis mit der aktuellen Liste und der richtigen Anzahl kontrollieren. Die Frist in der bestätigten Bestellung oder beim zuständigen Team prüfen. Der Entwurf kann danach beide bestätigten Angaben sprachlich zusammenführen.'
  ],
  bildpaar:[
    'Eine Bekannte nutzt denselben Seed und denselben Prompt, bekommt aber ein anderes Bild. Prüft nacheinander Modellversion, Format und weitere Einstellungen. Was würdest du sichern, wenn das Bild morgen genau wieder gebraucht wird?',
    'Sichere die Bilddatei als Referenz und die vollständigen Einstellungen für den Versuch. Der Seed allein garantiert keine Gleichheit über unterschiedliche Modelle oder Konfigurationen hinweg.'
  ],
  rauschen:[
    'Ein Zwischenbild zeigt schon die grobe Form, aber noch keine erkennbare Schrift. Vergleiche einen früheren mit einem späteren Zustand. Was kann der Verlauf über die Entstehung zeigen und was sagt er nicht über die Richtigkeit einzelner Bilddetails aus?',
    'Der Verlauf zeigt, dass sich erkennbare Struktur aus dem Anfangszustand entwickelt. Ob ein bestimmter Schriftzug stimmt, lässt sich erst am Ergebnis gegen den Auftrag prüfen. Im Modell hier gibt es außerdem nur wenige mögliche Szenen.'
  ],
  prompt:[
    'Der Aushang soll nun auf einen dunklen Schulflur. Setze zwei überprüfbare Ziele für die spätere Lesbarkeit in den Auftrag. Entscheide, ob sie den Bildprompt oder die Layoutprüfung betreffen.',
    'Der Bildprompt beschreibt eine ruhige, helle Fläche für die Schrift. Die Layoutprüfung kontrolliert beispielsweise dunkle Schrift auf hellem Grund und die Erkennbarkeit der Kontaktdaten aus der üblichen Entfernung.'
  ],
  versuchsplan:[
    'Beide Entwürfe haben jetzt denselben Seed und denselben Text. Einer nutzt eine andere Bildgröße und eine neuere Modellversion. Entwirf zwei Zwischenschritte, um die Unterschiede einzeln zu untersuchen.',
    'Erzeuge zuerst dieselbe Größe mit der neuen Modellversion bei sonst gleichen Bedingungen. Ändere für den zweiten Vergleich nur die Größe in derselben Version. Notiere jeweils dieselben sichtbaren Kriterien.'
  ],
  bildserie:[
    'Aus sechs Bildern sind vier verschieden. Nur zwei erfüllen aber alle drei Vorgaben für eine Reihe: Platz rechts, gleicher Stil und klar erkennbares Motiv. Welche Zahl gibst du dem Team weiter, das passende Entwürfe sucht?',
    'Nenne zwei brauchbare Bilder von sechs erzeugten. Die vier unterschiedlichen Bilder sagen zusätzlich etwas über Vielfalt, aber nicht darüber, wie viele das Briefing erfüllen.'
  ],
  bildpruefung:[
    'Beim Testausdruck lesen alle das Datum. Der QR-Code funktioniert auf dem Bildschirm, aber nicht auf dem Papier. Welche Vermutung würdest du zuerst prüfen? Was testest du am nächsten Ausdruck erneut?',
    'Prüfe zuerst Größe, Kontrast, Rand und Druckqualität des Codes. Danach scanne ihn am tatsächlichen Ausdruck und öffne das Ziel. Das Ergebnis am Bildschirm allein zeigt nicht, ob der Code im Einsatz gelesen werden kann.'
  ],
  maske:[
    'Die Tasche ist in der gewünschten Farbe. Auf dem Boden bleibt ein Rest des alten farbigen Schattens. Zeichne in Gedanken eine Maske, die diesen Rest erreicht, ohne die nahen Speichen freizugeben. Welche Stelle kontrollierst du im Vergleich als Erstes?',
    'Erweitere die Maske nur entlang des Restschattens. Vergleiche Schattenkante und Speichen mit dem Original. Kein sichtbarer Farbrand und unveränderte Speichen sind zwei getrennte Kriterien.'
  ],
  wegewahl:[
    'Für einen Aushang sind beide Arbeiten nötig: ein Fleck im Bild soll weg und die Telefonnummer stimmt nicht. Wählst du ein Verfahren für beide oder behandelst du sie getrennt? Begründe, welche Teile exakt erhalten bleiben müssen.',
    'Bearbeite den Fleck lokal im Bild und korrigiere die Telefonnummer im Textfeld. So kannst du die Ziffern vollständig überprüfen und vermeidest, dass ein erweitertes Bildverfahren andere bereits bestätigte Textteile verändert.'
  ],
  reihenfolge:[
    'Zwei Kolleginnen haben dieselbe Vorlage bearbeitet. Eine hat den Preis geprüft, die andere den Veranstaltungsort. Welche Fassung verteilst du, bevor beide Änderungen in einem gemeinsamen Export kontrolliert wurden?',
    'Noch keine als freigegeben. Sichere beide Versionen, übernimm die bestätigten Stellen in eine gemeinsame Arbeitskopie und prüfe den neuen Export gegen beide Aufträge.'
  ],
  vergleich:[
    'Im Vorher-Nachher-Vergleich springt die komplette linke Bildkante. Die Bestellung hatte nur einen Farbwechsel verlangt. Wie trennst du eine verschobene Datei von einem tatsächlichen Eingriff?',
    'Richte die beiden Fassungen anhand einer Stelle aus, die erhalten bleiben sollte, und kontrolliere zuerst Maße und Ausschnitt. Prüfe danach die lokale Änderung erneut. Wenn die Bilder weiterhin gegeneinander versetzt sind, vergleiche zunächst die Exporteinstellungen.'
  ],
  bildcheck:[
    'Das Logo ist im Export unverändert, aber der neue Hintergrund macht es fast unsichtbar. Ist der Auftrag „Logo erhalten“ erfüllt? Beschreibe, welche Art der Kontrolle noch fehlt.',
    'Die Datei kann das Logo technisch erhalten und es visuell trotzdem schlechter lesbar machen. Prüfe Form und Inhalt des Logos im Vergleich und zusätzlich den Kontrast im fertigen Medium.'
  ],
  uebergabe:[
    'Der ursprüngliche Auftrag schrieb „Entwurf 03“. Du findest „Entwurf 03 final“ und „Entwurf 03 Druck“. Welche Information verschickst du, damit die nächste Person dieselbe Ausgangsfassung verwendet?',
    'Nenne den eindeutigen Dateinamen und verlinke die konkrete Fassung. Wenn die Dateien sich unterscheiden, ergänze das Freigabedatum oder einen bestätigten Prüfsatz. Verweise genau auf die Stelle, die noch geändert werden soll.'
  ],
  melodie:[
    'Die ersten acht Tonhöhen sind gleich. Das Tempo steigt in der zweiten Fassung. Welche Aussage darfst du damit über den Anfang treffen? Wie prüfst du, ob eine Stimme weiterhin an derselben Stelle einsetzt?',
    'Die Tonhöhenfolge bleibt erhalten. Der Zeitverlauf kann anders sein. Spiele Musik und Stimme gemeinsam ab und prüfe den Einsatz im Export oder anhand der Zeitspur.'
  ],
  hoervergleich:[
    'Ihr bewertet drei Tonfolgen. Jede Person hört erst Version A und danach B. Welche kleine Änderung im Test zeigt euch, ob die Reihenfolge euer Urteil mitprägt?',
    'Lasst einen Teil der Gruppe mit B beginnen, bei ähnlicher Wiedergabelautstärke. Haltet fest, ob die erste Version unabhängig von der Reihenfolge häufiger gewählt wird. Dreht dafür nicht gleichzeitig an Auswahl und Klangfarbe.'
  ],
  tonauftrag:[
    'Die Musik passt als Auftakt, wiederholt sich aber bis zum Schluss. Stellt euch vor, im Mittelteil muss eine Adresse verständlich sein. Entscheidet zwischen musikalischer Pause, leiserer Spur und einer völlig neuen Aufnahme.',
    'Prüft zuerst die kleine Änderung, die das Erkennungsmotiv erhält. Eine Pause oder eine lokale Pegeländerung kann genügen. Eine neue Aufnahme ist sinnvoll, wenn der Klang auch nach der Bearbeitung die Sprache stört.'
  ],
  tontext:[
    'Im Prompt steht „Glocken im Hintergrund, Sprache deutlich“. Der Export enthält weiterhin laute Töne unter der Stimme. Formuliere den konkreten Arbeitsschritt, den ihr mit einem Audioeditor überprüfen könnt.',
    'Lege Sprache und Musik auf getrennte Spuren. Senke die Musik während der Ansage gezielt ab. Vergleiche anschließend den fertigen Export auf dem Gerät, auf dem der Beitrag später abgespielt wird.'
  ],
  tonfreigabe:[
    'Der Musikausschnitt passt technisch, die Bedingungen erlauben ihn aber nur intern. Ihr braucht morgen eine öffentliche Fassung. Welche zwei Lösungen kommen infrage, ohne die alte Projektdatei zu verlieren?',
    'Eine bestätigte Nutzungsfreigabe für diese Datei einholen oder eine Spur mit passenden Bedingungen einsetzen. Separat speichern und erneut gegenhören. Die ursprüngliche Fassung als internen Entwurf behalten.'
  ],
  termin:[
    'Ein Schild an der Halle zeigt „Einlass 15 Uhr“. Der Veranstalter veröffentlicht nachträglich „Beginn 16 Uhr“. Welche Angabe hat sich geändert? Was müsstest du für eine sichere Antwort noch sehen?',
    'Einlass und Programmbeginn sind unterschiedliche Angaben und können zugleich stimmen. Prüfe, ob beide Dokumente dieselbe Veranstaltung, denselben Tag und die aktuelle Ausgabe betreffen.'
  ],
  zahl:[
    'Auf einem Poster steht „25 Prozent mehr Besucher“, gemessen wurde aber nur, wie oft ein QR-Code geöffnet wurde. Zeichne die gedankliche Lücke zwischen Messung und Behauptung nach.',
    'Ein QR-Aufruf ist kein eindeutiger Besuch. Eine Person kann mehrfach klicken oder von zu Hause aus starten. „25 Prozent mehr QR-Aufrufe“ passt zu den Daten. Besucherzahlen bräuchten eine andere Erfassung.'
  ],
  bewerbung:[
    'Die Ausschreibung nennt einen Termin ohne Jahr und der Archivlink ist heute noch erreichbar. Wie erkennst du, ob er für die aktuelle Bewerbung gilt? Was gibst du weiter, wenn es offen bleibt?',
    'Prüfe Einstellungsjahr, Standort, Aktenzeichen oder den aktuellen Eintrag im Portal. Wenn keine klare Verbindung zur laufenden Stelle besteht, gib den Termin als unbestätigt an und frage beim Betrieb nach.'
  ],
  chat:[
    'Eine Antwort nennt eine konkrete Rechtsgrundlage. Der angegebene Link führt zu einem Text mit einem ähnlichen Titel, in dem die Behauptung nicht vorkommt. Zeigt das, dass die Rechtsgrundlage erfunden ist?',
    'Der Link trägt die konkrete Behauptung hier nicht. Ob die genannte Regel an anderer Stelle existiert, bleibt offen. Suche nach der genauen Bezeichnung und prüfe den geltenden Abschnitt in einer Originalquelle.'
  ],
  weiterleiten:[
    'Ein Gruppenmitglied leitet die alte Nachricht mit „falsch!“ weiter. Formuliere eine kurze Korrektur, die man direkt verwenden kann, wenn nur der Ort unzutreffend war.',
    'Nenne die aktuelle Adresse zuerst, zum Beispiel „Treffpunkt ist der Hofeingang laut Bestätigung des Veranstalters“. Hänge die gültige Fundstelle an und wiederhole den alten Ort höchstens, wenn die Gruppe sonst nicht weiß, was korrigiert wird.'
  ],
  kasse:[
    'Im letzten Schritt steht jetzt ein Guthaben von 4 Euro und eine feste Gebühr von 2 Euro. Letztere fällt trotz Guthaben an. Erklär einem anderen Team, welche Zeilen du in welcher Reihenfolge zur Gesamtsumme zusammenfasst.',
    'Nimm Grundpreis und gewählte Extras, addiere die feste Gebühr und ziehe dann das Guthaben nach dessen Bedingungen ab. Kontrolliere, ob die Gebühr pro Artikel oder einmalig gilt.'
  ],
  abo:[
    'Tarif A kostet 8 Euro monatlich und verlangt einmal 12 Euro Startgebühr. Tarif B kostet 12 Euro monatlich. Ab wann liegen die Kosten gleichauf, und welcher Tarif ist danach günstiger?',
    'Nach drei Monaten liegen beide bei 36 Euro. Für weitere Monate wächst A jeweils um acht statt zwölf Euro. Wenn es zusätzlich Bedingungen zu Kündigung oder Mindestdauer gibt, müssten sie gesondert geprüft werden.'
  ],
  abmelden:[
    'Du findest „Kündigung wurde angefragt“ und danach keine weitere Nachricht. Welche zwei Stellen würdest du kontrollieren, bevor du davon ausgehst, dass der nächste Monat nicht berechnet wird?',
    'Schau nach dem tatsächlichen Vertragsstatus und einem Enddatum oder einer Bestätigung mit eindeutigem Abschluss. Eine reine Empfangsbestätigung kann bedeuten, dass der Vorgang noch bearbeitet wird.'
  ],
  zustimmung:[
    'In beiden Entwürfen können Nutzer die Werbung ablehnen. In A steht die Schaltfläche auf derselben Seite. In B versteckt sie sich hinter drei gleich benannten Menüs. Wie würdest du den Unterschied messen, statt nur nach dem schönsten Entwurf zu fragen?',
    'Beide Gruppen bekommen dieselbe Aufgabe, Werbung abzulehnen. Vergleicht, wie viele Personen das Ziel erreichen und an welchen Stellen sie falsch abbiegen. Fragt anschließend, was nach ihrer Wahl mit den Daten passiert.'
  ],
  zahlen:[
    'Variante B hat mehr Klicks und mehr Rückfragen danach. Die Zahl der Besuche ist in B doppelt so hoch. Warum genügen absolute Zahlen beim Vergleich der Varianten nicht?',
    'Mehr Besuche können zu mehr Klicks und Rückfragen führen, selbst wenn der Anteil gleich bleibt. Vergleiche die Zahl der Klicks und Rückfragen jeweils mit der Zahl der Besuche derselben Variante.'
  ],
  bauteile:[
    'An einer automatischen Schranke zeigt eine kleine Leuchte „öffnen“. Die Schranke bewegt sich nicht. Gib für Sensor, Steuerung und Antrieb je eine Beobachtung an, die du im Modellprüfstand prüfen würdest.',
    'Prüfe, was der Sensor meldet, welchen Ausgangsbefehl das System tatsächlich ausgibt und ob sich der Antrieb dreht. Die Leuchte kann nur die Anforderung anzeigen und sagt noch nicht, ob die Bewegung ausgeführt wurde.'
  ],
  roboter:[
    'Mit Kiste stoppt das Fahrzeug korrekt. Ohne Kiste startet es am selben Punkt jetzt auch nicht mehr. Was würde ein guter Testbericht festhalten, damit ein anderes Team die neue Störung zuverlässig nachstellen kann?',
    'Startpunkt, Kistenposition, Zustand des Sensors, gespeicherte Strecke und letzter ausgeführter Befehl. Ergänze, was ihr beim erneuten Start erwartet und was tatsächlich passiert. Ein umgangenes Hindernis und ein blockierter Neustart sind zwei verschiedene Befunde.'
  ],
  sensor:[
    'Die Prüfkamera verändert das Ergebnis je nach Lichteinfall. Gib zwei Bedingungen an, die du beim Vergleich gleich halten würdest. Plane danach eine einzelne Änderung und beschreibe, was du vergleichen willst.',
    'Gleiche Prüfteile und denselben Kameraabstand halten. Nur die Lichtquelle ändern. Die Messwerte und die daraus folgenden Meldungen getrennt vergleichen, um zu sehen, ob die Änderung bereits im Signal oder erst in dessen Auswertung sichtbar wird.'
  ],
  system:[
    'Ein Modellgreifer kann eine Schachtel zuverlässig halten, der Rahmen wackelt aber beim Absetzen. Woran würdest du feststellen, ob eine Programmänderung reicht oder ob zuerst die Mechanik überprüft werden sollte?',
    'Beobachte Rahmen und Lage beim gleichen Bewegungsbefehl in mehreren Läufen. Wenn das Wackeln bereits an der Befestigung erkennbar ist, prüfe den mechanischen Aufbau zuerst. Ändere erst danach eine einzelne Bewegung und vergleiche die Abweichung.'
  ],
  bestellungen:[
    'Eine PDF enthält vier Stück, die gemeinsame Liste drei Stück. Die PDF trägt kein Datum. Wie merkt das Lager, welche Angabe gelten soll, ohne eine neue Lieferung auf Verdacht zu packen?',
    'Vergleiche Bestellnummer und den bestätigten Änderungsverlauf. Wenn keine Freigabe für vier Stück auffindbar ist, zeigt das Lager den Widerspruch an und fragt bei der verantwortlichen Person nach.'
  ],
  rechte:[
    'Ein externer Dienstleister braucht eine einzige freigegebene Tabelle, um Teile zu liefern. Die bisherige Freigabe umfasst den ganzen Ordner. Welche kleinere Freigabe würde seinen Auftrag erfüllen?',
    'Eine freigegebene Fassung der benötigten Tabelle mit begrenzten Leserechten. Der restliche Ordner enthält für die Lieferung unter Umständen Daten, die für diesen Auftrag keine Funktion haben.'
  ],
  berufe:[
    'Eine Anlage zählt Artikel korrekt, in der Bestellsoftware werden aber alte Mengen angezeigt. Formuliere jeweils eine konkrete Frage an die Instandhaltung und an das Team für den digitalen Ablauf.',
    'Instandhaltung: „Welche Anzeige zeigt den aktuellen Zählerstand und wird das Signal weitergegeben?“ Ablauforganisation: „Woher übernimmt die Bestellsoftware ihre Werte und woran erkennt man den Stand einer Übertragung?“'
  ],
  aufgaben:[
    'Ein Programm spart im Normalfall je Beleg eine Minute. Bei zwei von hundert Belegen braucht die Korrektur jeweils 25 Minuten. Was würdest du zuerst messen, bevor ihr den Ablauf im ganzen Betrieb einführt?',
    'Vergleicht die tatsächliche Einsparung pro Beleg mit Zeit für Korrektur und Kontrolle. Hundert gesparte Minuten und zweimal 25 Minuten Nacharbeit sind zunächst 50 Minuten weniger Aufwand. Prüft zusätzlich Fehlerrisiko und Schwankungen bei anderen Belegen.'
  ],
  jugendhaus:[
    'Am Veranstaltungstag ändert sich nur der Einlass. Der Aushang hängt bereits und der Clip ist öffentlich. Erstelle eine Reihenfolge für die Korrekturen und benenne, wer die neue Angabe bestätigt.',
    'Lass zuerst den aktuellen Einlass bestätigen. Passe die online auffindbaren Fassungen deutlich an. Ersetze oder überklebe die falsche Angabe vor Ort. Prüfe, ob der Clip die alte Uhrzeit nennt und gegebenenfalls klar korrigiert oder ersetzt werden muss.'
  ],
  flohmarkt:[
    'Die Platzliste nennt 28 bestätigte Stände. Bei Regen können laut Hallenplan nur 20 hinein. Wie formulierst du die Zahl, ohne für beide Orte dieselbe Zusage zu machen?',
    '„Im Hof sind aktuell 28 Stände bestätigt. Bei Regen ist die Zahl in der Halle begrenzt.“ Wenn die Leitung die 20 Plätze ausdrücklich bestätigt, kannst du die Zahl samt Wetterbedingung ergänzen.'
  ],
  stream:[
    'Eine Person steigt vor dem dritten bezahlten Monat aus. Das Konto läuft weiter. Was ändert sich an der Gesamtrechnung und was an eurem Anteil pro Person?',
    'Der Dienstpreis bleibt gleich, solange der Tarif und die Dauer gleich bleiben. Die Kostenverteilung unter den Mitgliedern ändert sich für die folgenden Monate. Klärt bei geteilten Konten auch, welche Person noch Zugriff haben soll.'
  ],
  'eigener-fall':[
    'Eine andere Person findet eine Erklärung, die zu eurem Befund genauso gut passt. Wie könnt ihr die beiden Erklärungen mit einer einzigen zusätzlichen Beobachtung auseinanderhalten?',
    'Benennt eine Vorhersage, bei der beide Erklärungen zu verschiedenen Ergebnissen führen. Wenn eine automatische Vorauswahl und ein Preisaufschlag gleich aussehen, entfernt zuerst nur die Vorauswahl und vergleicht den Warenkorb.'
  ]
};
