// ===== Thema: On Tour in the USA (Englisch, Landeskunde, Klasse 8) =====
// Aufbau wie bei themen/lineare-funktionen.js (dort ist alles genau erklärt).
// ID-Vorsilbe: "tour-"  (tour-ue-… = Übungen, tour-t-… = Abschlusstest)
//
// Landeskunde USA, verknüpft mit Stationen aus Taylor Swifts Leben.
// WICHTIG (Urheberrecht): keine Songtexte, auch keine einzelnen Zeilen!
// Nur gut belegte, dauerhafte Fakten. Keine Zahlen, die sich ändern.

THEMEN.push({
  id: "on-tour-usa",
  titel: "On Tour in the USA",
  fach: "Englisch",
  stufe: "7/8",

  // ===== Einführung: eine Seite pro Eintrag =====
  einfuehrung: [
    // Seite 1
    `<h2>Die USA in Kürze</h2>
     <p>Komm mit auf Tour durch die USA, zu Orten aus Taylor Swifts Leben!</p>
     <p>• Die USA haben <strong>50 states</strong> (Bundesstaaten).<br>
        • Die Hauptstadt ist <strong>Washington, D.C.</strong><br>
        • Die größte Stadt ist <strong>New York City</strong>.<br>
        • Bezahlt wird mit dem <strong>Dollar</strong>.</p>
     <p class="beispiel"><strong>Die Flagge</strong> („Stars and Stripes“)<br>
        50 Sterne → einer für jeden Bundesstaat<br>
        13 Streifen → für die 13 ersten Kolonien</p>`,

    // Seite 2
    `<h2>Pennsylvania</h2>
     <p>Taylor wurde 1989 in <strong>West Reading, Pennsylvania</strong>, geboren.
        Sie wuchs auf einer <strong>Christmas tree farm</strong> auf, einer
        Weihnachtsbaum-Farm.</p>
     <p>In <strong>Philadelphia</strong> wurde 1776 die
        <strong>Declaration of Independence</strong> unterschrieben, die
        Unabhängigkeitserklärung der USA. Dort steht auch die berühmte
        <strong>Liberty Bell</strong>, eine alte Glocke.</p>
     <p class="beispiel"><strong>Gut zu wissen</strong><br>
        Die Hauptstadt von Pennsylvania ist nicht Philadelphia, sondern
        Harrisburg.</p>`,

    // Seite 3
    `<h2>Tennessee und Nashville</h2>
     <p>Als Taylor 14 war, zog ihre Familie nach <strong>Tennessee</strong>, in die
        Nähe von <strong>Nashville</strong>. Dort wollte sie Country-Sängerin
        werden.</p>
     <p>Nashville ist die Hauptstadt von Tennessee. Ihr Spitzname ist
        <strong>Music City</strong>, denn sie ist das Zentrum der
        <strong>Country-Musik</strong>. Berühmt ist die Bühne
        <strong>Grand Ole Opry</strong>.</p>
     <p class="beispiel"><strong>Taylors Station</strong><br>
        Im kleinen <strong>Bluebird Cafe</strong> in Nashville wurde Taylor als
        junge Sängerin entdeckt.</p>`,

    // Seite 4
    `<h2>New York</h2>
     <p><strong>New York City</strong> ist die größte Stadt der USA. Berühmt sind
        der <strong>Times Square</strong> und der <strong>Central Park</strong>.</p>
     <p>Die <strong>Statue of Liberty</strong> (Freiheitsstatue) war ein Geschenk
        von <strong>Frankreich</strong>.</p>
     <p class="beispiel"><strong>Achtung, Falle</strong><br>
        Die Hauptstadt des Bundesstaats New York ist <strong>Albany</strong>, nicht
        New York City.</p>
     <p>Taylors Pop-Album <strong>1989</strong> beginnt mit dem Song
        <em>Welcome to New York</em>.</p>`,

    // Seite 5
    `<h2>On tour</h2>
     <p>Die <strong>Eras Tour</strong> lief von 2023 bis 2024. Sie begann im März
        2023 in <strong>Glendale, Arizona</strong>.</p>
     <p>In Arizona liegt der <strong>Grand Canyon</strong>, eine riesige Schlucht.</p>
     <p><strong>Rhode Island</strong> ist der kleinste Bundesstaat der USA. Dort
        kaufte Taylor 2013 ein Haus am Meer.</p>
     <p class="beispiel"><strong>Gegenteil</strong><br>
        Der größte Bundesstaat ist <strong>Alaska</strong>.</p>`,

    // Seite 6
    `<h2>Typisch USA</h2>
     <p><strong>Independence Day</strong> → am <strong>4. Juli</strong> feiern die
        Amerikaner ihre Unabhängigkeit, oft mit Feuerwerk.</p>
     <p><strong>Thanksgiving</strong> → am vierten Donnerstag im
        <strong>November</strong> sagen Familien Danke, meistens mit einem
        großen Truthahn-Essen.</p>
     <p class="beispiel"><strong>Fun fact</strong><br>
        Taylor hat im Dezember Geburtstag und ist auf einer Weihnachtsbaum-Farm
        groß geworden. Passt doch!</p>
     <p>Klasse, die Tour ist zu Ende! Jetzt kannst du üben.</p>`
  ],

  // ===== Übungen (ohne Punkte) =====
  uebungen: [
    {
      id: "tour-ue-001",
      frage: "How many states does the USA have?",
      antworten: ["50", "40", "60", "13"],
      richtig: 0,
      erklaerung: "Die USA haben 50 Bundesstaaten. Für jeden gibt es einen Stern auf der Flagge."
    },
    {
      id: "tour-ue-002",
      frage: "What is the capital of the USA?",
      antworten: ["Washington, D.C.", "New York City", "Los Angeles", "Chicago"],
      richtig: 0,
      erklaerung: "Die Hauptstadt ist Washington, D.C. New York City ist zwar die größte Stadt, aber nicht die Hauptstadt."
    },
    {
      id: "tour-ue-003",
      frage: "In which state was Taylor Swift born?",
      antworten: ["Pennsylvania", "Tennessee", "New York", "California"],
      richtig: 0,
      erklaerung: "Taylor wurde 1989 in West Reading, Pennsylvania, geboren. Nach Tennessee zog sie erst mit 14."
    },
    {
      id: "tour-ue-004",
      frage: "Which city is called “Music City”?",
      antworten: ["Nashville", "Chicago", "Boston", "Seattle"],
      richtig: 0,
      erklaerung: "Nashville in Tennessee ist das Zentrum der Country-Musik und heißt deshalb Music City."
    },
    {
      id: "tour-ue-005",
      frage: "Which kind of music is Nashville most famous for?",
      antworten: ["country music", "opera music", "techno music", "marching music"],
      richtig: 0,
      erklaerung: "Nashville ist berühmt für Country-Musik. Deshalb zog Taylors Familie dorthin in die Nähe."
    },
    {
      id: "tour-ue-006",
      frage: "Where can you see the Statue of Liberty?",
      antworten: ["in New York", "in Nashville", "in Philadelphia", "in Los Angeles"],
      richtig: 0,
      erklaerung: "Die Freiheitsstatue steht in New York. Sie war ein Geschenk von Frankreich."
    },
    {
      id: "tour-ue-007",
      frage: "When do Americans celebrate Independence Day?",
      antworten: ["on July 4th", "on December 25th", "on October 3rd", "on January 1st"],
      richtig: 0,
      erklaerung: "Am 4. Juli 1776 wurde die Unabhängigkeitserklärung beschlossen. Deshalb wird an diesem Tag gefeiert."
    },
    {
      id: "tour-ue-008",
      frage: "Where did the Eras Tour start in March 2023?",
      antworten: ["in Glendale, Arizona", "in Nashville, Tennessee", "in Albany, New York", "in Boston, Massachusetts"],
      richtig: 0,
      erklaerung: "Die Eras Tour begann im März 2023 in Glendale im Bundesstaat Arizona."
    }
  ],

  // ===== Abschlusstest (zählt für die Punkte) =====
  test: [
    {
      id: "tour-t-001",
      frage: "How many stars are on the US flag?",
      antworten: ["50", "13", "25", "100"],
      richtig: 0,
      erklaerung: "50 Sterne, einer für jeden Bundesstaat. Die 13 Streifen stehen für die ersten Kolonien."
    },
    {
      id: "tour-t-002",
      frage: "What do the 13 stripes on the US flag stand for?",
      antworten: ["the first 13 colonies", "the first 13 presidents", "the 13 biggest cities", "the 13 longest rivers"],
      richtig: 0,
      erklaerung: "Aus den 13 ersten Kolonien sind 1776 die USA entstanden. Daran erinnern die Streifen."
    },
    {
      id: "tour-t-003",
      frage: "What is the capital of New York State?",
      antworten: ["Albany", "New York City", "Buffalo", "Brooklyn"],
      richtig: 0,
      erklaerung: "Das ist eine Falle! Die Hauptstadt des Bundesstaats New York ist Albany, nicht New York City."
    },
    {
      id: "tour-t-004",
      frage: "What is the capital of Tennessee?",
      antworten: ["Nashville", "Memphis", "Knoxville", "Chattanooga"],
      richtig: 0,
      erklaerung: "Nashville ist die Hauptstadt von Tennessee und gleichzeitig die Music City."
    },
    {
      id: "tour-t-005",
      frage: "Where was Taylor discovered as a young singer?",
      antworten: [
        "at the Bluebird Cafe in Nashville",
        "at Times Square in New York",
        "at the Grand Canyon in Arizona",
        "at a stadium in Los Angeles"
      ],
      richtig: 0,
      erklaerung: "Im kleinen Bluebird Cafe in Nashville hörte sie ein Musikmanager singen. Danach nahm er sie bei seiner neuen Plattenfirma unter Vertrag."
    },
    {
      id: "tour-t-006",
      frage: "In which city was the Declaration of Independence signed in 1776?",
      antworten: ["Philadelphia", "New York City", "Boston", "Nashville"],
      richtig: 0,
      erklaerung: "Die Unabhängigkeitserklärung wurde 1776 in Philadelphia in Pennsylvania unterschrieben."
    },
    {
      id: "tour-t-007",
      frage: "What is the Liberty Bell?",
      antworten: [
        "a famous old bell in Philadelphia",
        "a famous old church in Nashville",
        "a famous old bridge in Boston",
        "a famous old ship in New York"
      ],
      richtig: 0,
      erklaerung: "Die Liberty Bell ist eine alte Glocke in Philadelphia. Sie ist ein Zeichen für die Freiheit der USA."
    },
    {
      id: "tour-t-008",
      frage: "Which country gave the Statue of Liberty to the USA?",
      antworten: ["France", "England", "Germany", "Spain"],
      richtig: 0,
      erklaerung: "Frankreich schenkte den USA die Freiheitsstatue als Zeichen der Freundschaft."
    },
    {
      id: "tour-t-009",
      frage: "Which is the smallest state of the USA?",
      antworten: ["Rhode Island", "Texas", "Alaska", "California"],
      richtig: 0,
      erklaerung: "Rhode Island ist der kleinste Bundesstaat. Taylor kaufte dort 2013 ein Haus am Meer."
    },
    {
      id: "tour-t-010",
      frage: "Which famous natural wonder is in Arizona?",
      antworten: ["the Grand Canyon", "Niagara Falls", "Yellowstone Park", "the Everglades"],
      richtig: 0,
      erklaerung: "Der Grand Canyon ist eine riesige Schlucht in Arizona. In Arizona (in Glendale) begann 2023 auch die Eras Tour."
    },
    {
      id: "tour-t-011",
      frage: "Which album starts with the song “Welcome to New York”?",
      antworten: ["1989", "Fearless", "Red", "folklore"],
      richtig: 0,
      erklaerung: "Das Pop-Album 1989 aus dem Jahr 2014 beginnt mit Welcome to New York."
    },
    {
      id: "tour-t-012",
      frage: "In which month is Thanksgiving in the USA?",
      antworten: ["in November", "in July", "in February", "in May"],
      richtig: 0,
      erklaerung: "Thanksgiving ist am vierten Donnerstag im November. Viele Familien essen dann zusammen Truthahn."
    }
  ]
});
