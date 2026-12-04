// ===== Thema: Das menschliche Skelett (Biologie, Klasse 7/8) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "ske-"  (ske-ue-… = Übungen, ske-t-… = Abschlusstest)
// Wichtig für die Inhalte: Die Zahl der Knochen immer als "etwa 206" angeben.
// Scharniergelenk: als sicheres Beispiel die Gelenke zwischen den Fingergliedern.
// Drehgelenk: zwischen 1. und 2. Halswirbel (nicht zwischen Schädel und 1. Halswirbel).

THEMEN.push({
  id: "menschliches-skelett",
  titel: "Das menschliche Skelett",
  fach: "Biologie",
  stufe: "7/8",

  // ===== Einführung: eine Seite pro Eintrag =====
  einfuehrung: [
    // Seite 1 – Aufgaben
    `<h2>Wozu brauchen wir ein Skelett?</h2>
     <p>Ein Erwachsener hat <strong>etwa 206 Knochen</strong>. Zusammen bilden sie das
        Skelett. Es hat drei Hauptaufgaben.</p>
     <p>• <strong>Stützen</strong> → es gibt dem Körper Halt und Form<br>
        • <strong>Schützen</strong> → der Schädel schützt das Gehirn, der Brustkorb
          Herz und Lunge, die Wirbelsäule das Rückenmark<br>
        • <strong>Bewegen</strong> → zusammen mit den Muskeln</p>
     <p class="beispiel"><strong>Gut zu wissen</strong><br>
        Babys haben bei der Geburt deutlich mehr Knochen. Einige wachsen später
        zusammen, zum Beispiel im Schädel.</p>`,

    // Seite 2 – Röhrenknochen
    `<h2>Der Röhrenknochen</h2>
     <p>Lange Knochen wie der Oberschenkelknochen heißen <strong>Röhrenknochen</strong>.</p>
     <p>• <strong>Knochenhaut</strong> → äußere Hülle mit Nerven und Blutgefäßen<br>
        • <strong>kompakte Knochensubstanz</strong> → feste, dichte Wand des Schafts<br>
        • <strong>schwammartige Knochensubstanz</strong> → feine Bälkchen in den
          Knochenenden, leicht und trotzdem stabil<br>
        • <strong>rotes Knochenmark</strong> → bildet Blutzellen<br>
        • <strong>gelbes Knochenmark</strong> → Fettspeicher in der Markhöhle</p>
     <p class="beispiel"><strong>Merke</strong><br>
        <strong>Kalk</strong> (Calcium) macht Knochen hart. Eiweißfasern machen sie
        etwas biegsam, damit sie nicht so leicht brechen.</p>`,

    // Seite 3 – Knorpel und Gelenke
    `<h2>Knorpel und Gelenke</h2>
     <p><strong>Knorpel</strong> ist fest, aber elastisch. Du findest ihn in der
        Ohrmuschel, in der Nasenspitze und als glatte Schicht auf den Gelenkflächen.</p>
     <p>Ein <strong>Gelenk</strong> verbindet zwei Knochen beweglich.</p>
     <p>• <strong>Gelenkkopf</strong> und <strong>Gelenkpfanne</strong> passen
          ineinander<br>
        • der <strong>Gelenkknorpel</strong> überzieht beide und ist ganz glatt<br>
        • die <strong>Gelenkkapsel</strong> umhüllt das Gelenk<br>
        • die <strong>Gelenkschmiere</strong> lässt alles leicht gleiten</p>`,

    // Seite 4 – Gelenkarten
    `<h2>Gelenkarten</h2>
     <table class="wertetabelle" style="font-size: 14px;">
       <tr><th>Gelenk</th><th>Bewegung</th><th>Beispiel</th></tr>
       <tr><td>Kugelgelenk</td><td>in alle Richtungen</td><td>Schulter, Hüfte</td></tr>
       <tr><td>Scharniergelenk</td><td>beugen und strecken</td><td>zwischen den Fingergliedern</td></tr>
       <tr><td>Sattelgelenk</td><td>in zwei Richtungen</td><td>Daumenwurzel</td></tr>
       <tr><td>Drehgelenk</td><td>drehen</td><td>1. und 2. Halswirbel</td></tr>
     </table>
     <p class="beispiel"><strong>Beispiel</strong><br>
        Dank des Sattelgelenks an der Daumenwurzel kann der Daumen die anderen
        Finger berühren. So kannst du greifen.</p>`,

    // Seite 5 – Bänder, Sehnen, Muskeln
    `<h2>Bänder, Sehnen und Muskeln</h2>
     <p>• <strong>Bänder</strong> verbinden Knochen mit Knochen und halten Gelenke
          zusammen.<br>
        • <strong>Sehnen</strong> verbinden Muskeln mit Knochen.</p>
     <p>Ein Muskel kann sich nur <strong>zusammenziehen</strong>. Strecken kann er
        sich nicht selbst. Darum arbeiten Muskeln als <strong>Gegenspieler</strong>.</p>
     <p class="beispiel"><strong>Beispiel Oberarm</strong><br>
        Arm beugen → der <strong>Bizeps</strong> (Beuger) zieht sich zusammen,
        der Trizeps wird gedehnt.<br>
        Arm strecken → der <strong>Trizeps</strong> (Strecker) zieht sich zusammen,
        der Bizeps wird gedehnt.</p>`,

    // Seite 6 – Wirbelsäule
    `<h2>Die Wirbelsäule</h2>
     <p>Die Wirbelsäule besteht aus vielen <strong>Wirbeln</strong>. Im Wirbelkanal
        liegt geschützt das <strong>Rückenmark</strong>.</p>
     <p>Von der Seite gesehen hat sie eine <strong>doppelte S-Form</strong>. Wie eine
        Feder fängt sie Stöße beim Gehen, Laufen und Springen ab.</p>
     <p>Zwischen den Wirbelkörpern liegen die <strong>Bandscheiben</strong>. Sie sind
        aus Knorpel, wirken wie Stoßdämpfer und machen den Rücken beweglich.</p>`,

    // Seite 7 – Gesund bleiben und Knochenbruch
    `<h2>Gesund bleiben</h2>
     <p>• aufrecht sitzen und oft die Haltung wechseln<br>
        • schwere Dinge mit geradem Rücken aus den Knien heben<br>
        • viel bewegen, das stärkt Knochen und Muskeln<br>
        • Calcium essen (z. B. Milchprodukte, grünes Gemüse) und Sonne tanken
          (für Vitamin D)</p>
     <p class="beispiel"><strong>Knochenbruch</strong><br>
        Anzeichen sind starke Schmerzen, Schwellung und eine Fehlstellung.
        Den Körperteil nicht bewegen und nicht einrenken. Ruhig lagern, bei Bedarf
        Notruf 112. Ein Gips hält die Bruchenden in der richtigen Lage, bis der
        Knochen wieder zusammengewachsen ist.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "ske-ue-001",
      frage: "Wie viele Knochen hat ein erwachsener Mensch etwa?",
      antworten: ["etwa 206", "etwa 106", "etwa 306", "etwa 506"],
      richtig: 0,
      erklaerung: "Ein Erwachsener hat etwa 206 Knochen. Babys haben mehr, doch einige davon wachsen später zusammen."
    },
    {
      id: "ske-ue-002",
      frage: "Was schützt der Brustkorb vor allem?",
      antworten: ["Herz und Lunge", "Gehirn und Augen", "Darm und Blase", "Kehlkopf und Zunge"],
      richtig: 0,
      erklaerung: "Rippen, Brustbein und Brustwirbel bilden einen Korb um Herz und Lunge."
    },
    {
      id: "ske-ue-003",
      frage: "Was verbindet einen Muskel mit einem Knochen?",
      antworten: ["eine Sehne", "ein Band", "ein Knorpel", "eine Gelenkkapsel"],
      richtig: 0,
      erklaerung: "Sehnen übertragen die Kraft des Muskels auf den Knochen. Bänder verbinden dagegen Knochen mit Knochen."
    },
    {
      id: "ske-ue-004",
      frage: "Welches Gelenk ist ein Kugelgelenk?",
      antworten: ["das Gelenk in der Schulter", "das Gelenk an der Daumenwurzel", "ein Gelenk zwischen Fingergliedern", "das Gelenk zwischen 1. und 2. Halswirbel"],
      richtig: 0,
      erklaerung: "In der Schulter sitzt ein kugelförmiger Gelenkkopf in einer Pfanne. Darum kannst du den Arm in alle Richtungen bewegen."
    },
    {
      id: "ske-ue-005",
      frage: "Was kann ein Muskel von sich aus tun?",
      antworten: ["sich zusammenziehen", "sich selbst strecken", "den Knochen wegschieben", "sich selbst verlängern"],
      richtig: 0,
      erklaerung: "Ein Muskel kann sich nur zusammenziehen. Gedehnt wird er von seinem Gegenspieler."
    },
    {
      id: "ske-ue-006",
      frage: "Welche Form hat die Wirbelsäule eines Erwachsenen von der Seite gesehen?",
      antworten: ["eine doppelte S-Form", "gerade wie ein Stab", "ein einfacher Bogen", "eine Zickzack-Form"],
      richtig: 0,
      erklaerung: "Die doppelte S-Form wirkt wie eine Feder und fängt Stöße beim Gehen und Springen ab."
    },
    {
      id: "ske-ue-007",
      frage: "Wo liegt das rote Knochenmark, das Blutzellen bildet?",
      antworten: ["in der schwammartigen Knochensubstanz", "in der äußeren Knochenhaut", "im glatten Gelenkknorpel", "in den Sehnen am Knochen"],
      richtig: 0,
      erklaerung: "Rotes Knochenmark sitzt zwischen den feinen Bälkchen der schwammartigen Knochensubstanz und bildet Blutzellen."
    },
    {
      id: "ske-ue-008",
      frage: "Was ist beim langen Sitzen gut für den Rücken?",
      antworten: ["aufrecht sitzen, öfter aufstehen", "lange krumm nach vorn sitzen", "stundenlang ganz still sitzen", "den Kopf weit nach vorn strecken"],
      richtig: 0,
      erklaerung: "Aufrechtes Sitzen entlastet die Wirbelsäule. Wer öfter aufsteht, bewegt Muskeln und Bandscheiben."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "ske-t-001",
      frage: "Welche Aufgabe hat der Schädel?",
      antworten: ["Er schützt das Gehirn.", "Er bildet Verdauungssäfte.", "Er pumpt das Blut weiter.", "Er bewegt Arme und Beine."],
      richtig: 0,
      erklaerung: "Der Schädel ist eine feste Knochenkapsel. Er schützt das empfindliche Gehirn vor Stößen."
    },
    {
      id: "ske-t-002",
      frage: "Wie heißt die äußere Hülle des Knochens mit Nerven und Blutgefäßen?",
      antworten: ["Knochenhaut", "Knochenmark", "Gelenkkapsel", "Bandscheibe"],
      richtig: 0,
      erklaerung: "Die Knochenhaut versorgt den Knochen und hilft bei der Heilung. Weil sie Nerven hat, tut ein Stoß gegen das Schienbein so weh."
    },
    {
      id: "ske-t-003",
      frage: "Woraus besteht die feste Wand im Schaft eines Röhrenknochens?",
      antworten: ["aus kompakter Knochensubstanz", "aus schwammartiger Knochensubstanz", "aus elastischem Knorpel", "aus gelbem Knochenmark"],
      richtig: 0,
      erklaerung: "Die Wand des Schafts ist aus dichter, kompakter Knochensubstanz. Die schwammartige Substanz liegt in den Knochenenden."
    },
    {
      id: "ske-t-004",
      frage: "Was überzieht die Gelenkflächen, damit die Knochen glatt gleiten?",
      antworten: ["Knorpel", "Knochenhaut", "Sehnen", "Bänder"],
      richtig: 0,
      erklaerung: "Der Gelenkknorpel ist glatt und elastisch. Zusammen mit der Gelenkschmiere gleiten die Knochen leicht aneinander."
    },
    {
      id: "ske-t-005",
      frage: "Welches Gelenk ist ein Sattelgelenk?",
      antworten: ["das Gelenk an der Daumenwurzel", "das Gelenk in der Schulter", "das Gelenk in der Hüfte", "das Gelenk zwischen 1. und 2. Halswirbel"],
      richtig: 0,
      erklaerung: "Das Sattelgelenk an der Daumenwurzel bewegt sich in zwei Richtungen. So kann der Daumen die anderen Finger berühren."
    },
    {
      id: "ske-t-006",
      frage: "Zwischen 1. und 2. Halswirbel liegt das Gelenk, mit dem du den Kopf drehst. Welche Gelenkart ist es?",
      antworten: ["Drehgelenk", "Kugelgelenk", "Scharniergelenk", "Sattelgelenk"],
      richtig: 0,
      erklaerung: "Dort dreht sich der 1. Halswirbel um einen Zapfen des 2. Halswirbels. Das ist ein Drehgelenk."
    },
    {
      id: "ske-t-007",
      frage: "Was verbindet Knochen mit Knochen und hält Gelenke zusammen?",
      antworten: ["Bänder", "Sehnen", "Nerven", "Blutgefäße"],
      richtig: 0,
      erklaerung: "Bänder sind feste Faserstränge zwischen Knochen. Sehnen verbinden dagegen Muskeln mit Knochen."
    },
    {
      id: "ske-t-008",
      frage: "Du beugst den Arm. Was macht dabei der Bizeps?",
      antworten: ["Er zieht sich zusammen.", "Er wird lang gedehnt.", "Er schiebt den Knochen.", "Er wird zu einer Sehne."],
      richtig: 0,
      erklaerung: "Der Bizeps ist der Beuger. Er zieht sich zusammen und zieht den Unterarm hoch. Sein Gegenspieler, der Trizeps, wird dabei gedehnt."
    },
    {
      id: "ske-t-009",
      frage: "Was liegt als Stoßdämpfer zwischen den Wirbelkörpern?",
      antworten: ["die Bandscheiben", "die Kniescheiben", "die Sehnen", "die Rippen"],
      richtig: 0,
      erklaerung: "Bandscheiben sind Polster aus Knorpel. Sie dämpfen Stöße und machen die Wirbelsäule beweglich."
    },
    {
      id: "ske-t-010",
      frage: "Wozu dient die doppelte S-Form der Wirbelsäule?",
      antworten: ["Sie federt Stöße ab.", "Sie macht den Rücken steif.", "Sie speichert Nahrung.", "Sie lässt uns schneller wachsen."],
      richtig: 0,
      erklaerung: "Wie eine Feder fängt die doppelte S-Form Stöße beim Gehen, Laufen und Springen ab. So werden Kopf und Wirbel geschont."
    },
    {
      id: "ske-t-011",
      frage: "Welcher Stoff macht die Knochen hart und fest?",
      antworten: ["Calcium", "Zucker", "Koffein", "Stärke"],
      richtig: 0,
      erklaerung: "Calcium (Kalk) macht die Knochen hart. Es steckt zum Beispiel in Milchprodukten und grünem Gemüse."
    },
    {
      id: "ske-t-012",
      frage: "Jemand hat sich wahrscheinlich das Bein gebrochen. Was ist richtig?",
      antworten: ["Bein ruhig lagern, Notruf 112", "Bein gerade ziehen und einrenken", "sofort aufstehen und gehen", "Bein kräftig hin und her bewegen"],
      richtig: 0,
      erklaerung: "Bewegen kann Gefäße und Nerven verletzen. Darum das Bein ruhig lagern und Hilfe holen. Einrenken darf nur ärztliches Fachpersonal."
    }
  ]
});
