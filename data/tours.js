/* TOURS
   Nieuwe tour: kopieer een blok van { tot en met }, en pas het aan.
   - id           korte unieke naam, kleine letters, zonder spaties
   - uitvoering   "eigen"        = wij voeren de tour zelf uit
                  "partner-gids" = een ander voert uit, er gaat altijd een gids mee
                  "partner"      = een ander voert uit, een gids van TWA kan mee
                  ""             = nog niet bekend, er wordt niets getoond
   - filter       ["dag"], ["meerdaags"] of allebei. [] = bij elk filter zichtbaar
   - foto         bestandsnaam in assets/img/adventures/ ("" = nog geen foto)
   - galerij      extra foto's: [{ foto: "naam.webp", alt: "wat je ziet" }]
   - video        bestandsnaam zonder .mp4 in assets/video/ (met een naam-poster.webp ernaast)
   - duur, niveau, groep, hoogtepunten, inbegrepen: "" of [] = nog niet bekend
   - inpaklijst   namen van lijsten uit data/inpaklijsten.js */
window.TWA = window.TWA || {};

TWA.tours = [
  {
    id: "maratakka",
    naam: "Maratakkarivier",
    kort: "Varen over donker, stil water, met aan beide kanten bos. Slapen doe je in een eenvoudig kamp aan de oever.",
    uitvoering: "eigen",
    filter: ["meerdaags"],
    duur: "", niveau: "", groep: "",
    foto: "maratakka-1.webp",
    alt: "Kamp met zeilen en een hangmat tussen de bomen, direct aan het water van de Maratakka",
    galerij: [],
    video: "maratakka",
    hoogtepunten: ["Varen door dicht regenwoud", "Kans om brulapen te zien", "Eenvoudig kamperen aan het water"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "stondansi",
    naam: "Stondansi",
    kort: "Een bebost eiland midden in de rivier, omringd door rotsen en stroomversnellingen.",
    uitvoering: "eigen",
    filter: ["meerdaags"],
    duur: "3 tot 5 dagen", niveau: "", groep: "",
    foto: "stondansi-1.webp",
    alt: "Stondansi eiland van boven: rotsen, stroomversnellingen en een smalle boot aan de oever",
    galerij: [
      { foto: "stondansi-2.webp", alt: "Rivier met rotsen en stroomversnellingen bij Stondansi eiland" }
    ],
    video: "",
    hoogtepunten: ["Stondansi eiland", "Rotsen en stroomversnellingen", "Varen met onze eigen boot en gids"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "waterloo",
    naam: "Waterloo",
    kort: "Wandelen door het bos van een oude plantage. De machines liggen nog tussen de bomen en de gebouwen staan er nog.",
    uitvoering: "eigen",
    filter: ["dag"],
    duur: "Dagtrip", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: ["Oude machines in het bos", "Plantagegebouwen die er nog staan", "Veel apen"],
    inbegrepen: [],
    inpaklijst: ["basis", "wandelen"]
  },
  {
    id: "wonotobo",
    naam: "Wonotobovallen",
    kort: "Watervallen in de Corantijnrivier, diep in het binnenland van West-Suriname.",
    uitvoering: "partner-gids",
    filter: ["meerdaags"],
    duur: "3 tot 6 dagen", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "bigi-pan",
    naam: "Bigi Pan",
    kort: "Een uitgestrekt moerasgebied met ondiep water, bekend om zijn vele vogels.",
    uitvoering: "partner",
    filter: [],
    duur: "", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "nickerie",
    naam: "Heel Nickerie",
    kort: "Een hele dag op pad door het district Nickerie.",
    uitvoering: "",
    filter: ["dag"],
    duur: "Hele dag", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "op-maat",
    naam: "Tour op maat",
    kort: "Vertel ons wat je wilt zien en hoeveel tijd je hebt. Dan maken we samen een route.",
    uitvoering: "",
    filter: ["dag", "meerdaags"],
    duur: "In overleg", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  }
];
