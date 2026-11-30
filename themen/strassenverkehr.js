// ===== Thema: Sicher im Straßenverkehr (Sachunterricht, Klasse 1/2) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "ver-"  (ver-ue-… = Übungen, ver-t-… = Abschlusstest)
//
// Klasse 1/2: sehr kurze Sätze, nur 3 Antworten pro Frage.
// Alle Regeln nach der deutschen Straßenverkehrsordnung (StVO) und der
// üblichen Verkehrserziehung. Emojis zeigen teils Schilder anderer Länder,
// deshalb werden deutsche Verkehrszeichen in Worten beschrieben.

THEMEN.push({
  id: "strassenverkehr",
  titel: "Sicher im Straßenverkehr",
  fach: "Sachunterricht",
  stufe: "1/2",

  // ===== Einführung: wenige, sehr kurze Seiten =====
  einfuehrung: [
    // Seite 1
    `<h2>Die Ampel 🚦</h2>
     <p>Die Ampel für Fußgänger hat nur zwei Farben.</p>
     <p>🔴 <strong>Rot</strong> → stehen bleiben.<br>
        🟢 <strong>Grün</strong> → schauen, dann gehen.</p>
     <p class="beispiel">Wird es Rot, wenn du schon auf der Straße bist?
        Dann geh zügig weiter bis zum Gehweg.</p>`,

    // Seite 2
    `<h2>Über die Straße gehen</h2>
     <p>1. Am Bordstein stehen bleiben.<br>
        2. Links schauen, rechts schauen, noch einmal links.<br>
        3. Nur gehen, wenn kein Auto kommt.<br>
        4. Gehen, nicht rennen.</p>
     <p class="beispiel"><strong>Zebrastreifen</strong><br>
        Hier müssen Autos anhalten. Warte trotzdem, bis das Auto steht.
        Schau dem Fahrer in die Augen.</p>`,

    // Seite 3
    `<h2>Sehen und gesehen werden</h2>
     <p>Im Dunkeln und bei Regen trägst du <strong>helle Kleidung</strong> und
        <strong>Reflektoren</strong> an Jacke und Ranzen. Dann sehen dich Autofahrer
        früher.</p>
     <p>🛑 Das <strong>Stopp-Schild</strong> ist rot und hat acht Ecken. Hier müssen
        Autos ganz anhalten.</p>
     <p>Ein Dreieck mit <strong>rotem Rand</strong> und der Spitze nach oben
        warnt vor einer Gefahr.</p>`,

    // Seite 4
    `<h2>Bus, Bahn und Handy</h2>
     <p>🚏 An der Haltestelle wartest du mit Abstand zur Straße.</p>
     <p>🚌 Nach dem Aussteigen wartest du, bis der Bus weggefahren ist.
        Erst dann gehst du über die Straße.</p>
     <p>🚋 Lauf nie vor einer Straßenbahn über die Gleise.</p>
     <p>📵 Handy weg, wenn du über die Straße gehst.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "ver-ue-001",
      frage: "Die Ampel ist rot. 🔴 Was machst du?",
      antworten: ["Ich bleibe stehen", "Ich gehe schnell", "Ich renne los"],
      richtig: 0,
      erklaerung: "Bei Rot bleibst du immer stehen. Auch wenn kein Auto kommt."
    },
    {
      id: "ver-ue-002",
      frage: "Wohin schaust du zuerst am Bordstein?",
      antworten: ["nach links", "nach oben", "nach hinten"],
      richtig: 0,
      erklaerung: "Zuerst nach links, dann nach rechts, dann noch einmal nach links."
    },
    {
      id: "ver-ue-003",
      frage: "Draußen ist es dunkel. Was ziehst du an?",
      antworten: ["helle Kleidung", "schwarze Kleidung", "dunkelblaue Kleidung"],
      richtig: 0,
      erklaerung: "Helle Kleidung sehen Autofahrer im Dunkeln viel besser."
    },
    {
      id: "ver-ue-004",
      frage: "Wie viele Ecken hat das Stopp-Schild? 🛑",
      antworten: ["acht", "drei", "vier"],
      richtig: 0,
      erklaerung: "Das Stopp-Schild ist rot und hat acht Ecken."
    },
    {
      id: "ver-ue-005",
      frage: "Du wartest auf den Bus. Wo stehst du?",
      antworten: ["mit Abstand zur Straße", "ganz vorne am Bordstein", "auf der Straße"],
      richtig: 0,
      erklaerung: "Mit Abstand bist du sicher, wenn der Bus kommt."
    },
    {
      id: "ver-ue-006",
      frage: "Du gehst über die Straße. Was machst du mit dem Handy?",
      antworten: ["Ich stecke es weg", "Ich schreibe eine Nachricht", "Ich spiele ein Spiel"],
      richtig: 0,
      erklaerung: "Ohne Handy siehst und hörst du die Autos viel besser."
    }
  ],

  // ===== Abschlusstest (5 Fragen werden gezogen) =====
  test: [
    {
      id: "ver-t-001",
      frage: "Wie viele Farben hat die Ampel für Fußgänger?",
      antworten: ["zwei", "drei", "vier"],
      richtig: 0,
      erklaerung: "Die Fußgänger-Ampel hat nur Rot und Grün."
    },
    {
      id: "ver-t-002",
      frage: "Die Ampel wird grün. 🟢 Was machst du?",
      antworten: ["Ich schaue und gehe dann", "Ich bleibe immer stehen", "Ich renne ohne Schauen los"],
      richtig: 0,
      erklaerung: "Auch bei Grün schaust du kurz. Es könnten Autos abbiegen."
    },
    {
      id: "ver-t-003",
      frage: "Wie schaust du am Bordstein?",
      antworten: ["links, rechts, links", "nur nach rechts", "nur auf den Boden"],
      richtig: 0,
      erklaerung: "Links, rechts und noch einmal links. Dann weißt du, ob ein Auto kommt."
    },
    {
      id: "ver-t-004",
      frage: "Ein Auto fährt auf den Zebrastreifen zu. Wann gehst du?",
      antworten: ["wenn das Auto steht", "sobald ich am Rand bin", "wenn das Auto noch fährt"],
      richtig: 0,
      erklaerung: "Warte, bis das Auto wirklich steht. Schau dem Fahrer in die Augen."
    },
    {
      id: "ver-t-005",
      frage: "Warum sind Reflektoren am Ranzen gut?",
      antworten: ["Autofahrer sehen dich besser", "Der Ranzen wird leichter", "Du kannst schneller laufen"],
      richtig: 0,
      erklaerung: "Reflektoren leuchten im Licht der Autos. So sieht man dich früher."
    },
    {
      id: "ver-t-006",
      frage: "Was müssen Autos am Stopp-Schild machen? 🛑",
      antworten: ["ganz anhalten", "schneller fahren", "laut hupen"],
      richtig: 0,
      erklaerung: "Am Stopp-Schild müssen Autos ganz anhalten und schauen."
    },
    {
      id: "ver-t-007",
      frage: "Ein Schild ist ein Dreieck mit rotem Rand. Die Spitze zeigt nach oben. Was heißt das?",
      antworten: ["Achtung, Gefahr!", "Hier ist ein Parkplatz", "Hier ist eine Toilette"],
      richtig: 0,
      erklaerung: "Dieses Schild warnt vor einer Gefahr. Dann musst du gut aufpassen."
    },
    {
      id: "ver-t-008",
      frage: "Wann gehst du nach dem Aussteigen über die Straße?",
      antworten: ["wenn der Bus weg ist", "sofort vor dem Bus", "sofort hinter dem Bus"],
      richtig: 0,
      erklaerung: "Vor oder hinter dem Bus sehen dich die Autofahrer nicht. Warte, bis er weggefahren ist."
    },
    {
      id: "ver-t-009",
      frage: "Eine Straßenbahn kommt. 🚋 Was machst du?",
      antworten: ["Ich warte, bis sie vorbei ist", "Ich laufe schnell vor ihr rüber", "Ich winke und gehe los"],
      richtig: 0,
      erklaerung: "Eine Straßenbahn kann nicht ausweichen und bremst langsam. Warte immer."
    },
    {
      id: "ver-t-010",
      frage: "Die Ampel wird rot. Du bist schon mitten auf der Straße. Was machst du?",
      antworten: ["Ich gehe zügig weiter", "Ich drehe um und gehe zurück", "Ich bleibe auf der Straße stehen"],
      richtig: 0,
      erklaerung: "Geh ruhig und zügig weiter bis zum Gehweg. Umdrehen wäre gefährlicher."
    }
  ]
});
