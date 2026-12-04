// ===== Thema: Einmaleins und Teilen (Mathematik, Klasse 3/4) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "eme-"  (eme-ue-… = Übungen, eme-t-… = Abschlusstest)
//
// Klasse 3/4: kurze, kindgerechte Sätze, 4 Antworten pro Frage.
// Mathe-Text: keinen Doppelpunkt als Satzzeichen (er bedeutet "geteilt durch").
// Malzeichen "·" wie im Lehrplan. Rest so schreiben: "17 : 5 = 3 Rest 2".
// Ein Rest muss immer kleiner sein als die Zahl, durch die geteilt wird.

THEMEN.push({
  id: "einmaleins-und-teilen",
  titel: "Einmaleins und Teilen",
  fach: "Mathematik",
  stufe: "3/4",

  // ===== Einführung =====
  einfuehrung: [
    // Seite 1
    `<h2>Malnehmen</h2>
     <p>Malnehmen ist Plusrechnen mit immer gleichen Zahlen.</p>
     <p class="formel">4&nbsp;·&nbsp;3 = 3&nbsp;+&nbsp;3&nbsp;+&nbsp;3&nbsp;+&nbsp;3 = 12</p>
     <p>Die <strong>Tauschaufgabe</strong> hat dasselbe Ergebnis.</p>
     <p class="formel">3&nbsp;·&nbsp;4 = 12</p>
     <p class="beispiel"><strong>Tipp</strong><br>
        Schwere Aufgaben findest du über leichte. 7&nbsp;·&nbsp;8 ist
        5&nbsp;·&nbsp;8 und noch 2&nbsp;·&nbsp;8 → 40&nbsp;+&nbsp;16 = 56</p>`,

    // Seite 2
    `<h2>Teilen und Umkehraufgabe</h2>
     <p>Beim <strong>Teilen</strong> verteilst du gerecht.</p>
     <p class="formel">24&nbsp;:&nbsp;6 = 4</p>
     <p>Jede Teilaufgabe hat eine Malaufgabe als Partner. Das ist die
        <strong>Umkehraufgabe</strong>. Mit ihr kannst du prüfen.</p>
     <p class="formel">4&nbsp;·&nbsp;6 = 24</p>
     <p class="beispiel">24 Bonbons, 6 Kinder → jedes Kind bekommt 4 Bonbons.</p>`,

    // Seite 3
    `<h2>Teilen mit Rest</h2>
     <p>Manchmal geht das Teilen nicht genau auf. Dann bleibt ein
        <strong>Rest</strong>.</p>
     <p class="formel">17&nbsp;:&nbsp;5 = 3 Rest 2</p>
     <p>Denn 3&nbsp;·&nbsp;5 = 15, und bis 17 fehlen noch 2.</p>
     <p class="beispiel"><strong>Merke</strong><br>
        Der Rest ist immer kleiner als die Zahl, durch die du teilst.</p>`,

    // Seite 4
    `<h2>Punkt vor Strich</h2>
     <p><strong>Mal</strong> und <strong>geteilt</strong> rechnest du zuerst, dann
        <strong>plus</strong> und <strong>minus</strong>.</p>
     <p class="formel">2&nbsp;+&nbsp;3&nbsp;·&nbsp;4 = 2&nbsp;+&nbsp;12 = 14</p>
     <p>Was in <strong>Klammern</strong> steht, kommt immer zuerst.</p>
     <p class="formel">(2&nbsp;+&nbsp;3)&nbsp;·&nbsp;4 = 5&nbsp;·&nbsp;4 = 20</p>`,

    // Seite 5
    `<h2>Sachaufgaben</h2>
     <p>So gehst du vor.</p>
     <p>1. Lies genau. Was ist gefragt?<br>
        2. Schreibe die Rechnung auf.<br>
        3. Rechne und schreibe einen Antwortsatz.</p>
     <p class="beispiel"><strong>Beispiel</strong><br>
        3 Tüten mit je 5 Äpfeln. Wie viele Äpfel sind es?<br>
        3&nbsp;·&nbsp;5 = 15 → Es sind 15 Äpfel.</p>
     <p>Super! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "eme-ue-001",
      frage: "7&nbsp;·&nbsp;8 = ?",
      antworten: ["56", "54", "48", "63"],
      richtig: 0,
      erklaerung: "5&nbsp;·&nbsp;8 = 40 und 2&nbsp;·&nbsp;8 = 16. Zusammen sind das 56."
    },
    {
      id: "eme-ue-002",
      frage: "Welche Aufgabe ist eine Umkehraufgabe zu 6&nbsp;·&nbsp;9 = 54?",
      antworten: ["54&nbsp;:&nbsp;9 = 6", "9&nbsp;·&nbsp;6 = 54", "54&nbsp;+&nbsp;9 = 63", "54&nbsp;−&nbsp;6 = 48"],
      richtig: 0,
      erklaerung: "Die Umkehraufgabe zum Malnehmen ist eine Teilaufgabe. 9&nbsp;·&nbsp;6 ist nur die Tauschaufgabe."
    },
    {
      id: "eme-ue-003",
      frage: "42&nbsp;:&nbsp;7 = ?",
      antworten: ["6", "7", "5", "8"],
      richtig: 0,
      erklaerung: "6&nbsp;·&nbsp;7 = 42, also ist 42&nbsp;:&nbsp;7 = 6."
    },
    {
      id: "eme-ue-004",
      frage: "23&nbsp;:&nbsp;4 = ?",
      antworten: ["5 Rest 3", "5 Rest 2", "6 Rest 1", "4 Rest 3"],
      richtig: 0,
      erklaerung: "5&nbsp;·&nbsp;4 = 20. Bis 23 fehlen noch 3. Das ist der Rest."
    },
    {
      id: "eme-ue-005",
      frage: "3&nbsp;+&nbsp;4&nbsp;·&nbsp;5 = ?",
      antworten: ["23", "35", "27", "60"],
      richtig: 0,
      erklaerung: "Punkt vor Strich → erst 4&nbsp;·&nbsp;5 = 20, dann 3&nbsp;+&nbsp;20 = 23."
    },
    {
      id: "eme-ue-006",
      frage: "(3&nbsp;+&nbsp;4)&nbsp;·&nbsp;5 = ?",
      antworten: ["35", "23", "12", "60"],
      richtig: 0,
      erklaerung: "Klammern zuerst → 3&nbsp;+&nbsp;4 = 7, dann 7&nbsp;·&nbsp;5 = 35."
    },
    {
      id: "eme-ue-007",
      frage: "Lena kauft 4 Packungen mit je 6 Eiern. Wie viele Eier sind das?",
      antworten: ["24", "10", "20", "28"],
      richtig: 0,
      erklaerung: "4 Packungen mit je 6 Eiern → 4&nbsp;·&nbsp;6 = 24 Eier."
    },
    {
      id: "eme-ue-008",
      frage: "Welche Zahl fehlt? 8&nbsp;·&nbsp;__ = 72",
      antworten: ["9", "8", "7", "6"],
      richtig: 0,
      erklaerung: "8&nbsp;·&nbsp;9 = 72. Du kannst auch rechnen 72&nbsp;:&nbsp;8 = 9."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "eme-t-001",
      frage: "9&nbsp;·&nbsp;6 = ?",
      antworten: ["54", "56", "45", "63"],
      richtig: 0,
      erklaerung: "10&nbsp;·&nbsp;6 = 60. Einmal 6 weniger → 54."
    },
    {
      id: "eme-t-002",
      frage: "4&nbsp;·&nbsp;9 = ?",
      antworten: ["36", "32", "27", "45"],
      richtig: 0,
      erklaerung: "2&nbsp;·&nbsp;9 = 18, verdoppelt → 36."
    },
    {
      id: "eme-t-003",
      frage: "63&nbsp;:&nbsp;9 = ?",
      antworten: ["7", "6", "8", "9"],
      richtig: 0,
      erklaerung: "7&nbsp;·&nbsp;9 = 63, also ist 63&nbsp;:&nbsp;9 = 7."
    },
    {
      id: "eme-t-004",
      frage: "48&nbsp;:&nbsp;6 = ?",
      antworten: ["8", "7", "6", "9"],
      richtig: 0,
      erklaerung: "8&nbsp;·&nbsp;6 = 48, also ist 48&nbsp;:&nbsp;6 = 8."
    },
    {
      id: "eme-t-005",
      frage: "Mit welcher Malaufgabe prüfst du 56&nbsp;:&nbsp;8 = 7?",
      antworten: ["7&nbsp;·&nbsp;8 = 56", "7&nbsp;·&nbsp;7 = 49", "8&nbsp;·&nbsp;8 = 64", "6&nbsp;·&nbsp;8 = 48"],
      richtig: 0,
      erklaerung: "Das Ergebnis mal die Zahl, durch die du teilst → 7&nbsp;·&nbsp;8 = 56. Es stimmt!"
    },
    {
      id: "eme-t-006",
      frage: "29&nbsp;:&nbsp;5 = ?",
      antworten: ["5 Rest 4", "5 Rest 3", "6 Rest 1", "4 Rest 4"],
      richtig: 0,
      erklaerung: "5&nbsp;·&nbsp;5 = 25. Bis 29 fehlen noch 4. Das ist der Rest."
    },
    {
      id: "eme-t-007",
      frage: "Bei welcher Aufgabe bleibt kein Rest?",
      antworten: ["36&nbsp;:&nbsp;4", "35&nbsp;:&nbsp;4", "38&nbsp;:&nbsp;4", "37&nbsp;:&nbsp;4"],
      richtig: 0,
      erklaerung: "9&nbsp;·&nbsp;4 = 36. Darum geht 36&nbsp;:&nbsp;4 = 9 genau auf."
    },
    {
      id: "eme-t-008",
      frage: "20&nbsp;−&nbsp;3&nbsp;·&nbsp;4 = ?",
      antworten: ["8", "68", "11", "12"],
      richtig: 0,
      erklaerung: "Punkt vor Strich → erst 3&nbsp;·&nbsp;4 = 12, dann 20&nbsp;−&nbsp;12 = 8."
    },
    {
      id: "eme-t-009",
      frage: "6&nbsp;·&nbsp;3&nbsp;+&nbsp;2&nbsp;·&nbsp;5 = ?",
      antworten: ["28", "100", "150", "38"],
      richtig: 0,
      erklaerung: "Erst beide Malaufgaben → 18 und 10. Dann 18&nbsp;+&nbsp;10 = 28."
    },
    {
      id: "eme-t-010",
      frage: "Was rechnest du bei 5&nbsp;+&nbsp;2&nbsp;·&nbsp;8 zuerst?",
      antworten: ["2&nbsp;·&nbsp;8", "5&nbsp;+&nbsp;2", "5&nbsp;+&nbsp;8", "5&nbsp;·&nbsp;8"],
      richtig: 0,
      erklaerung: "Punkt vor Strich → zuerst 2&nbsp;·&nbsp;8 = 16. Dann 5&nbsp;+&nbsp;16 = 21."
    },
    {
      id: "eme-t-011",
      frage: "24 Kinder bilden Gruppen mit je 4 Kindern. Wie viele Gruppen gibt es?",
      antworten: ["6", "8", "20", "28"],
      richtig: 0,
      erklaerung: "24&nbsp;:&nbsp;4 = 6. Es gibt 6 Gruppen."
    },
    {
      id: "eme-t-012",
      frage: "Tom hat 26 Sticker. Er klebt immer 6 auf eine Seite. Wie viele Seiten werden ganz voll?",
      antworten: ["4", "5", "3", "6"],
      richtig: 0,
      erklaerung: "26&nbsp;:&nbsp;6 = 4 Rest 2. Also werden 4 Seiten voll, und 2 Sticker kommen auf die nächste Seite."
    }
  ]
});
