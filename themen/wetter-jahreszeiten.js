// ===== Thema: Wetter, Jahreszeiten und Himmel (Sachunterricht, Klasse 1/2) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "wet-"  (wet-ue-… = Übungen, wet-t-… = Abschlusstest)
//
// Klasse 1/2: sehr kurze Sätze, nur 3 Antworten pro Frage.

THEMEN.push({
  id: "wetter-jahreszeiten",
  titel: "Wetter, Jahreszeiten und Himmel",
  fach: "Sachunterricht",
  stufe: "1/2",

  // ===== Einführung: wenige, sehr kurze Seiten =====
  einfuehrung: [
    // Seite 1
    `<h2>Das Wetter</h2>
     <p class="formel">☀️ 🌧️ 💨 ☁️ ❄️</p>
     <p>Sonne, Regen, Wind, Wolken und Schnee. Das Wetter ist jeden Tag anders.</p>
     <p class="beispiel">🌡️ Mit dem Thermometer messen wir, wie warm oder kalt es ist.</p>`,

    // Seite 2
    `<h2>Die vier Jahreszeiten</h2>
     <p>🌷 <strong>Frühling</strong> → Blätter und Blumen wachsen.<br>
        ☀️ <strong>Sommer</strong> → Es ist warm und lange hell.<br>
        🍂 <strong>Herbst</strong> → Bunte Blätter fallen.<br>
        ⛄ <strong>Winter</strong> → Es ist kalt, manchmal schneit es.</p>
     <p class="beispiel">Nach dem Winter fängt alles wieder mit dem Frühling an.</p>`,

    // Seite 3
    `<h2>Wasser verwandelt sich</h2>
     <p>🧊 Wird Wasser sehr kalt, wird es zu <strong>Eis</strong>.</p>
     <p>💧 Wird Eis warm, schmilzt es wieder zu <strong>Wasser</strong>.</p>
     <p>♨️ Wird Wasser sehr heiß, wird es zu <strong>Dampf</strong>.</p>`,

    // Seite 4
    `<h2>Tag und Nacht</h2>
     <p>☀️ Am Tag scheint die Sonne. 🌙 In der Nacht ist es dunkel.
        Dann sehen wir oft den Mond und die Sterne.
        Manchmal sehen wir den Mond sogar am Tag.</p>
     <p>🌕 <strong>Vollmond</strong> → wir sehen ihn ganz rund<br>
        🌓 <strong>Halbmond</strong> → halb zu sehen<br>
        🌑 <strong>Neumond</strong> → wir sehen ihn nicht</p>
     <p>Klasse! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "wet-ue-001",
      frage: "Was misst ein Thermometer? 🌡️",
      antworten: ["wie warm es ist", "wie stark der Wind ist", "wie lange es regnet"],
      richtig: 0,
      erklaerung: "Das Thermometer zeigt, wie warm oder kalt es ist."
    },
    {
      id: "wet-ue-002",
      frage: "Es ist sehr kalt. Was fällt dann oft vom Himmel?",
      antworten: ["Schnee ❄️", "Blätter 🍂", "Sand 🏖️"],
      richtig: 0,
      erklaerung: "Wenn es sehr kalt ist, fällt Schnee statt Regen."
    },
    {
      id: "wet-ue-003",
      frage: "Welche Jahreszeit kommt nach dem Sommer?",
      antworten: ["Herbst", "Frühling", "Winter"],
      richtig: 0,
      erklaerung: "Frühling, Sommer, Herbst, Winter. Nach dem Sommer kommt der Herbst."
    },
    {
      id: "wet-ue-004",
      frage: "Wasser wird sehr kalt. Was wird daraus?",
      antworten: ["Eis 🧊", "Dampf ♨️", "Sand 🏖️"],
      richtig: 0,
      erklaerung: "Sehr kaltes Wasser friert. Es wird zu Eis."
    },
    {
      id: "wet-ue-005",
      frage: "Wann ist es draußen dunkel?",
      antworten: ["in der Nacht", "am Mittag", "am Vormittag"],
      richtig: 0,
      erklaerung: "In der Nacht scheint die Sonne nicht. Deshalb ist es dunkel."
    },
    {
      id: "wet-ue-006",
      frage: "Wir sehen den Mond ganz rund. 🌕 Wie heißt er dann?",
      antworten: ["Vollmond", "Halbmond", "Neumond"],
      richtig: 0,
      erklaerung: "Sehen wir den Mond ganz rund, heißt er Vollmond."
    }
  ],

  // ===== Abschlusstest (5 Fragen werden gezogen) =====
  test: [
    {
      id: "wet-t-001",
      frage: "Wie viele Jahreszeiten gibt es?",
      antworten: ["4", "2", "6"],
      richtig: 0,
      erklaerung: "Frühling, Sommer, Herbst und Winter. Das sind vier."
    },
    {
      id: "wet-t-002",
      frage: "Wann fallen die bunten Blätter von den Bäumen? 🍂",
      antworten: ["im Herbst", "im Frühling", "im Sommer"],
      richtig: 0,
      erklaerung: "Im Herbst werden die Blätter bunt und fallen ab."
    },
    {
      id: "wet-t-003",
      frage: "Wann wachsen an den Bäumen neue Blätter?",
      antworten: ["im Frühling", "im Herbst", "im Winter"],
      richtig: 0,
      erklaerung: "Im Frühling wird es wärmer. Dann wachsen neue Blätter."
    },
    {
      id: "wet-t-004",
      frage: "Was passiert mit Eis in der warmen Sonne?",
      antworten: ["Es schmilzt zu Wasser", "Es wird zu Sand", "Es wird noch härter"],
      richtig: 0,
      erklaerung: "In der Wärme schmilzt Eis. Es wird wieder zu Wasser."
    },
    {
      id: "wet-t-005",
      frage: "Wasser kocht im Topf. Was steigt nach oben?",
      antworten: ["Dampf ♨️", "Schnee ❄️", "Eis 🧊"],
      richtig: 0,
      erklaerung: "Sehr heißes Wasser wird zu Dampf. Der steigt nach oben."
    },
    {
      id: "wet-t-006",
      frage: "Woher kommt der Regen? 🌧️",
      antworten: ["aus den Wolken", "aus der Sonne", "aus dem Mond"],
      richtig: 0,
      erklaerung: "Wolken bestehen aus winzigen Wassertropfen. Daraus fällt der Regen."
    },
    {
      id: "wet-t-007",
      frage: "Woran merkst du, dass Wind weht? 💨",
      antworten: ["Die Blätter bewegen sich", "Die Sonne geht unter", "Der Boden wird nass"],
      richtig: 0,
      erklaerung: "Den Wind sieht man nicht. Aber er bewegt Blätter, Äste und Haare."
    },
    {
      id: "wet-t-008",
      frage: "Wann scheint die Sonne bei uns?",
      antworten: ["am Tag", "in der Nacht", "nie"],
      richtig: 0,
      erklaerung: "Die Sonne macht den Tag hell. In der Nacht ist sie nicht zu sehen."
    },
    {
      id: "wet-t-009",
      frage: "Wir sehen den Mond gar nicht. 🌑 Wie heißt er dann?",
      antworten: ["Neumond", "Vollmond", "Halbmond"],
      richtig: 0,
      erklaerung: "Beim Neumond sehen wir den Mond nicht. Er ist aber trotzdem da."
    },
    {
      id: "wet-t-010",
      frage: "Was stimmt über den Mond? 🌙",
      antworten: [
        "Man sieht ihn auch am Tag",
        "Er ist nur im Winter da",
        "Er leuchtet selbst wie eine Lampe"
      ],
      richtig: 0,
      erklaerung: "Der Mond ist immer da. Manchmal sieht man ihn am Tag."
    }
  ]
});
