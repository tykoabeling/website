/* TOURS
   Nieuwe tour: kopieer een blok van { tot en met }, en pas het aan.
   - id           korte unieke naam, kleine letters, zonder spaties
   - max          maximaal aantal personen als getal (0 = niets tonen)
   - groep        eigen tekst over de groep; leeg = "Maximaal ... personen"
   - uitvoering   "eigen"        = wij voeren de tour zelf uit
                  "partner-gids" = een ander voert uit, er gaat altijd een gids van TWA mee
                  "partner"      = een ander voert uit, een gids van TWA kan mee
                  ""             = nog niet bekend, er wordt niets getoond
   - soort        onder welk kopje de tour staat op de pagina Adventures:
                  "dag", "dag-of-langer", "meerdaags" of "op-maat"
   - foto         bestandsnaam in assets/img/adventures/ ("" = nog geen foto)
   - galerij      extra foto's: [{ foto: "naam.webp", alt: "wat je ziet", bijschrift: "tekst eronder" }]
   - video        bestandsnaam zonder .mp4 in assets/video/ (met een naam-poster.webp ernaast)
   - duur, niveau, hoogtepunten, inbegrepen: "" of [] = nog niet bekend
   - inpaklijst   namen van lijsten uit data/inpaklijsten.js */
window.TWA = window.TWA || {};

