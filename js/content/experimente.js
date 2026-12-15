// All events, handouts and chat replies in these exercises are fictional.
RL.fieldwork={
  claims:[
    ['Skatepark','Wann können wir am Wochenende fahren?','Sportamt · Mitteilung vom Donnerstag','Am Samstag bleibt die große Rampe wegen Bauarbeiten gesperrt. Die kleine Rampe ist ab 14 Uhr offen. Über den Betrieb am Sonntag entscheiden wir am Freitag.',
      [['Samstag öffnet die kleine Rampe um 14 Uhr.',0,'Die Uhrzeit bezieht sich ausdrücklich auf die kleine Rampe.'],
       ['Die große Rampe ist dann auch wieder frei.',1,'Für die große Rampe steht dort „gesperrt“.'],
       ['Am Sonntag beginnt der Betrieb um 10 Uhr.',2,'Die Entscheidung steht noch aus. Eine genaue Uhrzeit fehlt.']]],
    ['Schulfest','Dürfen Gäste zum Open-Air-Kino kommen?','Kino-AG · Einladung','Pro Schulmitglied ist eine Begleitperson willkommen. Der Film startet bei Einbruch der Dunkelheit. Decken können am Eingang ausgeliehen werden.',
      [['Der Film startet um 21 Uhr.',2,'Es steht nur „bei Einbruch der Dunkelheit“ in der Einladung.'],
       ['Du kannst eine Person mitbringen.',0,'Für jedes Schulmitglied ist ein Gast erlaubt.'],
       ['Alle müssen ihre eigene Decke mitbringen.',1,'Die AG bietet ausdrücklich Decken zum Ausleihen an.']]],
    ['Schülerzeitung','Wie viele kommen mit dem Rad?','Umfrage · Jahrgang 9','Von 100 Jugendlichen im Jahrgang haben 40 geantwortet. Davon kommen 30 meistens mit dem Rad. Wir haben die Gründe für die Wahl des Verkehrsmittels nicht erfragt.',
      [['75 Prozent des ganzen Jahrgangs haben in der Umfrage fürs Rad gestimmt.',1,'30 von 100 haben das angegeben. Die anderen 60 ohne Antwort kennen wir nicht.'],
       ['Der wichtigste Grund ist der neue Radweg.',2,'Über Gründe liegen gar keine Angaben vor.'],
       ['Drei Viertel der Befragten mit Antwort fahren meistens Rad.',0,'30 geteilt durch 40 ergibt 0,75. Achte immer darauf, wer mitgezählt wurde.']]]
  ],
  voices:[
    ['Gruppenchat · Fußball',"Hey, hier ist Ben. Wegen der Bauarbeiten fällt das Training heute aus. Sag bitte den anderen Bescheid.",[
      ['Ben unter seiner gespeicherten Nummer anrufen','Ben meldet sich. „Ich habe nichts geschickt. Die Baustelle ist am Nebenplatz. Wir spielen wie geplant.“',true],
      ['Die Aufnahme langsamer abspielen','Du hörst ein Knacken zwischen zwei Wörtern. Das passiert auch bei schlecht übertragenem Ton.',false],
      ['Im selben Chat nachfragen','Das unbekannte Konto antwortet „Ja, ganz sicher“. Das ist dieselbe Quelle.',false]],1,'Ben widerspricht der Meldung. Ob jemand seine Stimme nachgemacht oder einen alten Ausschnitt benutzt hat, bleibt offen.'],
    ['Weitergeleitet · Schulband',"Kurze Info vom Orga-Team. Das Konzert findet jetzt in der Aula statt. Der Eintritt bleibt frei.",[
      ['Die Anzahl der Weiterleitungen prüfen','Die Datei wurde 38-mal geteilt. Alle Kopien gehen auf dieselbe Datei zurück.',false],
      ['Den aktuellen Schulkalender öffnen','Die Schule bestätigt die Änderung für das heutige Konzert. „Aula, Eintritt frei.“',true],
      ['Mit einer alten Aufnahme vergleichen','Du erkennst eine ähnliche Aussprache. Auch ein Stimmenklon kann sehr ähnlich klingen.',false]],0,'Ort und Eintritt stehen im aktuellen Kalender. Teile am besten den Kalendereintrag. Wer die Aufnahme erstellt hat, weißt du weiterhin nicht.'],
    ['Projektgruppe · Audioworkshop',"Wir treffen uns morgen am Südeingang. Bringt bitte eure eigenen Kopfhörer mit.",[
      ['Auf Hintergrundgeräusche achten','Ein Bus fährt vorbei. Das sagt dir nichts über den Tag der Aufnahme.',false],
      ['Den Zeitstempel im Gruppenchat lesen','Die Nachricht wurde heute weitergeleitet. Sie könnte schon früher aufgenommen worden sein.',false],
      ['Den Projektplan im Kursordner öffnen','Dort steht „Treffpunkt folgt nach Absprache“. Die Lehrkraft hat die Anfrage noch nicht beantwortet.',true]],2,'„Morgen“ hat ohne Aufnahmedatum keinen festen Bezug. Warte auf die aktuelle Bestätigung und sag der Gruppe, was noch offen ist.']
  ],
  coaching:[
    ['Mathe','Ein Hoodie kostet nach 20 % Rabatt noch 48 €. Wie hoch war der alte Preis?',
      ['Wie viel Prozent des alten Preises sind noch übrig?','Ein Ticket kostet nach 10 % Rabatt noch 9 €. Die 9 € sind 90 %. Für den vollen Preis teilst du durch 0,9.','Jemand rechnet 48 × 1,20. Der Rabatt bezog sich aber auf den höheren alten Preis. Wovon musst du ausgehen?'],
      [['57,60 €','Du hast 20 % von 48 € addiert. Die 48 € entsprechen aber nur 80 % des alten Preises.'],['60 €','Genau. 48 € geteilt durch 0,8 ergibt 60 €. Die Probe ergibt 60 € minus 12 €.'],['38,40 €','Damit ziehst du vom reduzierten Preis noch einmal 20 % ab. Gesucht ist ein höherer Preis.']],1],
    ['Biologie','Zwei gleich große Pflanzen bekommen gleich viel Wasser. Eine steht am Fenster, die andere im dunklen Schrank. Was muss für einen fairen Lichtversuch noch geprüft werden?',
      ['Welche anderen Unterschiede könnten das Wachstum beeinflussen?','Beim Vergleich zweier Handys testest du beide mit derselben Helligkeit. Sonst kann auch das Display den Akku schneller leeren.','„Wenn ich nur gleich viel gieße, ist der Vergleich fair.“ Was passiert, wenn der Schrank deutlich wärmer ist?'],
      [['Ob beide am Ende gleich groß sind','Das ist eine mögliche Beobachtung am Ende. Die Bedingungen musst du vorher vergleichen.'],['Ob beide denselben Namen haben','Der Name hat keinen Einfluss auf das Wachstum. Überlege, was der Standort verändert.'],['Ob Temperatur, Erde und Pflanzenart vergleichbar sind','Genau. Wenn sich auch die Temperatur unterscheidet, lässt sich die Wirkung des Lichts schwerer erkennen.']],2],
    ['Englisch','Du warst gestern im Kino. Welche Frage passt zu „Yesterday“?',
      ['Welches Wort trägt in der Frage schon die Vergangenheit?','Aus „She played tennis“ wird „Did she play tennis?“ Schau, was mit „played“ passiert.','In „Did you watched a film?“ ist die Vergangenheit doppelt markiert. Wie lautet die Grundform von „watched“?'],
      [['Did you go to the cinema?','Richtig. „Did“ steht in der Vergangenheit. Danach folgt die Grundform „go“.'],['Did you went to the cinema?','„Did“ übernimmt die Zeitform schon. „Went“ steht ebenfalls in der Vergangenheit.'],['Do you go to the cinema?','„Do“ passt zu einer Frage nach einer Gewohnheit. Hier geht es um gestern.']],0]
  ],
  // [title, category, artwork, watch score, interest score, discovery score]
  clips:[
    ['Kickflip in Zeitlupe','Sport','skate',98,48,8],
    ['Training am Meer','Sport','rad0',89,60,13],
    ['Reise im Nachtzug','Reisen','zug1',70,82,21],
    ['Gitarre und Bass','Musik','musik',53,98,15],
    ['Licht über dem Meer','Reisen','turm1',42,30,94],
    ['Die Erde vom Mond aus','Wissen','erde',47,40,89]
  ]
};
