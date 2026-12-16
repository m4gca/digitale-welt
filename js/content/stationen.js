(() => {
  // Each experiment has a small model in components/stationen-*.js.
  RL.stations = {
    ki:['Post für den Spamfilter','Wie viel Spam fängst du ab, ohne eine Bewerbung zu verlieren?','Schwellenwert','Grenze, ab der ein Wert eine Entscheidung auslöst. Die Grenze kann sich ändern, obwohl das Modell gleich bleibt.','threshold'],
    'ki-nutzen':['Was passt in den Chat?','Füttere einen Lernchat mit den richtigen Ausschnitten aus einem langen Verlauf.','Kontextfenster','Der begrenzte Platz, den ein Sprachmodell für Eingabe und Ausgabe hat. Was fehlt, kann es nicht direkt nachlesen.','context'],
    bilder:['Eine Landschaft aus Zahlen','Finde den gleichen Bergsee wieder und gestalte ein Nachtplakat daraus.','Zufallsgenerator','Ein Rechenverfahren erzeugt aus einer Startzahl eine Folge scheinbar zufälliger Zahlen.','seed'],
    bearbeiten:['Ein Rucksack, zwei Blautöne','Ändere den Stoff, ohne die Flasche oder den Aufnäher mitzufärben.','Farbauswahl','Sucht ähnliche Farbtöne im Bild. Gleichfarbige Dinge an anderen Orten können in derselben Auswahl landen.','edit'],
    ton:['Der Beat von nebenan','Spiele einen Takt ein und finde heraus, was ein einfacher Musikgenerator daraus macht.','Übergang','Beim Erzeugen einer Tonfolge kann das letzte Ereignis die Auswahl des nächsten beeinflussen.','sequencer'],
    fakten:['Die Antwort mit Fußnote','Finde in einem kleinen Sucharchiv heraus, wo eine KI-Antwort vom Beleg abweicht.','Quellenabruf','Ein Programm sucht passende Textstellen und gibt sie einem Sprachmodell als Kontext. Auch dann kann eine falsche Aussage entstehen.','hall'],
    online:['Was belohnt der Shop?','Lass eine Software zwischen drei Kassen wählen. Was passiert, wenn jeder Klick zählt?','Zielgröße','Die Zahl, die bei einer Optimierung besser werden soll. Sie bestimmt mit, welche Variante gewinnt.','abtest'],
    technik:['Ein Sensor hat Schluckauf','Entferne Lichtblitze aus einer Messreihe, ohne echte Signale zu verlieren.','Median','Der mittlere Wert einer sortierten Liste mit ungerader Länge. Ein einzelner Ausreißer kann ihn oft kaum verschieben.','median'],
    arbeit:['Die Maschine liest mit','Repariere einen Scan, bevor die falsche Stückzahl im Lager landet.','Texterkennung','Software übersetzt Bildpunkte in Schriftzeichen. Der englische Fachbegriff Optical Character Recognition wird mit OCR abgekürzt.','ocr'],
    auftraege:['Spätschicht im Studio','Finde fünf Geräte im Bild und löse die technischen Probleme vor der Eröffnung.','Fehlerdiagnose','Bei einer Störung prüfst du einzelne Teile des Ablaufs. Ändere pro Test nur eine Sache und vergleiche das Ergebnis.','ifr']
  };
  RL.glossary.push(...Object.values(RL.stations).map(x=>x.slice(2,4)));
  RL.sources.push(...[
    ['threshold','Google · Wie eine Grenze die Treffer und Fehler eines Modells verändert','https://developers.google.com/machine-learning/crash-course/classification/thresholding'],
    ['context','Google · Wie Transformer Text im Zusammenhang verarbeiten','https://developers.google.com/machine-learning/crash-course/llm/transformers'],
    ['abtest','Microsoft Research · Kontrollierte Experimente im Netz','https://www.microsoft.com/en-us/research/group/experimentation-platform-exp/'],
    ['median','OpenCV · Mittelwert und Median zur Rauschminderung','https://docs.opencv.org/4.x/d4/d13/tutorial_py_filtering.html'],
    ['ocr','NIST · EMNIST, ein Datensatz mit handgeschriebenen Zeichen','https://www.nist.gov/itl/products-and-services/emnist-dataset'],
    ['bildlogik','Berliner Landeszentrale für politische Bildung · KI-Bilder kritisch betrachten','https://www.berlin.de/politische-bildung/bildungspraxis/medienbildung/kuenstliche-intelligenz/artikel.1382040.php']
  ].map(([id,title,url])=>({id,title,url})));
  const titles={
    fakten:['KI-Aussagen prüfen','Deckt die Quelle wirklich die KI-Antwort?'],
    online:['Algorithmen im Alltag','Wie lenkt Software deine Entscheidungen?'],
    arbeit:['Digitale Arbeitswelt','Was kann Software im Betrieb übernehmen?'],
    auftraege:['Praxisfälle mit KI und Technik','Ist euer digitales Projekt bereit?']
  };
  for (const t of RL.topics) if(titles[t.id]) [t.label,t.title]=titles[t.id];
})();
