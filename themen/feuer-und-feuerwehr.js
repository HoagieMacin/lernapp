// ===== Thema: Feuer und Feuerwehr (Sachunterricht, Klasse 3/4) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "feu-"  (feu-ue-… = Übungen, feu-t-… = Abschlusstest)
//
// Klasse 3/4: kurze, kindgerechte Sätze, 4 Antworten pro Frage.
// W-Fragen: Die Listen unterscheiden sich in Zahl und Reihenfolge. Deshalb nie nach
// der Reihenfolge fragen, nur nach "Wo?", "Was?" und "Warten auf Rückfragen".

THEMEN.push({
  id: "feuer-und-feuerwehr",
  titel: "Feuer und Feuerwehr",
  fach: "Sachunterricht",
  stufe: "3/4",

  // ===== Einführung =====
  einfuehrung: [
    // Seite 1
    `<h2>Das Feuerdreieck</h2>
     <p>Ein Feuer brennt nur, wenn drei Dinge zusammenkommen.</p>
     <p>🪵 <strong>Brennstoff</strong> → etwas, das brennen kann, z. B. Holz<br>
        💨 <strong>Sauerstoff</strong> → aus der Luft<br>
        🔥 <strong>Zündtemperatur</strong> → so heiß, dass der Stoff anfängt zu
          brennen</p>
     <p class="beispiel"><strong>Löschen</strong><br>
        Fehlt eins davon, geht das Feuer aus. Wasser kühlt das Feuer ab. Eine Decke
        hält den Sauerstoff fern.</p>`,

    // Seite 2
    `<h2>Brandschutz</h2>
     <p>Feuer ist heiß, und sein <strong>Rauch ist giftig</strong>. Der Rauch ist
        bei einem Brand meist am gefährlichsten.</p>
     <p>• Kerzen nie allein brennen lassen<br>
        • Streichhölzer nur mit Erwachsenen benutzen<br>
        • brennendes Fett nie mit Wasser löschen → Deckel drauf, Herd aus</p>
     <p>Ein <strong>Rauchmelder</strong> hängt an der Decke. Er piept laut, wenn es
        brennt, und weckt dich auch nachts.</p>
     <p class="beispiel">Ein grünes Schild mit einem laufenden Männchen zeigt den
        Weg zum <strong>Notausgang</strong>.</p>`,

    // Seite 3
    `<h2>Wenn es brennt</h2>
     <p>• Ruhe bewahren und andere warnen<br>
        • den Raum verlassen und die Tür schließen<br>
        • bei Rauch tief bücken oder kriechen, unten ist mehr Luft<br>
        • nie verstecken und nie den Aufzug nehmen<br>
        • brennt deine Kleidung → hinlegen und wälzen</p>
     <p class="beispiel"><strong>In der Schule</strong><br>
        Beim Feueralarm gehst du ruhig mit deiner Klasse zum Sammelplatz.</p>`,

    // Seite 4
    `<h2>Notruf 112</h2>
     <p>Die Nummer <strong>112</strong> erreicht Feuerwehr und Rettungsdienst. Der
        Anruf ist <strong>kostenlos</strong>.</p>
     <p>Die <strong>W-Fragen</strong> helfen dir beim Notruf.</p>
     <p>• <strong>Wo</strong> ist es passiert?<br>
        • <strong>Was</strong> ist passiert?<br>
        • <strong>Wie viele</strong> Menschen sind verletzt?<br>
        • <strong>Warten</strong> auf Rückfragen → nicht einfach auflegen!</p>`,

    // Seite 5
    `<h2>Die Feuerwehr</h2>
     <p>Die Feuerwehr hat vier große Aufgaben.</p>
     <p>• <strong>Retten</strong> → Menschen und Tiere aus Gefahr holen<br>
        • <strong>Löschen</strong> → Brände bekämpfen<br>
        • <strong>Bergen</strong> → z. B. Autos nach einem Unfall wegholen<br>
        • <strong>Schützen</strong> → z. B. bei Hochwasser helfen</p>
     <p class="beispiel">In Deutschland arbeiten die meisten Feuerwehrleute
        freiwillig in ihrer Freizeit. Kinder können oft in der Kinder- oder
        Jugendfeuerwehr mitmachen.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "feu-ue-001",
      frage: "Welche drei Dinge braucht ein Feuer?",
      antworten: ["Brennstoff, Sauerstoff, Zündtemperatur", "Wasser, Sand und Kälte", "Erde, Steine und Eis", "Schnee, Regen und Nebel"],
      richtig: 0,
      erklaerung: "Das ist das Feuerdreieck. Fehlt eins der drei, geht das Feuer aus."
    },
    {
      id: "feu-ue-002",
      frage: "Welche Nummer wählst du, wenn es brennt?",
      antworten: ["112", "110", "111", "911"],
      richtig: 0,
      erklaerung: "Die 112 erreicht Feuerwehr und Rettungsdienst. Die 110 ist die Polizei."
    },
    {
      id: "feu-ue-003",
      frage: "Warum ist ein Rauchmelder wichtig?",
      antworten: ["Er weckt dich, wenn es brennt.", "Er löscht das Feuer sofort.", "Er macht die Luft wieder sauber.", "Er macht das Zimmer warm."],
      richtig: 0,
      erklaerung: "Im Schlaf riecht man keinen Rauch. Der laute Ton des Rauchmelders weckt dich rechtzeitig."
    },
    {
      id: "feu-ue-004",
      frage: "Im Zimmer ist Rauch. Was tust du?",
      antworten: ["tief bücken und hinausgehen", "unter dem Bett verstecken", "aus dem Fenster springen", "stehen bleiben und warten"],
      richtig: 0,
      erklaerung: "Rauch steigt nach oben. Unten ist mehr Luft zum Atmen. Darum tief bücken und schnell hinaus."
    },
    {
      id: "feu-ue-005",
      frage: "Fett in der Pfanne brennt. Was ist richtig?",
      antworten: ["Deckel drauf, Herd aus", "Wasser in die Pfanne schütten", "die Pfanne nach draußen tragen", "kräftig in die Flammen pusten"],
      richtig: 0,
      erklaerung: "Wasser macht einen Fettbrand viel schlimmer. Der Deckel hält den Sauerstoff fern, dann erstickt das Feuer."
    },
    {
      id: "feu-ue-006",
      frage: "Was zeigt ein grünes Schild mit einem laufenden Männchen?",
      antworten: ["den Weg zum Notausgang", "den Weg zum Spielplatz", "einen Platz zum Rennen", "den Weg zur Turnhalle"],
      richtig: 0,
      erklaerung: "Grüne Schilder mit laufendem Männchen zeigen den Fluchtweg zum Notausgang."
    },
    {
      id: "feu-ue-007",
      frage: "Welche Frage ist beim Notruf besonders wichtig?",
      antworten: ["Wo ist es passiert?", "Wie heißt dein Haustier?", "Wie ist heute das Wetter?", "Was gibt es zum Essen?"],
      richtig: 0,
      erklaerung: "Die Feuerwehr muss wissen, wohin sie fahren soll. Darum ist „Wo?“ so wichtig."
    },
    {
      id: "feu-ue-008",
      frage: "Was gehört zu den Aufgaben der Feuerwehr?",
      antworten: ["Menschen und Tiere retten", "Briefe und Pakete bringen", "kranke Zähne behandeln", "Haare schneiden und föhnen"],
      richtig: 0,
      erklaerung: "Die Feuerwehr rettet, löscht, birgt und schützt."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "feu-t-001",
      frage: "Warum löscht Wasser ein Holzfeuer?",
      antworten: ["Es kühlt das Feuer ab.", "Es gibt dem Feuer Brennstoff.", "Es bringt mehr Sauerstoff.", "Es macht das Feuer heller."],
      richtig: 0,
      erklaerung: "Wasser kühlt das Holz unter die Zündtemperatur. Dann kann es nicht weiterbrennen."
    },
    {
      id: "feu-t-002",
      frage: "Warum löscht eine Decke ein kleines Feuer?",
      antworten: ["Es kommt kein Sauerstoff mehr hin.", "Die Decke ist voller Wasser.", "Die Decke macht es heißer.", "Die Decke bringt Brennstoff."],
      richtig: 0,
      erklaerung: "Die Decke hält die Luft fern. Ohne Sauerstoff erstickt das Feuer."
    },
    {
      id: "feu-t-003",
      frage: "Was ist bei einem Brand meist am gefährlichsten?",
      antworten: ["der giftige Rauch", "das helle Licht", "das laute Knistern", "der Geruch nach Holz"],
      richtig: 0,
      erklaerung: "Rauch ist giftig und breitet sich schnell aus. Bei einem Brand ist er oft gefährlicher als die Flammen."
    },
    {
      id: "feu-t-004",
      frage: "Deine Kleidung brennt. Was tust du?",
      antworten: ["hinlegen und am Boden wälzen", "so schnell wie möglich rennen", "kräftig in die Flammen pusten", "die Arme schnell hin und her wedeln"],
      richtig: 0,
      erklaerung: "Beim Rennen bekommt das Feuer mehr Luft. Beim Wälzen erstickst du die Flammen."
    },
    {
      id: "feu-t-005",
      frage: "Warum nimmst du bei einem Brand im Haus nicht den Aufzug?",
      antworten: ["Er kann stecken bleiben.", "Er fährt dann zu schnell.", "Er ist nur für Erwachsene.", "Er kostet dann Geld."],
      richtig: 0,
      erklaerung: "Bei einem Brand kann der Strom ausfallen. Dann bleibt der Aufzug stecken. Nimm immer die Treppe."
    },
    {
      id: "feu-t-006",
      frage: "In der Schule klingelt der Feueralarm. Was ist richtig?",
      antworten: ["ruhig mit der Klasse zum Sammelplatz", "schnell noch den Ranzen packen", "allein nach Hause laufen", "im Klassenraum verstecken"],
      richtig: 0,
      erklaerung: "Am Sammelplatz sieht die Lehrkraft, dass alle Kinder da sind. Sachen bleiben im Raum."
    },
    {
      id: "feu-t-007",
      frage: "Warum schließt du die Tür, wenn du aus einem brennenden Raum gehst?",
      antworten: ["Rauch und Feuer breiten sich langsamer aus.", "Dann bekommt das Feuer mehr Luft.", "Dann sieht niemand das Feuer.", "Dann bleibt es im Raum schön warm."],
      richtig: 0,
      erklaerung: "Eine geschlossene Tür hält Rauch und Feuer eine Weile auf. So haben alle mehr Zeit."
    },
    {
      id: "feu-t-008",
      frage: "Was tust du am Ende eines Notrufs?",
      antworten: ["auf Rückfragen warten", "sofort auflegen", "noch einmal neu anrufen", "das Handy ausschalten"],
      richtig: 0,
      erklaerung: "Vielleicht hat die Leitstelle noch Fragen. Erst wenn sie es sagt, ist das Gespräch zu Ende."
    },
    {
      id: "feu-t-009",
      frage: "Was kostet ein Anruf bei der 112?",
      antworten: ["nichts, er ist kostenlos", "einen Euro", "zwei Euro", "zehn Euro"],
      richtig: 0,
      erklaerung: "Der Notruf 112 kostet nichts, auch vom Handy aus."
    },
    {
      id: "feu-t-010",
      frage: "Wo hängt ein Rauchmelder richtig?",
      antworten: ["an der Zimmerdecke", "auf dem Fußboden", "unter dem Bett", "hinter dem Schrank"],
      richtig: 0,
      erklaerung: "Rauch steigt nach oben. Darum hängt der Rauchmelder an der Decke."
    },
    {
      id: "feu-t-011",
      frage: "Die Feuerwehr hat vier Aufgaben → Retten, Löschen, Bergen und …",
      antworten: ["Schützen", "Bauen", "Heilen", "Verkaufen"],
      richtig: 0,
      erklaerung: "Retten, Löschen, Bergen und Schützen. Zum Schützen gehört zum Beispiel die Hilfe bei Hochwasser."
    },
    {
      id: "feu-t-012",
      frage: "Was ist bei Kerzen richtig?",
      antworten: ["nie allein brennen lassen", "neben den Vorhang stellen", "über Nacht brennen lassen", "auf das Bett stellen"],
      richtig: 0,
      erklaerung: "Eine Kerze kann umfallen oder etwas anzünden. Darum bleibt immer jemand dabei."
    }
  ]
});
