// Lightweight inline SVG diagrams and animated explainers in the site's bright pastel palette.
(() => {
  const {get} = RL.ui;
  const esc = RL.escape;
  const ink = '#192444', soft = '#565f74', white = '#fffef9', paper = '#f7f5eb', pale = '#e4e9f7';
  const blue = '#4058d0', bluePale = '#e6ebff';
  const sea = '#0f8266', mint = '#99e2cc', mintPale = '#dff6ec';
  const sun = '#ffc65a', sunPale = '#fff2c2', sunInk = '#7a4d00';
  const red = '#cf4830', redPale = '#ffe3dd';
  const lilac = '#7b49c4', lilacPale = '#f1e7ff';

  const card = (x, y, w, h, fill = white, stroke = ink, sw = 1.8) =>
    `<rect x="${x + 2.5}" y="${y + 3}" width="${w}" height="${h}" rx="10" fill="#23345a16"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

  // 1. Interactive AI & Tech Timeline (#ki/entwicklung) — each era in its own bright pastel world
  const eras = [
    {
      year: '1956',
      title: 'Regeln & Suche',
      input: 'Feste Spielregeln & Brettzustand (z. B. Schach)',
      engine: 'Ein Programm prüft Schritt für Schritt erlaubte Züge in einem Suchbaum und wählt die höchste Punktzahl.',
      output: 'Eindeutiger nächster Zug nach programmierten Regeln',
      limit: 'Scheitert bei unscharfen Aufgaben wie Fotos oder freier Sprache – dafür lassen sich kaum alle Regeln aufschreiben.',
      svg: () => `<svg viewBox="0 0 380 214" aria-hidden="true">
        <rect width="380" height="214" rx="12" fill="#edf2ff"/>
        <text x="190" y="25" fill="${ink}" font-size="12.5" font-weight="800" text-anchor="middle">Suchbaum · Regeln prüfen mögliche Züge</text>
        <g stroke="#9aa8d6" stroke-width="2.2" fill="none">
          <path d="M190 56 L105 106 M190 56 L275 106"/>
          <path d="M105 106 L62 158 M105 106 L148 158 M275 106 L232 158 M275 106 L318 158"/>
        </g>
        <path class="anim-flow" d="M190 56 L275 106 L232 158" stroke="${sea}" stroke-width="3.4" fill="none"/>
        <circle cx="190" cy="56" r="17" fill="${blue}" stroke="${ink}" stroke-width="1.8"/><text x="190" y="60" fill="#fff" font-size="11" font-weight="800" text-anchor="middle">Start</text>
        <circle cx="105" cy="106" r="15" fill="${white}" stroke="${ink}" stroke-width="1.6"/><text x="105" y="110" fill="${ink}" font-size="11" font-weight="750" text-anchor="middle">+1</text>
        <circle class="anim-pulse" cx="275" cy="106" r="16.5" fill="${mint}" stroke="${ink}" stroke-width="1.8"/><text x="275" y="110" fill="${ink}" font-size="11" font-weight="800" text-anchor="middle">+4</text>
        <circle cx="62" cy="158" r="13.5" fill="${redPale}" stroke="${red}" stroke-width="1.5"/><text x="62" y="162" fill="${red}" font-size="10.5" font-weight="750" text-anchor="middle">−2</text>
        <circle cx="148" cy="158" r="13.5" fill="${white}" stroke="#9aa8d6" stroke-width="1.5"/><text x="148" y="162" fill="${soft}" font-size="10.5" font-weight="700" text-anchor="middle">+2</text>
        <circle class="anim-pulse" cx="232" cy="158" r="16" fill="${sun}" stroke="${ink}" stroke-width="1.8"/><text x="232" y="162" fill="${ink}" font-size="11.5" font-weight="850" text-anchor="middle">+7</text>
        <circle cx="318" cy="158" r="13.5" fill="${white}" stroke="#9aa8d6" stroke-width="1.5"/><text x="318" y="162" fill="${soft}" font-size="10.5" font-weight="700" text-anchor="middle">+1</text>
        <rect x="64" y="182" width="252" height="22" rx="11" fill="${white}" stroke="#c9d5f5"/>
        <text x="190" y="197" fill="${sea}" font-size="11.5" font-weight="800" text-anchor="middle">Bester Pfad nach fester Bewertungsformel: +7</text>
      </svg>`
    },
    {
      year: '1995+',
      title: 'Maschinelles Lernen',
      input: 'Viele beschriftete Beispiele (z. B. Spam vs. echte Mails)',
      engine: 'Ein Algorithmus sucht aus Merkmalen (Links, Wörter, Absender) eine Trenngrenze zwischen den Klassen.',
      output: 'Einordnung oder Wahrscheinlichkeit für neue Eingaben',
      limit: 'Lückenhafte oder einseitige Trainingsdaten führen zu systematischen Fehlern bei seltenen Gruppen.',
      svg: () => `<svg viewBox="0 0 380 214" aria-hidden="true">
        <rect width="380" height="214" rx="12" fill="#eaf8f1"/>
        <text x="190" y="25" fill="${ink}" font-size="12.5" font-weight="800" text-anchor="middle">Klassifikation · Trenngrenze aus Beispielen lernen</text>
        ${card(42, 38, 296, 134, white, '#b6ddc9', 1.6)}
        <path d="M44 168 L44 40 L312 40 L74 168 Z" fill="#e6f8ef" opacity=".65"/>
        <path d="M336 40 L336 170 L74 170 L312 40 Z" fill="#ffece7" opacity=".6"/>
        <line class="anim-flow" x1="72" y1="166" x2="310" y2="44" stroke="${blue}" stroke-width="3"/>
        <g fill="${sea}" stroke="${white}" stroke-width="1.5">
          <circle cx="88" cy="70" r="7.5"/><circle cx="118" cy="58" r="7.5"/><circle cx="136" cy="90" r="7.5"/>
          <circle cx="94" cy="112" r="7.5"/><circle cx="164" cy="62" r="7.5"/><circle cx="192" cy="76" r="7.5"/>
        </g>
        <g fill="${red}" stroke="${white}" stroke-width="1.5">
          <circle cx="246" cy="138" r="7.5"/><circle cx="282" cy="116" r="7.5"/><circle cx="304" cy="144" r="7.5"/>
          <circle cx="218" cy="150" r="7.5"/><circle cx="268" cy="88" r="7.5"/><circle cx="184" cy="136" r="7.5"/>
        </g>
        <circle class="anim-pulse" cx="152" cy="114" r="10.5" fill="${sun}" stroke="${ink}" stroke-width="2"/>
        <text x="152" y="118.5" fill="${ink}" font-size="11.5" font-weight="850" text-anchor="middle">?</text>
        <text x="92" y="196" fill="${sea}" font-size="11.5" font-weight="800">● Echte Mail</text>
        <text x="196" y="196" fill="${red}" font-size="11.5" font-weight="800">● Spam</text>
        <text x="278" y="196" fill="${blue}" font-size="11.5" font-weight="800">--- Grenze</text>
      </svg>`
    },
    {
      year: '2012+',
      title: 'Neuronale Netze',
      input: 'Rohdaten wie Bildpunkte, Tonwellen oder Sensordaten',
      engine: 'Viele Schichten aus gewichteten Rechenknoten erkennen erst Kanten, dann Formen und schließlich ganze Objekte.',
      output: 'Erkannte Muster (z. B. Verkehrsschild, Defekt an Dose)',
      limit: 'Schwer nachvollziehbar („Black Box“) – kleine Änderungen bei Licht oder Blickwinkel können täuschen.',
      svg: () => {
        const layers = [[68, [58, 96, 134, 172]], [152, [68, 108, 148]], [236, [68, 108, 148]], [314, [88, 128]]];
        let edges = '';
        for (let l = 0; l < layers.length - 1; l++) {
          for (const y1 of layers[l][1]) for (const y2 of layers[l + 1][1]) {
            const strong = (y1 + y2) % 3 === 0;
            edges += `<line x1="${layers[l][0]}" y1="${y1}" x2="${layers[l + 1][0]}" y2="${y2}" stroke="${strong ? blue : '#c4b8e6'}" stroke-width="${strong ? 2.4 : 1.2}" opacity="${strong ? .92 : .55}" class="${strong ? 'anim-flow' : ''}"/>`;
          }
        }
        const nodes = layers.map(([x, ys], li) => ys.map((y, ni) =>
          `<circle cx="${x}" cy="${y}" r="11" fill="${li === 0 ? blue : li === 3 ? (ni === 0 ? mint : white) : (li === 1 ? sunPale : lilacPale)}" stroke="${ink}" stroke-width="1.9" class="${(li + ni) % 2 === 0 ? 'anim-pulse' : ''}"/>`
        ).join('')).join('');
        return `<svg viewBox="0 0 380 214" aria-hidden="true">
          <rect width="380" height="214" rx="12" fill="#f3ecff"/>
          <text x="190" y="25" fill="${ink}" font-size="12.5" font-weight="800" text-anchor="middle">Tiefes Netz · Merkmale über Schichten verdichten</text>
          ${edges}${nodes}
          <text x="68" y="200" fill="${blue}" font-size="11" font-weight="750" text-anchor="middle">Eingabe</text>
          <text x="194" y="200" fill="${lilac}" font-size="11" font-weight="750" text-anchor="middle">Verborgene Schichten</text>
          <text x="314" y="200" fill="${sea}" font-size="11" font-weight="800" text-anchor="middle">Ergebnis</text>
        </svg>`;
      }
    },
    {
      year: '2022+',
      title: 'Generative KI',
      input: 'Textauftrag (Prompt), Bildvorlage oder Kontextverlauf',
      engine: 'Sprachmodelle berechnen Wahrscheinlichkeiten für das nächste Token; Bildmodelle bauen aus Rauschen Schritt für Schritt ein Bild auf.',
      output: 'Neu erzeugte Texte, Bilder, Code oder Musik',
      limit: 'Berechnet Plausibilität statt Wahrheit – Fakten können frei erfunden sein („Halluzination“) und müssen geprüft werden.',
      svg: () => `<svg viewBox="0 0 380 214" aria-hidden="true">
        <rect width="380" height="214" rx="12" fill="#fff6d9"/>
        <text x="190" y="25" fill="${ink}" font-size="12.5" font-weight="800" text-anchor="middle">Generativ · Nächstes Token aus Chancen wählen</text>
        ${card(20, 42, 148, 36, white, ink, 1.8)}
        <text x="94" y="64" fill="${ink}" font-size="11.5" font-weight="800" text-anchor="middle">„Der Roboter prüft …“</text>
        <path class="anim-flow" d="M172 60 H206" stroke="${blue}" stroke-width="2.8" fill="none"/>
        ${card(212, 42, 146, 128, white, ink, 1.8)}
        <g transform="translate(212,42)">
          <text x="12" y="24" fill="${ink}" font-size="11" font-weight="750">den Sensor</text>
          <rect x="12" y="30" width="120" height="11" rx="5.5" fill="${pale}"/><rect class="anim-pulse" x="12" y="30" width="88" height="11" rx="5.5" fill="${sea}"/>
          <text x="12" y="63" fill="${ink}" font-size="11" font-weight="750">die Strecke</text>
          <rect x="12" y="69" width="120" height="11" rx="5.5" fill="${pale}"/><rect x="12" y="69" width="48" height="11" rx="5.5" fill="${blue}"/>
          <text x="12" y="102" fill="${ink}" font-size="11" font-weight="750">das Wetter</text>
          <rect x="12" y="108" width="120" height="11" rx="5.5" fill="${pale}"/><rect x="12" y="108" width="18" height="11" rx="5.5" fill="${sun}"/>
        </g>
        ${card(20, 94, 148, 76, white, ink, 1.8)}
        <text x="94" y="114" fill="${sunInk}" font-size="11" font-weight="800" text-anchor="middle">Diffusion (Bild)</text>
        <rect x="33" y="124" width="34" height="32" rx="6" fill="#d9dff0" stroke="${ink}" stroke-width="1.3"/>
        <rect x="77" y="124" width="34" height="32" rx="6" fill="#a8d8f0" stroke="${ink}" stroke-width="1.3"/>
        <rect x="121" y="124" width="34" height="32" rx="6" fill="${mint}" stroke="${ink}" stroke-width="1.3"/>
        <text x="50" y="144" fill="${ink}" font-size="9" font-weight="750" text-anchor="middle">Rausch</text>
        <text x="94" y="144" fill="${ink}" font-size="9" font-weight="750" text-anchor="middle">Form</text>
        <text x="138" y="144" fill="${ink}" font-size="9" font-weight="850" text-anchor="middle">Bild</text>
        <text x="190" y="198" fill="${sunInk}" font-size="11" font-weight="750" text-anchor="middle">Neu kombiniert aus Mustern – kein eigenes Weltwissen</text>
      </svg>`
    }
  ];

  // 2. Interactive Text-to-Music Pipeline (#ton/tontext) — warm coral-pink pastel studio
  const audioStages = [
    {label: '1 · Text zerlegen', title: 'Prompt in Tokens', desc: 'Die Beschreibung („treibender Beat, 120 BPM, warme Synths“) wird in Zahlen-Tokens übersetzt, damit das Modell sie verarbeiten kann.'},
    {label: '2 · Konditionierung', title: 'Bedingung als Vektor', desc: 'Tempo, Stimmung und Instrumente steuern als Bedingung, welche Klangmuster im nächsten Schritt wahrscheinlicher werden.'},
    {label: '3 · Spektrogramm', title: 'Frequenzen über Zeit', desc: 'Viele Musikmodelle erzeugen zuerst eine Klangkarte (Spektrogramm): unten tiefe Bassfrequenzen, oben helle Melodietöne.'},
    {label: '4 · Wellenform', title: 'Hörbares Audiosignal', desc: 'Ein Decoder wandelt das Spektrogramm in eine hörbare Tonspur um. Erst beim Gegenhören merkst du, ob Übergänge und Mix passen.'}
  ];

  function spectrogramSVG(stage, bpm, energy) {
    const fast = bpm === 120;
    const cols = fast ? 16 : 12;
    const colW = (314 / cols) - 3;
    const bars = Array.from({length: cols}, (_, c) => {
      const kick = c % (fast ? 4 : 3) === 0;
      const hi = energy === 1 ? (c % 2 === 1) : (c % 4 === 2);
      const rows = [
        kick ? 0.96 : 0.25,
        (c % 2 === 0 ? 0.68 : 0.35) * (energy ? 1.0 : 0.78),
        0.3 + 0.55 * Math.abs(Math.sin((c + 1) * (energy ? 1.15 : 0.65))),
        hi ? 0.9 : 0.2
      ];
      return rows.map((v, r) => {
        const y = 132 - r * 24;
        const fill = r === 0 ? '#f06b4f' : r === 1 ? '#f5b22a' : r === 2 ? '#1da37d' : blue;
        const op = Math.min(1, Math.max(0.16, v * (stage >= 2 ? 1 : 0.38))).toFixed(2);
        return `<rect x="${(44 + c * (colW + 3)).toFixed(1)}" y="${y}" width="${colW.toFixed(1)}" height="19" rx="4" fill="${fill}" opacity="${op}" class="${stage === 2 ? 'anim-wave' : ''}" style="animation-delay:${(c * 0.06).toFixed(2)}s"/>`;
      }).join('');
    }).join('');
    const wavePts = Array.from({length: 62}, (_, i) => {
      const x = 44 + i * 5.05;
      const amp = (energy ? 14 : 8.5) * (0.4 + 0.6 * Math.abs(Math.sin(i * (fast ? 0.55 : 0.35))));
      const y = 178 + Math.sin(i * (fast ? 1.4 : 0.9)) * amp;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const tokColors = [bluePale, sunPale, mintPale];
    const tokBoxes = ['"' + (energy ? 'treibend' : 'ruhig') + '"', '"' + bpm + ' BPM"', '"Synth"'].map((t, i) =>
      `<rect x="${44 + i * 106}" y="13" width="96" height="27" rx="9" fill="${stage === 0 ? blue : tokColors[i]}" stroke="${stage === 1 ? '#e69a12' : ink}" stroke-width="${stage === 1 ? 2.2 : 1.5}"/>` +
      `<text x="${92 + i * 106}" y="31" fill="${stage === 0 ? '#fff' : ink}" font-size="11" font-weight="800" text-anchor="middle">${t}</text>`
    ).join('');
    return `<svg viewBox="0 0 380 214" aria-hidden="true">
      <rect width="380" height="214" rx="12" fill="#fff2f6"/>
      <rect x="40" y="52" width="322" height="106" rx="10" fill="${white}" stroke="#f2cfd9" stroke-width="1.5"/>
      ${tokBoxes}
      <text x="35" y="72" fill="${soft}" font-size="9.5" font-weight="750" text-anchor="end">Hoch</text>
      <text x="35" y="146" fill="${soft}" font-size="9.5" font-weight="750" text-anchor="end">Bass</text>
      ${bars}
      <path d="${wavePts}" fill="none" stroke="${stage === 3 ? sea : blue}" stroke-width="${stage === 3 ? 2.8 : 1.7}" class="${stage === 3 ? 'anim-flow' : ''}"/>
      <text x="196" y="205" fill="${ink}" font-size="10.8" font-weight="750" text-anchor="middle">${bpm} BPM · ${energy ? 'hohe Energie (mehr Obertöne)' : 'ruhiger Puls (weicher Verlauf)'}</text>
    </svg>`;
  }

  // 3. Illustrated Fruits & Bright 2D Feature Space (#ki/lernen)
  const fruitColor = {Rot: '#e04834', Gelb: '#f4c236', Grün: '#3ea65b', Braun: '#a67141'};
  function fruitSVG(colorName, shape) {
    const fill = fruitColor[colorName] || '#777';
    if (shape === 'rund') {
      return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 14c4-5 12-4 13 4 1 9-5 20-11 21-2 .4-2-.5-2-.5s0 .9-2 .5c-6-1-12-12-11-21 1-8 9-9 13-4Z" fill="${fill}" stroke="${ink}" stroke-width="2"/><path d="M24 14c0-5 3-8 6-9" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/><path d="M25 9c4-3 9-2 10 1-3 2-7 2-10-1Z" fill="#2c9e64"/></svg>`;
    }
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11 33c10 5 24-2 27-21 2 12-2 25-14 28-8 2-14-2-13-7Z" fill="${fill}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><path d="M36 12l3-4" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  }

  function featureSpaceSVG(training, tests, feature, evaluated) {
    const xPos = {Rot: 76, Gelb: 164, Grün: 248, Braun: 326};
    const yPos = {rund: 84, länglich: 146};
    const cost = (a, b) => Number(feature !== 'shape' && a[0] !== b[0]) + Number(feature !== 'color' && a[1] !== b[1]);
    const axes = feature === 'color'
      ? `<text x="190" y="22" fill="${red}" font-size="11.5" font-weight="800" text-anchor="middle">Nur Farbe aktiv · Form wird ignoriert!</text>`
      : feature === 'shape'
      ? `<text x="190" y="22" fill="${sea}" font-size="11.5" font-weight="800" text-anchor="middle">Nur Form aktiv · Farbe wird ignoriert</text>`
      : `<text x="190" y="22" fill="${ink}" font-size="11.5" font-weight="800" text-anchor="middle">Merkmalsraum: Farbe (links–rechts) × Form (oben–unten)</text>`;
    const grid = `<rect x="34" y="32" width="328" height="156" rx="11" fill="${white}" stroke="#d6d2c2" stroke-width="1.6"/>
      <rect x="36" y="34" width="324" height="79" rx="9" fill="#fff7e2" opacity=".55"/>
      <rect x="36" y="115" width="324" height="71" rx="9" fill="#eaf7f1" opacity=".55"/>
      <line x1="34" y1="114" x2="362" y2="114" stroke="#b9c3dc" stroke-dasharray="5 4" stroke-width="1.5"/>
      <text x="18" y="88" fill="${soft}" font-size="10" font-weight="750" text-anchor="middle">rund</text>
      <text x="18" y="150" fill="${soft}" font-size="10" font-weight="750" text-anchor="middle">lang</text>
      ${Object.entries(xPos).map(([c, x]) => `<text x="${x}" y="203" fill="${c === 'Gelb' ? '#9e7000' : fruitColor[c]}" font-size="10.8" font-weight="800" text-anchor="middle">${c}</text>`).join('')}`;
    const cellCounts = {};
    training.forEach(r => { const k = r[0] + '|' + r[1]; cellCounts[k] = (cellCounts[k] || 0) + 1; });
    const cellSeen = {};
    const trainDots = training.map((row, i) => {
      const k = row[0] + '|' + row[1];
      const total = cellCounts[k], pos = cellSeen[k] || 0;
      cellSeen[k] = pos + 1;
      const spread = total > 1 ? (pos - (total - 1) / 2) * 24 : 0;
      return {x: xPos[row[0]] + spread, y: yPos[row[1]], row, id: 'L' + (i + 1)};
    });
    let links = '', testDots = '';
    if (evaluated) {
      const tOffsets = [[-20, -32], [0, -32], [0, 26], [24, 26]];
      tests.forEach((t, ti) => {
        const [ox, oy] = tOffsets[ti] || [0, -28];
        const tx = xPos[t[0]] + ox;
        const ty = yPos[t[1]] + oy;
        let bestIdx = 0;
        training.forEach((r, ri) => { if (cost(t, r) < cost(t, training[bestIdx])) bestIdx = ri; });
        const target = trainDots[bestIdx];
        const ok = training[bestIdx][2] === t[2];
        links += `<line class="anim-flow" x1="${tx}" y1="${ty}" x2="${target.x}" y2="${target.y}" stroke="${ok ? sea : red}" stroke-width="2.4"/>`;
        testDots += `<g><rect x="${tx - 13}" y="${ty - 10}" width="26" height="20" rx="6" fill="${ok ? sea : red}" stroke="${white}" stroke-width="1.8"/>` +
          `<text x="${tx}" y="${ty + 3.5}" fill="#fff" font-size="9.5" font-weight="800" text-anchor="middle">T${ti + 1}</text></g>`;
      });
    }
    const tNodes = trainDots.map(d =>
      `<g><circle cx="${d.x}" cy="${d.y}" r="11" fill="${fruitColor[d.row[0]]}" stroke="${ink}" stroke-width="1.7"/>` +
      `<text x="${d.x}" y="${d.y + 3.5}" fill="${d.row[0] === 'Gelb' ? ink : '#fff'}" font-size="8.8" font-weight="850" text-anchor="middle">${d.id}</text></g>`
    ).join('');
    return `<div class="viz-box"><svg viewBox="0 0 380 212" aria-hidden="true"><rect width="380" height="212" fill="${paper}"/>${axes}${grid}${links}${tNodes}${testDots}</svg>` +
      `<p class="viz-caption">${evaluated ? 'Gestrichelte Linien zeigen, welches Lernbild (L) für jedes neue Testbild (T) am ähnlichsten war. Grün = richtig, Rot = verwechselt.' : 'Kreise (L1–L' + training.length + ') sind deine Lernbeispiele. Klicke auf „An neuen Beispielen prüfen“, um die Zuordnung sichtbar zu machen.'}</p></div>`;
  }

  // 4. Dot-Matrix Visualizer (#ki/fehlerquote)
  function dotMatrixHTML(separate) {
    const renderGroup = (title, ok, miss, cls) => {
      const pct = Math.round(ok * 100 / (ok + miss));
      return `<div class="dot-group ${cls}"><header><b>${title} (${ok + miss} Teile)</b><span>${ok} erkannt · ${miss} übersehen (${pct} %)</span></header>` +
        `<div class="dot-grid" aria-hidden="true">${'<i></i>'.repeat(ok)}${'<i class="miss"></i>'.repeat(miss)}</div></div>`;
    };
    return `<div class="dot-viz"><div class="dot-groups">${separate
      ? renderGroup('Gutes Licht', 84, 6, 'ok') + renderGroup('Dämmerung', 6, 4, 'warn')
      : renderGroup('Alle Testbilder gemischt', 90, 10, 'ok')}</div>` +
      `<div class="dot-legend"><span><i></i> Materialfehler erkannt</span><span><i class="miss"></i> Materialfehler übersehen</span></div></div>`;
  }

  // 5. Robot Board SVG Icons (#technik/roboter)
  function robotCellHTML(kind, sensorOn, hit) {
    if (kind === 'robot') {
      return `<svg class="${hit ? '' : 'anim-bot'}" viewBox="0 0 48 48" aria-hidden="true">
        ${sensorOn ? `<path class="anim-beam" d="M36 16 L47 8 V40 L36 32 Z" fill="${hit ? '#eb574055' : '#0f826645'}"/>` : ''}
        <rect x="7" y="13" width="28" height="22" rx="6" fill="${hit ? red : blue}" stroke="${ink}" stroke-width="2.2"/>
        <rect x="13" y="18" width="16" height="9" rx="3" fill="${mint}"/>
        <circle cx="18" cy="22.5" r="2" fill="${ink}"/><circle cx="24" cy="22.5" r="2" fill="${ink}"/>
        <circle cx="14" cy="38" r="4.5" fill="${sun}" stroke="${ink}" stroke-width="1.8"/><circle cx="28" cy="38" r="4.5" fill="${sun}" stroke="${ink}" stroke-width="1.8"/>
      </svg>`;
    }
    if (kind === 'box') {
      return `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="8" width="34" height="32" rx="5" fill="${sun}" stroke="${ink}" stroke-width="2.2"/><path d="M9 18h30M9 30h30M18 10v28M30 10v28" stroke="#9e6d1c" stroke-width="1.8"/></svg>`;
    }
    if (kind === 'goal') {
      return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 40V10" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><path d="M14 11h22l-5 8 5 8H14Z" fill="${mint}" stroke="${ink}" stroke-width="2"/></svg>`;
    }
    if (kind === 'start') {
      return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="14" fill="${sunPale}" stroke="${ink}" stroke-width="2"/><text x="24" y="29" fill="${ink}" font-size="14" font-weight="850" text-anchor="middle">S</text></svg>`;
    }
    return '';
  }

  // 6. Bright Workshop Robot Design Blueprint SVG (#technik/system)
  function robotDesignSVG(gripper, frame, presence) {
    const softGrip = gripper === 'soft', hardGrip = gripper === 'hard';
    const steady = frame === 'steady', loose = frame === 'loose';
    const sense = presence === 'sense', always = presence === 'always';
    const tilt = loose ? ' rotate(6 180 110)' : '';
    const boxCrushed = hardGrip;
    const pill = (x, text, state) => {
      const bg = state === 'ok' ? mintPale : state === 'bad' ? redPale : white;
      const fg = state === 'ok' ? sea : state === 'bad' ? red : soft;
      const bd = state === 'ok' ? '#7fd6b5' : state === 'bad' ? '#f0a698' : '#d2dae8';
      return `<rect x="${x - 53}" y="170" width="106" height="20" rx="10" fill="${bg}" stroke="${bd}" stroke-width="1.2"/>` +
        `<text x="${x}" y="183.5" fill="${fg}" font-size="9.6" font-weight="800" text-anchor="middle">${text}</text>`;
    };
    return `<div class="viz-box"><svg viewBox="0 0 360 198" aria-hidden="true">
      <rect width="360" height="198" fill="#e8f3f8"/>
      <rect x="0" y="152" width="360" height="46" fill="#f3ead8"/>
      <rect x="18" y="150" width="324" height="11" rx="5.5" fill="#d9be94" stroke="${ink}" stroke-width="1.6"/>
      <g transform="translate(0,0)${tilt}">
        ${steady
          ? `<path d="M56 150 V30 H304 V150" fill="none" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/><path d="M56 150 V30 H304 V150" fill="none" stroke="${mint}" stroke-width="4.5" stroke-linejoin="round"/>`
          : `<path d="M68 150 V42 H292 V150" fill="none" stroke="${loose ? red : '#8b99b8'}" stroke-width="5.5" stroke-dasharray="${loose ? '7 4' : ''}"/>`}
        <rect x="148" y="19" width="64" height="25" rx="7" fill="${blue}" stroke="${ink}" stroke-width="1.8"/>
        <circle class="${steady ? 'anim-pulse' : ''}" cx="180" cy="31.5" r="5.5" fill="${sun}" stroke="${ink}" stroke-width="1.4"/>
        <rect x="174" y="44" width="12" height="36" fill="${white}" stroke="${ink}" stroke-width="1.6"/>
        ${sense ? `<path class="anim-beam" d="M180 80 L132 146 H228 Z" fill="#0f826626"/>` : ''}
        ${always ? `<path d="M180 80 L162 108 M180 80 L198 108" stroke="${red}" stroke-width="2.2" stroke-dasharray="3 3"/>` : ''}
        <path d="M174 80 L144 100 V134 M186 80 L216 100 V134" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>
        <path d="M174 80 L144 100 V134 M186 80 L216 100 V134" fill="none" stroke="${softGrip ? mint : hardGrip ? red : pale}" stroke-width="4" stroke-linecap="round"/>
        ${softGrip ? `<rect x="145" y="110" width="7" height="24" rx="3" fill="${sun}" stroke="${ink}" stroke-width="1.3"/><rect x="208" y="110" width="7" height="24" rx="3" fill="${sun}" stroke="${ink}" stroke-width="1.3"/>` : ''}
      </g>
      ${boxCrushed
        ? `<path d="M154 110 L180 118 L206 110 L201 149 H159 Z" fill="${sun}" stroke="${red}" stroke-width="2.4"/><path d="M168 115 L175 133 M191 117 L184 135" stroke="${red}" stroke-width="2"/>`
        : `<rect x="152" y="108" width="56" height="41" rx="5" fill="${sun}" stroke="${ink}" stroke-width="2"/><path d="M174 108v14l6-4 6 4v-14" fill="${white}" stroke="${ink}" stroke-width="1.4"/>`}
      ${pill(62, softGrip ? 'Weiche Backen ✓' : hardGrip ? 'Quetscht Karton!' : 'Greifer wählen', softGrip ? 'ok' : hardGrip ? 'bad' : '')}
      ${pill(180, steady ? 'Fester Rahmen ✓' : loose ? 'Wackelt seitlich!' : 'Rahmen wählen', steady ? 'ok' : loose ? 'bad' : '')}
      ${pill(298, sense ? 'Sensor aktiv ✓' : always ? 'Greift blind!' : 'Sensor wählen', sense ? 'ok' : always ? 'bad' : '')}
    </svg></div>`;
  }

  // 7. Bright Animated Digital Flow SVG (#arbeit/bestellungen)
  function flowSVG(mode, shown) {
    const step = shown;
    const shared = mode === 'shared', scan = mode === 'scan';
    const midLabel = shared ? 'Gemeinsame Liste' : scan ? 'PDF-Bilddateien' : 'Papierzettel';
    const badge = step === 3
      ? (shared ? 'Verlauf: 2 → 4 (sofort synchron)' : scan ? '2 PDFs: Welche ist aktuell?' : '2 Zettel: manuell zusammenführen!')
      : step === 2
      ? (shared ? 'Lager filtert dieselbe Tabelle' : scan ? 'Lager tippt Werte vom Scan ab' : 'Zettel 27 liegt noch am Tresen')
      : 'Bestellung 27 & 28 werden erfasst';
    const tone = shared ? sea : scan ? '#b37400' : red;
    const midFill = shared ? mintPale : scan ? sunPale : redPale;
    return `<div class="viz-box flow-viz"><svg viewBox="0 0 400 152" aria-hidden="true">
      <rect width="400" height="152" fill="${paper}"/>
      ${card(14, 28, 88, 66, step >= 1 ? bluePale : white, ink, 1.8)}
      <text x="58" y="57" fill="${ink}" font-size="12.5" font-weight="800" text-anchor="middle">Verkauf</text>
      <text x="58" y="76" fill="${blue}" font-size="10.5" font-weight="750" text-anchor="middle">#27: ${step === 3 ? '4 Stk' : '2 Stk'}</text>
      <path class="${step >= 2 ? 'anim-flow' : ''}" d="M104 61 H132" stroke="${tone}" stroke-width="3" fill="none"/>
      ${card(134, 22, 132, 78, midFill, ink, 1.8)}
      <text x="200" y="49" fill="${ink}" font-size="11.2" font-weight="850" text-anchor="middle">${midLabel}</text>
      <text x="200" y="70" fill="${tone}" font-size="10.2" font-weight="750" text-anchor="middle">${shared ? 'Tabellen-Felder' : scan ? 'nur Bildpunkte' : 'Handnotiz'}</text>
      <text x="200" y="87" fill="${soft}" font-size="9.6" font-weight="700" text-anchor="middle">${shared ? 'filterbar ✓' : 'nicht filterbar'}</text>
      <path class="${step >= 2 ? 'anim-flow' : ''}" d="M268 61 H296" stroke="${tone}" stroke-width="3" fill="none"/>
      ${card(298, 28, 88, 66, step >= 2 ? (shared ? mintPale : redPale) : white, ink, 1.8)}
      <text x="342" y="57" fill="${ink}" font-size="12.5" font-weight="800" text-anchor="middle">Lager</text>
      <text x="342" y="76" fill="${step < 2 ? soft : tone}" font-size="10.2" font-weight="750" text-anchor="middle">${step < 2 ? 'wartet …' : shared ? '#27: ' + (step === 3 ? '4 Stk ✓' : '2 Stk') : 'prüft Kopien'}</text>
      <rect x="26" y="114" width="348" height="25" rx="12.5" fill="${white}" stroke="#dbd7c5"/>
      <text x="200" y="130.5" fill="${tone}" font-size="11.2" font-weight="800" text-anchor="middle">Schritt ${step}/3 · ${badge}</text>
    </svg></div>`;
  }

  // 8. Bright Live Permissions Network SVG (#arbeit/rechte)
  function permissionsSVG(levels, activeIdx) {
    const names = ['Projektteam', 'Partnerbetrieb', 'Öffentlichkeit'];
    const meta = {
      none: ['Kein Zugriff', soft, '#eef0f6'],
      read: ['Ansehen', sunInk, sunPale],
      edit: ['Bearbeiten', sea, mintPale]
    };
    const xs = [64, 180, 296];
    const pubRisk = levels[2] !== 'none';
    const lines = levels.map((lv, i) => {
      const risk = i === 2 && lv !== 'none';
      const col = risk ? red : meta[lv][1];
      const bg = risk ? redPale : meta[lv][2];
      return `<path class="${lv !== 'none' ? 'anim-flow' : ''}" d="M180 56 V76 H${xs[i]} V100" fill="none" stroke="${col}" stroke-width="${i === activeIdx ? 3.2 : 2}"/>` +
        card(xs[i] - 50, 100, 100, 48, bg, i === activeIdx ? blue : ink, i === activeIdx ? 2.4 : 1.6) +
        `<text x="${xs[i]}" y="121" fill="${ink}" font-size="11" font-weight="800" text-anchor="middle">${names[i]}</text>` +
        `<text x="${xs[i]}" y="138" fill="${col}" font-size="10" font-weight="800" text-anchor="middle">${meta[lv][0]}</text>`;
    }).join('');
    return `<div class="viz-box"><svg viewBox="0 0 360 164" aria-hidden="true">
      <rect width="360" height="164" fill="#eef3ff"/>
      ${card(106, 13, 148, 43, pubRisk ? redPale : white, pubRisk ? red : ink, 2)}
      <text x="180" y="39" fill="${pubRisk ? red : ink}" font-size="12.2" font-weight="850" text-anchor="middle">Materialliste.csv</text>
      ${lines}
    </svg></div>`;
  }

  // 9. Illustrated Job Comparison Cards (#arbeit/berufe) — all bright pastel
  const jobMeta = [
    {
      skills: [['Mechanik', 92], ['Elektronik', 78], ['Daten/Ablauf', 45]],
      svg: `<svg viewBox="0 0 220 96" aria-hidden="true"><rect width="220" height="96" rx="10" fill="#e6ebff"/><circle cx="72" cy="48" r="24" fill="${blue}" stroke="${ink}" stroke-width="2"/><circle cx="72" cy="48" r="9" fill="#e6ebff" stroke="${ink}" stroke-width="1.8"/><circle class="anim-pulse" cx="128" cy="54" r="16" fill="${sun}" stroke="${ink}" stroke-width="2"/><path d="M148 26 l28 28 m-8-28 l-20 20" stroke="${ink}" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      skills: [['Mechanik', 45], ['Elektronik', 95], ['Daten/Ablauf', 72]],
      svg: `<svg viewBox="0 0 220 96" aria-hidden="true"><rect width="220" height="96" rx="10" fill="#dff6ec"/><rect x="24" y="18" width="172" height="60" rx="10" fill="${white}" stroke="${ink}" stroke-width="2"/><path class="anim-flow" d="M36 58 H74 V34 H116 V62 H152 V40 H184" fill="none" stroke="${sea}" stroke-width="3.2"/><circle class="anim-pulse" cx="184" cy="40" r="6" fill="${sun}" stroke="${ink}" stroke-width="1.8"/></svg>`
    },
    {
      skills: [['Mechanik', 20], ['Elektronik', 40], ['Daten/Ablauf', 96]],
      svg: `<svg viewBox="0 0 220 96" aria-hidden="true"><rect width="220" height="96" rx="10" fill="#fff2c2"/><rect x="26" y="18" width="76" height="60" rx="8" fill="${white}" stroke="${ink}" stroke-width="2"/><rect x="36" y="30" width="54" height="7" rx="3" fill="${blue}"/><rect x="36" y="44" width="42" height="7" rx="3" fill="${sea}"/><rect x="36" y="58" width="48" height="7" rx="3" fill="${sun}"/><path class="anim-flow" d="M106 48 H134" stroke="${blue}" stroke-width="3"/><rect x="138" y="24" width="56" height="48" rx="8" fill="${blue}" stroke="${ink}" stroke-width="2"/><text x="166" y="53" fill="#fff" font-size="13" font-weight="800" text-anchor="middle">Team</text></svg>`
    }
  ];

  function jobCardsHTML(leftIdx, rightIdx, jobs) {
    return `<div class="job-cards">${[leftIdx, rightIdx].map(idx => {
      const m = jobMeta[idx], j = jobs[idx];
      return `<article class="job-card">${m.svg}<h3>${esc(j.name)}</h3><div class="job-skills">${m.skills.map(([k, v]) =>
        `<div><span>${k}</span><span class="meter"><i style="width:${v}%"></i></span></div>`).join('')}</div></article>`;
    }).join('')}</div>`;
  }

  // 10. Privacy Filter Shield (#ki-nutzen/daten)
  function redactShieldHTML(checked) {
    const risks = ['Name', 'E-Mail', 'Zugangscode'].filter((_, i) => checked[i]);
    const ok = ['Tätigkeit', 'Ergebnis', 'Lernpunkt'].filter((_, i) => checked[i + 3]);
    const safe = risks.length === 0 && ok.length === 3;
    return `<div class="shield-bar ${safe ? 'safe' : risks.length ? 'warn' : ''}">
      <svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 3 L31 8 V17 C31 25 25 31 18 34 C11 31 5 25 5 17 V8 Z" fill="${safe ? sea : risks.length ? red : '#7380a0'}"/>` +
      `<path d="${safe ? 'M12 18 l4 4 l8-9' : 'M18 11 v9 M18 24 v2'}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div><div>${safe ? 'Datensparsame Eingabe bereit für den KI-Chat' : risks.length ? risks.length + ' sensible Angabe(n) würden an den KI-Chat gesendet' : 'Wähle die drei Sachangaben für die Zusammenfassung'}</div>
      <div class="shield-pills">${risks.map(r => `<span class="risk">⚠ ${r}</span>`).join('')}${ok.map(o => `<span class="ok">✓ ${o}</span>`).join('')}</div></div></div>`;
  }

  // 11. Bright Subscription Cost Curve SVG (#online/abo)
  function costChartSVG(months, bundle) {
    const priceA = 9 + (bundle ? 4 : 0);
    const maxY = Math.max(11 * priceA, 12 * 7, 90);
    const px = m => 42 + (m - 1) * (306 / 11);
    const py = c => 146 - (c / maxY) * 110;
    const ptsA = Array.from({length: 12}, (_, i) => `${i === 0 ? 'M' : 'L'}${px(i + 1).toFixed(1)} ${py(i * priceA).toFixed(1)}`).join(' ');
    const ptsB = Array.from({length: 12}, (_, i) => `${i === 0 ? 'M' : 'L'}${px(i + 1).toFixed(1)} ${py((i + 1) * 7).toFixed(1)}`).join(' ');
    const curX = px(months), curA = (months - 1) * priceA, curB = months * 7;
    return `<div class="viz-box" style="margin-top:.9rem"><svg viewBox="0 0 366 178" aria-hidden="true">
      <rect width="366" height="178" fill="${paper}"/>
      <rect x="42" y="30" width="310" height="116" rx="8" fill="${white}" stroke="#dedad0"/>
      <line x1="42" y1="88" x2="352" y2="88" stroke="#eceae2" stroke-dasharray="4 4"/>
      <line x1="${curX.toFixed(1)}" y1="30" x2="${curX.toFixed(1)}" y2="146" stroke="#d99416" stroke-dasharray="4 3" stroke-width="2"/>
      <path d="${ptsA}" fill="none" stroke="${red}" stroke-width="3"/>
      <path d="${ptsB}" fill="none" stroke="${sea}" stroke-width="3"/>
      <circle cx="${curX.toFixed(1)}" cy="${py(curA).toFixed(1)}" r="5.8" fill="${red}" stroke="${white}" stroke-width="2"/>
      <circle cx="${curX.toFixed(1)}" cy="${py(curB).toFixed(1)}" r="5.8" fill="${sea}" stroke="${white}" stroke-width="2"/>
      <text x="42" y="166" fill="${soft}" font-size="10.2" font-weight="700">1 Mon.</text>
      <text x="${curX.toFixed(1)}" y="166" fill="${sunInk}" font-size="10.8" font-weight="850" text-anchor="middle">${months} Mon.</text>
      <text x="348" y="166" fill="${soft}" font-size="10.2" font-weight="700" text-anchor="end">12 Mon.</text>
      <text x="46" y="21" fill="${red}" font-size="11" font-weight="800">● Tarif A (${priceA} €/Mon. ab M2)</text>
      <text x="220" y="21" fill="${sea}" font-size="11" font-weight="800">● Tarif B (7 €/Mon.)</text>
    </svg></div>`;
  }

  // 12. A/B Test Visual Bars (#online/zahlen)
  function abMetricsHTML() {
    const rows = [
      ['Zusatzpaket gewählt', 32, 48, false],
      ['Preis richtig genannt', 73, 45, false],
      ['Später Kosten beanstandet', 3, 14, true]
    ];
    return `<div class="ab-bars" aria-hidden="true">${rows.map(([title, a, b, alert]) =>
      `<div class="ab-row"><header>${title} (von je 100 Personen)</header><div class="ab-pair">` +
      `<div class="ab-line a"><span>Fassung A</span><span class="meter"><i style="width:${a}%"></i></span><b>${a} %</b></div>` +
      `<div class="ab-line b ${alert ? 'alert' : ''}"><span>Fassung B</span><span class="meter"><i style="width:${b}%"></i></span><b>${b} %</b></div>` +
      `</div></div>`
    ).join('')}</div>`;
  }

  // 13. Controlled AI Experiment Parameter Bar (#bilder/versuchsplan)
  const expRuns = [
    {id: 'A', prompt: 'Grüner Baum', seed: '24', ver: 'v1'},
    {id: 'B', prompt: 'Blauer Baum', seed: '25', ver: 'v1'},
    {id: 'C', prompt: 'Blauer Baum', seed: '24', ver: 'v1'},
    {id: 'D', prompt: 'Blauer Baum', seed: '24', ver: 'v2'}
  ];
  function experimentBoardHTML(activePair) {
    const picked = new Set((activePair || '').split(''));
    const pairItems = expRuns.filter(r => picked.has(r.id));
    const diffs = pairItems.length === 2 ? [
      pairItems[0].prompt !== pairItems[1].prompt ? 'Beschreibung' : '',
      pairItems[0].seed !== pairItems[1].seed ? 'Startzahl' : '',
      pairItems[0].ver !== pairItems[1].ver ? 'Werkzeugstand' : ''
    ].filter(Boolean) : [];
    const cards = expRuns.map(r => {
      const on = picked.has(r.id);
      return `<div class="exp-card ${on ? 'active' : ''}">
        <div class="exp-id">${r.id}</div>
        <div class="exp-tags"><span class="${diffs.includes('Beschreibung') && on ? 'diff' : ''}">${r.prompt}</span><span class="${diffs.includes('Startzahl') && on ? 'diff' : ''}">Seed ${r.seed}</span><span class="${diffs.includes('Werkzeugstand') && on ? 'diff' : ''}">${r.ver}</span></div>
      </div>`;
    }).join('');
    const note = pairItems.length === 2
      ? (diffs.length === 1
        ? `Fairer Vergleich (${activePair[0]} & ${activePair[1]}): Nur <strong>${diffs[0]}</strong> ändert sich – die anderen beiden bleiben fest.`
        : `Achtung (${activePair[0]} & ${activePair[1]}): Gleichzeitig ändern sich <strong>${diffs.join(' & ')}</strong> – kein eindeutiger Vergleich!`)
      : 'Wähle unten ein Bildpaar, um direkt zu sehen, welche Parameter sich gleichzeitig ändern.';
    return `<div class="exp-board"><div class="exp-grid">${cards}</div><p class="exp-note ${diffs.length > 1 ? 'warn' : diffs.length === 1 ? 'ok' : ''}">${note}</p></div>`;
  }

  // 14. Bright 2-Track Audio Mix & Release Console (#ton/tonfreigabe)
  function audioReviewSVG(checked) {
    const ducked = checked.includes(0);
    const rights = checked.includes(1);
    const speaker = checked.includes(3);
    const voiceBars = Array.from({length: 28}, (_, i) => {
      const h = (i >= 6 && i <= 11) || (i >= 18 && i <= 23) ? 14 + (i % 3) * 6 : 4 + (i % 2) * 3;
      return `<rect x="${(72 + i * 10.2).toFixed(1)}" y="${58 - h / 2}" width="6.2" height="${h}" rx="3" fill="${sea}"/>`;
    }).join('');
    const musicBars = Array.from({length: 28}, (_, i) => {
      const clash = (i >= 7 && i <= 10) || (i >= 19 && i <= 22);
      const h = clash ? (ducked ? 9 : 26) : 15 + (i % 4) * 3;
      const col = clash ? (ducked ? '#2aa37c' : red) : blue;
      return `<rect x="${(72 + i * 10.2).toFixed(1)}" y="${108 - h / 2}" width="6.2" height="${h}" rx="3" fill="${col}" class="${clash && !ducked ? 'anim-wave' : ''}"/>`;
    }).join('');
    const warnBoxes = ducked ? '' : `<rect x="139" y="38" width="44" height="86" rx="8" fill="#cf48301c" stroke="${red}" stroke-dasharray="4 3" stroke-width="1.6"/>
      <rect x="261" y="38" width="44" height="86" rx="8" fill="#cf48301c" stroke="${red}" stroke-dasharray="4 3" stroke-width="1.6"/>`;
    const badge = (x, w, text, ok, warn) => {
      const bg = ok ? mintPale : warn ? redPale : sunPale;
      const fg = ok ? sea : warn ? red : sunInk;
      const bd = ok ? '#7fd6b5' : warn ? '#f0a698' : '#edd174';
      return `<rect x="${x}" y="135" width="${w}" height="21" rx="10.5" fill="${bg}" stroke="${bd}" stroke-width="1.2"/>` +
        `<text x="${x + w / 2}" y="149" fill="${fg}" font-size="9.6" font-weight="800" text-anchor="middle">${text}</text>`;
    };
    return `<div class="viz-box audio-viz"><svg viewBox="0 0 380 166" aria-hidden="true">
      <rect width="380" height="166" fill="#f5f1ff"/>
      <text x="16" y="24" fill="${ink}" font-size="11.8" font-weight="800">Export-Check: Sprache vs. generierte Musikspur</text>
      <rect x="68" y="40" width="296" height="36" rx="8" fill="#e9f9f2"/>
      <rect x="68" y="90" width="296" height="36" rx="8" fill="#eaeeff"/>
      ${warnBoxes}
      <text x="62" y="61" fill="${sea}" font-size="10.2" font-weight="800" text-anchor="end">Sprache</text>
      <text x="62" y="111" fill="${blue}" font-size="10.2" font-weight="800" text-anchor="end">KI-Musik</text>
      ${voiceBars}${musicBars}
      ${badge(16, 110, ducked ? '✓ Mix abgesenkt' : '⚠ Musik übertönt', ducked, !ducked)}
      ${badge(135, 112, rights ? '✓ Rechte geprüft' : '⚠ Tarif: Vorschau', rights, false)}
      ${badge(256, 108, speaker ? '✓ Speaker-Test' : '○ Speaker-Test', speaker, false)}
    </svg></div>`;
  }

  RL.visuals = {
    aiTimelineHTML: () => `<section class="tech-stage" id="ai-timeline">
      <div class="tech-stage-head"><h2>Wie sich KI-Technik entwickelt hat</h2><span class="tech-badge">Interaktive Zeitleiste · 1956 bis heute</span></div>
      <div class="tech-tabs" role="group" aria-label="Epoche wählen">${eras.map((e, i) => `<button type="button" data-era="${i}" aria-pressed="${i === 0}">${e.year} · ${e.title}</button>`).join('')}</div>
      <div class="tech-canvas-grid"><div class="tech-svg-box" id="era-svg"></div><dl class="tech-facts" id="era-facts"></dl></div>
    </section>`,
    bindAiTimeline: () => {
      const root = get('ai-timeline');
      if (!root) return;
      const btns = [...root.querySelectorAll('[data-era]')];
      const show = idx => {
        const e = eras[idx];
        btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
        get('era-svg').innerHTML = e.svg();
        get('era-facts').innerHTML =
          `<div><dt>Eingabe</dt><dd>${e.input}</dd></div>` +
          `<div><dt>Technik dahinter</dt><dd>${e.engine}</dd></div>` +
          `<div><dt>Ausgabe</dt><dd>${e.output}</dd></div>` +
          `<div><dt>Typische Grenze</dt><dd>${e.limit}</dd></div>`;
      };
      btns.forEach((b, i) => b.onclick = () => show(i));
      show(0);
    },

    musicPipelineHTML: () => `<section class="tech-stage" id="music-pipeline">
      <div class="tech-stage-head"><h2>Vom Textauftrag zur Tonspur</h2><span class="tech-badge">KI-Musikpipeline · interaktiv</span></div>
      <div class="tech-tabs" role="group" aria-label="Pipeline-Schritt wählen">${audioStages.map((s, i) => `<button type="button" data-stage="${i}" aria-pressed="${i === 0}">${s.label}</button>`).join('')}</div>
      <div class="tech-canvas-grid"><div class="tech-svg-box" id="music-pipe-svg"></div>
        <div><dl class="tech-facts" id="music-pipe-info"></dl>
        <div class="actions" style="margin-top:.85rem"><button type="button" class="secondary" id="pipe-bpm">Tempo: 90 BPM</button><button type="button" class="secondary" id="pipe-energy">Stimmung: Ruhig</button><button type="button" id="pipe-play">${RL.icon('play')} Klangprobe</button></div></div></div>
    </section>`,
    bindMusicPipeline: () => {
      const root = get('music-pipeline');
      if (!root) return () => {};
      let stage = 0, bpm = 90, energy = 0, ctx, timer;
      const btns = [...root.querySelectorAll('[data-stage]')];
      const stop = () => { clearInterval(timer); timer = null; };
      const draw = () => {
        const s = audioStages[stage];
        btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === stage)));
        get('music-pipe-svg').innerHTML = spectrogramSVG(stage, bpm, energy);
        get('music-pipe-info').innerHTML = `<div><dt>${s.label}</dt><dd><strong>${s.title}</strong><br>${s.desc}</dd></div>`;
        get('pipe-bpm').textContent = 'Tempo: ' + bpm + ' BPM';
        get('pipe-energy').textContent = 'Stimmung: ' + (energy ? 'Treibend' : 'Ruhig');
      };
      btns.forEach((b, i) => b.onclick = () => { stage = i; draw(); });
      get('pipe-bpm').onclick = () => { bpm = bpm === 90 ? 120 : 90; draw(); };
      get('pipe-energy').onclick = () => { energy = 1 - energy; draw(); };
      get('pipe-play').onclick = () => {
        stop();
        try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume().catch(() => {}); } catch { return; }
        const notes = energy ? [220, 261.6, 329.6, 392, 329.6, 440, 392, 523.3] : [220, 246.9, 261.6, 329.6, 293.7, 261.6, 246.9, 220];
        let step = 0;
        const ms = Math.round(60000 / bpm / 2);
        const tick = () => {
          if (step >= notes.length) { stop(); return; }
          const osc = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
          osc.type = energy ? 'triangle' : 'sine';
          osc.frequency.value = notes[step++];
          osc.connect(g); g.connect(ctx.destination);
          g.gain.setValueAtTime(0.11, t); g.gain.exponentialRampToValueAtTime(0.001, t + ms / 1000 * 0.9);
          osc.start(t); osc.stop(t + ms / 1000);
        };
        tick(); timer = setInterval(tick, ms);
      };
      draw();
      return () => { stop(); ctx?.close().catch(() => {}); ctx = null; };
    },

    fruitCardsHTML: (rows, prefix, results) => `<div class="fruit-cards">${rows.map((r, i) => {
      const cls = results ? (results[i] ? 'hit' : 'miss') : '';
      return `<div class="fruit-card ${cls}">${fruitSVG(r[0], r[1])}<strong>${prefix}${i + 1} · ${r[2]}</strong><span>${r[0]}, ${r[1]}</span></div>`;
    }).join('')}</div>`,
    featureSpaceSVG,
    dotMatrixHTML,
    robotCellHTML,
    robotDesignSVG,
    flowSVG,
    permissionsSVG,
    jobCardsHTML,
    redactShieldHTML,
    costChartSVG,
    abMetricsHTML,
    experimentBoardHTML,
    audioReviewSVG
  };
})();
