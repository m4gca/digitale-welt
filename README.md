# Digitale Welt

**Eine interaktive Lernwebsite über KI, Medien, Technik und digitale Arbeit.** Für Jugendliche ab 13 Jahren, im Unterricht oder zum selbstständigen Ausprobieren.

Eine Katze rollt auf einem Skateboard durch die Halfpipe. Das Fell wirft einen Schatten, die Pfoten liegen auf dem Brett. Reicht das, um zu entscheiden, wie das Bild entstanden ist?

![Die Startseite mit dem Quiz „Echt oder KI?“ und dem Einstieg in die Experimente](assets/readme/startseite.jpg)

## Fünf Quizrunden und acht Experimente

![Acht Experimente mit Bild, Musik, Sprache, Schule und Empfehlungen](assets/readme/experimente.jpg)

Im Quiz **Echt oder KI?** wechseln sich Bilder, Texte und eine Tonaufnahme ab. Nach jedem Tipp zeigt die Auflösung, woher das Beispiel stammt und welchen Hinweis man überprüfen kann.

| Experiment | Was sich ausprobieren lässt |
| --- | --- |
| **Bildstudio** | Mit sechs Vorlagen oder frei starten. 96 Varianten entstehen aus Motiv, Stil, Licht und Ausschnitt. Zwei eigene Fassungen lassen sich direkt am Regler vergleichen. |
| **Musikstudio** | Lo-Fi, House oder Breakbeat auswählen und 27 Arrangements ausprobieren. Lautstärke und Stummschaltung sind für jede Spur getrennt regelbar. |
| **Wortvorhersage** | In vier Sätzen das nächste Wort tippen. Balken zeigen, wie sich die Verteilung mit dem Satzanfang ändert. |
| **Dein Feed** | Drei Interessen mit einem Herz markieren und beobachten, welche Beiträge verschwinden. Eine zweite Sortierung bringt die Vielfalt zurück. |
| **Faktencheck** | In drei Chatantworten zwischen belegten, widerlegten und offenen Aussagen unterscheiden. |
| **Stimmencheck** | Drei Sprachnachrichten anhören und mithilfe einer zweiten Quelle nachprüfen. |
| **Lerncoach** | In Mathe, Biologie und Englisch zwischen Gegenfrage, Beispiel und Fehleranalyse wählen und die Aufgabe selbst lösen. |
| **Video-Ranking** | Sechs Clips nach Sehzeit, Interessen und neuen Themen sortieren. Drei Aufträge zeigen, wie sich die Rangfolge verändert. |

| Welchen Unterschied macht der Bildstil? | Wie klingt der Mix mit leiserer Melodie? |
| --- | --- |
| ![Ein Schieberegler vergleicht einen Zug im Fotostil und als Siebdruck](assets/readme/bildvergleich.jpg) | ![Mischpult mit drei getrennten Tonspuren und laufender Wiedergabe](assets/readme/mischpult.jpg) |

## Zehn Themen

| Bereich | Kapitel |
| --- | --- |
| KI im Alltag | KI verstehen · KI praktisch nutzen |
| Bild und Ton | Bilder machen · Bilder bearbeiten · Musik machen |
| Medien und Entscheidungen | Aussagen prüfen · Online entscheiden |
| Technik und Arbeit | Technik und Robotik · Digitalisierung und Beruf · Praxisfälle |

Jedes Kapitel beginnt mit einer Entscheidung. Die **47 Hauptaufgaben** starten jeweils mit einer eigenen Mini-Übung. Zu den neun Formaten gehören Bildvergleiche, Fehler an einem Aushang, hörbare Beats, Karten zum Sortieren und ein kleiner Roboterparcours. Auf die Beispiele folgen Aufgaben mit eigenen Auswertungen, **94 Vertiefungsübungen** und **47 Gegenproben**. Im letzten Schritt ändert sich jeweils eine Bedingung. Hält die erste Entscheidung noch?

![Karten mit Beispielen aus einer Musik-App zum Sortieren](assets/readme/zuordnungen.jpg)

Die **zehn längeren Praxisfälle** enthalten Aufträge, Material und eine begründete Lösung. Drei davon arbeiten mit diesen KI-erzeugten Lehrbildern.

| Qualitätsprüfung | Gestaltung | Robotik |
| --- | --- | --- |
| ![Glatte und eingedrückte Dose](assets/werkstatt/dosen-pruefung.jpg) | ![Fahrrad neben einer freien Wandfläche](assets/werkstatt/fahrrad-aushang.jpg) | ![Lernroboter vor einem Hindernis](assets/werkstatt/robotermodell.jpg) |
| Welche Fehler fallen bei weniger Licht auf? | Welcher Ausschnitt funktioniert auch im Hochformat? | Was hat der Sensor gemessen und wie reagiert die Steuerung? |

