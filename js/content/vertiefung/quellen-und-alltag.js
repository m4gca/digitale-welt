(() => {
  const {add, choose, match, order, numbers, mark, reflect}=RL.depth;

  add('termin','Was eine Quelle für deine Frage leisten muss',
    'Eine Primärquelle liegt nahe am Ursprung einer Aussage. Für den Termin einer Veranstaltung ist der aktuelle Plan des Veranstalters oft näher dran als ein weitergeleiteter Screenshot. Welche Quelle sinnvoll ist, hängt von der Frage ab. Für den Zugang zu einem Gebäude kann der Betreiber zuverlässiger Auskunft geben als eine allgemeine Festankündigung.',
    'Ein Stadtteilzentrum veröffentlicht einen Terminplan und eine Anfahrtsbeschreibung. Der Terminplan gilt für das Fest, die Anfahrt für das Gebäude. Ob ein bestimmter Stand über eine Rampe zu erreichen ist, steht vielleicht in keinem von beiden. Diese Information bleibt ohne eigenen Beleg offen.',
    match('Die passende Stelle für eine Auskunft finden','Ordne die Aussage dem Beleg zu, der sie am direktesten beantworten kann.', ['Aktuelle Seite des Veranstalters','Ansprechperson vor Ort','Altes Programm als Zeitzeugnis'],
      [['„Welche Uhrzeit gilt für das Fest in diesem Jahr?“',0,'Die aktuelle Ankündigung ist für diese Frage entscheidend.'],['„Führt der Seiteneingang ohne Stufe bis zum Stand?“',1,'Es geht um eine konkrete Passage, die die Person vor Ort prüfen kann.'],['„Wann war die Eröffnung beim Fest im Vorjahr?“',2,'Für eine historische Frage ist ein damaliges Programm brauchbar.']]),
    reflect('Zwei Angaben passen nicht zusammen','Ein neuer Aushang nennt 15 Uhr, eine Webseite mit dem Titel „Programm“ nennt 14 Uhr. Der Aushang trägt ein Datum, die Webseite keines. Was prüfst du, bevor du den Einlass weitergibst?',
      'Schau nach Veranstaltung, Jahr und Herausgeber. Eine undatierte Programmseite könnte aus dem Vorjahr stammen. Wenn offen bleibt, welcher Stand gilt, frage beim Veranstalter nach der aktuellen Einlasszeit.'));

  add('zahl','Bezugsgröße und Geltungsbereich einer Zahl',
    'Eine Prozentangabe hat einen Ausgangswert. „Weniger pro Getränk“ kann etwas anderes ergeben als „weniger insgesamt“, wenn die Zahl der verkauften Getränke steigt. Der Geltungsbereich sagt, auf welche Orte, Zeiten oder Gruppen sich die Messung überhaupt bezieht. Bei einem Vergleich brauchst du beides.',
    'Ein Stand gibt statt zwei Bechern pro Getränk nur noch einen aus. Das sind 50 Prozent weniger Becher pro Getränk. Wenn er doppelt so viele Getränke verkauft, kann die Gesamtzahl an Bechern gleich bleiben. Die Beobachtung gilt weiterhin nur für den beobachteten Stand.',
    numbers('Pro Getränk und insgesamt nachrechnen','Im Vorjahr waren es 200 Becher für 100 Getränke. In diesem Jahr sind es 200 Becher für 200 Getränke. Um wie viel Prozent ist die Becherzahl pro Getränk gesunken? Um wie viel Prozent hat sich die Gesamtzahl verändert?',
      [['Rückgang pro Getränk in Prozent',50],['Veränderung insgesamt in Prozent',0]],
      'Pro Getränk sinkt der Wert von 2 auf 1. Die absolute Zahl bleibt bei 200.'),
    reflect('Einen Aushang mit vollständigem Bezug schreiben','In einem Entwurf steht „Wir haben unseren Müll halbiert“. Die Messung belegt nur, dass an einem Stand halb so viele Becher pro Getränk ausgegeben wurden. Formuliere den Satz so, dass man ihn genau prüfen kann.',
      '„Am Stand am Eingang wurden in diesem Jahr pro Getränk halb so viele Becher ausgegeben wie im Vorjahr.“ Wenn „Müll“ auch Essensreste meint, braucht diese Aussage eine eigene Messung.'));

  add('bewerbung','Quelle, Version und Gültigkeit',
    'Eine Angabe kann gut belegt sein und heute nicht mehr gelten. Eine Version bezeichnet einen bestimmten Stand eines Dokuments. Bei einer Ausschreibung zählen außerdem die genaue Stelle, der Standort und das Bewerbungsverfahren. Eine andere Niederlassung kann andere Angaben haben, auch wenn sie denselben Textbaustein benutzt.',
    'In der alten Ausschreibung eines Betriebs war ein Anschreiben Pflicht. Die aktuelle Version nennt es freiwillig. Das alte Dokument belegt die frühere Regel. Für die heute ausgeschriebene Stelle ist die aktuelle Version die passende Grundlage.',
    order('Eine Voraussetzung für die Bewerbung prüfen','Die KI nennt eine Anforderung, die du auf der ersten Ergebnisseite nicht findest. Ordne deinen Prüfgang.',
      ['Die genaue Stelle und den richtigen Standort feststellen','Die aktuelle Ausschreibung des Betriebs öffnen','Die passende Stelle im Text zu den Unterlagen suchen','Bei verbleibendem Widerspruch den Betrieb fragen','Antwort und Dokumentstand in der Bewerbung berücksichtigen'],
      'Mit der richtigen Stelle und Version kannst du den Grund für widersprüchliche Angaben eingrenzen.'),
    choose('Ein alter Screenshot wird als Beleg geschickt','Der Screenshot zeigt, dass im letzten Jahr eine E-Mail genügte. Die aktuelle Ausschreibung verweist auf ein Portal. Was schreibst du einer Person, die sich heute bewerben will?',
      [['„Sende die Bewerbung einfach an beide Adressen.“','Das kann zu Verwirrung führen und ist durch die aktuelle Vorgabe nicht gedeckt.'],['„Für diese aktuelle Stelle steht im Portaltext, dass du das Formular verwenden sollst.“','Du beziehst die Auskunft auf die richtige Stelle und die aktuelle Quelle.'],['„Der alte Screenshot ist sicher gefälscht.“','Der Unterschied kann schlicht an der neuen Version liegen.']],1));

  add('chat','Warum Raten sich im Test lohnen kann',
    'Ein Punktesystem beeinflusst, welches Verhalten vorteilhaft ist. Gibt es einen Punkt für richtig und keinen Abzug für falsch, kann Raten bei einer Frage ohne Beleg Punkte bringen. Wenn Fehlversuche abgezogen werden, kann die gleiche Strategie schlecht abschneiden. Bei echten Systemen kommen unter anderem fehlendes Wissen, irreführender Kontext und Lücken in Quellen hinzu.',
    'Stell dir zehn Fragen vor, bei denen du keine Antwort weißt. Wer überall rät, trifft viermal und liegt sechsmal falsch. Ohne Abzug bekommt die Person vier Punkte. Ein Bewertungssystem, das falsche Antworten bestraft, kann denselben Durchgang deutlich schlechter bewerten.',
    numbers('Dieselben Antworten, zwei Punktestände','Bei zehn Fragen hast du drei Treffer, fünf falsche Antworten und zwei Enthaltungen. Regel A gibt +1 für Treffer und 0 sonst. Regel B gibt +2 für Treffer und −1 für falsche Antworten. Wie viele Punkte erhältst du jeweils?',
      [['Punkte nach Regel A',3],['Punkte nach Regel B',1]],'Regel A: 3. Regel B: 3 × 2 minus 5 = 1. Die Enthaltungen bleiben in beiden Fällen bei 0.'),
    reflect('Eine hilfreiche Unsicherheit formulieren','Ein Chatbot antwortet zu einer Öffnungszeit mit „auf jeden Fall 18 Uhr“, kann aber keine Quelle zeigen. Formuliere eine Antwort, die die Unsicherheit deutlich macht und zum nächsten Prüfschritt führt.',
      '„Ich kann 18 Uhr mit den Informationen hier nicht bestätigen. Prüfe den aktuellen Einlass auf der Seite des Veranstalters oder frag dort nach.“ Eine präzise benannte Lücke hilft mehr als bloß ein vorsichtiger Ton.'));

  add('weiterleiten','Korrigieren, ohne den Fehler weiterzuverbreiten',
    'Eine brauchbare Korrektur setzt die richtige Angabe zuerst. Sie nennt, worauf sie sich stützt, und hält offene Fragen davon getrennt. Wenn nur ein Detail falsch ist, lohnt es sich, das Detail zu benennen und den Rest zu prüfen. Du musst nicht jede falsche Version vollständig wiederholen.',
    'Im Chat steht eine alte Abholadresse. Die Bestätigung aus dem Buchungsportal zeigt den neuen Hof. Der Zugang für Fahrräder wird in der Bestätigung nicht erwähnt. Eine kurze Nachricht nennt den richtigen Hof und verlinkt auf die Bestätigung. Sie lässt die Fahrradfrage offen.',
    order('Eine Korrektur vorbereiten','Ordne einen Ablauf für den Gruppenchat, wenn sich Ort und Eingang in verschiedenen Quellen widersprechen.',
      ['Die konkrete strittige Angabe herauslösen','Den aktuellen Plan der zuständigen Stelle prüfen','Mit der belegten Ortsangabe beginnen','Quelle und noch offene Eingangsfrage ergänzen'],
      'Die Nachricht macht zuerst die überprüfte Angabe klar und zeigt anschließend, wo die Sicherheit endet.'),
    reflect('Korrektur für einen anderen Fall','Die Gruppe schreibt „kostenlos“. Auf der offiziellen Buchungsseite steht „Eintritt frei, Material 4 Euro, wenn du am Workshop teilnimmst“. Formuliere eine kurze Nachricht für die Gruppe.',
      '„Der Eintritt ist frei. Für den Workshop kostet das Material 4 Euro, falls du mitmachst. Das steht auf der offiziellen Buchungsseite unter Teilnahme.“ Der Satz trennt die allgemeine Angabe von der Zusatzbedingung.'));

  add('kasse','Grundpreis, Zusatz und Betrag zum Bezahlen',
    'In einem Warenkorb können mehrere Beträge zusammenkommen. Der Grundpreis beschreibt das beworbene Angebot. Eine feste Gebühr kommt unabhängig vom ausgewählten Extra dazu. Ein optionaler Zusatz kann aus dem Warenkorb entfernt werden, wenn du ihn nicht brauchst. Schau besonders darauf, welche Positionen ohne deine aktive Auswahl gesetzt waren.',
    'Ein Showticket wird mit 16 Euro beworben. Zwei Euro Bearbeitungsgebühr stehen im nächsten Schritt. Das voreingestellte Flexpaket kostet fünf Euro. Bevor du bestätigst, ergeben sich dann 23 Euro. Ohne das Paket bezahlst du in dieser Simulation 18 Euro.',
    numbers('Zwei Tickets ohne Überraschung','Zwei Karten kosten je 16 Euro. Die Bearbeitungsgebühr von 2 Euro gilt pro Karte. Ein einmaliges Zusatzpaket für die Bestellung kostet 5 Euro. Wie hoch ist der Betrag ohne Paket und mit Paket?',
      [['Ohne Paket in Euro',36],['Mit Paket in Euro',41]],'Zwei Karten mit Gebühr kosten zweimal 18 Euro. Das einzelne Paket kommt nur einmal dazu.'),
    mark('Welche Signale solltest du prüfen?','Eine andere Kasse zeigt „ab 12 €“, darunter ist ein Servicepaket bereits angekreuzt. Markiere Hinweise, die du vor dem Bezahlen kontrollieren solltest.',
      [['Das Paket ist bereits ausgewählt.',true],['Die Anzeige nennt einen Preis „ab 12 €“.',true],['Der Betrag steht erst im letzten Warenkorb.',true],['Die Kasse benutzt die Lieblingsfarbe deiner Freundin.',false]],
      'Vorauswahl, Einstiegspreis und spätes Anzeigen des Endbetrags können beeinflussen, was dir beim Kauf auffällt.'));

  add('abo','Fixe und laufende Kosten auseinanderhalten',
    'Bei einem Abo reicht der Monatspreis oft nicht für einen Vergleich. Eine einmalige Gebühr fällt nur zu Beginn an. Laufende Kosten wiederholen sich, solange das Abo aktiv ist. Nach einer kostenlosen Probe können sich außerdem die monatlichen Kosten ändern. Vergleiche Angebote für diejenige Nutzungsdauer, die du tatsächlich erwartest.',
    'A hat einen Gratismonat und kostet anschließend 9 Euro. B kostet jeden Monat 7 Euro. Nach drei Monaten ohne Extras kostet A 18 Euro und B 21 Euro. Nach sechs Monaten kostet A 45 Euro und B 42 Euro. Welches Angebot günstiger ist, hängt hier also von der Dauer ab.',
    numbers('Wo kosten beide gleich viel?','Für A und B gelten die Konditionen aus dem Text ohne Extras. Bei welcher Monatszahl schneiden sich die Kosten in einer Modellrechnung ohne Rundung auf ganze Monate? Wie viel kostet jedes Angebot an diesem rechnerischen Punkt?',
      [['Monate insgesamt',4.5],['Gemeinsamer Betrag in Euro',31.5]],'Rechnerisch gilt 9 × (Monate − 1) = 7 × Monate. Der Schnitt liegt bei 4,5 Monaten und 31,50 Euro. Bei Abrechnung nach vollständigen Monaten gibt es damit keinen Gleichstand. Bis einschließlich Monat 4 ist A günstiger, ab Monat 5 ist B günstiger.'),
    reflect('Vor dem Probemonat eine Entscheidung vorbereiten','Der Anbieter fragt nach der Zahlungsmethode und kündigt automatische Verlängerung an. Was würdest du vor der Anmeldung festhalten, damit du später entscheiden kannst?',
      'Notiere Start, Beginn der bezahlten Phase, Preis mit Extras und den Weg zur Kündigung. Stelle dir gegebenenfalls eine eigene Erinnerung und suche nach einer Bestätigung, wenn du beendest.'));

  add('abmelden','Ein Ausstieg besteht aus mehr als einem Knopf',
    'Schon ein Anmeldeweg braucht verständliche Schritte. Beim Ausstieg können zusätzliche Abfragen oder versteckte Links die Entscheidung erschweren. Eine klare Bestätigung zeigt, dass der Vorgang abgeschlossen wurde. Wenn du später wissen musst, bis wann ein Zugang noch aktiv ist, hilft ein Datum oder eine Nachricht an die im Konto hinterlegte Adresse.',
    'Im Profil steht nach einem langen Weg „Danke für dein Feedback“. Das sagt noch nicht eindeutig, ob die Mitgliedschaft beendet wurde. „Abonnement endet am Monatsende“ beantwortet die wichtigere Frage. Im Zweifel liest du die Bestätigung und den angezeigten Vertragsstand.',
    order('Vom Wunsch zur bestätigten Kündigung','Ordne die Schritte bei einem fiktiven Abodienst.',
      ['Zum richtigen Konto und zur Mitgliedschaft gehen','Den Ausstieg wählen und Eingaben prüfen','Die Bestätigung zum Vertragsende abwarten','Den neuen Status kontrollieren und den Beleg sichern'],
      'Die Bestätigung ist der Nachweis dafür, was der Anbieter verarbeitet hat und wann der Dienst endet.'),
    reflect('Einen fairen Ablauf entwerfen','Denk dir einen verständlichen letzten Schritt für die Kündigung eines Hörbuchabos aus. Welche Information darf dort stehen, ohne die Ablehnung unnötig zu erschweren?',
      'Zeig klar das Ende des Zugangs und die Folgen für bereits gespeicherte Inhalte. Die Schaltflächen „Abo beenden“ und „Zurück“ müssen verständlich sein. Nach Abschluss folgt eine Bestätigung.'));

  add('zustimmung','Was eine informierte Auswahl verständlich macht',
    'Eine Abfrage kann erklären, zu welchem Zweck Daten verwendet werden, oder diesen Zweck in einer unklaren Formulierung verstecken. „Hilf uns, besser zu werden“ sagt wenig über personalisierte Werbung. Wenn Annahme und Ablehnung klar erreichbar sind und keine unnötigen Hürden haben, können Personen besser entsprechend ihrer Absicht wählen.',
    'Eine Musik-App fragt, ob sie den Hörverlauf für personalisierte Werbung verwenden darf. Ein verständlicher Text nennt den Hörverlauf, den Verwendungszweck und was beim Ablehnen passiert. „Alles akzeptieren“ und „Erforderliche Einstellungen“ lassen dagegen offen, wo die Ablehnung zu finden ist.',
    mark('Was verbessert die Testabfrage?','Eine App möchte Standortdaten für optionale Empfehlungen verwenden. Markiere die Änderungen, die eine verständliche Entscheidung erleichtern.',
      [['Den Zweck der Standortabfrage erklären.',true],['Die Zustimmung vorauswählen.',false],['„Ablehnen“ und „Zulassen“ im gleichen Schritt anbieten.',true],['Erklären, welche Funktion beim Ablehnen anders arbeitet.',true]],
      'Zweck, Auswirkung und sichtbare Alternativen helfen beim Entscheiden. Vorauswahl kann dazu führen, dass die Entscheidung unbemerkt getroffen wird.'),
    reflect('Die Abfrage mit jemandem testen','Zeig zwei fiktive Entwürfe. Eine Person will die App ohne optionale Standortdaten verwenden. Welche zwei Fragen stellst du danach?',
      '„Welchen Knopf hast du für dein Ziel gewählt?“ und „Was passiert laut der Anzeige mit deinem Standort, wenn du das tust?“ So prüfst du Bedienweg und Verständnis getrennt.'));

  add('zahlen','Quoten brauchen einen Vergleichsmaßstab',
    'Die Klickrate ist der Anteil der Personen, die eine Option gewählt haben. Wenn unterschiedlich viele Personen zwei Versionen gesehen haben, kann die größere Gruppe schon wegen ihrer Größe mehr Klicks liefern. Berechne dann eine Quote pro Gruppe. Eine höhere Quote sagt trotzdem nur etwas über die gemessene Auswahl, nicht automatisch über Verständnis oder Zufriedenheit.',
    'Variante A wird von 50 Personen gesehen, 20 klicken auf das Angebot. Variante B wird von 100 Personen gesehen, 30 klicken. B hat mehr Klicks, A aber die höhere Klickrate. Wenn du auch wissen möchtest, ob der Preis sichtbar war, frag nach dem Klick gezielt nach dem Preis.',
    numbers('Klicks und Verständnis vergleichen','A: 50 Personen, 20 Klicks, 40 können den Preis richtig nennen. B: 100 Personen, 30 Klicks, 60 nennen den Preis richtig. Berechne Klickrate und Preisverständnis je Gruppe in Prozent.',
      [['Klickrate A',40],['Klickrate B',30],['Preis richtig genannt bei A',80],['Preis richtig genannt bei B',60]],
      'Teile jede Anzahl durch die Zahl der Personen derselben Gruppe und rechne in Prozent um.'),
    choose('Der nächste faire Test','Das Team ändert Preistext, Position der Ablehnung und Buttonfarbe auf einmal. Es möchte wissen, ob ein früher sichtbarer Preis besser verstanden wird. Wie sollte es weiter testen?',
      [['Nur den Zeitpunkt ändern, an dem der Preis sichtbar wird, und danach das Preisverständnis abfragen.','Damit prüft der Test die gewünschte Änderung, statt drei mögliche Ursachen zu vermischen.'],['Eine Fassung allen Stammkunden und die andere allen Neukunden zeigen.','Die Gruppen können sich schon vorher in ihrem Vorwissen unterscheiden.'],['Bei jeder Fassung nur die Zahl der Verkäufe vergleichen.','Verkäufe zeigen nicht, ob die Personen den Preis vorher verstanden haben.']],0));

  add('jugendhaus','Eine Freigabe mit mehreren Verantwortlichen',
    'Bei einem Beitrag können Bild, Ton und Sachinformationen unterschiedlich weit fertig sein. Für den Beitrag brauchst du eine Gesamtsicht. Ein Freigabevermerk macht sichtbar, welche Fassung geprüft wurde. Die zuständigen Personen können für Bild, Termin und Musik jeweils andere sein.',
    'Adresse und Termin sind bestätigt. Auf dem Bild steht aber noch die alte Uhrzeit, während die Tonspur aus einer unveröffentlichten Vorschau stammt. Die gültigen Informationen müssen in allen Teilen übereinstimmen. Eine einzelne grüne Markierung neben „Text geprüft“ reicht dafür nicht.',
    match('Wer oder was klärt die offene Frage?','Ordne je eine Frage ihrer besten ersten Prüfstelle zu.', ['Aktueller Veranstaltungsplan','Original und Export nebeneinander','Freigaberegel für die Tondatei'],
      [['„Wo gilt der Treffpunkt bei Regen?“',0,'Die aktuelle Bestätigung klärt Ort und Ausnahme.'],['„Ist das Logo nach der kleinen Farbänderung gleich geblieben?“',1,'Prüfe den bearbeiteten Teil und die geschützten Teile im Vergleich.'],['„Darf diese Musikfassung in den öffentlichen Beitrag?“',2,'Die Bedingungen müssen zur konkreten Datei und Veröffentlichung passen.']]),
    reflect('Eine Freigabe mit einem offenen Punkt weitergeben','Bild und Termin stimmen. Beim Ton fehlt noch die Klärung. Formuliere eine Übergabe, die niemand als Freigabe des gesamten Beitrags missversteht.',
      '„Bildfassung 3 und Termin laut Aushang sind geprüft. Musik läuft im Entwurf, ihre Verwendung ist noch offen. Bitte zuerst die Freigabe der Tondatei klären und danach den vollständigen Export noch einmal anhören.“'));

  add('flohmarkt','Aus Warteliste und Plan keine neue Zusage machen',
    'Kommunikation für eine Veranstaltung kombiniert oft Zahlen aus verschiedenen Ständen. Eine Warteliste, ein Wunschziel und eine bestätigte Anzahl sind verschiedene Angaben. Wenn sich eine Zahl nach dem Druck verändern kann, kannst du sie datiert als aktuellen Stand kennzeichnen oder im Aushang weglassen, wenn sie für Besucherinnen und Besucher nicht nötig ist.',
    '28 Stände sind bestätigt, sechs Personen warten auf einen Platz. „34 bestätigte Stände“ wäre falsch. Ein sinnvoller Hinweis kann „Aktuell sind 28 Stände bestätigt“ lauten. Die Zahl der verfügbaren Plätze und die aktuelle Anmeldung kommen aus dem Standplan.',
    mark('Was kommt auf den Druckzettel?','Der bestätigte Plan nennt Halle West, Eintritt frei, 28 bestätigte Stände und eine Warteliste. Markiere die Angaben, die ohne Zusatzklärung in eine kurze Ankündigung übernommen werden können.',
      [['Halle West',true],['Eintritt frei',true],['Aktuell 28 bestätigte Stände',true],['34 Stände fest zugesagt',false],['Alle Wartenden haben bereits einen Platz',false]],
      'Ort, Eintritt und bestätigte Anzahl sind belegt. Wartelistenplätze sind keine Zusagen.'),
    reflect('Fehler auf einem bereits verteilten Plakat','Der Druck ist schon verteilt, aber die Kontakttelefonnummer wurde geändert. Überlege, wie ihr den wichtigsten Fehler an zwei Ausgabestellen korrigieren könnt.',
      'Vor Ort einen klaren Korrekturhinweis über die alte Nummer setzen oder den Aushang ersetzen. In Chats die aktualisierte Datei mit dem Hinweis „neue Kontakttelefonnummer“ teilen. Die neue Nummer vor der Verteilung gegen die bestätigte Quelle prüfen.'));

  add('stream','Wofür der Preisvergleich gilt',
    'Wenn mehrere Personen ein Abo teilen wollen, können Preis, Zugriffsrechte und Zustimmung zusammenhängen. Rechne den Gesamtbetrag für den geplanten Zeitraum. Halte den Anteil pro Person davon getrennt. Ein Familientarif kann bestimmte Bedingungen haben. Deren Erfüllung lässt sich aus einem Preisbanner nicht ablesen.',
    'Ein Dienst nennt 9 Euro pro Monat, optional kommen 4 Euro für eine Freigabe an weitere Personen hinzu. Nach dem Gratismonat wären das zusammen 13 Euro pro bezahltem Monat. Bei einer geteilten Entscheidung müssen Beteiligte außerdem wissen, was freigegeben wird und wofür sie zustimmen.',
    numbers('Gesamtpreis und Anteil trennen','Ihr nehmt die Familienoption für insgesamt fünf Monate. Der erste Monat ist gratis, danach kosten Grundtarif und Zusatz zusammen 13 Euro pro Monat. Zwei Personen teilen den Betrag gleich. Wie hoch sind Gesamtpreis und Anteil je Person?',
      [['Gesamtpreis in Euro',52],['Anteil pro Person in Euro',26]],'Vier bezahlte Monate kosten 52 Euro. Die Hälfte davon sind 26 Euro.'),
    reflect('Einen Tarif fair im Chat vorschlagen','Formuliere eine kurze Nachricht, die Preis, Laufzeit und eine offene Bedingung klar macht.',
      '„Für fünf Monate mit der Familienoption wären es zusammen 52 Euro, falls der erste Monat wirklich beide Leistungen abdeckt. Prüft vor der Anmeldung, ob wir die Teilnahmebedingungen erfüllen und wer im Konto welche Rechte bekommt.“'));

  add('eigener-fall','Wie du aus einem Eindruck eine Prüfung machst',
    'Eine überprüfbare Frage benennt, was beobachtet oder verglichen werden kann. „Ist die App unfair?“ ist als Einstieg offen. „Findet man in derselben Ansicht sowohl Zustimmen als auch Ablehnen?“ lässt sich gezielt prüfen. Du kannst einen Screenshot als Gedächtnisstütze verwenden und eine private Angabe im Beispiel abdecken.',
    'Jemand sagt, ein Werbepost sei „bestimmt falsch“. Prüfe stattdessen eine einzelne nachprüfbare Angabe, etwa die beworbene Gebühr. Vergleiche die erste Anzeige mit dem Warenkorb. Schreib auf, was beide tatsächlich zeigen. Die Absicht des Anbieters bleibt ohne weitere Belege offen.',
    order('Deinen eigenen Fall untersuchen','Ordne die Schritte, bevor du über ein Ergebnis berichtest.',
      ['Eine konkrete Frage aus dem Beispiel auswählen','Eine passende Quelle oder zweite Fassung sichern','Einen Vergleich durchführen und Beobachtung festhalten','Den Schluss auf den geprüften Punkt begrenzen','Eine offene Frage oder Gegenprobe nennen'],
      'Ein nachvollziehbarer Ablauf trennt Beobachtung, Schluss und offene Frage.'),
    reflect('Eine Gegenprobe mit jemand anderem machen','Tauscht die Fallnotizen aus. Die zweite Person sucht eine andere Erklärung, die zu derselben Beobachtung passen könnte. Was lässt sich danach sicherer sagen?',
      'Bei einem scheinbar gestiegenen Preis könnte ein freiwilliges Extra vorausgewählt sein oder eine feste Gebühr erst sichtbar werden. Wenn der Warenkorb die Position getrennt zeigt, lässt sich eine Ursache belegen. Warum der Anbieter die Oberfläche so gestaltet hat, bleibt eine andere Frage.'));

  RL.glossary.push(
    ['Datenleck im Modelltest','Trainingsinformationen gelangen ungewollt in die Prüfung. Das kann Ergebnisse bei neuen Fällen besser aussehen lassen, als sie sind.'],
    ['Recall','Anteil der tatsächlichen Fälle einer Kategorie, die das Modell erkannt hat.'],
    ['Fehlalarm','Ein intakter oder unauffälliger Fall wird fälschlich als Fehler gemeldet.'],
    ['Entscheidungsschwelle','Grenze, ab der ein Wert oder Hinweis zu einer Meldung oder Zuordnung führt.'],
    ['Datenminimierung','Für einen Zweck nur diejenigen Angaben weitergeben, die für ihn erforderlich sind.'],
    ['Sollwert und Istwert','Der Sollwert ist das Ziel. Der Istwert beschreibt den gemessenen Zustand.'],
    ['Klangfarbe','Eigenschaft, durch die derselbe Ton zum Beispiel unterschiedlich nach Glocke oder Klavier klingt.'],
    ['Klickrate','Anteil der Personen oder Aufrufe, bei denen auf eine sichtbare Option geklickt wurde.']
  );
  RL.sources.push({id:'classification-metrics',title:'Google Machine Learning Crash Course: Trefferquote, Fehlalarme und Entscheidungsschwellen',url:'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall'});
  RL.topics.find(topic=>topic.id==='ki').entries.find(entry=>entry.id==='fehlerquote').sources.push('classification-metrics');
})();