TWA.tours = [
  {
    id: "maratakka",
    naam: "Maratakkarivier",
    max: 6,
    kort: "Varen over donker, stil water, met aan beide kanten bos. Blijf je langer dan een dag, dan slaap je in een eenvoudig kamp aan de oever.",
    uitvoering: "eigen",
    soort: "dag-of-langer",
    duur: "Dagtrip tot 4 dagen", niveau: "", groep: "1 tot 6 personen, grotere groepen met 2 boten",
    foto: "maratakka-1.webp",
    alt: "Kamp met zeilen en een hangmat tussen de bomen, direct aan het water van de Maratakka",
    galerij: [
      { foto: "maratakka-2.webp", alt: "Rode brulaap op een tak boven de Maratakka", bijschrift: "Rode brulaap langs de Maratakka" },
      { foto: "maratakka-3.webp", alt: "Gids zit op de oever van de Maratakka, met de boot in het water", bijschrift: "Pauze met onze gids langs de Maratakka" }
    ],
    video: "maratakka",
    hoogtepunten: ["Varen door dicht regenwoud", "Kans om brulapen en kaaimannen te zien", "Eenvoudig kamperen aan het water"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "maratakka-expeditie",
    naam: "Expeditie einde Maratakka",
    max: 4,
    kort: "Naar het einde van de Maratakkarivier. De route is moeilijk begaanbaar, omdat er veel omgevallen bomen in het water liggen.",
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "Meestal 4 tot 5 dagen", niveau: "Moeilijk begaanbaar", groep: "",
    foto: "expeditie-maratakka-2.webp", alt: "De smalle Maratakka kronkelt door moeras en bos, gezien van boven",
    galerij: [
      { foto: "expeditie-maratakka-1.webp", alt: "Uitzicht over de punt van een rood met witte houten boot op de Maratakka, met bos aan beide oevers", bijschrift: "Per boot verder de rivier op" }
    ], video: "",
    hoogtepunten: ["Varen tot het einde van de rivier", "Omgevallen bomen passeren", "Kamperen onderweg"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "stondansi",
    naam: "Stondansi",
    max: 6,
    kort: "Een bebost eiland midden in de rivier, omringd door rotsen en stroomversnellingen. Onderweg kom je langs Tapoeripa.",
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "3 tot 5 dagen", niveau: "", groep: "",
    foto: "stondansi-1.webp",
    alt: "Stondansi eiland van boven: rotsen, stroomversnellingen en een smalle boot aan de oever",
    galerij: [
      { foto: "stondansi-2.webp", alt: "Rivier met rotsen en stroomversnellingen bij Stondansi eiland", bijschrift: "Stroomversnellingen bij Stondansi eiland" },
      { foto: "stondansi-3.webp", alt: "Volgeladen aluminium boot met Surinaamse vlag aan een houten steiger", bijschrift: "De boot naar Stondansi" },
      { foto: "stondansi-7.webp", alt: "Boot met zeildak op een brede bruine rivier tussen het bos", bijschrift: "Over de Nickerierivier naar Stondansi" },
      { foto: "stondansi-4.webp", alt: "Smalle boot vaart door een stroomversnelling bij Stondansi", bijschrift: "Door de stroomversnelling" },
      { foto: "stondansi-5.webp", alt: "Donkere rotsen en ondiep water in de rivier bij Stondansi", bijschrift: "Rotsen in de rivier" },
      { foto: "stondansi-6.webp", alt: "Boot tussen de rotsen, met zeilen onder de bomen op de oever", bijschrift: "Aangemeerd bij Stondansi" }
    ],
    video: "",
    hoogtepunten: ["Stondansi eiland", "Langs Tapoeripa varen", "Rotsen en stroomversnellingen", "Varen met onze eigen boot en gids"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "donderskamp",
    naam: "Donderskamp",
    max: 5,
    kort: "Per boot naar een inheems dorp aan de Wayomborivier. Onderweg kom je langs Tapoeripa.",
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "2 tot 5 dagen", niveau: "", groep: "2 tot 5 personen",
    foto: "kamp-donderskamp.webp", bijschrift: "Kamp bij Donderskamp",
    alt: "Kamp met zeil, hangmatten en kookspullen tussen de bomen bij Donderskamp",
    galerij: [
      { foto: "tapoeripa.webp", alt: "Bord met de tekst Welkom in Tapoeripa", bijschrift: "Onderweg langs Tapoeripa" }
    ],
    video: "",
    hoogtepunten: ["Inheems dorp Donderskamp", "Langs Tapoeripa varen", "Kamp in het bos"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "waterloo",
    naam: "Waterloo",
    max: 10,
    kort: "Wandelen door het bos van een oude plantage. De machines liggen nog tussen de bomen en de gebouwen staan er nog.",
    uitvoering: "eigen",
    soort: "dag",
    duur: "Dagtrip", niveau: "", groep: "",
    foto: "waterloo-1.webp", alt: "Doodshoofdaapje op een tak tussen de bomen bij Waterloo", galerij: [], video: "",
    hoogtepunten: ["Oude machines in het bos", "Plantagegebouwen die er nog staan", "Veel apen"],
    inbegrepen: [],
    inpaklijst: ["basis", "wandelen"]
  },
  {
    id: "wonotobo",
    naam: "Wonotobovallen",
    max: 6,
    kort: "Watervallen in de Corantijnrivier, diep in het binnenland van West-Suriname.",
    uitvoering: "partner-gids",
    soort: "meerdaags",
    duur: "3 tot 6 dagen", niveau: "", groep: "",
    foto: "wonotobo-1.webp", alt: "Wonotobovallen van boven: wit water tussen donkere rotsen en beboste eilandjes",
    galerij: [
      { foto: "wonotobo-2.webp", alt: "Twee watervallen stromen in een donkere rivier bij Wonotobo, met een lichte avondlucht", bijschrift: "Watervallen bij Wonotobo" },
      { foto: "wonotobo-3.webp", alt: "De Corantijnrivier splitst zich rond beboste eilanden bij Wonotobo", bijschrift: "De rivier splitst zich tussen de eilanden" }
    ], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "bigi-pan",
    naam: "Bigi Pan",
    max: 12,
    kort: "Een uitgestrekt moerasgebied met ondiep water, bekend om zijn vele vogels. Blijf je langer dan een dag, dan slaap je in een lodge boven het water. Er zijn ook slaapkamers met bedden.",
    uitvoering: "partner",
    soort: "dag-of-langer",
    duur: "Dagtrip tot 3 dagen", niveau: "", groep: "",
    foto: "bigi-pan-1.webp", alt: "Twee steltlopers en een groep rode ibissen in het ondiepe water van Bigi Pan",
    galerij: [
      { foto: "bigi-pan-2.webp", alt: "Houten lodge op palen boven het water van Bigi Pan, met de zon er vlak achter", bijschrift: "Een van de lodges bij Bigi Pan" }
    ], video: "",
    hoogtepunten: ["Kans om rode ibissen te zien"],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "nickerie",
    naam: "Heel Nickerie",
    max: 5,
    kort: "Een dag lang het district verkennen, van de markt tot de rijstvelden in de polders, met een korte stop bij Waterloo.",
    uitvoering: "eigen",
    soort: "dag",
    duur: "Hele dag", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: ["De markt", "Polders en rijstvelden", "Korte stop bij de oude plantage Waterloo"],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "op-maat",
    naam: "Tour op maat",
    max: 0,
    kort: "Vertel ons wat je wilt zien en hoeveel tijd je hebt. Dan maken we samen een route. Alleen een bezoek aan Tapoeripa kan bijvoorbeeld ook.",
    uitvoering: "",
    soort: "op-maat",
    duur: "In overleg", niveau: "", groep: "",
    foto: "", alt: "", galerij: [], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  }
];