## Was im Browser bleibt

Die Fortschrittsleiste zählt **56 Einheiten**. Das Quiz und die acht Experimente zählen automatisch. Die 47 Aufgaben lassen sich im letzten Schritt als abgeschlossen markieren. Für das Quiz, die Experimente und jedes vollständige Kapitel gibt es insgesamt **19 Abzeichen**.

Der Werkzeugkasten sammelt ausgewählte Prüfschritte und bietet sie als Textdatei an. Das durchsuchbare Glossar verbindet Begriffe wie *Seed* und *Inpainting* mit einem konkreten Versuch. Ergänzend gibt es [Lesematerial zu KI-Halluzinationen und Dark Patterns](assets/material/grundlagen.pdf).

Fortschritt und Werkzeugkasten liegen im lokalen Speicher des jeweiligen Browsers. Es gibt keine Benutzerkonten, keine Analyse-Dienste und keine KI-API. Eingaben bleiben beim Wechsel zwischen den Schritten einer geöffneten Aufgabe erhalten. Die Website speichert keine Antworten auf einem Server.

## Wie die Simulationen funktionieren

- Das Bildstudio kombiniert 16 vorbereitete Bilder von vier Motiven mit Ausschnitten, Pixelrastern und Farbeffekten. Eine Canvas-Animation macht den Weg vom Rauschen zu sichtbaren Details anschaulich. Weitere Übungen zeigen Startzahlen, Masken und die Wirkung unterschiedlicher Bearbeitungsverfahren.
- Das Musikstudio setzt 27 Arrangements aus 63 eigens erzeugten Tonspuren zusammen. Web Audio synchronisiert die Spuren, steuert die Lautstärke und liefert die Daten für den Equalizer. Das [Python-Skript für die Musik](tools/musik.py) enthält die Komposition und Klangsynthese mit NumPy und FFmpeg.
- Die Wortvorhersage nutzt je 20 beispielhafte Fortsetzungen. Die Feed-Simulation sortiert sechs Beiträge nach einer nachvollziehbaren Regel. Beide Beispiele vereinfachen die Arbeitsweise großer Modelle und Plattformen.

Die modulare Fassung läuft als statische Website auf GitHub Pages. Kapitel und Aufgaben liegen in [js/content](js/content), die interaktiven Werkzeuge in [js/components](js/components) und die Gestaltung in [css](css). Der [Einzeldatei-Export](tests/export-standalone.py) bündelt Inhalte, Medien und Schriften zum Offline-Lernen. Die [Browsertests](tests/browser.cjs) prüfen 72 Ansichten in acht Bildschirmformaten. Der [zusätzliche Test](tests/ausbau.cjs) löst alle neuen Einstiege und prüft jede Bild- und Musikkombination.

## Medien und fachliche Grundlagen

Das Weltraumfoto *Earthrise* stammt von William Anders, [NASA, Apollo 8](https://www.nasa.gov/mission/apollo-8/). Die hörbar gemachten Messdaten stammen von [NASA und der University of Iowa](https://www.nasa.gov/missions/mms/nasa-listens-in-as-electrons-whistle-while-they-work/). Der Gedichtauszug steht in Christian Morgensterns [Die drei Spatzen](https://de.wikisource.org/wiki/Die_drei_Spatzen).

Die Skateboard-Szene, die acht Illustrationen, die Bildstudio-Varianten und die drei Lehrbilder der Praxisfälle sind KI-generiert. Die drei Sprachnachrichten sind frei erfundene Übungsfälle. Sie wurden vorab lokal mit [Piper und dem deutschen Sprachdatensatz Thorsten](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD) vertont. Das Sprachmodell wird beim Besuch der Website nicht geladen. Zum Stimmencheck gibt es [Hinweise der Polizeilichen Kriminalprävention](https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/deepfake-betrug/).

Die Schrift DM Sans ist lokal eingebunden und steht unter der [SIL Open Font License](assets/font/OFL.txt).

Die [Fachquellen](js/content/sources.js) umfassen unter anderem Arbeiten zu [Diffusion](https://arxiv.org/abs/2006.11239) und [Musikgenerierung](https://arxiv.org/abs/2306.05284) sowie Erklärungen zu [Sprachmodellen](https://developers.google.com/machine-learning/crash-course/llm) und zur [Vielfalt in Empfehlungssystemen](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking).
