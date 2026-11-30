// ===== Thema: Plus und Minus bis 20 (Mathematik, Klasse 1/2) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "pm-"  (pm-ue-… = Übungen, pm-t-… = Abschlusstest)
//
// Klasse 1/2: sehr kurze Sätze, nur 3 Antworten pro Frage.
// Mathe-Text: keinen Doppelpunkt als Satzzeichen (er bedeutet "geteilt durch").

THEMEN.push({
  id: "plus-minus-20",
  titel: "Plus und Minus bis 20",
  fach: "Mathematik",
  stufe: "1/2",

  // ===== Einführung: wenige, sehr kurze Seiten =====
  einfuehrung: [
    // Seite 1
    `<h2>Plus und Minus</h2>
     <p><strong>Plus</strong> heißt dazutun.</p>
     <p class="formel">🍎🍎🍎 + 🍎🍎 = 5</p>
     <p><strong>Minus</strong> heißt wegnehmen.</p>
     <p class="formel">🍪🍪🍪🍪 − 🍪 = 3</p>`,

    // Seite 2
    `<h2>Die Umkehraufgabe</h2>
     <p>Jede Plusaufgabe hat eine Minusaufgabe als Partner.</p>
     <p class="formel">7 + 5 = 12</p>
     <p class="formel">12 − 5 = 7</p>
     <p class="beispiel">Mit der Minusaufgabe kannst du deine Plusaufgabe prüfen.</p>`,

    // Seite 3
    `<h2>Nachbarzahlen</h2>
     <p class="formel">9 ← 10 → 11</p>
     <p>Der <strong>Vorgänger</strong> ist eins weniger.<br>
        Der <strong>Nachfolger</strong> ist eins mehr.</p>
     <p class="formel">8 &gt; 5 &nbsp; &nbsp; 3 &lt; 7 &nbsp; &nbsp; 4 = 4</p>
     <p class="beispiel">🐊 Das Krokodil-Maul ist immer offen zur größeren Zahl.</p>`,

    // Seite 4
    `<h2>Verdoppeln und Halbieren</h2>
     <p><strong>Verdoppeln</strong> heißt die gleiche Zahl noch einmal dazu.</p>
     <p class="formel">👟👟👟 + 👟👟👟 = 6</p>
     <p><strong>Halbieren</strong> heißt gerecht in zwei Teile teilen.</p>
     <p class="formel">🍬🍬🍬🍬 → 🍬🍬 und 🍬🍬</p>
     <p>Super! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "pm-ue-001",
      frage: "🍎🍎🍎 + 🍎🍎 = ?",
      antworten: ["5", "4", "6"],
      richtig: 0,
      erklaerung: "3 Äpfel und 2 Äpfel sind zusammen 5 Äpfel."
    },
    {
      id: "pm-ue-002",
      frage: "8 + 5 = ?",
      antworten: ["13", "12", "14"],
      richtig: 0,
      erklaerung: "8 + 2 = 10. Dann noch 3 dazu → 13."
    },
    {
      id: "pm-ue-003",
      frage: "15 − 6 = ?",
      antworten: ["9", "8", "11"],
      richtig: 0,
      erklaerung: "15 − 5 = 10. Dann noch 1 weg → 9."
    },
    {
      id: "pm-ue-004",
      frage: "Was ist der Nachfolger von 13?",
      antworten: ["14", "12", "15"],
      richtig: 0,
      erklaerung: "Der Nachfolger ist eins mehr. 13 + 1 = 14."
    },
    {
      id: "pm-ue-005",
      frage: "Welches Zeichen passt? 9&nbsp;__&nbsp;6",
      antworten: ["&gt;", "&lt;", "="],
      richtig: 0,
      erklaerung: "9 ist größer als 6. Das Krokodil-Maul ist offen zur 9."
    },
    {
      id: "pm-ue-006",
      frage: "Verdopple die 6.",
      antworten: ["12", "7", "3"],
      richtig: 0,
      erklaerung: "6 + 6 = 12. Toll gemacht!"
    }
  ],

  // ===== Abschlusstest (5 Fragen werden gezogen) =====
  test: [
    {
      id: "pm-t-001",
      frage: "7 + 6 = ?",
      antworten: ["13", "12", "14"],
      richtig: 0,
      erklaerung: "7 + 3 = 10. Dann noch 3 dazu → 13."
    },
    {
      id: "pm-t-002",
      frage: "12 − 4 = ?",
      antworten: ["8", "7", "9"],
      richtig: 0,
      erklaerung: "12 − 2 = 10. Dann noch 2 weg → 8."
    },
    {
      id: "pm-t-003",
      frage: "9 + 4 = 13. Welche Umkehraufgabe passt?",
      antworten: ["13 − 4 = 9", "9 − 4 = 5", "13 + 4 = 17"],
      richtig: 0,
      erklaerung: "Du nimmst die 4 wieder weg. Dann bist du wieder bei 9."
    },
    {
      id: "pm-t-004",
      frage: "Was ist der Vorgänger von 10?",
      antworten: ["9", "11", "8"],
      richtig: 0,
      erklaerung: "Der Vorgänger ist eins weniger. 10 − 1 = 9."
    },
    {
      id: "pm-t-005",
      frage: "Welches Zeichen passt? 7&nbsp;__&nbsp;12",
      antworten: ["&lt;", "&gt;", "="],
      richtig: 0,
      erklaerung: "7 ist kleiner als 12. Das Krokodil-Maul ist offen zur 12."
    },
    {
      id: "pm-t-006",
      frage: "Welches Zeichen passt? 5&nbsp;+&nbsp;5&nbsp;__&nbsp;10",
      antworten: ["=", "&lt;", "&gt;"],
      richtig: 0,
      erklaerung: "5 + 5 ist 10. Beide Seiten sind gleich."
    },
    {
      id: "pm-t-007",
      frage: "Halbiere die 14.",
      antworten: ["7", "6", "28"],
      richtig: 0,
      erklaerung: "7 und 7 sind 14. Die Hälfte von 14 ist 7."
    },
    {
      id: "pm-t-008",
      frage: "Verdopple die 9.",
      antworten: ["18", "10", "16"],
      richtig: 0,
      erklaerung: "9 + 9 = 18. Super!"
    },
    {
      id: "pm-t-009",
      frage: "Lena hat 8 Murmeln. Sie bekommt 5 dazu. Wie viele hat sie jetzt?",
      antworten: ["13", "3", "12"],
      richtig: 0,
      erklaerung: "Dazubekommen heißt plus. 8 + 5 = 13."
    },
    {
      id: "pm-t-010",
      frage: "Im Bus sitzen 16 Kinder. 7 steigen aus. Wie viele sind noch im Bus?",
      antworten: ["9", "8", "11"],
      richtig: 0,
      erklaerung: "Aussteigen heißt minus. 16 − 7 = 9."
    }
  ]
});
