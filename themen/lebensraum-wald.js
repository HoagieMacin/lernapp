// ===== Thema: Lebensraum Wald (Sachunterricht, Klasse 3/4) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "wal-"  (wal-ue-… = Übungen, wal-t-… = Abschlusstest)
//
// Klasse 3/4: kurze, kindgerechte Sätze, 4 Antworten pro Frage.
// Stockwerke: Moosschicht, Krautschicht, Strauchschicht, Baumschicht (darunter die
// Wurzelschicht). Lärche = Nadelbaum, der im Herbst die Nadeln abwirft.

THEMEN.push({
  id: "lebensraum-wald",
  titel: "Lebensraum Wald",
  fach: "Sachunterricht",
  stufe: "3/4",

  // ===== Einführung =====
  einfuehrung: [
    // Seite 1
    `<h2>Die Stockwerke des Waldes</h2>
     <p>Ein Wald ist gebaut wie ein Haus mit Stockwerken.</p>
     <p>🌳 <strong>Baumschicht</strong> → hohe Bäume<br>
        🌿 <strong>Strauchschicht</strong> → Sträucher wie Haselnuss und Holunder<br>
        🌱 <strong>Krautschicht</strong> → Gräser, Farne, Blumen<br>
        🍄 <strong>Moosschicht</strong> → Moose und Pilze am Boden</p>
     <p class="beispiel">Unter der Erde liegt noch die <strong>Wurzelschicht</strong>.
        In jedem Stockwerk leben andere Tiere.</p>`,

    // Seite 2
    `<h2>Laub- und Nadelbäume</h2>
     <p><strong>Laubbäume</strong> haben Blätter.</p>
     <p>• Eiche → Eicheln<br>
        • Buche → Bucheckern<br>
        • Ahorn → Früchte mit Flügeln</p>
     <p><strong>Nadelbäume</strong> haben Nadeln und tragen Zapfen.</p>
     <p>• Fichte → Zapfen hängen nach unten<br>
        • Tanne → Zapfen stehen aufrecht<br>
        • Kiefer → lange Nadeln, immer zu zweit</p>
     <p class="beispiel"><strong>Ausnahme</strong><br>
        Die <strong>Lärche</strong> ist ein Nadelbaum, der im Herbst seine Nadeln
        abwirft.</p>`,

    // Seite 3
    `<h2>Tiere und Nahrungsketten</h2>
     <p>Im Wald leben zum Beispiel Reh, Wildschwein, Fuchs, Eichhörnchen, Specht und
        Eule.</p>
     <p>Wer frisst wen? Das zeigt eine <strong>Nahrungskette</strong>. Sie beginnt
        immer mit einer Pflanze.</p>
     <p class="formel">Eichel → Eichhörnchen → Baummarder</p>
     <p class="formel">Blatt → Raupe → Meise → Sperber</p>`,

    // Seite 4
    `<h2>Wozu brauchen wir den Wald?</h2>
     <p>• Er ist <strong>Lebensraum</strong> für viele Tiere und Pflanzen.<br>
        • Er macht die <strong>Luft sauber</strong> und speichert Wasser.<br>
        • Er liefert <strong>Holz</strong> für Möbel, Papier und zum Heizen.<br>
        • Menschen <strong>erholen</strong> sich dort.</p>
     <p>Försterinnen und Förster pflegen den Wald und pflanzen neue Bäume.</p>`,

    // Seite 5
    `<h2>Gefahren und Schutz</h2>
     <p><strong>Gefahren</strong> → Trockenheit, Stürme, Borkenkäfer, Waldbrand und
        Müll</p>
     <p><strong>So schützt du den Wald</strong><br>
        • auf den Wegen bleiben<br>
        • kein Feuer machen<br>
        • Müll wieder mitnehmen<br>
        • leise sein und Tiere nicht stören<br>
        • Pflanzen nicht ausreißen</p>
     <p>Super! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "wal-ue-001",
      frage: "Welches Stockwerk des Waldes ist am höchsten?",
      antworten: ["die Baumschicht", "die Strauchschicht", "die Krautschicht", "die Moosschicht"],
      richtig: 0,
      erklaerung: "Ganz oben sind die Kronen der hohen Bäume. Das ist die Baumschicht."
    },
    {
      id: "wal-ue-002",
      frage: "Welcher Baum trägt Eicheln?",
      antworten: ["die Eiche", "die Buche", "die Fichte", "der Ahorn"],
      richtig: 0,
      erklaerung: "Eicheln sind die Früchte der Eiche. Die Buche trägt Bucheckern."
    },
    {
      id: "wal-ue-003",
      frage: "Welcher Baum ist ein Nadelbaum?",
      antworten: ["die Kiefer", "die Buche", "die Eiche", "die Birke"],
      richtig: 0,
      erklaerung: "Die Kiefer hat lange Nadeln und trägt Zapfen. Buche, Eiche und Birke sind Laubbäume."
    },
    {
      id: "wal-ue-004",
      frage: "Welches Tier frisst Eicheln und vergräbt sie als Vorrat?",
      antworten: ["das Eichhörnchen", "die Amsel", "der Igel", "der Maulwurf"],
      richtig: 0,
      erklaerung: "Das Eichhörnchen versteckt Eicheln und Nüsse für den Winter. Nicht alle findet es wieder, daraus wachsen neue Bäume."
    },
    {
      id: "wal-ue-005",
      frage: "Was fehlt in der Nahrungskette? Eichel → __ → Baummarder",
      antworten: ["Eichhörnchen", "Reh", "Fuchs", "Wildschwein"],
      richtig: 0,
      erklaerung: "Das Eichhörnchen frisst Eicheln. Der Baummarder jagt Eichhörnchen."
    },
    {
      id: "wal-ue-006",
      frage: "Wofür nutzen Menschen Holz aus dem Wald?",
      antworten: ["für Möbel und Papier", "für Glas und Steine", "für Metall und Draht", "für Milch und Käse"],
      richtig: 0,
      erklaerung: "Aus Holz werden zum Beispiel Möbel und Papier gemacht. Man heizt auch damit."
    },
    {
      id: "wal-ue-007",
      frage: "Wer kümmert sich beruflich um den Wald?",
      antworten: ["Förster", "Fischer", "Bäcker", "Schneider"],
      richtig: 0,
      erklaerung: "Försterinnen und Förster pflegen den Wald, pflanzen neue Bäume und achten auf die Tiere."
    },
    {
      id: "wal-ue-008",
      frage: "Was ist im Wald richtig?",
      antworten: ["auf den Wegen bleiben", "ein Feuer machen und grillen", "den Müll liegen lassen", "laut rufen und Tiere jagen"],
      richtig: 0,
      erklaerung: "Auf den Wegen störst du keine Tiere und trittst keine Pflanzen kaputt."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "wal-t-001",
      frage: "Welches ist das unterste Stockwerk über der Erde?",
      antworten: ["die Moosschicht", "die Krautschicht", "die Strauchschicht", "die Baumschicht"],
      richtig: 0,
      erklaerung: "Ganz unten am Boden wachsen Moose und Pilze. Das ist die Moosschicht."
    },
    {
      id: "wal-t-002",
      frage: "In welchem Stockwerk wachsen Haselnuss und Holunder?",
      antworten: ["in der Strauchschicht", "in der Baumschicht", "in der Krautschicht", "in der Moosschicht"],
      richtig: 0,
      erklaerung: "Haselnuss und Holunder sind Sträucher. Sie wachsen in der Strauchschicht."
    },
    {
      id: "wal-t-003",
      frage: "Welche Früchte trägt die Buche?",
      antworten: ["Bucheckern", "Eicheln", "Zapfen", "Kastanien"],
      richtig: 0,
      erklaerung: "Die Früchte der Buche heißen Bucheckern. Eichhörnchen und Wildschweine fressen sie gern."
    },
    {
      id: "wal-t-004",
      frage: "Welcher Nadelbaum wirft im Herbst seine Nadeln ab?",
      antworten: ["die Lärche", "die Fichte", "die Kiefer", "die Tanne"],
      richtig: 0,
      erklaerung: "Die Lärche ist die Ausnahme. Ihre Nadeln werden im Herbst gelb und fallen ab."
    },
    {
      id: "wal-t-005",
      frage: "Woran erkennst du die Zapfen der Tanne?",
      antworten: ["Sie stehen aufrecht am Zweig.", "Sie hängen nach unten.", "Sie sind rot und weich.", "Sie wachsen an der Wurzel."],
      richtig: 0,
      erklaerung: "Tannenzapfen stehen aufrecht wie Kerzen. Fichtenzapfen hängen nach unten."
    },
    {
      id: "wal-t-006",
      frage: "Welches Tier ist ein Pflanzenfresser?",
      antworten: ["das Reh", "der Fuchs", "der Habicht", "der Waldkauz"],
      richtig: 0,
      erklaerung: "Das Reh frisst Knospen, Blätter und Kräuter. Habicht und Waldkauz jagen Tiere, der Fuchs auch."
    },
    {
      id: "wal-t-007",
      frage: "Welche Nahrungskette stimmt?",
      antworten: ["Blatt → Raupe → Meise → Sperber", "Sperber → Meise → Raupe → Blatt", "Raupe → Blatt → Sperber → Meise", "Meise → Blatt → Sperber → Raupe"],
      richtig: 0,
      erklaerung: "Die Raupe frisst das Blatt, die Meise frisst die Raupe, der Sperber jagt die Meise."
    },
    {
      id: "wal-t-008",
      frage: "Womit beginnt jede Nahrungskette?",
      antworten: ["mit einer Pflanze", "mit einem Raubtier", "mit einem Vogel", "mit einem Insekt"],
      richtig: 0,
      erklaerung: "Pflanzen machen ihre Nahrung selbst aus Licht, Wasser, Luft und Nährstoffen aus dem Boden. Von ihnen leben alle anderen."
    },
    {
      id: "wal-t-009",
      frage: "Wie hilft der Wald uns Menschen?",
      antworten: ["Er macht die Luft sauber.", "Er macht das Wasser salzig.", "Er macht den Boden trocken.", "Er macht den Lärm lauter."],
      richtig: 0,
      erklaerung: "Bäume filtern Staub aus der Luft und geben Sauerstoff ab. Der Waldboden speichert außerdem Wasser."
    },
    {
      id: "wal-t-010",
      frage: "Welcher Käfer schadet den Fichten besonders, wenn es lange trocken ist?",
      antworten: ["der Borkenkäfer", "der Marienkäfer", "der Hirschkäfer", "der Mistkäfer"],
      richtig: 0,
      erklaerung: "Borkenkäfer bohren sich unter die Rinde. Trockene Fichten können sich schlecht wehren."
    },
    {
      id: "wal-t-011",
      frage: "Warum darf man im Wald kein Feuer machen?",
      antworten: ["Es kann ein Waldbrand entstehen.", "Feuer macht die Bäume größer.", "Die Tiere frieren dann.", "Der Rauch düngt die Pflanzen."],
      richtig: 0,
      erklaerung: "Trockenes Laub und Holz brennen schnell. Aus einem kleinen Feuer kann ein großer Waldbrand werden."
    },
    {
      id: "wal-t-012",
      frage: "Du findest ein Rehkitz allein im Gras. Was ist richtig?",
      antworten: ["nicht anfassen und weitergehen", "es mit nach Hause nehmen", "es streicheln und füttern", "laut rufen und es jagen"],
      richtig: 0,
      erklaerung: "Die Mutter ist in der Nähe und kommt zurück. Riecht das Kitz nach Menschen, kann sie es verlassen."
    }
  ]
});
