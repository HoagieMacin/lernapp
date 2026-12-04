// ===== Thema: Längen, Gewichte und Zeit (Mathematik, Klasse 3/4) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "gro-"  (gro-ue-… = Übungen, gro-t-… = Abschlusstest)
//
// Klasse 3/4: kurze, kindgerechte Sätze, 4 Antworten pro Frage.
// Mathe-Text: keinen Doppelpunkt als Satzzeichen (er bedeutet "geteilt durch").
// Deshalb auch keine Uhrzeiten wie "9:30 Uhr", nur volle Stunden ("um 17 Uhr").
// Brüche als Zeichen ½, ¼, ¾.

THEMEN.push({
  id: "laengen-gewichte-zeit",
  titel: "Längen, Gewichte und Zeit",
  fach: "Mathematik",
  stufe: "3/4",

  // ===== Einführung =====
  einfuehrung: [
    // Seite 1
    `<h2>Längen</h2>
     <p class="formel">1&nbsp;cm = 10&nbsp;mm</p>
     <p class="formel">1&nbsp;dm = 10&nbsp;cm</p>
     <p class="formel">1&nbsp;m = 100&nbsp;cm</p>
     <p class="formel">1&nbsp;km = 1&nbsp;000&nbsp;m</p>
     <p class="beispiel"><strong>Zum Vorstellen</strong><br>
        Ein Fingernagel ist etwa 1&nbsp;cm breit. Eine Tür ist etwa 2&nbsp;m hoch.
        1&nbsp;km gehst du in etwa einer Viertelstunde.</p>`,

    // Seite 2
    `<h2>Gewichte und Flüssigkeiten</h2>
     <p class="formel">1&nbsp;kg = 1&nbsp;000&nbsp;g</p>
     <p class="formel">1&nbsp;t = 1&nbsp;000&nbsp;kg</p>
     <p class="formel">1&nbsp;l = 1&nbsp;000&nbsp;ml</p>
     <p>g = Gramm, kg = Kilogramm, t = Tonne,<br>
        ml = Milliliter, l = Liter</p>
     <p class="beispiel"><strong>Zum Vorstellen</strong><br>
        Eine Tafel Schokolade wiegt 100&nbsp;g, eine Packung Mehl 1&nbsp;kg.
        In eine große Milchtüte passt 1&nbsp;l.</p>`,

    // Seite 3
    `<h2>Zeit</h2>
     <p class="formel">1&nbsp;min = 60&nbsp;s</p>
     <p class="formel">1&nbsp;h = 60&nbsp;min</p>
     <p class="formel">1 Tag = 24&nbsp;h</p>
     <p>s = Sekunde, min = Minute, h = Stunde</p>
     <p class="beispiel"><strong>Beispiel</strong><br>
        Das Training beginnt um 15 Uhr und dauert 2&nbsp;h.
        Es endet um 17 Uhr.</p>`,

    // Seite 4
    `<h2>Halb, Viertel, Dreiviertel</h2>
     <p class="formel">½&nbsp;m = 50&nbsp;cm &nbsp; &nbsp; ½&nbsp;kg = 500&nbsp;g</p>
     <p class="formel">¼&nbsp;l = 250&nbsp;ml &nbsp; &nbsp; ½&nbsp;l = 500&nbsp;ml</p>
     <p>Eine <strong>Viertelstunde</strong> → 15&nbsp;min<br>
        Eine <strong>halbe Stunde</strong> → 30&nbsp;min<br>
        Eine <strong>Dreiviertelstunde</strong> → 45&nbsp;min</p>
     <p class="beispiel"><strong>Tipp</strong><br>
        Rechne vor dem Plus oder Minus alles in dieselbe Einheit um.
        400&nbsp;m und 1&nbsp;km → 400&nbsp;m + 1&nbsp;000&nbsp;m = 1&nbsp;400&nbsp;m</p>
     <p>Super! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "gro-ue-001",
      frage: "Wie viele Zentimeter hat 1&nbsp;m?",
      antworten: ["100&nbsp;cm", "10&nbsp;cm", "1&nbsp;000&nbsp;cm", "60&nbsp;cm"],
      richtig: 0,
      erklaerung: "1&nbsp;m = 100&nbsp;cm. Ein Lineal mit 30&nbsp;cm passt mehr als dreimal hinein."
    },
    {
      id: "gro-ue-002",
      frage: "3&nbsp;km = ?",
      antworten: ["3&nbsp;000&nbsp;m", "300&nbsp;m", "30&nbsp;m", "30&nbsp;000&nbsp;m"],
      richtig: 0,
      erklaerung: "1&nbsp;km = 1&nbsp;000&nbsp;m. Also sind 3&nbsp;km = 3&nbsp;000&nbsp;m."
    },
    {
      id: "gro-ue-003",
      frage: "Wie viel Gramm sind 1&nbsp;kg?",
      antworten: ["1&nbsp;000&nbsp;g", "100&nbsp;g", "10&nbsp;g", "500&nbsp;g"],
      richtig: 0,
      erklaerung: "1&nbsp;kg = 1&nbsp;000&nbsp;g. Das sind 10 Tafeln Schokolade mit je 100&nbsp;g."
    },
    {
      id: "gro-ue-004",
      frage: "Wie lang ist eine Dreiviertelstunde?",
      antworten: ["45&nbsp;min", "30&nbsp;min", "15&nbsp;min", "75&nbsp;min"],
      richtig: 0,
      erklaerung: "Eine Viertelstunde hat 15&nbsp;min. Drei Viertel → 15&nbsp;+&nbsp;15&nbsp;+&nbsp;15 = 45&nbsp;min."
    },
    {
      id: "gro-ue-005",
      frage: "Wie lang ist ein halber Meter?",
      antworten: ["50&nbsp;cm", "5&nbsp;cm", "500&nbsp;cm", "25&nbsp;cm"],
      richtig: 0,
      erklaerung: "1&nbsp;m = 100&nbsp;cm. Die Hälfte davon sind 50&nbsp;cm."
    },
    {
      id: "gro-ue-006",
      frage: "Was wiegt ungefähr 1&nbsp;kg?",
      antworten: ["eine Packung Mehl", "ein Blatt Papier", "ein Kinderfahrrad", "ein großer Hund"],
      richtig: 0,
      erklaerung: "Eine Packung Mehl wiegt 1&nbsp;kg. Ein Blatt Papier ist viel leichter, Fahrrad und Hund sind viel schwerer."
    },
    {
      id: "gro-ue-007",
      frage: "1&nbsp;l = ?",
      antworten: ["1&nbsp;000&nbsp;ml", "100&nbsp;ml", "10&nbsp;ml", "250&nbsp;ml"],
      richtig: 0,
      erklaerung: "1&nbsp;l = 1&nbsp;000&nbsp;ml. Milli bedeutet ein Tausendstel."
    },
    {
      id: "gro-ue-008",
      frage: "Mia geht 400&nbsp;m zum Bäcker und dann 600&nbsp;m zur Schule. Wie weit ist das zusammen?",
      antworten: ["1&nbsp;km", "10&nbsp;km", "100&nbsp;m", "1&nbsp;000&nbsp;km"],
      richtig: 0,
      erklaerung: "400&nbsp;m&nbsp;+&nbsp;600&nbsp;m = 1&nbsp;000&nbsp;m. Das ist genau 1&nbsp;km."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "gro-t-001",
      frage: "Wie viele Millimeter hat 1&nbsp;cm?",
      antworten: ["10&nbsp;mm", "100&nbsp;mm", "1&nbsp;000&nbsp;mm", "60&nbsp;mm"],
      richtig: 0,
      erklaerung: "1&nbsp;cm = 10&nbsp;mm. Schau auf dein Lineal → zwischen zwei Zentimetern sind 10 kleine Striche."
    },
    {
      id: "gro-t-002",
      frage: "250&nbsp;cm = ?",
      antworten: ["2&nbsp;m 50&nbsp;cm", "25&nbsp;m", "2&nbsp;m 5&nbsp;cm", "250&nbsp;m"],
      richtig: 0,
      erklaerung: "100&nbsp;cm = 1&nbsp;m. In 250&nbsp;cm stecken 2&nbsp;m, und 50&nbsp;cm bleiben übrig."
    },
    {
      id: "gro-t-003",
      frage: "Welche Einheit passt am besten für den Weg von Magdeburg nach Berlin?",
      antworten: ["km", "m", "cm", "mm"],
      richtig: 0,
      erklaerung: "Für lange Wege zwischen Städten nimmt man Kilometer (km)."
    },
    {
      id: "gro-t-004",
      frage: "2&nbsp;t = ?",
      antworten: ["2&nbsp;000&nbsp;kg", "200&nbsp;kg", "20&nbsp;kg", "20&nbsp;000&nbsp;kg"],
      richtig: 0,
      erklaerung: "1&nbsp;t = 1&nbsp;000&nbsp;kg. Also sind 2&nbsp;t = 2&nbsp;000&nbsp;kg."
    },
    {
      id: "gro-t-005",
      frage: "3&nbsp;kg 500&nbsp;g = ?",
      antworten: ["3&nbsp;500&nbsp;g", "3&nbsp;050&nbsp;g", "350&nbsp;g", "35&nbsp;000&nbsp;g"],
      richtig: 0,
      erklaerung: "3&nbsp;kg = 3&nbsp;000&nbsp;g. Dazu 500&nbsp;g → 3&nbsp;500&nbsp;g."
    },
    {
      id: "gro-t-006",
      frage: "Wie viele Sekunden hat 1&nbsp;min?",
      antworten: ["60&nbsp;s", "100&nbsp;s", "30&nbsp;s", "24&nbsp;s"],
      richtig: 0,
      erklaerung: "1&nbsp;min = 60&nbsp;s. Der Sekundenzeiger braucht für eine Runde 60 Sekunden."
    },
    {
      id: "gro-t-007",
      frage: "Wie viele Minuten sind 2&nbsp;h?",
      antworten: ["120&nbsp;min", "60&nbsp;min", "200&nbsp;min", "100&nbsp;min"],
      richtig: 0,
      erklaerung: "1&nbsp;h = 60&nbsp;min. Also sind 2&nbsp;h = 60&nbsp;+&nbsp;60 = 120&nbsp;min."
    },
    {
      id: "gro-t-008",
      frage: "Wie viele Milliliter sind ¼&nbsp;l?",
      antworten: ["250&nbsp;ml", "25&nbsp;ml", "400&nbsp;ml", "750&nbsp;ml"],
      richtig: 0,
      erklaerung: "1&nbsp;l = 1&nbsp;000&nbsp;ml. Ein Viertel davon → 1&nbsp;000&nbsp;:&nbsp;4 = 250&nbsp;ml."
    },
    {
      id: "gro-t-009",
      frage: "Wie viel ist ½&nbsp;kg?",
      antworten: ["500&nbsp;g", "50&nbsp;g", "200&nbsp;g", "5&nbsp;000&nbsp;g"],
      richtig: 0,
      erklaerung: "1&nbsp;kg = 1&nbsp;000&nbsp;g. Die Hälfte davon sind 500&nbsp;g."
    },
    {
      id: "gro-t-010",
      frage: "Wie lang sind eine Viertelstunde und eine halbe Stunde zusammen?",
      antworten: ["45&nbsp;min", "40&nbsp;min", "35&nbsp;min", "75&nbsp;min"],
      richtig: 0,
      erklaerung: "15&nbsp;min&nbsp;+&nbsp;30&nbsp;min = 45&nbsp;min. Das ist eine Dreiviertelstunde."
    },
    {
      id: "gro-t-011",
      frage: "Ein Film dauert 1&nbsp;h 30&nbsp;min. Wie viele Minuten sind das?",
      antworten: ["90&nbsp;min", "130&nbsp;min", "80&nbsp;min", "100&nbsp;min"],
      richtig: 0,
      erklaerung: "1&nbsp;h = 60&nbsp;min. Dazu 30&nbsp;min → 60&nbsp;+&nbsp;30 = 90&nbsp;min."
    },
    {
      id: "gro-t-012",
      frage: "In einer Flasche ist 1&nbsp;l Saft. Du füllst 4 Gläser mit je 200&nbsp;ml. Wie viel bleibt übrig?",
      antworten: ["200&nbsp;ml", "800&nbsp;ml", "600&nbsp;ml", "0&nbsp;ml"],
      richtig: 0,
      erklaerung: "4&nbsp;·&nbsp;200&nbsp;ml = 800&nbsp;ml. 1&nbsp;l = 1&nbsp;000&nbsp;ml. 1&nbsp;000&nbsp;−&nbsp;800 = 200&nbsp;ml."
    }
  ]
});
