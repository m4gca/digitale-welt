// Only these lesson IDs may be saved. All displayed text comes from the site.
RL.tools = new Map([
  ['bilder/bildpaar', {title:'Bildvariante nachstellen', text:'Sichere die Bilddatei sowie Beschreibung, Startzahl und Werkzeugeinstellungen. Prüfe bei einer Wiederholung auch die Modellversion.'}],
  ['bearbeiten/maske', {title:'Bilddetails schützen', text:'Original als eigene Datei sichern. Nur den gewünschten Bereich markieren. Kanten und geschützte Teile im Export gegen das Original prüfen.'}],
  ['ton/tonauftrag', {title:'Musik unter Sprache prüfen', text:'Fertigen Mix mit und ohne Musik bei vergleichbarer Lautstärke hören. Prüfe leise Wörter und Abspann. Musik auf einer getrennten Spur abspeichern.'}],
  ['ki-nutzen/lernhilfe', {title:'Mit KI ein Gespräch üben', text:'Rolle und Anlass nennen. Jeweils eine Frage stellen lassen. Eigene Beispiele verwenden. Um konkrete Rückfragen bitten.'}],
  ['ki-nutzen/daten', {title:'Vor dem Einfügen in einen KI-Chat', text:'Frag dich, welche Angaben der Entwurf wirklich braucht. Lass Namen, Kontaktdaten und Zugangsdaten weg, wenn sie für die Aufgabe keine Rolle spielen. Prüfe bei Arbeitsdaten die Freigabe des Werkzeugs.'}],
  ['arbeit/rechte', {title:'Dateien gezielt freigeben', text:'Klär, wer die Datei sehen oder ändern muss. Teile sie nur mit den benötigten Personen. Prüfe die Ansicht aus Sicht einer eingeladenen Person und entferne alte Freigaben.'}],
  ['arbeit/berufe', {title:'Technische Berufe vergleichen', text:'Vergleiche konkrete Tätigkeiten und Arbeitsorte. Frage im Praktikum nach einem echten Auftrag und danach, wer beteiligt ist.'}],
  ['bilder/prompt', {title:'Bilder für einen Aushang anfordern', text:'Motiv, Format, Position und freie Fläche angeben. Schrift und Preise separat setzen. Den Entwurf in der späteren Größe prüfen.'}],
  ['bearbeiten/wegewahl', {title:'Bearbeitungsweg wählen', text:'Bei neuem Motiv Text verwenden. Bei einer Stilvariante die Vorlage mitgeben. Lokale Änderungen markieren. Schrift und feste Ausschnitte direkt bearbeiten.'}],
  ['fakten/termin', {title:'Eine Online-Auskunft prüfen', text:'Behauptung einzeln prüfen. Aktuelle Originalquelle öffnen. Wortlaut, Zeitraum und Geltungsbereich vergleichen. Offene Punkte als offen weitergeben.'}],
  ['fakten/weiterleiten', {title:'Eine Korrektur im Chat schreiben', text:'Nenne zuerst die belegte Korrektur. Hänge die ursprüngliche Quelle an oder beschreibe die Fundstelle. Sag, welche Frage offen ist.'}],
  ['online/kasse', {title:'Einen Warenkorb vor dem Kauf prüfen', text:'Gesamtpreis mit dem Angebot vergleichen. Zusatzpakete, laufende Kosten und Werbehäkchen prüfen. Unerwünschte Positionen entfernen.'}],
  ['online/zustimmung', {title:'Eine Einwilligung verständlich gestalten', text:'Zweck und Folgen sagen. Optionale Daten erst nach aktiver Auswahl verwenden. Ablehnung direkt und so verständlich wie Zustimmung anbieten.'}],
]);
RL.tools.set('fakten/bewerbung', RL.tools.get('fakten/termin'));
