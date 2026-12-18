(() => {
  const { get, buttons, status, saveButton, select } = RL.ui;
  const P = RL.practice;
  const prose = html => '<div class="prose">'+html+'</div>';
  const table = (caption, heads, rows) =>
    '<div class="table-wrap"><table><caption>'+caption+'</caption><thead><tr>'+
    heads.map(head=>'<th scope="col">'+head+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(([title,...cells])=>'<tr><th scope="row">'+title+'</th>'+cells.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+
    '</tbody></table></div>';
  const report = (text,correct) => {const node=get('activity-status'); RL.ui.mark(node,correct); node.textContent=text;};
  const dropdown = (id,label,answers) => '<div>'+select(id,label,answers)+'</div>';
  const indices = names => names.map((name,i)=>[String(i),name]);
  const defaultChoice = (id, value) => {
    const field = get(id);
    field.querySelector('option[value=""]').remove();
    field.value = value;
    return field;
  };
  const checkCards = {
    systems:{
      intro:'<p>Der Fahrkartenautomat addiert zwei Preise. Ein Mailfilter erkennt Spam. Wie unterscheidet sich beides von einem Chatbot, der dir eine Nachricht schreibt?</p>',
      choices:[['fixed','Feste Regel ausführen'],['pred','Einordnen oder vorhersagen'],['gen','Einen neuen Inhalt erzeugen']],
      rows:[
        ['Ein Taschenrechner berechnet die Summe','Nach der Eingabe „19 + 26“ führt er die festgelegte Rechenoperation aus.','fixed','Die Rechenoperation ist festgelegt. Sie wird für diese Rechnung nicht aus Beispielen gelernt.'],
        ['Ein Spamfilter sortiert eine neue Mail aus','Das Modell wurde mit bereits eingeordneten Mails trainiert.','pred','Es ordnet eine bisher unbekannte Mail anhand gelernter Merkmale ein.'],
        ['Ein Chatbot entwirft drei Überschriften','Du beschreibst das passende Publikum. Der Chatbot formuliert Vorschläge.','gen','Das System erzeugt neue Texte.'],
        ['Ein Kartenleser prüft die Gültigkeit','Eine vorgegebene Tabelle enthält die zulässigen Ticketkennungen.','fixed','Der Leser gleicht die Kennung mit einer festen Liste ab.'],
        ['Eine App schätzt Wartezeit','Sie nutzt frühere Messungen und die aktuelle Anzahl von Fahrzeugen.','pred','Die App schätzt eine spätere Größe. Auch eine plausible Schätzung kann falsch sein.'],
        ['Eine Haltestellen-App zeigt einen Hinweis','Sie übernimmt den Satz zu einer Baustelle unverändert aus dem freigegebenen Fahrplan.','fixed','Diese Funktion ruft eine vorgegebene Nachricht ab.'],
        ['Eine Haltestellen-App formuliert denselben Hinweis einfacher','Sie erzeugt aus der freigegebenen Meldung einen neuen, kürzeren Wortlaut.','gen','Die Sachangabe ist gleich geblieben. Die Formulierung ist neu.']
      ],
      after:'<h2>Zwei Systeme können gleich aussehen</h2><p>Eine App kann Wartezeiten mit einer festen Formel oder mit einem gelernten Modell schätzen. Am Bildschirm sieht beides ähnlich aus. Achte deshalb bei einem neuen Beispiel darauf, wie das Ergebnis zustande kommt und was das Werkzeug verspricht.</p>'
    },
    use:{
      intro:'<p>Ein Chatbot kann dir Vorschläge liefern, Alternativen anbieten und einen Text umformulieren. Bei Fristen, Vorgaben oder strittigen Entscheidungen brauchst du andere Mittel. Wähle jeweils den sinnvollsten ersten Schritt.</p>',
      choices:[['draft','Einen Entwurf erzeugen'],['source','Eine Originalquelle prüfen'],['talk','Direkt klären oder selbst entscheiden']],
      rows:[
        ['Zwei Alternativen für eine freundliche Mail','Die Fakten stehen bereits fest. Du möchtest einen weniger förmlichen Ton.','draft','Die KI kann umformulieren. Lies das Ergebnis gegen und prüfe, ob es noch nach dir klingt.'],
        ['Abgabe im Bewerbungsportal','Zwei Chats nennen verschiedene Fristen für dieselbe Stelle.','source','Öffne die Ausschreibung oder das offizielle Portal. Unsicherheit klärst du beim Betrieb.'],
        ['Eine private Auseinandersetzung','Es geht darum, was du einer anderen Person zusagen möchtest.','talk','Die Entscheidung hängt von deiner Lage und deinen Grenzen ab. Kläre offene Punkte mit der Person.'],
        ['Beispielaufgaben zum Wiederholen','Du hast fertige Lernnotizen und willst das Wissen ohne Unterlagen abrufen.','draft','Eine KI kann Übungsfragen vorschlagen. Vergleiche Lösungen mit deinen Unterlagen.'],
        ['Aktuelle Hausordnung der Werkstatt','In einer alten Mail und auf einem internen Aushang stehen verschiedene Angaben.','source','Lies die gültige Fassung oder frage die zuständige Person.'],
        ['Eine Reklamation als Ausnahme genehmigen','Die geltende Regel ist klar. Für eine Sonderzusage fehlt aber die Zustimmung des Teams.','talk','Die zuständige Person muss die Ausnahme prüfen und verantworten.'],
        ['Aus einer freigegebenen Anleitung ein Merkblatt machen','Die Schritte stehen fest. Der Text soll kürzer werden und alle Warnhinweise behalten.','draft','Ein Entwurf kann kürzen. Danach prüft ihr alle Arbeitsschritte und Warnhinweise gegen die Anleitung.']
      ],
      after:'<h2>Nutzen und Risiko hängen zusammen</h2><p>Bei einem korrigierbaren Formulierungsvorschlag lässt sich leicht prüfen, ob er passt. Bei verbindlichen Terminen oder persönlichen Informationen können Fehler oder unnötige Eingaben Folgen haben. Überlege vor dem Einsatz, wie du das Ergebnis überprüfen kannst.</p>'
    },
    parts:{
      intro:'<p>Die Tür öffnet sich, sobald du davorstehst. Wer erkennt dich, wer entscheidet und wer bewegt die Tür?</p>',
      choices:[['sensor','Sensor: etwas messen'],['logic','Steuerung: entscheiden'],['motor','Aktor: etwas ausführen']],
      rows:[
        ['Eine Person kommt näher','Der Abstand zur Tür wird erkannt.','sensor','Ein Sensor liefert Informationen aus der Umgebung.'],
        ['Die Tür prüft die Bedingungen','Bei einer Annäherung soll sie öffnen, wenn kein Fehler gemeldet ist.','logic','Die Steuerung verarbeitet Eingangssignale und entscheidet, welcher Befehl ausgegeben wird.'],
        ['Die Tür bewegt sich','Ein Elektromotor setzt den Befehl in Bewegung um.','motor','Der Motor ist hier der Aktor.'],
        ['Die Tür meldet ihre tatsächliche Position','Ein Schalter gibt zurück, ob die Tür ganz offen ist.','sensor','Das Rücksignal ist eine neue Eingabe für die Steuerung.'],
        ['Das Gebäude signalisiert eine Störung','Eine Warnleuchte geht an.','motor','Auch eine Leuchte kann als Aktor ein Signal nach außen ausgeben.'],
        ['In der Tür steht noch ein Gegenstand','Eine Lichtschranke meldet einen unterbrochenen Strahl.','sensor','Das Bauteil liefert eine Beobachtung zur Türöffnung.'],
        ['Die Tür stoppt beim Schließen','Aus dem Signal „Strahl unterbrochen“ folgt der Befehl, den Motor anzuhalten.','logic','Die Steuerung übersetzt die Messung in einen neuen Befehl.']
      ],
      after:'<h2>Technik ohne Computer</h2><p>Auch eine Fahrradkette, eine Zange oder eine Waage sind Technik. Sie lösen Aufgaben über Materialien, Hebel oder Bewegung. Digitale Technik kommt dazu, wenn Informationen in einem digitalen System gespeichert oder verarbeitet werden. Bei der automatischen Tür arbeiten Mechanik, Elektronik und Programm zusammen.</p>'
    },
    faults:{
      intro:'<p>In einer Werkstatt steht ein ungefährliches Modell eines Sortierbands. Manche Störungen betreffen das Signal, andere die Reaktion. Lies erst die Beobachtung und ordne eine mögliche Ursache zu.</p>',
      choices:[['input','Messung prüfen'],['logic','Regel in der Steuerung prüfen'],['motor','Mechanik oder Antrieb prüfen']],
      rows:[
        ['Das Band meldet „kein Gegenstand“, obwohl eine Schachtel davorliegt','Das Signal bleibt gleich, wenn du die Schachtel näher heranschiebst.','input','Bevor du die Regel änderst, prüfe, ob die Messung überhaupt ankommt und plausibel ist.'],
        ['Die Steuerung meldet „Stopp“, das Modellband bewegt sich weiter','Das Eingabesignal ist korrekt und die Regel erzeugt den Stopp-Befehl.','motor','Untersuche, ob und wie der Befehl am Antrieb umgesetzt wird.'],
        ['Eine korrekt erkannte rote Schachtel landet beim blauen Stapel','Im Protokoll wird „rot“ erkannt und „nach links zum blauen Stapel“ ausgegeben.','logic','Das Problem liegt im Beispiel in der Zuordnung von Farbe zu Ziel.'],
        ['Die Oberfläche zeigt „Antrieb läuft“, die Rollen bewegen sich nicht','Die Steuerung gibt den Befehl aus, eine Rückmeldung von der Mechanik gibt es noch nicht.','motor','Eine Anzeige für einen Befehl ist kein Beleg dafür, dass sich etwas tatsächlich bewegt.'],
        ['Ein leerer Arbeitsplatz wird als belegt gemeldet','Der Rohwert bleibt auch ohne Last unverändert hoch.','input','Zuerst den Rohwert und die Messstelle gegen eine bekannte leere Fläche prüfen.'],
        ['Das Modell sortiert ein korrekt erkanntes Einzelstück zweimal','Für dasselbe Eingangssignal erscheinen zwei Startbefehle im Protokoll.','logic','Die Befehle zeigen, dass der Ablauf die Eingabe mehrfach verarbeitet.']
      ],
      after:'<h2>Eine Vermutung nach der anderen prüfen</h2><p>Prüfe zuerst, welches Signal anliegt, dann den ausgegebenen Befehl und schließlich die sichtbare Reaktion. So kannst du erklären, an welcher Stelle der Ablauf abweicht. Bei echten Anlagen übernehmen Eingriffe die dafür zuständigen Fachkräfte.</p>'
    },
    jobs:{
      intro:'<p>Ein Betrieb will Arbeit abgeben. Wo reicht eine feste Regel, wo kann Software helfen und wer trifft die Entscheidung?</p>',
      choices:[['auto','Automatisch nach einer klaren Regel'],['assist','Mit einem Vorschlag unterstützen'],['human','Im Team entscheiden und verantworten']],
      rows:[
        ['Vollständig erfasste Artikelmengen zusammenzählen','Alle Bestellungen liegen in derselben Tabelle vor.','auto','Das Rechnen ist klar definiert. Bei fehlenden Einträgen muss jemand klären, was passiert ist.'],
        ['Eine Nachricht zu einer Lieferverzögerung vorbereiten','Der neue Termin steht fest. Für verschiedene Kunden werden verständliche Formulierungen gebraucht.','assist','Software kann Varianten formulieren. Das Team prüft Zusagen und Ton vor dem Versand.'],
        ['Einen strittigen Auftrag neu priorisieren','Zwei Kunden brauchen denselben Ersatz. Die Verträge enthalten Ausnahmen.','human','Die Abwägung braucht Kontext. Die verantwortliche Person begründet, wie sie mit den Ausnahmen umgeht.'],
        ['Eine Liste auf doppelte Artikelnummern prüfen','Jede Nummer darf in der Liste nur einmal vorkommen.','auto','Diese Kontrolle folgt einer festen Regel. Ob zwei Artikel zusammengelegt werden dürfen, ist eine andere Frage.'],
        ['Eine Lösung für eine wiederkehrende Störung vorschlagen','Messprotokolle geben Hinweise, ein eindeutiger Fehler wurde noch nicht gefunden.','assist','Eine Auswertung kann Muster zeigen. Eine Fachkraft prüft die Ursache und entscheidet über den Eingriff.'],
        ['Bestellungen ohne Menge markieren','Die Liste enthält dafür ein Pflichtfeld. Ein leeres Feld löst eine Meldung aus.','auto','Ob eine Zeile unvollständig ist, lässt sich per Regel erkennen. Welche Menge fehlt, muss jemand klären.'],
        ['Eine unklare Ersatzteillieferung trotz Warnung bestätigen','Die Nummer passt, die Bauform stimmt im Foto jedoch nicht mit der Zeichnung überein.','human','Ein Teammitglied muss die widersprüchlichen Hinweise klären, bevor es die Lieferung bestätigt.']
      ],
      after:'<h2>Berufe bestehen aus mehreren Tätigkeiten</h2><p>Ein Betrieb kann Mengen automatisch berechnen und trotzdem Personal für Reklamationen, Reparaturen und Planung benötigen. Wenn sich ein Beruf verändert, lohnt sich der Blick auf seine einzelnen Aufgaben. Frag im Praktikum, welche Entscheidungen heute anders vorbereitet werden und wer sie freigibt.</p>'
    }
  };

  P.sortCases = {
    render: ({caseId}) => {
      const current = checkCards[caseId];
      const cards = current.rows.map(([heading,description],i) =>
        '<section><h2>'+heading+'</h2><p>'+description+'</p>'+dropdown('case-'+i,'Passende Zuordnung',current.choices)+
        '<p class="feedback" id="case-result-'+i+'"></p></section>'
      ).join('');
      return prose(current.intro)+'<div class="review-list">'+cards+'</div>'+buttons([['case-check','Zuordnungen prüfen']])+status()+prose(current.after);
    },
    bind: ({caseId}) => {
      const current = checkCards[caseId];
      current.rows.forEach(([, ,answer,why],i)=>{
        const field=get('case-'+i),feedback=get('case-result-'+i);
        feedback.setAttribute('role','status');
        field.onchange=()=>{
          const ok=field.value===answer;
          RL.ui.mark(feedback,field.value ? ok : null);
          feedback.textContent=!field.value?'':(ok?'Passt. ':'Prüfe deine Wahl. ')+why;
          field.closest('section').classList.toggle('is-right',ok);
          if(ok)RL.celebrate(field);
          report('');
        };
      });
      get('case-check').onclick=()=>{
        let matched=0, wrong=0;
        current.rows.forEach(([, ,answer,why],i)=>{
          const value=get('case-'+i).value;
          if(value===answer) matched++;else if(value)wrong++;
          RL.ui.mark(get('case-result-'+i),value ? value===answer : null);
          get('case-result-'+i).textContent=value ? (value===answer?'Passt. ':'Vergleiche mit der Beobachtung. ')+why : 'Wähle zuerst eine Zuordnung.';
        });
        report(matched+' von '+current.rows.length+' Zuordnungen passen.',wrong?false:matched===current.rows.length||null);
      };
    }
  };

  const datasets = {
    narrow:[['Gelb','länglich','Banane'],['Gelb','länglich','Banane'],['Rot','rund','Apfel'],['Rot','rund','Apfel']],
    broad:[['Rot','rund','Apfel'],['Gelb','rund','Apfel'],['Grün','rund','Apfel'],['Gelb','länglich','Banane'],['Grün','länglich','Banane'],['Braun','länglich','Banane']]
  };
  const testFruit=[['Rot','rund','Apfel'],['Gelb','rund','Apfel'],['Grün','länglich','Banane'],['Gelb','länglich','Banane']];
  P.trainModel = {
    render: () => prose('<p>Eine Bilderkennung soll Äpfel und Bananen unterscheiden. Dafür bekommt sie bereits beschriftete Beispiele. Wir benutzen hier ein kleines Modell, das ein neues Beispiel mit den Lerndaten vergleicht. Das ähnlichste Beispiel entscheidet. Bei einem Gleichstand gewinnt das erste in der Liste.</p>')+
      '<div class="instrument"><div class="fields">'+dropdown('dataset','Beispiele zum Lernen',[['narrow','Wenige, ähnliche Beispiele'],['broad','Mehr Varianten je Form']])+dropdown('feature','Was das Modell vergleichen darf',[['color','Nur die Farbe'],['shape','Nur die Form'],['both','Farbe und Form']])+'</div><div class="nn-visual"><div id="training-space"></div><div id="training-cards"></div></div><div id="training-examples"></div>'+
      buttons([['train-test','An neuen Beispielen prüfen']])+'<div id="training-tests"></div>'+status()+'</div>'+
      prose('<h2>Testdaten bleiben getrennt</h2><p>Wenn die Prüfung nur dieselben Bilder abfragt, kann ein Modell darin gut abschneiden, obwohl es bei neuen Bildern Fehler macht. Alle Testbilder hier sind neu. Manche haben dieselben beschreibenden Merkmale wie Lernbilder. Ändere erst nur die Lerndaten, dann nur die erlaubten Merkmale. Bei welchem Testfall macht das einen Unterschied?</p><p>Große Bilderkennungssysteme verwenden auch gelernte Merkmale, etwa Muster im Bild. Die kleine Simulation macht sichtbar, wie Daten und Auswahl der Merkmale das Ergebnis verändern.</p>'),
    bind: () => {
      defaultChoice('dataset','narrow');defaultChoice('feature','both');
      function showExamples() {
        const training = datasets[get('dataset').value], feature = get('feature').value;
        get('training-space').innerHTML = RL.visuals.featureSpaceSVG(training, testFruit, feature, false);
        get('training-cards').innerHTML = RL.visuals.fruitCardsHTML(training, 'L');
        get('training-examples').innerHTML=table('Beschriftete Lernbeispiele',['Bild','Farbe','Form','Bekannte Kategorie'],
          training.map((row,i)=>['L'+(i+1),...row]));
        get('training-tests').innerHTML='';
        report('');
      }
      get('dataset').onchange=showExamples;
      get('feature').onchange=showExamples;
      get('train-test').onclick=()=>{
        const training=datasets[get('dataset').value], feature=get('feature').value;
        const cost = (a,b) => Number(feature!=='shape' && a[0]!==b[0])+Number(feature!=='color' && a[1]!==b[1]);
        let total=0;
        const outcomes=[];
        const rows=testFruit.map((test,i)=>{
          const best=training.reduce((lowest,row)=>cost(test,row)<cost(test,lowest)?row:lowest);
          const right=best[2]===test[2];
          if (right) total++;
          outcomes.push(right);
          return ['T'+(i+1),...test,best[2],right?'Richtig':'Fehler'];
        });
        get('training-space').innerHTML = RL.visuals.featureSpaceSVG(training, testFruit, feature, true);
        get('training-cards').innerHTML = RL.visuals.fruitCardsHTML(testFruit.map((t,i)=>[t[0],t[1],outcomes[i]?'✓ '+rows[i][4]:'× '+rows[i][4]]), 'T', outcomes);
        get('training-tests').innerHTML=table('Neue Testbilder',['Bild','Farbe','Form','Bekannte Kategorie','Entscheidung des Modells','Ergebnis'],rows);
        report(total+' von '+testFruit.length+' Testbildern richtig eingeordnet.');
      };
      showExamples();
    }
  };

  P.errorRates = {
    render: () => prose('<p>Ein Betrieb testet, wie oft eine App Materialfehler auf Fotos erkennt. Die Bilder wurden bei gutem Licht oder bei Dämmerung aufgenommen. Alle Testbilder zeigen tatsächlich einen Materialfehler. Eine „übersehene Stelle“ ist also ein echter Fehler, den die App nicht gemeldet hat.</p>')+
      '<div class="topic-art-strip"><img loading="lazy" decoding="async" src="'+(RL.workshopAssets?.['dosen-pruefung.webp']||'assets/werkstatt/dosen-pruefung.webp')+'" alt="Zwei Metalldosen auf einem Tablett: links unbeschädigt, rechts mit einer deutlichen Delle"><p><strong>Sichtprüfung in der Praxis</strong>Bei gutem Licht fallen Dellen sofort auf – bei Dämmerung übersieht die Kamera-KI deutlich mehr defekte Teile.</p></div>'+
      '<div class="split-work"><section class="instrument"><h2>Bericht umstellen</h2><label class="tick"><input id="separate" type="checkbox"> Nach Lichtverhältnissen unterscheiden</label><div id="rates-dots"></div><div id="rates-table"></div></section><aside class="scoreboard"><h2>Was würdest du empfehlen?</h2>'+
      dropdown('rate-answer','Vorschlag',[['all','Die App überall gleich einsetzen.'],['test','Mehr Dämmerungsfälle sammeln und getrennt testen.'],['hide','Alle Dämmerungsfälle aus der Auswertung nehmen.']])+buttons([['rate-check','Vorschlag prüfen']])+status()+'</aside></div>'+
      prose('<h2>Warum der Vergleich zählt</h2><p>90 Prozent insgesamt können gut klingen. Die größere Gruppe bei gutem Licht prägt aber diese Zahl. Die App übersieht bei Dämmerung vier von zehn Stellen. Entscheidend ist, ob solche Bedingungen beim echten Einsatz vorkommen. Prüfe deshalb, welche Fälle im Test oft genug vorkommen und wo Fehler Folgen haben.</p>'),
    bind: () => {
      const all=[['Insgesamt','100','90','10','90 %']];
      const split=[['Gutes Licht','90','84','6','93 %'],['Dämmerung','10','6','4','60 %']];
      function refresh() {
        const isSplit = get('separate').checked;
        get('rates-dots').innerHTML = RL.visuals.dotMatrixHTML(isSplit);
        get('rates-table').innerHTML=table('Ergebnisse',['Bedingung','Testbilder','Erkannt','Übersehen','Quote'],isSplit?split:all);
      }
      get('separate').onchange=refresh;
      get('rate-check').onclick=()=>{
        const value=get('rate-answer').value;
        if(!value){report('Wähle zuerst einen Vorschlag.');return;}
        get('separate').checked=true;refresh();
        report(value==='test'?'Das macht sichtbar, ob das Modell für Einsätze bei Dämmerung taugt.':'Schau auf die getrennten Ergebnisse. Die Gesamtquote zeigt nicht, wie häufig in der Dämmerung Fehler auftreten.',value==='test');
      };
      refresh();
    }
  };

  P.aiHistory = {
    render: () => RL.visuals.aiTimelineHTML() + prose('<p>KI begegnet dir heute beim Übersetzen, beim Sortieren von Nachrichten und beim Erzeugen von Bildern. Die Idee, Aufgaben mit Computern lösen zu lassen, die menschliches Urteilen oder Lernen erfordern, ist deutlich älter als der Chatbot.</p>'+
      '<h2>Frühe Forschung</h2><p>Die Dartmouth-Konferenz von 1956 gehört zu den frühen Wegmarken des Forschungsfeldes. Frühe Systeme nutzten häufig ausdrücklich festgelegte Regeln oder suchten nach Lösungen. Ein Programm konnte zum Beispiel mögliche Spielzüge untersuchen und nach einer vorgegebenen Bewertung auswählen.</p>'+
      '<h2>Aus Beispielen lernen</h2><p>Bei maschinellem Lernen wird ein Modell an Beispielen angepasst. Eine Spam-Erkennung kann etwa aus schon eingeordneten Nachrichten lernen, welche Merkmale bei unerwünschten Mails häufig vorkommen. Wer das System einsetzt, muss prüfen, ob es bei neuen Nachrichten noch gut funktioniert.</p>'+
      '<h2>Texte, Bilder und Ton erzeugen</h2><p>Generative KI erzeugt neue Inhalte aus gelernten Mustern. Ein Sprachmodell kann einen Text fortsetzen. Ein Diffusionsmodell kann schrittweise ein plausibles Bild aufbauen. Das sind unterschiedliche Verfahren, auch wenn beide in einer Chatoberfläche angeboten werden können.</p>'+
      '<h2>Such in deinem Alltag zwei Beispiele</h2><p>Wähle ein Werkzeug, das etwas vorhersagt, und eines, das Inhalte erzeugt. Erkläre deinem Gegenüber, was jeweils hineingeht, was herauskommt und wie du einen Fehler erkennen könntest.</p>'),
    bind: () => { RL.visuals.bindAiTimeline(); }
  };

  const promptParts = [
    ['Konkrete Aufgabe',['Stelle mir Fragen für ein Bewerbungsgespräch im Einzelhandel.','Mach meine Bewerbung gut.']],
    ['Vorgehen',['Stell immer nur eine Frage und warte auf meine Antwort.','Gib mir sofort vollständige Musterantworten.']],
    ['Rückmeldung',['Sag mir, was verständlich war, und frage nach einem echten Beispiel.','Erfinde starke Erfahrungen für meinen Lebenslauf.']],
    ['Ausgangslage',['Nutze das fiktive Stellenprofil unten und frage nach, wenn eine Angabe fehlt.','Nimm an, dass du alle Anforderungen der Firma kennst.']]
  ];
  P.studyPrompt = {
    render: () => prose('<p>Du möchtest ein Bewerbungsgespräch üben. Das fiktive Stellenprofil sagt: Kunden beraten, Waren einräumen, im Team arbeiten. Du willst eigene Antworten finden und hören, wo du noch ein konkretes Beispiel brauchst.</p>')+
      '<div class="builder"><div class="fields">'+promptParts.map(([label,options],i)=>dropdown('prompt-part-'+i,label,indices(options))).join('')+
      '</div><div class="typed"><h2>Dein Lernauftrag</h2><p id="study-preview">Wähle passende Bausteine.</p>'+buttons([['study-check','Mit deinem Ziel abgleichen'],['study-copy','Lernauftrag kopieren']])+status()+'</div></div>'+
      prose('<h2>So setzt du die Rückmeldung um</h2><p>Beantworte die Frage zuerst mit einem echten Beispiel. Wenn die Rückmeldung zu allgemein ist, bitte um eine konkrete Nachfrage. Prüfe danach, ob dein Beispiel noch zu dir und zu der Stelle passt.</p>'+
      saveButton()),
    bind: () => {
      const fields=promptParts.map((_,i)=>get('prompt-part-'+i));
      const draft=()=>{
        const parts=fields.map((field,i)=>promptParts[i][1][field.value]).filter(Boolean);
        if(fields[3].value==='0') parts.push('Stellenprofil: Kunden beraten, Waren einräumen, im Team arbeiten.');
        return parts.join('\n');
      };
      fields.forEach(field=>field.onchange=()=>{
        get('study-preview').textContent=draft()||'Wähle passende Bausteine.';
        report('');
      });
      get('study-check').onclick=()=>{
        if(fields.some(field=>field.value==='')) {report('Wähle zuerst für jede Zeile einen Baustein.');return;}
        const tips=['Beschreibe klar, welche Situation du üben willst.','Lass dir eine Frage nach der anderen stellen, damit du frei antwortest.','Verwende echte Erlebnisse.','Gib das Stellenprofil als Bezugspunkt mit.'];
        report(fields.every(field=>field.value==='0')?'Damit kann der Chat einzelne Fragen stellen und deine eigenen Antworten besprechen.':
          fields.map((field,i)=>field.value==='0'?'':tips[i]).filter(Boolean).join(' '),fields.every(field=>field.value==='0'));
      };
      get('study-copy').onclick=()=>draft()?RL.copy(draft(),get('activity-status'),'lernhilfe.txt'):report('Wähle zuerst einen Baustein.');
    }
  };

  const noteFields = [
    ['Name der Praktikantin','Mara Beispiel','nur für den internen Kontakt'],
    ['Kontakt','mara.beispiel@example.invalid','nur für direkte Rückfragen'],
    ['Interner Zugangscode','W-1234','für den Textentwurf ohne Funktion'],
    ['Tätigkeit','Werkzeug sortiert und Materialliste aktualisiert','beschreibt die Arbeit'],
    ['Ergebnis','Drei veraltete Einträge mit der Anleitung abgeglichen','macht den Fortschritt verständlich'],
    ['Lernpunkt','Bestandsänderungen direkt in der Liste erfassen','gehört in den Rückblick']
  ];
  P.redact = {
    render: () => prose('<p>Aus dieser fiktiven Praktikumsnotiz soll eine kurze Zusammenfassung entstehen. Der Entwurf braucht Tätigkeiten, Ergebnis und Lernpunkt. Entscheide, welche Zeilen du einem externen Schreibwerkzeug dafür geben würdest.</p>')+
      '<div class="builder"><section class="document-sheet"><h2>Interne Notiz</h2>'+noteFields.map(([label,value],i)=>
        '<label class="tick"><input type="checkbox" id="keep-'+i+'" checked><span><strong>'+label+'</strong><br>'+value+'</span></label>').join('')+
      '</section><section class="typed"><h2>Vorschau der Eingabe</h2><div id="redact-shield"></div><p id="redact-preview"></p>'+buttons([['redact-check','Eingabe prüfen'],['redact-copy','Eingabe kopieren']])+status()+'</section></div>'+
      prose('<h2>Was braucht das Werkzeug wirklich?</h2><p>Oft genügen die eigentliche Aufgabe und ein paar sachliche Angaben. Ersetze bei einem Lernbeispiel identifizierende Details durch neutrale Beispiele. Bei vertraulichen Arbeitsinhalten kläre vorher, welches Werkzeug der Betrieb dafür freigegeben hat. Diese Übung verarbeitet nur die gezeigten Beispieldaten.</p>'+
      saveButton()),
    bind: () => {
      const fields=noteFields.map((_,i)=>get('keep-'+i));
      const draft=()=>{
        const lines=noteFields.filter((_,i)=>fields[i].checked).map(([label,value])=>label+': '+value);
        return lines.length ? ['Fasse die Praktikumsaufgaben und den Lernpunkt kurz zusammen.',...lines].join('\n') : '';
      };
      const refresh=()=>{
        get('redact-shield').innerHTML = RL.visuals.redactShieldHTML(fields.map(f=>f.checked));
        get('redact-preview').textContent=draft()||'Keine Angaben ausgewählt.';
        report('');
      };
      fields.forEach(field=>field.onchange=refresh);
      get('redact-check').onclick=()=>{
        const unneeded=fields.slice(0,3).some(field=>field.checked);
        const details=fields.slice(3).every(field=>field.checked);
        const messages=[];
        if(unneeded)messages.push('Lass Kontaktdaten, Name und Zugangscode aus dieser Schreibaufgabe heraus.');
        if(!details)messages.push('Tätigkeit, Ergebnis und Lernpunkt geben der Zusammenfassung ihren Inhalt.');
        report(messages.join(' ') || 'Die Anfrage enthält die drei Sachangaben, die der Text braucht.',messages.length===0);
      };
      get('redact-copy').onclick=()=>draft()?RL.copy(draft(),get('activity-status'),'praktikumsnotiz.txt'):report('Wähle die Sachangaben aus.');
      refresh();
    }
  };

  const draftLines = [
    ['Für die Reparaturwerkstatt brauchst du keinen Termin.','Der Besuch ist nur mit Anmeldung möglich.','Der Aushang darf keinen freien Einlass versprechen.'],
    ['Du kannst ein Fahrrad oder eine kleine Lampe mitbringen.','Du kannst ein Fahrrad oder eine kleine Lampe mitbringen.','Diese Angabe steht in der Vorlage.'],
    ['Das Team repariert jedes Gerät kostenlos.','Das Team schaut sich das Stück mit dir an. Ersatzteile können Geld kosten.','Eine Hilfe beim Prüfen ist keine Garantie für eine Gratisreparatur.'],
    ['Die Werkstatt befindet sich im Hof des Jugendhauses.','Die Werkstatt befindet sich im Hof des Jugendhauses.','Der Ort stimmt mit der Vorlage überein.']
  ];
  P.draftReview = {
    render: () => prose('<p>Das Jugendhaus will über eine Reparaturwerkstatt informieren. Links steht der freigegebene Text, rechts ein KI-Entwurf. Markiere im Entwurf die Sätze, die du ändern musst.</p>')+
      '<div class="evidence"><aside><h2>Freigabe</h2><p>Anmeldung vor dem Besuch. Zugelassen sind Fahrräder und kleine Lampen. Das Team bietet Hilfe bei der Fehlersuche. Ersatzteile können etwas kosten. Die Werkstatt liegt im Hof des Jugendhauses.</p></aside><section><h2>Entwurf</h2>'+
      draftLines.map(([line],i)=>'<label class="tick"><input id="line-'+i+'" type="checkbox"> <span>'+line+'</span></label>').join('')+
      buttons([['draft-check','Markierung abgleichen']])+status()+'<div id="corrected-draft"></div></section></div>'+
      prose('<h2>Eine Freigabe braucht eine Vorlage</h2><p>Der Entwurf ist flüssig geschrieben, enthält aber neue Zusagen. Prüfe bei öffentlichen Texten vor allem Daten, Bedingungen, Preise und Verantwortlichkeiten. Wenn eine Information unklar ist, lass sie bestätigen oder formuliere sie als offene Frage.</p>'),
    bind: () => {
      get('draft-check').onclick=()=>{
        const disagreements=draftLines.filter(([line,approved],i)=>get('line-'+i).checked!==(line!==approved));
        report(disagreements.length ? 'Es gibt '+disagreements.length+' Abweichungen zwischen deiner Markierung und der Vorlage. Vergleiche besonders die Anmeldung und die Kosten.' : 'Du hast genau die Sätze markiert, die unzutreffende Zusagen machen.',!disagreements.length);
        get('corrected-draft').innerHTML=table('Abgleich mit der Vorlage',['Satz im Entwurf','Freigegebene Fassung','Warum'],
          draftLines.map(([line,approved,why])=>[line,approved,why]));
      };
    }
  };

  const robotBoard = {width:5,height:4,start:[0,1],goal:[4,1],obstacle:[2,1]};
  const directions = {east:[1,0,'→','Rechts'],west:[-1,0,'←','Links'],north:[0,-1,'↑','Hoch'],south:[0,1,'↓','Runter']};
  const sameCell = (a,b) => a[0]===b[0] && a[1]===b[1];
  P.robot = {
    render: () => prose('<p>Ein Modellfahrzeug soll ein kleines Paket von links zum Ziel bringen. Die Richtungstasten speichern jeweils einen Befehl für ein Feld. Teste zuerst die direkte Strecke. Schalte danach das Hindernis ein und beobachte den Unterschied zwischen einem gespeicherten Programm und seiner tatsächlichen Ausführung.</p>')+
      '<div class="topic-art-strip"><img loading="lazy" decoding="async" src="'+(RL.workshopAssets?.['robotermodell.webp']||'assets/werkstatt/robotermodell.webp')+'" alt="Blaues Modellfahrzeug mit Ultraschallsensor vor einem Karton auf einer Werkbank"><p><strong>Programm vs. Sensor</strong>Die Steuerung fährt stur deine gespeicherten Schritte ab – erst der Ultraschallsensor bemerkt, wenn plötzlich eine Kiste im Weg steht.</p></div>'+
      '<div class="split-work"><section class="instrument"><h2>Fahrfeld</h2><div class="robot-board" id="robot-board" aria-label="Fahrfeld"></div><p class="robot-key">S = Start · Fahne = Ziel · Kiste = Blockade · Roboter mit Sensor</p>'+
      '<label class="tick"><input type="checkbox" id="robot-block"> Eine Kiste blockiert die direkte Strecke</label><label class="tick"><input type="checkbox" id="robot-sensor" checked> Abstandssensor stoppt vor einem Hindernis</label></section>'+
      '<section class="instrument"><h2>Fahrbefehle</h2><div class="actions">'+Object.entries(directions).map(([id,[, ,arrow,name]])=>'<button type="button" class="secondary" data-direction="'+id+'" aria-label="'+name+' hinzufügen">'+arrow+'</button>').join('')+
      '</div><ol class="robot-program" id="robot-program" aria-label="Gespeicherte Fahrbefehle"></ol>'+buttons([['robot-run','Programmlauf ausführen'],['robot-undo','Letzten Befehl löschen'],['robot-clear','Programm leeren']])+status()+
      '<details><summary>Testprotokoll</summary><ol id="robot-log"></ol></details></section></div>'+
      prose('<h2>Was der Sensor entscheidet</h2><p>Der Sensor liefert eine Abstandsinformation. Die Steuerung entscheidet, vor einem Hindernis zu stoppen. Einen neuen Weg muss das Programm zusätzlich finden oder vorgeben. Plane jetzt einen Weg über eine andere Reihe und prüfe ihn mit eingeschaltetem Hindernis.</p><details><summary>Ein möglicher Umweg</summary><p>Fahre hoch, dann vier Felder nach rechts und anschließend wieder runter. Diese Strecke meidet die blockierte Stelle. Ändert sich die Umgebung, musst du den Umweg erneut testen.</p></details>'),
    bind: () => {
      let program=[], animTimer=null;
      const board=robotBoard;
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      function stopAnim(){clearInterval(animTimer);animTimer=null;}
      function paint(position,visited=[],hit=false){
        const sensorOn=get('robot-sensor').checked;
        get('robot-board').innerHTML=Array.from({length:board.width*board.height},(_,i)=>{
          const cell=[i%board.width,Math.floor(i/board.width)];
          const blocked=get('robot-block').checked && sameCell(cell,board.obstacle);
          const isStart=sameCell(cell,board.start), isGoal=sameCell(cell,board.goal);
          const path=visited.some(point=>sameCell(point,cell));
          const active=sameCell(cell,position);
          const mark=active?RL.visuals.robotCellHTML('robot',sensorOn,hit):blocked?RL.visuals.robotCellHTML('box'):isGoal?RL.visuals.robotCellHTML('goal'):isStart?RL.visuals.robotCellHTML('start'):'';
          const label=active?'Roboter':blocked?'Blockade':isGoal?'Ziel':isStart?'Start':path?'befahren':'frei';
          return '<span class="'+(active?(hit?'robot-active robot-hit':'robot-active'):blocked?'robot-obstacle':isGoal?'robot-goal':path?'robot-path':'')+
            '" role="img" aria-label="Reihe '+(cell[1]+1)+', Spalte '+(cell[0]+1)+': '+label+'">'+mark+'</span>';
        }).join('');
      }
      function refreshProgram(){
        get('robot-program').innerHTML=program.map(id=>'<li aria-label="'+directions[id][3]+'">'+directions[id][2]+'</li>').join('');
        get('robot-run').disabled=program.length===0;
        get('robot-undo').disabled=program.length===0;
        get('robot-clear').disabled=program.length===0;
      }
      function resetBoard(){
        stopAnim();
        paint(board.start);
        get('robot-log').innerHTML='';
        report('');
      }
      document.querySelectorAll('[data-direction]').forEach(button=>button.onclick=()=>{
        if(program.length>=20){report('Das Programm hat 20 Befehle. Lösche einen, wenn du weiter planen möchtest.');return;}
        program.push(button.dataset.direction);
        refreshProgram();resetBoard();
        report(directions[button.dataset.direction][3]+' hinzugefügt. '+program.length+' Befehle gespeichert.');
      });
      get('robot-undo').onclick=()=>{
        program.pop();refreshProgram();resetBoard();
        if(!program.length)document.querySelector('[data-direction]').focus();
      };
      get('robot-clear').onclick=()=>{
        program=[];refreshProgram();resetBoard();document.querySelector('[data-direction]').focus();
      };
      get('robot-block').onchange=resetBoard;
      get('robot-sensor').onchange=resetBoard;
      get('robot-run').onclick=()=>{
        stopAnim();
        let position=board.start, hit=false;
        const path=[position], log=[];
        let result='Programm beendet. Das Paket ist noch unterwegs zum Ziel.';
        for(const command of program) {
          const [dx,dy,,name]=directions[command];
          const next=[position[0]+dx,position[1]+dy];
          if(next[0]<0 || next[1]<0 || next[0]>=board.width || next[1]>=board.height){
            result='Der nächste Befehl führt aus dem Fahrfeld.';log.push(name+': außerhalb des Fahrfelds');break;
          }
          if(get('robot-block').checked && sameCell(next,board.obstacle)){
            hit=true;
            result=get('robot-sensor').checked?'Die Steuerung stoppt vor dem Hindernis.':'Das Fahrzeug stößt an die Kiste. Der Testlauf endet.';
            log.push(name+': '+result);break;
          }
          position=next;path.push(position);log.push(name+': Reihe '+(position[1]+1)+', Spalte '+(position[0]+1));
          if(sameCell(position,board.goal)){result='Ziel erreicht. Das Paket ist angekommen.';break;}
        }
        get('robot-log').innerHTML=log.map(line=>'<li>'+line+'</li>').join('');report(result,sameCell(position,board.goal));
        if(reduced || path.length<=1){paint(position,path,hit);return;}
        let step=0;
        paint(path[0],[path[0]],false);
        animTimer=setInterval(()=>{
          step++;
          if(step>=path.length-1){stopAnim();paint(position,path,hit);return;}
          paint(path[step],path.slice(0,step+1),false);
        },210);
      };
      refreshProgram();resetBoard();
      return stopAnim;
    }
  };

  P.robotDesign = {
    render: () => prose('<p>Ein Modellroboter soll kleine, empfindliche Schachteln in eine Kiste legen. Die Schachteln stehen nah beieinander und dürfen nicht eingedrückt werden. Ab und zu ist eine Ablage leer. Wähle eine sinnvolle Ausstattung für das Modell.</p>')+
      '<div class="builder"><div class="fields">'+
      dropdown('gripper','Kontakt zur Schachtel',[['soft','Weiche Auflage und begrenzte Greifkraft'],['hard','Harte Backen mit höchster Greifkraft']])+
      dropdown('frame','Rahmen und Antrieb',[['steady','Stabiler Rahmen und zum Gewicht passender Antrieb'],['loose','Beweglicher Unterbau ohne feste Position']])+
      dropdown('presence','Wenn eine Schachtel fehlt',[['sense','Lage erkennen und erst dann greifen'],['always','Immer an derselben Stelle greifen']])+
      '</div><div class="typed"><h2>Dein Konzept im Test</h2><div id="design-blueprint"></div><p>Prüfe, wie dein Aufbau auf empfindliche Kartons, leere Ablagen und wiederholte Bewegungen reagiert.</p>'+buttons([['design-check','Konzept vergleichen']])+status()+'</div></div>'+
      prose('<h2>Was beim Bau zusammenkommen muss</h2><p>Die Mechanik trägt die Last. Ein Antrieb bewegt den Greifer. Sensoren geben Informationen zurück. Das Programm legt fest, was bei einer Abweichung passiert. Zu einem echten Aufbau gehören außerdem eine Stromversorgung und Schutzmaßnahmen.</p>'),
    bind: () => {
      const ids=['gripper','frame','presence'];
      const drawBlueprint=()=>get('design-blueprint').innerHTML=RL.visuals.robotDesignSVG(...ids.map(id=>get(id).value));
      ids.forEach(id=>get(id).onchange=()=>{drawBlueprint();report('');});
      drawBlueprint();
      get('design-check').onclick=()=>{
        const choices=ids.map(id=>get(id).value);
        if(choices.some(value=>!value)){report('Wähle zu allen drei Punkten eine Ausstattung.');return;}
        const answers=['soft','steady','sense'];
        const feedback=['Der Greifer muss die Schachtel halten, ohne sie einzudrücken.','Ein fester Rahmen und passender Antrieb helfen bei wiederholbaren Bewegungen.','Eine fehlende Schachtel muss erkannt werden, damit der Greifbefehl ausbleibt.'];
        report(answers.every((answer,i)=>choices[i]===answer)?'Deine Ausstattung berücksichtigt die drei Anforderungen. Teste am Modell auch eine Schachtel, die schief liegt.':
          feedback.filter((_,i)=>choices[i]!==answers[i]).join(' '),choices.every((value,i)=>value===answers[i]));
      };
    }
  };

  const flowModes = {
    paper:{label:'Papierzettel',trace:[
      ['Erfassen','Der Verkauf notiert Bestellung 27 auf einem Zettel. Bestellung 28 steht auf einem zweiten Zettel.'],
      ['Weitergeben','Beide Zettel werden einzeln ins Lager gebracht. Bestellung 27 liegt noch auf dem Verkaufstresen.'],
      ['Änderung bearbeiten','Die angepasste Menge steht auf einer neuen Notiz. Das Lager muss beide Zettel zusammenführen.']
    ]},
    scan:{label:'PDF-Scan',trace:[
      ['Erfassen','Die beiden Zettel werden gescannt. Jede Bestellung liegt als eigene PDF-Datei vor.'],
      ['Weitergeben','Das Lager erhält beide Dateien. Es kann sie lesen, muss Artikel und Mengen aber aus den eingescannten Bildern übernehmen.'],
      ['Änderung bearbeiten','Eine neue PDF-Datei mit der korrigierten Menge kommt hinzu. Das Lager muss erkennen, welche Datei aktuell ist.']
    ]},
    shared:{label:'Gemeinsame Liste',trace:[
      ['Erfassen','Die Bestellnummern, Artikel und Mengen werden in getrennte Felder eingetragen.'],
      ['Weitergeben','Das Lager öffnet dieselbe Liste und filtert nach offenen Bestellungen.'],
      ['Änderung bearbeiten','Die berechtigte Person ändert Menge 27 in der gemeinsamen Liste. Ein Änderungsverlauf zeigt die alte Menge und die neue.']
    ]}
  };
  P.digitalFlow = {
    render: () => prose('<p>Ein Laden gibt Bestellungen vom Verkauf ans Lager weiter. Bei Bestellung 27 ändert sich die benötigte Menge von zwei auf vier. Untersuche, an welcher Stelle die Änderung sichtbar wird und wo Mitarbeitende etwas abschreiben müssen.</p>')+
      '<div class="instrument"><div class="fields">'+dropdown('flow-mode','So arbeitet der Laden',Object.entries(flowModes).map(([id,mode])=>[id,mode.label]))+'</div><div id="flow-diagram"></div>'+
      '<ol class="flow-trace" id="flow-trace"></ol>'+buttons([['flow-next','Nächsten Schritt zeigen'],['flow-start','Ablauf neu starten']])+status()+'</div>'+
      prose('<h2>Ein digitaler Beleg und ein digitaler Ablauf</h2><p>Ein Scan macht Papier am Bildschirm lesbar. In einer Liste stehen einzelne Datenfelder zur Verfügung. Damit kannst du Mengen filtern oder zusammenzählen. Ein gemeinsamer Ablauf braucht außerdem eine klare Bestellnummer, Zuständigkeiten und einen Plan für Ausfälle. Überlegt, was das Lager tun soll, wenn die Liste nicht erreichbar ist.</p>'),
    bind: () => {
      const mode=defaultChoice('flow-mode','paper');
      let shown=1;
      function draw(){
        const trace=flowModes[mode.value].trace;
        get('flow-diagram').innerHTML=RL.visuals.flowSVG(mode.value,shown);
        get('flow-trace').innerHTML=trace.slice(0,shown).map(([name,value])=>'<li><strong>'+name+'</strong><p>'+value+'</p></li>').join('');
        get('flow-next').textContent=shown===trace.length?'Ablauf erneut zeigen':'Nächsten Schritt zeigen';
      }
      get('flow-next').onclick=()=>{
        shown=shown===flowModes[mode.value].trace.length?1:shown+1;
        draw();report(flowModes[mode.value].trace[shown-1][0]+' wird angezeigt.');
      };
      get('flow-start').onclick=()=>{shown=1;draw();report('Der Ablauf beginnt wieder bei der Erfassung.');};
      mode.onchange=()=>{shown=1;draw();report('Ablauf für „'+flowModes[mode.value].label+'“ geöffnet.');};
      draw();
    }
  };

  const roles=[
    ['Projektteam','Ergänzt Artikel und korrigiert Einträge.','edit','Das Team muss Einträge ändern können.'],
    ['Partnerbetrieb','Kontrolliert die freigegebene Liste und meldet Auffälligkeiten zurück.','read','Der Partner braucht Leserechte. Rückfragen schickt er ans Team.'],
    ['Öffentlichkeit','Bekommt nur die später veröffentlichte Zusammenfassung.','none','Die interne Liste braucht keine öffentliche Freigabe.']
  ];
  P.permissions = {
    render: () => prose('<p>Eine Materialliste enthält interne Stückzahlen. Das Team bearbeitet sie. Der Partnerbetrieb soll die freigegebene Liste ansehen. Für die Öffentlichkeit erstellt ihr später eine eigene Zusammenfassung. Stell die Rechte für dieses Beispiel ein und öffne die Vorschau aus Sicht der jeweiligen Gruppe.</p>')+
      '<div class="builder"><div class="fields">'+roles.map(([role,description],i)=>
        '<p>'+description+'</p>'+dropdown('permission-'+i,role,[['none','Kein Zugriff'],['read','Ansehen'],['edit','Bearbeiten']])).join('')+
      '</div><div class="typed"><h2>Datei aus Sicht von …</h2><div id="permission-diagram"></div>'+dropdown('role-preview','Vorschau',roles.map(([role],i)=>[String(i),role]))+
      '<div id="permission-preview"></div>'+buttons([['permission-check','Freigabe prüfen']])+status()+'</div></div>'+
      prose('<h2>Freigaben klein beginnen</h2><p>Wer eine Datei nur prüfen soll, braucht meist keine Schreibrechte. Prüfe bei einem Link, ob er auf bestimmte Personen beschränkt ist oder für alle funktioniert, die ihn erhalten. Wenn das Projekt abgeschlossen ist, kannst du alte Freigaben überprüfen und zurücknehmen.</p>'+
      saveButton()),
    bind: () => {
      const fields=roles.map((_,i)=>defaultChoice('permission-'+i,'none'));
      defaultChoice('role-preview','0');
      function show(){
        const active=+get('role-preview').value;
        const kind=fields[active].value;
        get('permission-diagram').innerHTML=RL.visuals.permissionsSVG(fields.map(f=>f.value),active);
        const preview={
          none:'<p>Die Liste lässt sich nicht öffnen.</p>',
          read:'<p><strong>Materialliste öffnen</strong><br>Artikel und Menge sind sichtbar. Änderungen sind gesperrt.</p>',
          edit:'<p><strong>Materialliste bearbeiten</strong><br>Artikel und Menge sind sichtbar und können geändert werden.</p>'
        };
        get('permission-preview').innerHTML=preview[kind] || '<p>Wähle die Sicht einer Gruppe.</p>';
      }
      fields.forEach(field=>field.onchange=()=>{show();report('');});
      get('role-preview').onchange=show;
      get('permission-check').onclick=()=>{
        const unresolved=roles.filter(([, ,answer],i)=>fields[i].value!==answer);
        report(unresolved.length?unresolved.map(([, , ,why])=>why).join(' '):'Die Rechte passen zu den drei Gruppen und Aufgaben.',!unresolved.length);
      };
      show();
    }
  };

  const jobs = [
    {name:'Mechatroniker/in',task:'Mechanische und elektrische Bauteile montieren, Anlagen prüfen und Fehler beheben.',example:'Eine Verpackungsmaschine hält an. Instandhaltung prüft Sensoren, Antrieb und Mechanik.',question:'Möchtest du eher sehen, bewegen und messen, was an einer Anlage passiert?'},
    {name:'Elektroniker/in für Automatisierungstechnik',task:'Mess-, Steuer- und Regeltechnik in Anlagen einrichten und testen.',example:'Ein Förderband soll an verschiedenen Stationen reagieren. Das Team prüft Signale und passt die Steuerung an.',question:'Möchtest du verstehen, wie Signale, Programme und Bauteile in einer Anlage zusammenspielen?'},
    {name:'Kaufmann/-frau für Digitalisierungsmanagement',task:'Arbeitsabläufe und Daten untersuchen, Bedarf erfassen und digitale Lösungen organisieren.',example:'Bestellungen kommen im Lager zu spät an. Das Team ermittelt, welche Angaben fehlen und wie die gemeinsame Liste genutzt werden soll.',question:'Möchtest du mit Menschen klären, wie ihre Abläufe mit einem digitalen Werkzeug besser funktionieren?'}
  ];
  P.jobCompare = {
    render: () => prose('<p>Technik steckt in Werkstätten, Lagern, Büros und vielen weiteren Arbeitsorten. Die Berufe hier können am selben Projekt arbeiten und unterschiedliche Aufgaben haben. Wähle zwei Berufe und vergleiche die Beispiele.</p>')+
      '<div class="instrument"><div class="fields">'+dropdown('job-left','Beruf links',indices(jobs.map(job=>job.name)))+dropdown('job-right','Beruf rechts',indices(jobs.map(job=>job.name)))+'</div>'+
      '<div id="jobs-visual"></div><div id="jobs-table"></div></div>'+
      prose('<h2>Eine Frage fürs Praktikum</h2><p>Frag, welche Arbeiten im Betrieb wirklich anfallen. Lass dir einen typischen Auftrag vom ersten Signal bis zum Ergebnis erklären. Achte darauf, welche Tätigkeiten du ausprobieren könntest und welche Zusammenarbeit dir gefällt.</p>'+
      saveButton()),
    bind: () => {
      const left=defaultChoice('job-left','0'),right=defaultChoice('job-right','1');
      function draw(){
        const a=jobs[left.value],b=jobs[right.value];
        get('jobs-visual').innerHTML=a&&b?RL.visuals.jobCardsHTML(+left.value,+right.value,jobs):'';
        get('jobs-table').innerHTML=a&&b?table('Berufe im Vergleich',['Aspekt',a.name,b.name],[
          ['Typische Tätigkeit',a.task,b.task],['Beispiel aus dem Betrieb',a.example,b.example],['Frage an dich',a.question,b.question]
        ]):'<p>Wähle zwei Berufe für den Vergleich.</p>';
      }
      left.onchange=draw;right.onchange=draw;draw();
    }
  };
})();
