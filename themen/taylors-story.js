// ===== Thema: Taylor's Story (Englisch, Grammatik, Klasse 8) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "ts-"  (ts-ue-… = Übungen, ts-t-… = Abschlusstest)
//
// Grammatik: simple past und present perfect im Vergleich.
// WICHTIG (Urheberrecht): keine Songtexte, auch keine einzelnen Zeilen!
// Erlaubt sind nur Songtitel, Albumnamen und selbst geschriebene Sätze mit
// gut belegten Fakten. Keine Zahlen, die sich ändern (Preise, Verkäufe, Rekorde).

THEMEN.push({
  id: "taylors-story",
  titel: "Taylor's Story",
  fach: "Englisch",
  stufe: "7/8",

  // ===== Einführung: eine Seite pro Eintrag =====
  einfuehrung: [
    // Seite 1 – Zeitleiste, alle Sätze im simple past
    `<h2>Taylor's Story</h2>
     <p>In diesem Thema lernst du zwei Zeitformen. Die Beispielsätze erzählen
        von Taylor Swift.</p>
     <table class="wertetabelle" style="font-size: 14px;">
       <tr><th>1989</th><td style="text-align: left;">Taylor <strong>was</strong> born in Pennsylvania.</td></tr>
       <tr><th>2004</th><td style="text-align: left;">Her family <strong>moved</strong> to Tennessee.</td></tr>
       <tr><th>2006</th><td style="text-align: left;">She <strong>released</strong> her first album.</td></tr>
       <tr><th>2014</th><td style="text-align: left;">She <strong>released</strong> the pop album 1989.</td></tr>
       <tr><th>2023</th><td style="text-align: left;">The Eras Tour <strong>started</strong>.</td></tr>
     </table>
     <p class="beispiel"><em>She writes her own songs, sometimes together with
        other songwriters.</em><br>
        Sie schreibt ihre Songs selbst, manchmal zusammen mit anderen.</p>`,

    // Seite 2
    `<h2>Simple past</h2>
     <p>Das simple past benutzt du für etwas, das zu einem <strong>bestimmten
        Zeitpunkt</strong> in der Vergangenheit passiert und abgeschlossen ist.</p>
     <p>Regelmäßige Verben bekommen <strong>-ed</strong>.<br>
        <em>She <strong>moved</strong> to Tennessee in 2004.</em></p>
     <p>Unregelmäßige Verben haben eine eigene Form.<br>
        <em>She <strong>wrote</strong> her first songs as a child.</em></p>
     <p class="beispiel"><strong>Signalwörter</strong><br>
        yesterday, last year, ago, in 2006, when she was 14</p>`,

    // Seite 3
    `<h2>Present perfect</h2>
     <p>Form → <strong>have/has + 3. Form</strong></p>
     <p>Das present perfect benutzt du, wenn etwas <strong>bis jetzt</strong> gilt
        oder wenn das <strong>Ergebnis</strong> wichtig ist, nicht der genaue
        Zeitpunkt.</p>
     <p><em>Taylor <strong>has released</strong> many albums.</em><br>
        <em>She <strong>has made</strong> music since she was a child.</em><br>
        <em><strong>Have</strong> you ever <strong>been</strong> to a concert?</em></p>
     <p class="beispiel"><strong>Signalwörter</strong><br>
        already, ever, never, just, yet, since, for</p>`,

    // Seite 4
    `<h2>Simple past oder present perfect?</h2>
     <p>Frag dich: Wird ein <strong>genauer Zeitpunkt</strong> in der Vergangenheit
        genannt?</p>
     <p>Ja → <strong>simple past</strong><br>
        <em>She released Fearless <strong>in 2008</strong>.</em></p>
     <p>Nein, es geht um „bis heute“ oder um das Ergebnis → <strong>present
        perfect</strong><br>
        <em>She <strong>has written</strong> songs <strong>since</strong> she was a child.</em></p>
     <p class="beispiel"><strong>Merke</strong><br>
        since → seit einem Zeitpunkt (since 2006)<br>
        for → seit einem Zeitraum (for many years)</p>`,

    // Seite 5 – unregelmäßige Verben
    `<h2>Unregelmäßige Verben</h2>
     <table class="wertetabelle" style="font-size: 14px;">
       <tr><th>Grundform</th><th>simple past</th><th>3. Form</th></tr>
       <tr><td>be</td><td>was / were</td><td>been</td></tr>
       <tr><td>write</td><td>wrote</td><td>written</td></tr>
       <tr><td>sing</td><td>sang</td><td>sung</td></tr>
       <tr><td>become</td><td>became</td><td>become</td></tr>
       <tr><td>go</td><td>went</td><td>gone</td></tr>
       <tr><td>see</td><td>saw</td><td>seen</td></tr>
       <tr><td>come</td><td>came</td><td>come</td></tr>
     </table>
     <p class="beispiel"><strong>Tipp</strong><br>
        Die 3. Form brauchst du für das present perfect, z. B. has
        <strong>written</strong>, have <strong>seen</strong>.</p>`,

    // Seite 6 – Grammatik in Songtiteln (nur Titel, keine Liedzeilen!)
    `<h2>Grammatik in Songtiteln</h2>
     <p>Auch in Taylors Songtiteln steckt Grammatik.</p>
     <p><em><strong>I Knew You Were Trouble</strong></em><br>
        knew und were → <strong>simple past</strong> (von know und be)</p>
     <p><em><strong>Everything Has Changed</strong></em><br>
        has changed → <strong>present perfect</strong></p>
     <p><em><strong>We Are Never Ever Getting Back Together</strong></em><br>
        are … getting → <strong>present progressive</strong> (be + -ing)</p>
     <p>Super, jetzt bist du bereit für die Übungen!</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "ts-ue-001",
      frage: "Taylor ___ born in 1989.",
      antworten: ["was", "has been", "is", "were"],
      richtig: 0,
      erklaerung: "Die Geburt ist abgeschlossen, und das Jahr 1989 ist ein genauer Zeitpunkt. Also simple past: was."
    },
    {
      id: "ts-ue-002",
      frage: "In 2004, her family ___ to Tennessee.",
      antworten: ["moved", "has moved", "moves", "is moving"],
      richtig: 0,
      erklaerung: "„In 2004“ ist ein genauer Zeitpunkt in der Vergangenheit, also simple past: moved."
    },
    {
      id: "ts-ue-003",
      frage: "Taylor ___ her first album in 2006.",
      antworten: ["released", "has released", "releases", "release"],
      richtig: 0,
      erklaerung: "„In 2006“ ist ein Signalwort für das simple past. Bei einer Jahreszahl steht kein present perfect."
    },
    {
      id: "ts-ue-004",
      frage: "She ___ songs since she was a child.",
      antworten: ["has written", "wrote", "writes", "is writing"],
      richtig: 0,
      erklaerung: "„Since“ zeigt, dass es bis heute andauert. Dafür nimmt man das present perfect: has written."
    },
    {
      id: "ts-ue-005",
      frage: "Have you ___ heard the album 1989?",
      antworten: ["ever", "ago", "yesterday", "last"],
      richtig: 0,
      erklaerung: "„Ever“ bedeutet „jemals“ und passt zum present perfect. Ago, yesterday und last gehören zum simple past."
    },
    {
      id: "ts-ue-006",
      frage: "Taylor has made music ___ more than twenty years.",
      antworten: ["for", "since", "ago", "yesterday"],
      richtig: 0,
      erklaerung: "„More than twenty years“ ist ein Zeitraum, deshalb for. Since steht vor einem Zeitpunkt."
    },
    {
      id: "ts-ue-007",
      frage: "Song title “I Knew You Were Trouble” – which tense is “knew”?",
      antworten: ["simple past", "present perfect", "simple present", "will-future"],
      richtig: 0,
      erklaerung: "Knew ist das simple past von know. Es ist ein unregelmäßiges Verb."
    },
    {
      id: "ts-ue-008",
      frage: "What is the simple past of “write”?",
      antworten: ["wrote", "writed", "written", "writes"],
      richtig: 0,
      erklaerung: "Write ist unregelmäßig → write, wrote, written. „Written“ ist die 3. Form für das present perfect."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "ts-t-001",
      frage: "Taylor Swift ___ in Pennsylvania in 1989.",
      antworten: ["was born", "has been born", "is born", "born"],
      richtig: 0,
      erklaerung: "„Geboren werden“ heißt auf Englisch be born. Mit der Jahreszahl steht das simple past: was born."
    },
    {
      id: "ts-t-002",
      frage: "As a child, she ___ on a Christmas tree farm.",
      antworten: ["lived", "has lived", "lives", "is living"],
      richtig: 0,
      erklaerung: "„As a child“ ist vorbei und abgeschlossen. Deshalb simple past: lived."
    },
    {
      id: "ts-t-003",
      frage: "She ___ to play the guitar when she was 12.",
      antworten: ["learned", "has learned", "learns", "is learning"],
      richtig: 0,
      erklaerung: "„When she was 12“ nennt einen Zeitpunkt in der Vergangenheit. Also simple past: learned."
    },
    {
      id: "ts-t-004",
      frage: "Since 2006, Taylor ___ many albums.",
      antworten: ["has released", "released", "releases", "release"],
      richtig: 0,
      erklaerung: "„Since 2006“ bedeutet „seit 2006 bis heute“. Dafür nimmt man das present perfect: has released."
    },
    {
      id: "ts-t-005",
      frage: "The album Fearless ___ out in 2008.",
      antworten: ["came", "has come", "comes", "is coming"],
      richtig: 0,
      erklaerung: "„In 2008“ ist ein genauer Zeitpunkt, also simple past. Come ist unregelmäßig → come, came, come."
    },
    {
      id: "ts-t-006",
      frage: "Have you ever ___ to a Taylor Swift concert?",
      antworten: ["been", "was", "go", "going"],
      richtig: 0,
      erklaerung: "Present perfect → have + 3. Form. Die 3. Form von be ist been. „Have you ever been to …?“ heißt „Warst du schon einmal …?“"
    },
    {
      id: "ts-t-007",
      frage: "Which sentence is correct?",
      antworten: [
        "Taylor released 1989 in 2014.",
        "Taylor has released 1989 in 2014.",
        "Taylor releases 1989 in 2014.",
        "Taylor has release 1989 in 2014."
      ],
      richtig: 0,
      erklaerung: "Mit einer Jahreszahl wie „in 2014“ steht das simple past, nicht das present perfect."
    },
    {
      id: "ts-t-008",
      frage: "Which signal word goes with the simple past?",
      antworten: ["ago", "since", "ever", "already"],
      richtig: 0,
      erklaerung: "„Ago“ (vor) nennt einen Zeitpunkt in der Vergangenheit, z. B. two years ago. Die anderen gehören zum present perfect."
    },
    {
      id: "ts-t-009",
      frage: "I have never ___ Taylor live on stage.",
      antworten: ["seen", "saw", "see", "seeing"],
      richtig: 0,
      erklaerung: "Nach have steht die 3. Form. See ist unregelmäßig → see, saw, seen."
    },
    {
      id: "ts-t-010",
      frage: "Which tense is in the song title “Everything Has Changed”?",
      antworten: ["present perfect", "simple past", "simple present", "past progressive"],
      richtig: 0,
      erklaerung: "Has changed ist has + 3. Form, also present perfect."
    },
    {
      id: "ts-t-011",
      frage: "Which tense is in the song title “We Are Never Ever Getting Back Together”?",
      antworten: ["present progressive", "present perfect", "simple past", "past progressive"],
      richtig: 0,
      erklaerung: "Are … getting ist be + -ing in der Gegenwart, also present progressive. Never ist hier kein Signalwort für das present perfect."
    },
    {
      id: "ts-t-012",
      frage: "What is the 3rd form (past participle) of “sing”?",
      antworten: ["sung", "sang", "sing", "singing"],
      richtig: 0,
      erklaerung: "Sing ist unregelmäßig → sing, sang, sung. Also z. B. „She has sung on many stages.“"
    }
  ]
});
