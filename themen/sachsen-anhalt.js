// ===== Thema: Unser Bundesland Sachsen-Anhalt (Sachunterricht, Klasse 3/4) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "lsa-"  (lsa-ue-… = Übungen, lsa-t-… = Abschlusstest)
//
// Klasse 3/4: kurze, kindgerechte Sätze, 4 Antworten pro Frage.
// Nur feste Fakten: 11 Landkreise, 3 kreisfreie Städte (Magdeburg, Halle (Saale),
// Dessau-Roßlau), 4 Nachbarländer, Brocken etwa 1 141 m. Keine Einwohnerzahlen.

THEMEN.push({
  id: "sachsen-anhalt",
  titel: "Unser Bundesland Sachsen-Anhalt",
  fach: "Sachunterricht",
  stufe: "3/4",

  // ===== Einführung =====
  einfuehrung: [
    // Seite 1
    `<h2>Wo liegt Sachsen-Anhalt?</h2>
     <p>Deutschland hat 16 Bundesländer. Eines davon ist
        <strong>Sachsen-Anhalt</strong>. Es liegt in der Mitte Deutschlands.</p>
     <p>Sachsen-Anhalt hat <strong>vier Nachbarländer</strong>.</p>
     <p>• im Westen → <strong>Niedersachsen</strong><br>
        • im Norden und Osten → <strong>Brandenburg</strong><br>
        • im Südosten → <strong>Sachsen</strong><br>
        • im Süden → <strong>Thüringen</strong></p>`,

    // Seite 2
    `<h2>Hauptstadt, Kreise, Städte</h2>
     <p>Die Landeshauptstadt ist <strong>Magdeburg</strong>. Dort arbeitet die
        Landesregierung.</p>
     <p>Das Land ist in <strong>11 Landkreise</strong> aufgeteilt. Dazu kommen
        <strong>3 kreisfreie Städte</strong>. Sie gehören zu keinem Landkreis.</p>
     <p class="beispiel"><strong>Die 3 kreisfreien Städte</strong><br>
        Magdeburg, Halle (Saale) und Dessau-Roßlau</p>`,

    // Seite 3
    `<h2>Berge und Flüsse</h2>
     <p>Im Westen liegt das Gebirge <strong>Harz</strong>. Sein höchster Berg ist der
        <strong>Brocken</strong>. Er ist etwa 1&nbsp;141&nbsp;m hoch.</p>
     <p>Der größte Fluss ist die <strong>Elbe</strong>. Sie fließt durch Magdeburg.</p>
     <p>Die <strong>Saale</strong> fließt durch Halle. Sie mündet in die Elbe.</p>
     <p class="beispiel"><strong>Merke</strong><br>
        Der Brocken ist der höchste Berg im Norden Deutschlands.</p>`,

    // Seite 4
    `<h2>Geschützte Natur</h2>
     <p>Im <strong>Nationalpark Harz</strong> darf sich die Natur frei entwickeln.
        Dort leben zum Beispiel wieder Luchse.</p>
     <p>Im <strong>Biosphärenreservat Mittelelbe</strong> wachsen an der Elbe große
        Auenwälder. Dort lebt der <strong>Biber</strong>. Menschen und Natur sollen
        hier gut zusammen leben.</p>
     <p class="beispiel"><strong>Tipp</strong><br>
        Auf den Wegen bleiben, damit die Tiere ihre Ruhe haben.</p>`,

    // Seite 5
    `<h2>Karte und Kompass</h2>
     <p>Die vier <strong>Himmelsrichtungen</strong> sind Norden, Osten, Süden und
        Westen.</p>
     <p>Auf den meisten Karten ist <strong>Norden oben</strong>. Die
        <strong>Legende</strong> erklärt, was die Zeichen und Farben bedeuten.</p>
     <p>Ein <strong>Kompass</strong> zeigt dir, wo Norden ist.</p>
     <p class="beispiel"><strong>Merke</strong><br>
        Die Sonne geht im Osten auf. Mittags steht sie im Süden. Im Westen geht sie
        unter.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "lsa-ue-001",
      frage: "Wie heißt die Landeshauptstadt von Sachsen-Anhalt?",
      antworten: ["Magdeburg", "Halle (Saale)", "Dessau-Roßlau", "Wernigerode"],
      richtig: 0,
      erklaerung: "Magdeburg ist die Landeshauptstadt. Dort arbeitet die Landesregierung."
    },
    {
      id: "lsa-ue-002",
      frage: "Welcher Fluss fließt durch Magdeburg?",
      antworten: ["die Elbe", "die Saale", "der Rhein", "die Donau"],
      richtig: 0,
      erklaerung: "Die Elbe ist der größte Fluss in Sachsen-Anhalt. Sie fließt mitten durch Magdeburg."
    },
    {
      id: "lsa-ue-003",
      frage: "Wie heißt der höchste Berg in Sachsen-Anhalt?",
      antworten: ["Brocken", "Zugspitze", "Feldberg", "Fichtelberg"],
      richtig: 0,
      erklaerung: "Der Brocken im Harz ist etwa 1&nbsp;141&nbsp;m hoch."
    },
    {
      id: "lsa-ue-004",
      frage: "Welches Bundesland ist ein Nachbar von Sachsen-Anhalt?",
      antworten: ["Thüringen", "Bayern", "Hessen", "Schleswig-Holstein"],
      richtig: 0,
      erklaerung: "Die vier Nachbarn sind Niedersachsen, Brandenburg, Sachsen und Thüringen."
    },
    {
      id: "lsa-ue-005",
      frage: "Was zeigt dir die Legende einer Karte?",
      antworten: ["was die Zeichen bedeuten", "wie alt die Karte ist", "wer die Karte gemalt hat", "wie spät es gerade ist"],
      richtig: 0,
      erklaerung: "Die Legende erklärt die Zeichen und Farben auf der Karte."
    },
    {
      id: "lsa-ue-006",
      frage: "Wobei hilft dir ein Kompass?",
      antworten: ["die Himmelsrichtung finden", "die Uhrzeit ablesen", "die Temperatur messen", "die Entfernung messen"],
      richtig: 0,
      erklaerung: "Die Nadel des Kompasses zeigt nach Norden. So findest du alle Himmelsrichtungen."
    },
    {
      id: "lsa-ue-007",
      frage: "In welcher Himmelsrichtung geht die Sonne auf?",
      antworten: ["im Osten", "im Westen", "im Norden", "im Süden"],
      richtig: 0,
      erklaerung: "Die Sonne geht im Osten auf und im Westen unter."
    },
    {
      id: "lsa-ue-008",
      frage: "In welchen Fluss mündet die Saale?",
      antworten: ["in die Elbe", "in den Rhein", "in die Oder", "in die Weser"],
      richtig: 0,
      erklaerung: "Die Saale fließt durch Halle und mündet in Sachsen-Anhalt in die Elbe."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "lsa-t-001",
      frage: "Wie viele Nachbarländer hat Sachsen-Anhalt?",
      antworten: ["4", "3", "5", "6"],
      richtig: 0,
      erklaerung: "Es sind 4 → Niedersachsen, Brandenburg, Sachsen und Thüringen."
    },
    {
      id: "lsa-t-002",
      frage: "Welches Bundesland liegt im Westen von Sachsen-Anhalt?",
      antworten: ["Niedersachsen", "Brandenburg", "Sachsen", "Thüringen"],
      richtig: 0,
      erklaerung: "Im Westen liegt Niedersachsen. Brandenburg liegt im Norden und Osten, Sachsen im Südosten, Thüringen im Süden."
    },
    {
      id: "lsa-t-003",
      frage: "Welche Stadt ist eine kreisfreie Stadt?",
      antworten: ["Halle (Saale)", "Wernigerode", "Quedlinburg", "Stendal"],
      richtig: 0,
      erklaerung: "Die 3 kreisfreien Städte sind Magdeburg, Halle (Saale) und Dessau-Roßlau. Die anderen Städte gehören zu einem Landkreis."
    },
    {
      id: "lsa-t-004",
      frage: "Wie viele Landkreise hat Sachsen-Anhalt?",
      antworten: ["11", "3", "16", "20"],
      richtig: 0,
      erklaerung: "Sachsen-Anhalt hat 11 Landkreise und dazu 3 kreisfreie Städte."
    },
    {
      id: "lsa-t-005",
      frage: "Welcher Fluss fließt durch Halle?",
      antworten: ["die Saale", "die Elbe", "der Rhein", "der Main"],
      richtig: 0,
      erklaerung: "Die Saale fließt durch Halle. Darum heißt die Stadt auch Halle (Saale)."
    },
    {
      id: "lsa-t-006",
      frage: "Wie hoch ist der Brocken ungefähr?",
      antworten: ["etwa 1&nbsp;100&nbsp;m", "etwa 100&nbsp;m", "etwa 3&nbsp;000&nbsp;m", "etwa 11&nbsp;000&nbsp;m"],
      richtig: 0,
      erklaerung: "Der Brocken ist etwa 1&nbsp;141&nbsp;m hoch. Das ist ungefähr 1&nbsp;100&nbsp;m."
    },
    {
      id: "lsa-t-007",
      frage: "Was ist das Besondere am Nationalpark Harz?",
      antworten: ["Die Natur darf sich frei entwickeln.", "Dort stehen viele große Fabriken.", "Dort wird der ganze Wald abgeholzt.", "Dort darf man überall Feuer machen."],
      richtig: 0,
      erklaerung: "Im Nationalpark soll die Natur sich selbst entwickeln. Dort leben zum Beispiel wieder Luchse."
    },
    {
      id: "lsa-t-008",
      frage: "Welches Tier lebt an der Mittelelbe und baut Burgen aus Ästen?",
      antworten: ["der Biber", "der Luchs", "die Gämse", "das Murmeltier"],
      richtig: 0,
      erklaerung: "Der Biber baut seine Burg aus Ästen und Schlamm. An der Mittelelbe hat er ein wichtiges Zuhause."
    },
    {
      id: "lsa-t-009",
      frage: "Was gibt es im Biosphärenreservat Mittelelbe?",
      antworten: ["Auenwälder an der Elbe", "Gletscher auf hohen Bergen", "Sandstrände am Meer", "eine große Wüste"],
      richtig: 0,
      erklaerung: "An der Elbe wachsen große Auenwälder. Sie stehen oft im Wasser, wenn der Fluss Hochwasser hat."
    },
    {
      id: "lsa-t-010",
      frage: "Welche Himmelsrichtung ist auf den meisten Karten oben?",
      antworten: ["Norden", "Süden", "Osten", "Westen"],
      richtig: 0,
      erklaerung: "Auf den meisten Karten ist Norden oben, Süden unten, Osten rechts und Westen links."
    },
    {
      id: "lsa-t-011",
      frage: "Wo steht bei uns die Sonne am Mittag?",
      antworten: ["im Süden", "im Norden", "im Osten", "im Westen"],
      richtig: 0,
      erklaerung: "Morgens im Osten, mittags im Süden, abends im Westen."
    },
    {
      id: "lsa-t-012",
      frage: "Was bedeutet eine blaue Linie auf einer Karte meistens?",
      antworten: ["einen Fluss", "eine Autobahn", "eine Bahnstrecke", "eine Landesgrenze"],
      richtig: 0,
      erklaerung: "Wasser ist auf Karten meistens blau. Genau steht es immer in der Legende."
    }
  ]
});
