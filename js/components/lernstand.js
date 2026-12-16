(() => {
  function controls() {
    if(!RL.storage.online)return '<section class="device"><div><h2>Nur in diesem Tab</h2><p>In der Offline-Datei bleibt dein Lernstand bis zum Neuladen oder Schließen erhalten. Auf digitale-welt.app kannst du ihn mit einem Cookie speichern.</p></div></section>';
    const on=RL.storage.active;
    return `<section class="device" aria-label="Lernstand und Cookies">${RL.icon('lock')}<div><h2>${on?'Lernstand wird gespeichert':'Beim nächsten Mal weitermachen?'}</h2>
      <p>${on?'Dein Lernstand bleibt nach der letzten Änderung 90 Tage erhalten. Wenn du das Cookie löschst, kannst du in diesem Tab bis zum Neuladen weiterlernen.':'Ein freiwilliges Cookie merkt sich deine Abschlüsse, Abzeichen und den Werkzeugkasten für 90 Tage ab der letzten Änderung. Ohne Cookie kannst du alles nutzen. Beim Neuladen beginnt dein Lernstand dann von vorn.'}</p>
      <p>Das Cookie dw_lernen_v1 enthält nur Codes für erledigte Aufgaben und gemerkte Werkzeuge. Dein Browser sendet es bei passenden Aufrufen an GitHub Pages. Andere mit demselben Browserprofil sehen deinen Stand. Unter „Fortschritt“ kannst du es jederzeit löschen.</p>
      <div class="cookie-actions">${on?'':'<button type="button" id="skip-cookie">Ohne Cookie weiter</button>'}<button type="button" id="keep-progress">${on?'Cookie löschen und Speichern beenden':'Mit Cookie speichern'}</button></div></div></section>`;
  }
  RL.saveChoice=controls;
})();
