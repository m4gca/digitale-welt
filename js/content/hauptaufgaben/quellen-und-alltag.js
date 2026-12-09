(() => {
  const {add} = RL.mainPractice;
  const {choose, match, order, numbers, mark, reflect} = RL.depth;

  add('termin', 'Belege jede Angabe an ihrer eigenen Quelle',
    'Ein aktueller Veranstaltungsplan kann den Ort und den Preis belegen. Für den Zugang zu einem einzelnen Stand braucht es womöglich eine zweite Quelle. Ein Dokument gilt immer nur für das, was es tatsächlich aussagt.',
    ['Öffne alle drei Unterlagen. Kläre zuerst, für welche Ausgabe des Fests sie gelten. Nenne zwei Angaben, bei denen der alte Aushang zur falschen Nachricht geführt haben könnte.',
     'Ordne jede Behauptung einer Unterlage zu und wähle, ob sie belegt, widerlegt oder noch offen ist. Lies im Abgleich, worauf sich die Antwort des Kulturhofs genau bezieht.',
     'Formuliere mündlich eine aktualisierte Nachricht, die Ort, Einlass, Eintritt und den bestätigten Zugang nennt. Markiere gedanklich, welchen Zusatz du noch erfragen müsstest.'],
    match('Die Nachricht wird vor dem Teilen ergänzt',
      'Verwende die Unterlagen oben und ordne die drei neuen Sätze ein.', ['Belegt','Widerlegt','Offen'], [
        ['Beim Hafenfest 2026 kostet der Eintritt am Kulturhof nichts.',0,'Der aktuelle Plan nennt freien Eintritt und den Ausweichort.'],
        ['Der Einlass findet 2026 wie im Vorjahr am alten Werfttor statt.',1,'Für 2026 nennt der Plan den Kulturhof als Ausweichort.'],
        ['Der Zugang zur Bühne und zu allen Verkaufsständen ist stufenlos.',2,'Die einzige konkrete Zugangsangabe betrifft die Rampe am Haupteingang.']
      ]));

  add('zahl', 'Übersetze die Prozentangabe in Stückzahlen',
    '„Pro Getränk“ nennt eine Bezugsgröße. Eine niedrigere Becherquote pro Getränk führt erst dann zu weniger Bechern insgesamt, wenn die Menge verkaufter Getränke sie nicht ausgleicht.',
    ['Lies den Post und die Originalquelle. Markiere die Aussagen, die den Geltungsbereich der Zahl festlegen. Sag zu jeder Markierung, wie der Post sich ohne sie verändern würde.',
     'Formuliere aus dem Beleg eine Zeile, die den Stand, den Vergleichszeitraum, die Becher und die Bezugsgröße enthält.',
     'Rechne das folgende Beispiel nach. Erkläre danach, welche Aussage über das ganze Festival selbst mit diesen korrekten Zahlen offenbliebe.'],
    numbers('Gleiche Quote, andere Menge',
      'Ein Stand gibt im ersten Jahr für 100 Getränke je einen Einwegbecher aus. Im zweiten Jahr braucht er pro verkauftem Getränk 80 % weniger Einwegbecher, verkauft aber 600 Getränke.', [
        ['Einwegbecher insgesamt im ersten Jahr',100],['Einwegbecher insgesamt im zweiten Jahr',120],['Zusätzliche Becher im zweiten Jahr',20]
      ],'600 × 0,2 ergibt 120. Das sind 20 Becher mehr, obwohl der Verbrauch je Getränk deutlich gesunken ist.'));

  add('bewerbung', 'Prüfe Zeitpunkt, Pflicht und Übermittlungsweg',
    'Bei Ausschreibungen können zwei echte Quellen verschiedene Antworten geben. Entscheidend ist, auf welche konkrete Stelle und auf welche Runde sie sich beziehen. „Freiwillig“ und „Pflicht“ führen zu unterschiedlichen Entscheidungen.',
    ['Lies die aktuelle und die ältere Ausschreibung. Suche zwei konkrete Unterschiede. Wähle zu jeder Behauptung die Unterlage mit dem besten Bezug zum aktuellen Fall.',
     'Prüfe in der Rückmeldung, was bei den Reisekosten noch offen ist. Formuliere eine kurze Nachfrage, die sich ausdrücklich auf den Schnuppertag bezieht.',
     'Beantworte gedanklich die Frage der Person: „Was muss ich jetzt wirklich einreichen?“ Nenne den Übermittlungsweg und die Pflichtunterlagen aus der aktuellen Fassung.'],
    mark('Abgabe im Portal vorbereiten',
      'Nordwerk hat keine neue Nachricht geschickt. Markiere nur die Schritte, die die aktuelle Ausschreibung ausdrücklich verlangt.', [
        ['Lebenslauf einreichen.',true],['Ein separates Anschreiben hochladen.',false],
        ['Das letzte Zeugnis einreichen.',true],['Die Unterlagen über das Stellenportal abgeben.',true],
        ['Zuerst auf eine Zusage zum Reisekostenzuschuss warten.',false]
      ],'Anschreiben und Reisekosten stehen außerhalb dieser Pflichten. Portal, Lebenslauf und letztes Zeugnis sind dagegen ausdrücklich genannt.'));

  add('chat', 'Spiele mit zwei unterschiedlichen Strategien',
    'Das Spiel simuliert einen Anreiz beim Bewerten. Es erklärt, warum sich Raten lohnen kann, wenn Fehler keine Punkte kosten. In einem echten Chat können unbelegte Aussagen auch andere Ursachen haben.',
    ['Passe in der ersten Runde bei allen sechs Fragen. Merke dir beide Punktestände.',
     'Starte neu und wähle überall die erste Antwort. Mit den bekannten Fragen dient dieser zweite Durchlauf als Rechenprobe. Vergleiche Treffer, Fehler und Endpunkte mit dem vollständigen Passen.',
     'Begründe, welche Bewertung bei völlig fehlenden Belegen eher zu einer geratenen Antwort führt. Formuliere eine Rückfrage, mit der du eine wichtige Behauptung im echten Chat überprüfen könntest.'],
    numbers('Eine dritte Strategie auswerten',
      'Jemand beantwortet sechs Fragen mit drei Treffern, zwei Fehlern und einmal Passen. Regel A gibt je Treffer einen Punkt. Regel B gibt je Treffer einen Punkt und zieht pro Fehler einen ab. Passen gibt null.', [
        ['Punkte nach Regel A',3],['Punkte nach Regel B',1],['Punkte, wenn die Person in beiden Regeln bei allen Fragen passt',0]
      ],'Regel A belohnt Treffer und ignoriert Fehlschläge. In Regel B kommt es zusätzlich darauf an, wie viele Antworten falsch waren.'));

  add('weiterleiten', 'Schreibe für Leute, die den alten Beitrag gesehen haben',
    'Eine Korrektur muss in einem Chat schnell verständlich bleiben. Sie nennt die jetzt gültige Information, ihre Herkunft und gegebenenfalls den offenen Teil.',
    ['Baue deine Nachricht und lies sie vom ersten Satz an. Kann jemand den neuen Ort erfassen, wenn nur die erste Zeile als Vorschau angezeigt wird?',
     'Ersetze versuchsweise nur die Quelle durch den alten Screenshot. Warum wäre die Nachricht trotz richtiger Ortsangabe schwerer zu prüfen?',
     'Lies die beste Fassung jemandem vor oder beurteile sie selbst aus Sicht einer Person am Eingang. Welche Frage bleibt offen und wer könnte sie beantworten?'],
    order('Der falsche Ort steht schon in mehreren Chats',
      'Der Verein bestätigt schriftlich einen neuen Ort. Zum Zutritt gibt es nur eine offene Rückfrage. Ordne die Schritte vom Prüfen bis zum Aktualisieren der verbreiteten Nachricht.', [
        'Gültigen Vereinsplan und bestätigten Ort prüfen.',
        'Kurze Ortskorrektur mit Quelle und offener Frage formulieren.',
        'Korrektur dort teilen, wo die alte Nachricht empfangen wurde.',
        'Bei bestätigter Auskunft zum Eingang die Fassung ergänzen.'
      ],'Wer den alten Screenshot kennt, braucht eine erkennbare Korrektur und die Fundstelle, auf die er sich jetzt stützen kann.'));

  add('kasse', 'Erstelle drei verschiedene Warenkörbe',
    'Ein Pflichtpreis gehört bei jedem Kauf zur Rechnung. Ein freiwilliges Extra kann ebenfalls im Warenkorb landen, wenn es vorausgewählt war. Eine Werbeeinwilligung verändert hier den Preis nicht.',
    ['Geh mit den voreingestellten Optionen zum ersten Warenkorb. Vergleiche den dortigen Gesamtpreis mit den 16 Euro vom Einstieg. Zerlege die Differenz in einzelne Positionen.',
     'Entferne zunächst nur das Flexpaket. Prüfe, ob das Budget jetzt passt und ob die Werbeoption immer noch so eingestellt ist wie am Anfang.',
     'Entferne zusätzlich die Werbung und vergleiche die letzten beiden Warenkörbe. Sag, welche Angabe gleich bleibt und weshalb beide Warenkörbe sich trotzdem unterscheiden.'],
    match('Wofür ist die jeweilige Position entscheidend?', 'Ordne jede Zeile aus dem Testkauf ein.',[
      'Pflichtkosten','Freiwilliger Aufpreis','Auswahl ohne direkten Preisunterschied'
    ],[
      ['Die Bearbeitungsgebühr von 2 Euro.',0,'Die Gebühr kommt im Beispiel auch ohne Flexpaket hinzu.'],
      ['Das vorausgewählte Flexpaket zu 5 Euro.',1,'Wenn es ausgewählt bleibt, kommen 5 Euro dazu. Du kannst es im Test abwählen.'],
      ['Die Option „Neuigkeiten per E-Mail erhalten“.',2,'Sie ändert den Endpreis nicht. Für die eigenen Daten ist die Entscheidung trotzdem relevant.']
    ]));

  add('abo', 'Finde den ersten Monat, in dem das Angebot kippt',
    'Bei einer Gratisphase zählt der Zeitpunkt, ab dem du zahlst. Bei längerer Nutzung kann ein niedrigerer Monatspreis den Vorteil der Gratisphase aufholen. Ein Extra verschiebt den Vergleich.',
    ['Vergleiche bei zwei, drei und fünf Monaten jeweils die Variante mit Zusatzpaket. Merke dir die erste der drei Laufzeiten, bei der Tarif B günstiger ist.',
     'Schalte das Paket aus. Prüfe die Preisunterschiede erneut. Suche mit dem Regler den ersten ganzen Monat, in dem Tarif A ohne Paket teurer ist als B.',
     'Überprüfe deinen gefundenen Grenzfall mit dem vorherigen Monat. Formuliere eine Empfehlung für jemanden, der den Dienst voraussichtlich fünf Monate braucht.'],
    numbers('Zwei Angebote mit sechs Monaten Laufzeit','Tarif A kostet nach einem kostenlosen Monat 9 Euro. Mit Extra sind es 13 Euro. Tarif B kostet immer 7 Euro. Trage die drei Endpreise für sechs Monate ein.', [
      ['Tarif A ohne Extra in Euro',45],['Tarif A mit Extra in Euro',65],['Tarif B in Euro',42]
    ],'Bei A werden jeweils fünf Monate bezahlt, bei B alle sechs. Für einen Vergleich musst du Laufzeit und gewählte Extras kennen.'));

  add('abmelden', 'Zähle Klicks und prüfe ihren Zweck',
    'Ein zusätzlicher Schritt kann eine Fehlentscheidung verhindern. Er kann aber auch eine schon getroffene Entscheidung erschweren. Entscheidend ist, was die Person dort tun muss und ob es zum Ziel beiträgt.',
    ['Teste den Beitritt bis zum Ende. Führe erst danach den gesamten Weg zum Beenden aus. Vergleiche die gezählten Schritte.',
     'Gehe den Ausstieg ein zweites Mal durch. Unterscheide Navigationsschritte, die eigentliche Bestätigung und Ablenkungen wie das neue Angebot.',
     'Entwirf mündlich einen kürzeren Weg. Er soll bei einer versehentlichen Auswahl noch abbrechbar sein und am Ende zeigen, was passiert ist.'],
    choose('Ein sinnvoller kürzerer Ausstieg','Welche Version verbessert den Ablauf, ohne die eigene Entscheidung zu überspringen?', [
      ['Eine Seite mit Bestätigung und anschließend ein klarer Hinweis, ab wann das Abo endet.','Ein kurzer Bestätigungsschritt und eine klare Folge geben Orientierung.'],
      ['Ende beim ersten Klick, ohne Anzeige oder Bestätigung.','Die Oberfläche gibt keine Möglichkeit, eine versehentliche Auswahl eindeutig zu erkennen.'],
      ['Zwei Angebote anzeigen, bevor der vorhandene Kündigungsknopf sichtbar wird.','Die Angebote erhöhen den Aufwand, obwohl die Person ihren Wunsch schon gewählt hat.']
    ],0));

  add('zustimmung', 'Ändere jeweils eine Eigenschaft der Abfrage',
    'Ob eine Entscheidung informiert ist, hängt von der Erklärung, der Vorauswahl und den sichtbaren Wegen ab. Ein gut lesbarer Text gleicht einen versteckten Ablehnungsweg nicht aus.',
    ['Erstelle eine Fassung mit allen drei problematischen Einstellungen. Schau, welche Aussage die Person sieht und was die große Taste bei unveränderter Auswahl speichert.',
     'Ändere nur die Erklärung. Prüfe, welche beiden Probleme noch bestehen. Ändere danach die Vorauswahl und den Zugang zur Ablehnung einzeln.',
     'Teste beide Wege in deiner fertigen Fassung. Erkläre mit einem Satz, welche Datenverwendung jeweils ein- oder ausgeschaltet wäre.'],
    match('Was misst euer nächster Test?', 'Ordne jeder Frage den Aspekt zu, den sie konkret überprüft.', [
      'Verständlichkeit des Zwecks','Wirkung der Vorauswahl','Erreichbarkeit der Ablehnung'
    ],[
      ['Kann eine Person erklären, welche angesehenen Inhalte warum genutzt würden?',0,'Hier zählt die verstandene Datenverwendung.'],
      ['Bleibt Personalisierung aus, wenn niemand die optionale Auswahl betätigt?',1,'Damit prüfst du den Ausgangszustand der Abfrage.'],
      ['Findet man ohne Umweg die Variante ohne Personalisierung?',2,'Damit beobachtest du den Weg zur Ablehnung.']
    ]));

  add('zahlen', 'Vergleiche drei Ergebnisse getrennt',
    'Eine Auswahlquote sagt etwas über eine Handlung. Sie sagt noch nicht, ob jemand Preis und Folgen verstanden hat. In beiden Gruppen hier waren 100 Personen, sodass sich die Werte direkt vergleichen lassen.',
    ['Schau zunächst nur auf die Paketwahl und sage, welche Version aus Sicht des Anbieters auf den ersten Blick erfolgreicher aussieht.',
     'Lies dann die Zeilen zu Preisverständnis und Beschwerden. Benenne zwei Möglichkeiten, wie jemand das Paket wählen und den Preis trotzdem falsch verstehen könnte.',
     'Wähle die Aussagen aus, die die Tabelle trägt. Erkläre zum Schluss, warum sich der Unterschied keiner einzelnen Schaltfläche sicher zuordnen lässt.'],
    numbers('Mehr Auswahl bedeutet hier weniger Verständnis',
      'Verwende die Tabelle oben. Berechne bei Paketwahlen und Beschwerden jeweils, um wie viele Personen Fassung B höher liegt. Berechne beim Preisverständnis, wie viele Personen in B weniger richtig lagen.', [
        ['Zusätzliche Paketwahlen bei B',16],['Zusätzliche Beschwerden bei B',11],['Weniger richtige Preisangaben bei B',28]
      ],'Die Änderungen betreffen verschiedene Messwerte. Die Tabelle zeigt weder die Gründe einzelner Personen noch den Einfluss eines einzelnen Gestaltungsdetails.'));

  add('jugendhaus', 'Prüfe Bild, Ton und Veranstaltungsdaten getrennt',
    'Für eine gemeinsame Veröffentlichung reicht es nicht, dass die Bestandteile für sich plausibel wirken. Im Bild dürfen geschützte Teile nicht verrutschen, der Ton muss verständlich sein und die Ortsangabe muss aus der gültigen Fassung kommen.',
    ['Öffne die drei Unterlagen. Nenne je einen Teil, der feststeht, und eine Prüfung, die noch fehlt.',
     'Triff die vier Entscheidungen. Stell dir vor, du hast das Bild und den Ton schon korrigiert, aber im fertigen Beitrag steht als Ort noch „Turnhalle“. Welche Vorlage muss jetzt gelten?',
     'Lies deine prüfbereite Übergabe aus Sicht des Jugendhaus-Teams. Benenne je eine Stelle, an der die nächste Person Bild, Ton und Ortsangabe kontrollieren kann.'],
    match('Freigabe unter veränderten Bedingungen', 'Vor Veröffentlichung fallen drei Probleme auf. Wo würdest du mit der Prüfung beginnen?', [
      'Export mit der freigegebenen Bildvorlage vergleichen','Fertigen Clip mit und ohne Musik anhören','Aktuellen Aushang und Regenhinweis abgleichen'
    ],[
      ['Das Geschenk ist blau, aber das Logo wirkt im fertigen Bild verändert.',0,'Das Logo muss gegen das freigegebene Original geprüft werden.'],
      ['Der Jingle beginnt wie geplant, doch der gesprochene Ortsname ist kaum zu hören.',1,'Der direkte Hörvergleich zeigt, ob die Musik die Sprachstelle überdeckt.'],
      ['Es soll regnen und im Gruppenchat steht weiterhin „Turnhalle“.',2,'Der freigegebene Aushang klärt Ort und Regenhinweis.']
    ]));

  add('flohmarkt', 'Führe eine Druckprobe und eine Chat-Korrektur durch',
    'Eine Zahl kann stimmen und trotzdem falsch beschrieben sein. Bestätigte Stände und Wartelistenplätze sind zwei verschiedene Gruppen. Beide zusammen ergeben keine Garantie für die endgültige Zahl.',
    ['Vergleiche Standliste und alten Post. Rechne nach, woher 34 kommen könnten, und nenne, welche Zahl sich jetzt veröffentlichen lässt.',
     'Entscheide, welche Datei sich für die genaue Korrektur der Telefonnummer eignet. Lies im Geiste den neuen Ausdruck aus einiger Entfernung und benenne drei Dinge, die zu erkennen sein müssen.',
     'Formuliere die erste Zeile deiner Nachricht an Menschen, die den alten Post schon gesehen haben. Erwähne die Änderung, ohne die alte Zahl zu wiederholen.'],
    reflect('Eine Freigabenotiz für das Team',
      'Eine Person will das alte Plakat im Chat stehen lassen, weil die neue Telefonnummer nur auf dem Papier wichtig sei. Entwirf eine kurze Übergabe, die Zahl, Telefonnummer und Veröffentlichung an beiden Orten abdeckt.',
      '„Die Standliste bestätigt 28 Stände. Ändere die Telefonnummer im vorhandenen Textfeld und gleiche alle Ziffern mit der Freigabe ab. Prüfe Nummer und Standzahl im Ausdruck. Teile dann den korrigierten Post mit dem Hinweis, dass er die ältere Fassung ersetzt.“'));

  add('stream', 'Rechne erst, bevor du den Link weitergibst',
    '„Gratis“ kann eine zutreffende Angabe für den ersten Monat sein und trotzdem wenig über den Gesamtpreis verraten. Bei einem Familienkonto kommt eine zweite Entscheidung hinzu: welche Personen überhaupt teilnehmen möchten.',
    ['Lies zuerst die Angebotskarte und dann Kosten, Datennutzung und Ausstieg. Nenne die Angaben, die du im ersten Bildschirm noch nicht sehen konntest.',
     'Entscheide einmal für dich allein und einmal für einen Haushalt, in dem mehrere Personen die Option wirklich nutzen wollen. Welche Einstellung darfst du in den beiden Fällen treffen?',
     'Bereite eine kurze Nachricht für die Gruppe vor. Sie soll Dauer, Endpreis, Zusatzoption und den Fundort für den Ausstieg nennen. Rechne dazu das Vergleichsangebot durch.'],
    numbers('Vier Monate mit einem Festpreis vergleichen',
      'Ein anderes Angebot kostet für genau vier Monate insgesamt 31 Euro. Das beschriebene Abo hat einen kostenlosen und drei bezahlte Monate. Rechne beide Varianten des Abos und den Unterschied der Familienoption zum Festpreis aus.', [
        ['Abo ohne Familienoption in Euro',27],['Abo mit Familienoption in Euro',39],['Familienoption ist um so viele Euro teurer als der Festpreis',8]
      ],'Ohne Familienoption kostet das Abo 27 Euro und ist günstiger als der Festpreis. Mit der Option fällt der Vergleich anders aus.'));

  add('eigener-fall', 'Untersuche eine konkrete Aussage oder Einstellung',
    'Eine kleine Prüfung mit einer klaren Beobachtung ist oft ergiebiger als eine Bewertung des ganzen Produkts. Dein Gegenüber soll nachvollziehen können, welche Fassung du untersucht und womit du sie verglichen hast.',
    ['Wähle eines der drei Beispiele. Formuliere eine kleine prüfbare Frage, etwa nach den Kosten einer vorausgewählten Option, einer Quelle für einen Satz oder einer Änderung am Bild.',
     'Prüfe den Fall in zwei Durchläufen. Halte den Ausgangszustand fest und ändere genau eine Einstellung oder ziehe eine unabhängige Quelle heran. Verwende bei einem fremden Beispiel nur Angaben, die du teilen darfst.',
     'Ergänze deine Prüfnotiz mit zwei Beobachtungen und einer offenen Frage. Teste mit jemandem, ob die Person deine Prüfung anhand der Notiz wiederholen könnte.'],
    reflect('Von der Beobachtung zur Aussage',
      'Wähle den Satz aus deiner Prüfnotiz, der die größte Schlussfolgerung enthält. Ersetze eine allgemeine Behauptung durch eine Aussage, die Fassung, Beobachtung und Grenze der Prüfung klar beschreibt.',
      'So könnte es bei einem Angebot aussehen: „In der Handyansicht war das Zusatzpaket bei meinem ersten Durchlauf ausgewählt. Nach dem Ausschalten sank der Gesamtpreis um fünf Euro. Ich habe nicht geprüft, ob das Paket bei einer bestehenden Mitgliedschaft ebenfalls vorausgewählt ist.“'));
})();
