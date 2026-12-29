/* TOURS
   Nieuwe tour: kopieer een blok van { tot en met }, en pas het aan.
   - id          korte unieke naam, kleine letters, zonder spaties
   - foto        bestandsnaam in assets/img/adventures/ ("" = nog geen foto)
   - galerij     extra foto's: [{ foto: "naam.webp", alt: "wat je ziet" }]
   - duur, niveau, groep, inbegrepen, hoogtepunten: "" of [] = nog niet bekend
   - uitvoering  "eigen" = wij voeren de tour zelf uit
                 "met-gids" = een ander voert uit, onze gids kan mee
                 "" = nog niet bekend, er wordt niets getoond
   - inpaklijst  namen van lijsten uit data/inpaklijsten.js */
window.TWA = window.TWA || {};

TWA.tours = [
  {
    id: "maratakka",
    uitvoering: "",
    naam: "Maratakkarivier",
    kort: "Varen over donker, stil water, met aan beide kanten bos. Slapen doe je in een eenvoudig kamp aan de oever.",
    type: "Riviertocht",
    duur: "", niveau: "", groep: "",
    foto: "maratakka-1.webp",
    alt: "Kamp met zeilen en een hangmat tussen de bomen, direct aan het water van de Maratakka",
    galerij: [],
    video: "maratakka.mp4",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "stondansi",
    uitvoering: "eigen",
    naam: "Stondansi",
    kort: "Een bebost eiland midden in de rivier, omringd door rotsen en stroomversnellingen.",
    type: "Expeditie",
    duur: "", niveau: "", groep: "",
    foto: "stondansi-1.webp",
    alt: "Stondansi eiland van boven: rotsen, stroomversnellingen en een smalle boot aan de oever",
    galerij: [
      { foto: "stondansi-2.webp", alt: "Rivier met rotsen en stroomversnellingen bij Stondansi eiland" }
    ],
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "wonotobo",
    uitvoering: "",
    naam: "Wonotobovallen",
    kort: "Watervallen in de Corantijnrivier, diep in het binnenland van West-Suriname.",
    type: "Expeditie",
    duur: "", niveau: "", groep: "",
    foto: "", alt: "", galerij: [],
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "waterloo",
    uitvoering: "",
    naam: "Waterloo",
    kort: "De beschrijving van deze tour volgt.",
    type: "",
    duur: "", niveau: "", groep: "",
    foto: "", alt: "", galerij: [],
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "op-maat",
    uitvoering: "",
    naam: "Tour op maat",
    kort: "Vertel ons wat je wilt zien en hoeveel tijd je hebt. Dan maken we samen een route.",
    type: "Op maat",
    duur: "In overleg", niveau: "In overleg", groep: "",
    foto: "", alt: "", galerij: [],
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  }
];
