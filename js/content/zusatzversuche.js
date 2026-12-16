// All examples and figures below are fictional. No live feed or external AI service.
RL.extraInfo={
  bildstudio:['Bild erzeugen','Foto retuschieren','Entferne den roten Aufkleber. Das blaue Logo muss vollständig erhalten bleiben. Tippe auf das Foto oder nutze die Regler.','Woher kommt der fehlende Hintergrund?',[
    'Der Kreis ist eine Maske. Er legt fest, wo eine Änderung erlaubt ist. Hier liegt unter dem Aufkleber ein unbeschädigtes Foto. Die Simulation holt genau diesen Ausschnitt zurück.',
    'Bei einem echten Foto fehlt dieser Ausschnitt oft. Beim Inpainting schätzt ein Modell aus der Umgebung, was dort passen könnte. Eine glaubwürdige Reparatur beweist deshalb nicht, dass die Stelle vorher so aussah.']],
  musikstudio:['Track mischen','Beat programmieren','Baue mit drei Spuren einen Loop. Jeder Durchlauf hat acht Felder. Höre die Vorlage und ergänze die fehlenden Schläge.','Wie wird aus Kästchen ein Rhythmus?',[
    'Jede Spalte steht für eine Achtelnote. Zwei Spalten ergeben einen Grundschlag. Bei 120 Schlägen pro Minute passen vier Spalten in eine Sekunde.',
    'Das Muster spielt immer wieder von vorn. So eine Schleife heißt Loop. Bei gleichem Tempo kann ein einziger vorgezogener Schlag die Wirkung verändern. Hier hörst du direkt, welches Feld zu welchem Klang gehört.']],
  wortspiel:['Wörter tippen','Zufall steuern','Wie oft gewinnt das seltenste Wort? Verändere die Temperatur und vergleiche die errechneten Chancen mit einer Stichprobe.','Ein Wort mit kleiner Chance kann trotzdem fallen',[
    'Die Temperatur bestimmt, wie stark die größten Werte bevorzugt werden. Bei niedriger Temperatur dominiert oft ein Wort. Höhere Werte bringen die Chancen näher zusammen.',
    'Das Ziehen aus diesen Chancen nennt man Sampling. Eine kleine Stichprobe kann deutlich von den berechneten Werten abweichen. Das Modell weiß dadurch immer noch nicht, ob die Aussage stimmt.']],
  feed:['Likes verteilen','Zwei Feeds vergleichen','Stell dir zwei Apps vor. Beide sehen dieselben Klicks. Eine zeigt dir vor allem Bekanntes, die andere reserviert Plätze für verschiedene Themen.','Warum kann sich die Auswahl selbst verstärken?',[
    'Was oben steht, wird eher gesehen. Wer darauf klickt, liefert ein neues Signal für die nächste Auswahl. Diese Rückkopplung kann eine Vorliebe stärker erscheinen lassen, als sie ist.',
    'In beiden Reihen gibt jeder Klick dem gewählten Thema einen Punkt. Die erste Reihe verteilt alle Plätze nach Punkten. Die zweite reserviert für jedes Thema einen Platz und verteilt nur den Rest nach Punkten.']],
  quellencheck:['Chat prüfen','Quellen verbinden','Viele Beiträge sehen nach vielen Belegen aus. Finde zwei voneinander unabhängige Quellen, die dieselbe konkrete Aussage stützen.','Zählen zwei Links als zwei Belege?',[
    'Ein Artikel kann eine Pressemitteilung wörtlich übernehmen. Für die Behauptung gibt es dann nur einen Ursprung. Schau nach, wer etwas selbst gesehen, gemessen oder entschieden hat.',
    'Zwei unabhängige Hinweise erhöhen die Sicherheit. Sie können trotzdem irren. Prüfe deshalb, ob beide genau denselben Ort, denselben Zeitpunkt und dieselbe Aussage betreffen.']],
  stimmen:['Nachricht prüfen','Ton und Kontext','Spiele dieselbe Nachricht schneller oder langsamer ab. Prüfe dann, was sich mit einer zusätzlichen Information über die Aufnahme klären lässt.','Warum der Klang allein wenig verrät',[
    'Bei einer einfachen Änderung der Abspielgeschwindigkeit ändert sich auch die Tonhöhe. Viele Player können das ausgleichen. Beide Varianten stammen hier aus derselben vorbereiteten, künstlich gesprochenen Datei.',
    'Eine auffällige Stimme kann also viele Ursachen haben. Selbst ein unveränderter Ausschnitt kann unter einem falschen Datum auftauchen. Prüfe den Ursprung und kontaktiere die Person über einen bereits bekannten Weg.']],
  lerncoach:['Hinweise nutzen','Lernauftrag bauen','Stelle dem Lernchat einen Auftrag zusammen. Die Antwort ändert sich mit deinen Bausteinen. Schaffst du es, selbst auf die Lösung zu kommen?','Woran erkennst du einen hilfreichen Lernauftrag?',[
    'Ein konkretes Beispiel zeigt, wo du hängen bleibst. Sag dazu, was du schon probiert hast, und bitte um genau einen nächsten Schritt. So kannst du eine falsche Annahme entdecken.',
    'Die Antworten hier sind vorbereitet. Teste die Methode anschließend ohne Hilfe an einer anderen Aufgabe. Erst damit merkst du, ob du den Weg selbst erklären kannst.']],
  ranking:['Signale gewichten','Rangliste kippen','Vergleiche Likes, Aufrufe und die Größe der Stichprobe. Finde für jeden Auftrag die passende Sortierregel.','Warum sind vier von fünf so verführerisch?',[
    'Vier Likes bei fünf Aufrufen ergeben 80 %. Bei nur einer weiteren Ansicht ohne Like sinkt der Wert schon auf 66,7 %. Große Stichproben reagieren auf einen einzelnen Klick weniger stark.',
    'Eine Mindestzahl an Aufrufen kann Zufallstreffer begrenzen. Sie hat einen Preis. Neue Videos hatten bisher wenig Gelegenheit, diese Grenze zu erreichen.']]
};
RL.evidence=[
  ['Sporthalle','Am Samstag ist der barrierefreie Seiteneingang der Halle West geöffnet.',[
    ['Vereinsblog','„Laut Hallenaushang ist der barrierefreie Seiteneingang der Halle West am Samstag offen.“','halle','Der Blog zitiert den Aushang. Beide haben denselben Ursprung.'],
    ['Aushang der Halle West','„Samstag ist der barrierefreie Seiteneingang von 9 bis 18 Uhr geöffnet.“','halle','Die Halle nennt Eingang und Tag.'],
    ['Bericht vom Ort','Die Schülerzeitung hat den Seiteneingang der Halle West am Samstag mit einem Rollstuhl getestet und ist hineingekommen.','test','Ein eigener Test ist eine unabhängige Beobachtung.'],
    ['Stadtplan','Ein Rollstuhlsymbol kennzeichnet den Haupteingang der Halle Ost.','','Der Plan zeigt eine andere Halle und einen anderen Eingang.']
  ],'Ein eigener Test und eine Ankündigung stützen die Aussage auf unterschiedlichen Wegen.'],
  ['Gebrauchtes Tablet','Das angebotene Gerät hat 128 GB Gesamtspeicher.',[
    ['Anzeige','„128 GB“ steht im Angebot. Der Verkäufer hat die Zahl direkt von der Verpackung abgeschrieben.','box','Die Anzeige verwendet die Angabe der Verpackung.'],
    ['Foto des Kartons','Das Etikett nennt 128 GB. Die Gerätenummer auf dem Karton stimmt mit dem Tablet überein.','box','Der Karton passt zum Gerät.'],
    ['Foto der Galerie','Die Galerie belegt 18 GB.','','Ein belegter Teil verrät nicht die gesamte Kapazität.'],
    ['Eigener Test vor Ort','Du liest in den Systemeinstellungen des angebotenen Tablets „Gesamtkapazität 128 GB“.','device','Du hast die Angabe am Gerät selbst geprüft.']
  ],'Geräteanzeige und passende Verpackung sind aussagekräftiger als zwei Kopien der Anzeige.'],
  ['Lautstärke im Proberaum','In der ersten Pause wurden im Raum B über 70 Dezibel gemessen.',[
    ['Messgruppe A','Das eigene Messgerät zeigt in der ersten Pause in Raum B einen Spitzenwert von 74 dB.','a','Die Gruppe hat selbst gemessen.'],
    ['Pausenradio','„74 dB“, meldet das Radio und nennt Messgruppe A als Quelle.','a','Das Radio berichtet über Messung A.'],
    ['Hausmeisterei','Ein zweites Messgerät protokolliert in derselben Pause in Raum B einen Spitzenwert von 72 dB.','b','Das zweite Gerät liefert eine getrennte Messung.'],
    ['Musik-AG','Im Raum B wurden am Nachmittag 81 dB aufgezeichnet.','','Der Raum stimmt, der Zeitpunkt nicht.']
  ],'Für „über 70“ reichen beide Messungen. Für „genau 74“ wären sie keine doppelte Bestätigung.']
];
RL.voiceCases=[
  ['Absage für heute','Die Datei wurde am Montag aufgenommen und am Donnerstag erneut geteilt. Heute ist Donnerstag.',['Für Donnerstag ist das Training sicher abgesagt.','Die Aufnahme spricht vom Montag. Für heute fehlt eine neue Bestätigung.','Eine langsamere Stimme beweist, dass Ben selbst spricht.'],1,'„Heute“ bezieht sich auf den Tag der Aufnahme. Das Weiterleiten setzt dieses Datum nicht neu.'],
  ['Konzert der Schulband','Im offiziellen Plan für das heutige Konzert steht „Aula, Eintritt frei“. Die Nachricht trägt keinen überprüfbaren Absender.',['Der Plan stützt Ort und Preis. Der Sprecher bleibt unbekannt.','Weil der Ort stimmt, ist es die echte Stimme der Schulleitung.','Bei einem höheren Stimmklang ist der Plan widerlegt.'],0,'Der Plan belegt die Aussage. Die Identität der Person am Mikrofon ist eine andere Frage.'],
  ['Kopfhörer mitbringen','Im aktuellen Projektplan steht „Eigene Kopfhörer mitbringen“. Der Eingang wird erst vor Ort bekannt gegeben.',['Der Südeingang ist bestätigt.','Die ganze Nachricht ist falsch.','Die Kopfhörer sind bestätigt. Der Eingang ist noch offen.'],2,'Mehrteilige Nachrichten können gleichzeitig belegte und ungeklärte Angaben enthalten.']
];
RL.coachTasks=[
  ['Prozentrechnung','Ein Pulli kostet nach 20 % Rabatt noch 48 €. Wie hoch war der ursprüngliche Preis?',
    ['Ich habe zu 48 € einfach 20 % addiert.','Ich habe noch keine Idee.'],
    ['Welchem Anteil des alten Preises entsprechen die 48 €?','Stell dir den alten Preis als 100 gleich große Kästchen vor. Wie viele sind nach dem Rabatt übrig?'],
    '48 € sind 80 % des ursprünglichen Preises. Teile durch 0,8. Das ergibt 60 €.',
    'Ein anderer Pulli kostet nach 25 % Rabatt 45 €. Wie hoch war der ursprüngliche Preis?',['56,3 €','60 €','65 €'],1,'45 € sind 75 % des Ausgangspreises. 45 geteilt durch 0,75 ergibt 60 €.'],
  ['Quellen lesen','In einer Klasse mit 30 Personen stimmen 12 von 15 Teilnehmenden für längere Pausen. Gilt die Zustimmung von 80 % für die ganze Klasse?',
    ['Ich habe 12 durch 15 geteilt und „ganze Klasse“ geschrieben.','Ich habe noch keine Idee.'],
    ['Wer genau steckt in deiner Zahl 15?','Zeichne zwei Kreise. In welchem liegen die 15 Personen, die geantwortet haben?'],
    'Die 80 % beziehen sich nur auf die 15 Teilnehmenden. Die Meinung der anderen 15 ist unbekannt.',
    'Von 50 Personen antworten 20. Davon sagen 16 Ja. Welche Aussage passt?',['80 % der 50 sagen Ja.','Alle anderen sagen Nein.','80 % der Antworten sind Ja.'],2,'16 geteilt durch 20 ergibt 80 %. Über die 30 fehlenden Antworten weißt du nichts.'],
  ['Bildvergleich','Ein Versuch ändert Stil und Startzahl zugleich. Kannst du erkennen, was die Bildwirkung verändert hat?',
    ['Ich habe nur auf das neue Licht geachtet.','Ich habe noch keine Idee.'],
    ['Welche Einstellungen müssen gleich bleiben, wenn du nur den Stil prüfen willst?','Mach eine Liste mit allen Einstellungen beider Bilder. Wie viele Zeilen unterscheiden sich?'],
    'Nein. Halte die Startzahl und die übrigen Einstellungen gleich und ändere nur den Stil.',
    'Du willst jetzt den Einfluss des Ausschnitts prüfen. Welches Paar wählst du?',['Gleiches Bild, zwei Ausschnitte','Neue Startzahl und neuer Ausschnitt','Neuer Stil und neues Licht'],0,'Beim selben Ausgangsbild kann der Ausschnitt allein verändert werden.']
];
RL.rankData=[
  ['Skatepark','skate',1200,180],['Sternenhimmel','erde',5,4],['Beat-Tutorial','musik',200,70],['Bergfahrt','bahn1',800,160],['Radreise','rad0',40,24]
];
