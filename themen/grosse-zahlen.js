// ===== Thema: Große Zahlen und schriftliches Rechnen (Mathematik, Klasse 3/4) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "gzr-"  (gzr-ue-… = Übungen, gzr-t-… = Abschlusstest)
//
// Klasse 3/4: kurze, kindgerechte Sätze, 4 Antworten pro Frage.
// Mathe-Text: keinen Doppelpunkt als Satzzeichen (er bedeutet "geteilt durch").
// Große Zahlen mit Leerzeichen in Dreiergruppen, zusammengehalten mit &nbsp;
// (z. B. 352&nbsp;418). Schriftliche Subtraktion: Das Verfahren, wie der Übertrag
// notiert wird, lernt das Kind in der Schule. Hier nur Ergebnis und Probe.

THEMEN.push({
  id: "grosse-zahlen",
  titel: "Große Zahlen und schriftliches Rechnen",
  fach: "Mathematik",
  stufe: "3/4",

  // ===== Einführung =====
  einfuehrung: [
    // Seite 1
    `<h2>Die Stellenwerttafel</h2>
     <table class="wertetabelle">
       <tr><th>HT</th><th>ZT</th><th>T</th><th>H</th><th>Z</th><th>E</th></tr>
       <tr><td>3</td><td>5</td><td>2</td><td>4</td><td>1</td><td>8</td></tr>
     </table>
     <p class="formel">352&nbsp;418</p>
     <p>HT = Hunderttausender, ZT = Zehntausender, T = Tausender,
        H = Hunderter, Z = Zehner, E = Einer</p>
     <p class="beispiel"><strong>Merke</strong><br>
        10 Hunderttausender sind eine <strong>Million</strong> → 1&nbsp;000&nbsp;000</p>`,

    // Seite 2
    `<h2>Nachbarzahlen und Runden</h2>
     <p>Der <strong>Vorgänger</strong> ist 1 weniger, der <strong>Nachfolger</strong>
        1 mehr.</p>
     <p class="formel">4&nbsp;737 ← 4&nbsp;738 → 4&nbsp;739</p>
     <p><strong>Runden</strong> → Schau auf die Ziffer rechts von der Rundungsstelle.<br>
        0, 1, 2, 3, 4 → abrunden<br>
        5, 6, 7, 8, 9 → aufrunden</p>
     <p class="beispiel"><strong>Beispiel</strong><br>
        4&nbsp;738 auf Hunderter → 4&nbsp;700 (denn 3 → abrunden)<br>
        4&nbsp;738 auf Tausender → 5&nbsp;000 (denn 7 → aufrunden)</p>`,

    // Seite 3
    `<h2>Schriftlich addieren</h2>
     <p>Schreibe die Zahlen genau untereinander, Einer unter Einer.
        Rechne von rechts nach links.</p>
     <table class="wertetabelle">
       <tr><th></th><th>T</th><th>H</th><th>Z</th><th>E</th></tr>
       <tr><td></td><td>2</td><td>4</td><td>5</td><td>7</td></tr>
       <tr><td>+</td><td>1</td><td>3</td><td>8</td><td>6</td></tr>
       <tr><td></td><td></td><td>1</td><td>1</td><td></td></tr>
       <tr><th>=</th><th>3</th><th>8</th><th>4</th><th>3</th></tr>
     </table>
     <p class="beispiel">7&nbsp;+&nbsp;6 = 13 → schreibe 3, merke 1 (Übertrag).
        Dann 5&nbsp;+&nbsp;8&nbsp;+&nbsp;1 = 14 → schreibe 4, merke 1.</p>`,

    // Seite 4
    `<h2>Schriftlich subtrahieren</h2>
     <p>Auch hier stehen die Zahlen genau untereinander. Du rechnest von rechts nach
        links. Wie du den Übertrag schreibst, lernst du in der Schule.</p>
     <p class="formel">5&nbsp;302 − 1&nbsp;847 = 3&nbsp;455</p>
     <p>Mit der <strong>Probe</strong> prüfst du dein Ergebnis. Rechne das Ergebnis
        plus die abgezogene Zahl.</p>
     <p class="formel">3&nbsp;455 + 1&nbsp;847 = 5&nbsp;302 ✓</p>`,

    // Seite 5
    `<h2>Der Überschlag</h2>
     <p>Vor dem Rechnen kannst du das Ergebnis schätzen. Runde die Zahlen und rechne
        im Kopf.</p>
     <p class="formel">2&nbsp;457 + 1&nbsp;386</p>
     <p class="formel">≈ 2&nbsp;500 + 1&nbsp;400 = 3&nbsp;900</p>
     <p class="beispiel">Das genaue Ergebnis 3&nbsp;843 liegt nah an 3&nbsp;900.
        Es passt! Das Zeichen ≈ heißt „ist ungefähr“.</p>
     <p>Super! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "gzr-ue-001",
      frage: "Was bedeutet die 5 in 352&nbsp;418?",
      antworten: ["5 Zehntausender", "5 Tausender", "5 Hunderttausender", "5 Hunderter"],
      richtig: 0,
      erklaerung: "Die 5 steht an der zweiten Stelle von links, bei den Zehntausendern (ZT)."
    },
    {
      id: "gzr-ue-002",
      frage: "Wie schreibt man vierzigtausendsechzig?",
      antworten: ["40&nbsp;060", "40&nbsp;600", "46&nbsp;000", "4&nbsp;060"],
      richtig: 0,
      erklaerung: "Vierzigtausend → 40&nbsp;000. Dazu sechzig → 40&nbsp;060. Hunderter und Einer sind 0."
    },
    {
      id: "gzr-ue-003",
      frage: "Was ist der Nachfolger von 69&nbsp;999?",
      antworten: ["70&nbsp;000", "69&nbsp;998", "60&nbsp;000", "70&nbsp;999"],
      richtig: 0,
      erklaerung: "Der Nachfolger ist 1 mehr → 69&nbsp;999&nbsp;+&nbsp;1 = 70&nbsp;000."
    },
    {
      id: "gzr-ue-004",
      frage: "Runde 4&nbsp;738 auf Hunderter.",
      antworten: ["4&nbsp;700", "4&nbsp;800", "4&nbsp;740", "5&nbsp;000"],
      richtig: 0,
      erklaerung: "Rechts von der Hunderterstelle steht eine 3. Bei 0 bis 4 rundest du ab → 4&nbsp;700."
    },
    {
      id: "gzr-ue-005",
      frage: "Zwischen welchen Nachbartausendern liegt 26&nbsp;480?",
      antworten: ["26&nbsp;000 und 27&nbsp;000", "26&nbsp;400 und 26&nbsp;500", "20&nbsp;000 und 30&nbsp;000", "25&nbsp;000 und 26&nbsp;000"],
      richtig: 0,
      erklaerung: "26&nbsp;480 liegt zwischen den vollen Tausendern 26&nbsp;000 und 27&nbsp;000."
    },
    {
      id: "gzr-ue-006",
      frage: "3&nbsp;568 + 2&nbsp;475 = ?",
      antworten: ["6&nbsp;043", "5&nbsp;943", "6&nbsp;033", "6&nbsp;143"],
      richtig: 0,
      erklaerung: "8&nbsp;+&nbsp;5 = 13, merke 1. 6&nbsp;+&nbsp;7&nbsp;+&nbsp;1 = 14, merke 1. 5&nbsp;+&nbsp;4&nbsp;+&nbsp;1 = 10, merke 1. 3&nbsp;+&nbsp;2&nbsp;+&nbsp;1 = 6 → 6&nbsp;043."
    },
    {
      id: "gzr-ue-007",
      frage: "Welcher Überschlag passt zu 4&nbsp;890 + 3&nbsp;120?",
      antworten: ["5&nbsp;000 + 3&nbsp;000", "4&nbsp;000 + 3&nbsp;000", "5&nbsp;000 + 4&nbsp;000", "4&nbsp;000 + 4&nbsp;000"],
      richtig: 0,
      erklaerung: "4&nbsp;890 ist ungefähr 5&nbsp;000 und 3&nbsp;120 ist ungefähr 3&nbsp;000."
    },
    {
      id: "gzr-ue-008",
      frage: "7&nbsp;000 − 2&nbsp;650 = ?",
      antworten: ["4&nbsp;350", "5&nbsp;350", "4&nbsp;450", "5&nbsp;650"],
      richtig: 0,
      erklaerung: "Probe → 4&nbsp;350&nbsp;+&nbsp;2&nbsp;650 = 7&nbsp;000. Es stimmt!"
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "gzr-t-001",
      frage: "Welche Zahl hat 6&nbsp;HT, 0&nbsp;ZT, 3&nbsp;T, 2&nbsp;H, 0&nbsp;Z und 5&nbsp;E?",
      antworten: ["603&nbsp;205", "630&nbsp;205", "603&nbsp;250", "63&nbsp;205"],
      richtig: 0,
      erklaerung: "Trage die Ziffern der Reihe nach ein → 6, 0, 3, 2, 0, 5. Das ist 603&nbsp;205."
    },
    {
      id: "gzr-t-002",
      frage: "Was bedeutet die 7 in 175&nbsp;300?",
      antworten: ["7 Zehntausender", "7 Tausender", "7 Hunderter", "7 Hunderttausender"],
      richtig: 0,
      erklaerung: "175&nbsp;300 hat 1 Hunderttausender, 7 Zehntausender und 5 Tausender."
    },
    {
      id: "gzr-t-003",
      frage: "Wie viele Tausender hat eine Million?",
      antworten: ["1&nbsp;000", "100", "10&nbsp;000", "10"],
      richtig: 0,
      erklaerung: "1&nbsp;000 mal 1&nbsp;000 ist 1&nbsp;000&nbsp;000. Eine Million hat also 1&nbsp;000 Tausender."
    },
    {
      id: "gzr-t-004",
      frage: "Was ist der Vorgänger von 500&nbsp;000?",
      antworten: ["499&nbsp;999", "500&nbsp;001", "499&nbsp;000", "400&nbsp;999"],
      richtig: 0,
      erklaerung: "Der Vorgänger ist 1 weniger → 500&nbsp;000&nbsp;−&nbsp;1 = 499&nbsp;999."
    },
    {
      id: "gzr-t-005",
      frage: "Welche Zahl ist am größten?",
      antworten: ["98&nbsp;765", "89&nbsp;765", "98&nbsp;675", "97&nbsp;865"],
      richtig: 0,
      erklaerung: "Vergleiche von links. 98&nbsp;765 und 98&nbsp;675 beginnen gleich. Bei den Hundertern ist 7 größer als 6."
    },
    {
      id: "gzr-t-006",
      frage: "Runde 62&nbsp;513 auf Tausender.",
      antworten: ["63&nbsp;000", "62&nbsp;000", "62&nbsp;500", "60&nbsp;000"],
      richtig: 0,
      erklaerung: "Rechts von der Tausenderstelle steht eine 5. Bei 5 bis 9 rundest du auf → 63&nbsp;000."
    },
    {
      id: "gzr-t-007",
      frage: "Runde 3&nbsp;449 auf Hunderter.",
      antworten: ["3&nbsp;400", "3&nbsp;500", "3&nbsp;450", "3&nbsp;000"],
      richtig: 0,
      erklaerung: "Wichtig ist nur die Zehnerziffer, und die ist 4. Also abrunden → 3&nbsp;400."
    },
    {
      id: "gzr-t-008",
      frage: "Zwischen welchen Nachbarhundertern liegt 8&nbsp;362?",
      antworten: ["8&nbsp;300 und 8&nbsp;400", "8&nbsp;000 und 9&nbsp;000", "8&nbsp;360 und 8&nbsp;370", "8&nbsp;200 und 8&nbsp;300"],
      richtig: 0,
      erklaerung: "8&nbsp;362 liegt zwischen den vollen Hundertern 8&nbsp;300 und 8&nbsp;400."
    },
    {
      id: "gzr-t-009",
      frage: "4&nbsp;275 + 3&nbsp;548 = ?",
      antworten: ["7&nbsp;823", "7&nbsp;813", "7&nbsp;723", "8&nbsp;823"],
      richtig: 0,
      erklaerung: "5&nbsp;+&nbsp;8 = 13, merke 1. 7&nbsp;+&nbsp;4&nbsp;+&nbsp;1 = 12, merke 1. 2&nbsp;+&nbsp;5&nbsp;+&nbsp;1 = 8. 4&nbsp;+&nbsp;3 = 7 → 7&nbsp;823."
    },
    {
      id: "gzr-t-010",
      frage: "6&nbsp;204 − 2&nbsp;718 = ?",
      antworten: ["3&nbsp;486", "4&nbsp;514", "3&nbsp;586", "4&nbsp;486"],
      richtig: 0,
      erklaerung: "Probe → 3&nbsp;486&nbsp;+&nbsp;2&nbsp;718 = 6&nbsp;204. Es stimmt!"
    },
    {
      id: "gzr-t-011",
      frage: "Mit welcher Aufgabe prüfst du 9&nbsp;150 − 4&nbsp;375 = 4&nbsp;775?",
      antworten: ["4&nbsp;775 + 4&nbsp;375", "4&nbsp;775 − 4&nbsp;375", "9&nbsp;150 + 4&nbsp;375", "9&nbsp;150 + 4&nbsp;775"],
      richtig: 0,
      erklaerung: "Ergebnis plus abgezogene Zahl → 4&nbsp;775&nbsp;+&nbsp;4&nbsp;375 = 9&nbsp;150. Die Probe stimmt."
    },
    {
      id: "gzr-t-012",
      frage: "Ein Zoo hat im Juli 38&nbsp;920 Gäste und im August 41&nbsp;150. Wie viele sind das ungefähr zusammen?",
      antworten: ["etwa 80&nbsp;000", "etwa 70&nbsp;000", "etwa 90&nbsp;000", "etwa 8&nbsp;000"],
      richtig: 0,
      erklaerung: "Überschlag → 39&nbsp;000&nbsp;+&nbsp;41&nbsp;000 = 80&nbsp;000."
    }
  ]
});
