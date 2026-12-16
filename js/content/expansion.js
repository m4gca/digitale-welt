(() => {
  const task = (id, title, description, kind, component, sources, caseId) =>
    ({id, title, description, kind, component, sources, caseId});

  const basics = {
    id:'ki', label:'KI verstehen', title:'Wann steckt KI dahinter?',
    description:'Untersuche, was KI aus Eingaben ableitet, wie ein Modell aus Beispielen lernt und warum es sich irren kann.',
    start:'alltag', startLabel:'Beispiele untersuchen', entries:[
      task('alltag','Taschenrechner, Spamfilter oder Chatbot?','Ordne ein, wie die Systeme zu ihren Ergebnissen kommen.','Anwendungsbeispiele','sortCases',['oecd'],'systems'),
      task('lernen','Ein Modell an neuen Beispielen prüfen','Wechsle die Lerndaten und beobachte, welche Fehler bei neuen Bildern entstehen.','Simulation','trainModel',['training','bias']),
      task('fehlerquote','Wer wird vom Filter übersehen?','Untersuche, warum eine gute Gesamtquote Fehler in Teilgruppen verdecken kann.','Datenauswertung','errorRates',['bias']),
      task('entwicklung','Von frühen KI-Programmen bis zu Chatbots','Lies nach, wie sich die Aufgaben und Ansätze verändert haben.','Lesestück','aiHistory',['dartmouth','oecd','ldm'])
    ]
  };
  const using = {
    id:'ki-nutzen', label:'KI praktisch nutzen', title:'Wie hilft dir KI bei einer konkreten Aufgabe?',
    description:'Mach aus einer vagen Bitte einen brauchbaren Auftrag. Halte private Daten zurück und prüfe den Entwurf vor der Weitergabe.',
    start:'lernhilfe', startLabel:'Lernauftrag formulieren', entries:[
      task('lernhilfe','Mit KI für ein Gespräch üben','Baue einen Auftrag, der dir Fragen stellt und dir Zeit zum Antworten lässt.','Auftragsbaukasten','studyPrompt',['bsi']),
      task('daten','Was gehört in die Eingabe?','Mach aus einer fiktiven Praktikumsnotiz eine datensparsame Anfrage.','Text redigieren','redact',['bsi']),
      task('entwurf','Einen KI-Entwurf gegenlesen','Gleiche einen öffentlichen Aushang mit den freigegebenen Angaben ab.','Entwurf prüfen','draftReview',['blm','bsi']),
      task('einsatz','Wann hilft ein KI-Entwurf?','Entscheide, bei welchen Aufgaben du formulieren lassen, nachschlagen oder selbst entscheiden würdest.','Alltagsfälle','sortCases',['bsi','oecd'],'use')
    ]
  };
  const robotics = {
    id:'technik', label:'Technik und Robotik', title:'Was passiert zwischen Signal und Bewegung?',
    description:'Entdecke Technik im Alltag. Verfolge, was ein Sensor misst, was eine Steuerung daraus macht und wie ein Antrieb reagiert.',
    start:'bauteile', startLabel:'Bauteile zuordnen', entries:[
      task('bauteile','Was in einer automatischen Tür steckt','Verfolge das Signal vom Sensor bis zum Motor.','Bauteile zuordnen','sortCases',['ifr'],'parts'),
      task('roboter','Einen Transportroboter testen','Programmiere eine kurze Strecke und prüfe, was bei einer blockierten Route passiert.','Robotersimulation','robot',['ifr']),
      task('sensor','Die Ursache einer Störung finden','Vergleiche, was ein System meldet und was es tatsächlich tut.','Fehlersuche','sortCases',['ifr'],'faults'),
      task('system','Was braucht ein Roboter für seine Aufgabe?','Vergleiche Greifer, Gehäuse, Antrieb und Programm anhand eines Werkstattauftrags.','Planung','robotDesign',['ifr','berufenet'])
    ]
  };
  const work = {
    id:'arbeit', label:'Digitalisierung und Beruf', title:'Was ändert sich, wenn ein Arbeitsablauf digital wird?',
    description:'Vergleiche einen Scan mit nutzbaren Daten. Erkunde technische Berufe und entscheide, welche Aufgaben ein Programm sinnvoll unterstützt.',
    start:'bestellungen', startLabel:'Bestellungen vergleichen', entries:[
      task('bestellungen','Vom Papierzettel zur gemeinsamen Liste','Verfolge eine Bestellung in drei verschiedenen Abläufen.','Ablaufsimulation','digitalFlow',['iab']),
      task('rechte','Eine Datei mit den richtigen Leuten teilen','Vergib für ein Projekt Lese- und Bearbeitungsrechte.','Freigabe üben','permissions',['bsi']),
      task('berufe','Technische Berufe im Vergleich','Finde heraus, wer eine Anlage instand hält, wer sie programmiert und wer digitale Abläufe organisiert.','Berufswahl','jobCompare',['mechatronik','automation','bibb','iab']),
      task('aufgaben','Welche Arbeit kann ein Programm übernehmen?','Teile Aufgaben aus Werkstatt und Büro zwischen Software und Menschen auf.','Aufgaben abwägen','sortCases',['iab','bsi'],'jobs')
    ]
  };

  RL.topics.unshift(basics, using);
  RL.topics.splice(RL.topics.findIndex(topic=>topic.id==='auftraege'),0,robotics,work);
  RL.glossary.push(
    ['Trainingsdaten','Beispiele, mit denen ein Modell lernt. Testdaten prüfen es anschließend an anderen Beispielen.'],
    ['Klassifikation','Ein System ordnet eine Eingabe einer Kategorie zu, etwa „Spam“ oder „kein Spam“.'],
    ['Verzerrung','Ein systematischer Unterschied, etwa wenn Fehler bei einer Gruppe häufiger auftreten als bei einer anderen.'],
    ['Sensor','Bauteil, das etwas in seiner Umgebung misst, etwa Abstand, Licht oder Temperatur.'],
    ['Steuerung','Verarbeitet Eingaben und erteilt einem Bauteil Befehle.'],
    ['Aktor','Bauteil, das aus einem Signal eine Handlung macht, etwa ein Motor, Ventil oder Lautsprecher.'],
    ['Digitalisierung','Daten digital erfassen oder Abläufe mit digitalen Werkzeugen verändern.'],
    ['Berechtigung','Legt fest, wer eine Datei ansehen, ändern oder weitergeben darf.']
  );

  RL.sources.push(
    {id:'oecd',title:'OECD: Was ist ein KI-System? (PDF, Englisch)',url:'https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/03/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_3c815e51/623da898-en.pdf'},
    {id:'dartmouth',title:'Dartmouth: Die Konferenz von 1956',url:'https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth'},
    {id:'training',title:'Google Machine Learning Crash Course: Trainings- und Testdaten',url:'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets'},
    {id:'bias',title:'Google Machine Learning Crash Course: Verzerrungen erkennen',url:'https://developers.google.com/machine-learning/crash-course/fairness/identifying-bias'},
    {id:'bsi',title:'BSI: Generative KI-Modelle – Chancen und Risiken',url:'https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/KI/Generative_KI-Modelle.pdf?__blob=publicationFile&v=7'},
    {id:'ifr',title:'International Federation of Robotics: Industrieroboter',url:'https://ifr.org/industrial-robots'},
    {id:'iab',title:'IAB: Wie sich Tätigkeiten durch Digitalisierung verändern',url:'https://doku.iab.de/kurzber/2024/kb2024-05.pdf'},
    {id:'berufenet',title:'Bundesagentur für Arbeit: Neue und geänderte Berufe',url:'https://web.arbeitsagentur.de/berufenet/geaenderte-berufe'},
    {id:'mechatronik',title:'BERUFENET: Mechatroniker/in',url:'https://web.arbeitsagentur.de/berufenet/beruf/2868'},
    {id:'automation',title:'BERUFENET: Elektroniker/in für Automatisierungstechnik',url:'https://web.arbeitsagentur.de/berufenet/beruf/15631'},
    {id:'bibb',title:'BIBB: Ausbildung im Digitalisierungsmanagement',url:'https://www.bibb.de/dienst/publikationen/de/16667'}
  );
})();
