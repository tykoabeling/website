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
   - teken        plaatje uit assets/img/kaart/ als er nog geen foto is
   - foto         bestandsnaam in assets/img/adventures/ ("" = nog geen foto)
   - galerij      extra foto's: [{ foto: "naam.webp", alt: "wat je ziet", bijschrift: "tekst eronder" }]
   - video        bestandsnaam zonder .mp4 in assets/video/ (met een naam-poster.webp ernaast)
   - meer         extra uitleg, een regel per alinea (mag je weglaten)
   - dieren       wat gasten er kunnen zien; dierenGeluk = wat je alleen met geluk ziet
   - slapen       slaapplekken: [{ teken: "hut", naam: "Lodge", tekst: "uitleg" }], teken = plaatje uit assets/img/kaart/ (mag je weglaten)
   - duur, niveau, hoogtepunten, inbegrepen: "" of [] = nog niet bekend
   - inpaklijst   namen van lijsten uit data/inpaklijsten.js */
window.TWA = window.TWA || {};

// Geldt voor elk adventure waar "inbegrepen" leeg is (behalve op maat).
TWA.standaardInbegrepen = ["Basis eten en drinken", "Vervoer vanaf de startplaats"];
TWA.nietInbegrepen = ["Vervoer naar de startplaats. Dat kunnen we apart voor je regelen."];

TWA.tours = [
  {
    id: "maratakka",
    vertrek: "Wageningen",
    naam: "Maratakkarivier",
    max: 6,
    kort: "Varen over een stille zijrivier van de Nickerierivier, op zoek naar reuzenotters, ara’s en brulapen. Voor een dag, of met overnachting.",
    meer: [
      "Het water is donker en het bos staat tot aan de oever. We varen rustig, zodat je dieren hoort en ziet voordat ze weg zijn.",
      "Dieren zijn vroeg in de ochtend en tegen de avond het actiefst. Daarom gaan we vooral dan het water op."
    ],
    dieren: ["Reuzenotters", "Blauwgele ara’s", "Luiaards", "Rode brulapen", "Toekans", "Brilkaaimannen", "Konkoni’s", "Slangen, zoals de anaconda"],
    slapen: [
      { teken: "huis", naam: "Appartement in Wageningen", tekst: "Met airco en bedden, op 5 minuten lopen van de rivier. ’s Morgens en ’s avonds vaar je uit om dieren te zoeken." },
      { teken: "hut", naam: "Onze lodge in het inheemse dorp", tekst: "In Lokono Shikuabana, dat veel mensen kennen als Post Utrecht, aan de Nickerierivier. De lodge is nog in aanbouw." },
      { teken: "hangmat", naam: "Back to basic in het bos", tekst: "In een hangmat onder een zeil, midden in het bos aan de Maratakka. Er is geen toilet of badkamer: je graaft een gaatje en doucht in de rivier, op een plek die de gids aanwijst." }
    ],
    dierenGeluk: ["Lamantijn (zeekoe)"],
    uitvoering: "eigen",
    soort: "dag-of-langer",
    duur: "1 tot 4 dagen", niveau: "", groep: "1 tot 6 personen, grotere groepen met 2 boten",
    foto: "maratakka-1.webp",
    alt: "Kamp met zeilen en een hangmat tussen de bomen, direct aan het water van de Maratakka",
    galerij: [
      { foto: "maratakka-2.webp", alt: "Rode brulaap op een tak boven de Maratakka", bijschrift: "Rode brulaap langs de Maratakka" },
      { foto: "maratakka-anaconda-dag.webp", alt: "Grote anaconda ligt opgerold op takken boven het donkere water", bijschrift: "Anaconda rust op een tak boven het water" },
      { foto: "maratakka-3.webp", alt: "Gids zit op de oever van de Maratakka, met de boot in het water", bijschrift: "Pauze met onze gids langs de Maratakka" },
      { foto: "maratakka-hangmat.webp", alt: "Blauw met groene hangmatten tussen de bomen, met de boot in het water ernaast", bijschrift: "Hangmatten aan de Maratakka" },
      { foto: "maratakka-anaconda.webp", alt: "Anaconda in ondiep water tussen boomstammen, in het licht van een zaklamp", bijschrift: "Anaconda in het donker" },
      { foto: "koken-1.webp", alt: "Zwarte pan met geel gerecht op een houtvuur in het bos, vlak bij het water", bijschrift: "Koken op hout" }
    ],
    video: "maratakka",
    hoogtepunten: ["Stil varen door dicht regenwoud", "Slapen in een appartement, lodge of hangmat", "Met onze eigen boot en gids"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "maratakka-expeditie",
    vertrek: "Wageningen",
    naam: "Expeditie einde Maratakka",
    max: 4,
    kort: "Tot aan het einde van de Maratakkarivier. De route is moeilijk begaanbaar.",
    meer: [
      "Hoe verder je de rivier op gaat, hoe smaller hij wordt. Hij kronkelt door moeras, palmen en hoog bos. Hier komen maar weinig mensen.",
      "Omgevallen bomen versperren soms de weg. Dan moet de boot eromheen, eroverheen of eronderdoor. Reken erop dat je nat wordt, meehelpt en eenvoudig slaapt."
    ],
    dieren: ["Reuzenotters", "Ara’s en papegaaien", "Rode brulapen", "Brilkaaimannen", "Slangen, zoals de anaconda"],
    dierenGeluk: ["Lamantijn (zeekoe)"],
    slapen: [
      { teken: "hangmat", naam: "Back to basic in het bos", tekst: "Je slaapt in een hangmat. Er is geen toilet of badkamer: je graaft een gaatje en doucht in de rivier, op een plek die de gids aanwijst." }
    ],
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "Meestal 4 of 5 dagen", niveau: "Moeilijk begaanbaar", groep: "",
    foto: "expeditie-maratakka-2.webp", alt: "De smalle Maratakka kronkelt door moeras en bos, gezien van boven",
    galerij: [
      { foto: "expeditie-maratakka-1.webp", alt: "Uitzicht over de punt van een rood met witte houten boot op de Maratakka, met bos aan beide oevers", bijschrift: "Per boot verder de rivier op" },
      { foto: "koken-2.webp", alt: "Grote pan op een houtvuur tussen de bladeren", bijschrift: "Koken op hout" }
    ], video: "",
    hoogtepunten: ["Varen tot het einde van de rivier", "Zelf meehelpen onderweg", "Kamperen in het bos"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "stondansi",
    vertrek: "Wageningen",
    naam: "Stondansi",
    max: 6,
    kort: "Een bebost eiland midden in de Nickerierivier, tussen rotsen en stroomversnellingen.",
    meer: [
      "Onderweg kom je langs het inheemse dorp Tapoeripa. Daarna wordt de rivier steeds ruiger, met kleine eilanden vol bomen.",
      "In de jaren zestig was hier een stuwmeer gepland. Dat is er nooit gekomen, dus de rivier stroomt nog vrij."
    ],
    dieren: ["Reuzenotters", "Reigers en ijsvogels", "Papegaaien en ara’s", "Apen langs de oever", "Kaaimannen"],
    dierenGeluk: ["Toekans"],
    slapen: [
      { teken: "hangmat", naam: "Back to basic in het bos", tekst: "Je slaapt in een hangmat. Er is geen toilet of badkamer: je graaft een gaatje en doucht in de rivier, op een plek die de gids aanwijst." }
    ],
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "3 tot 5 dagen", niveau: "", groep: "",
    foto: "stondansi-1.webp",
    alt: "Stondansi-eiland van boven: rotsen, stroomversnellingen en een smalle boot aan de oever",
    galerij: [
      { foto: "stondansi-2.webp", alt: "Rivier met rotsen en stroomversnellingen bij Stondansi-eiland", bijschrift: "Stroomversnellingen bij Stondansi-eiland" },
      { foto: "stondansi-3.webp", alt: "Volgeladen aluminium boot met Surinaamse vlag aan een houten steiger", bijschrift: "De boot naar Stondansi" },
      { foto: "stondansi-7.webp", alt: "Boot met zeildak op een brede bruine rivier tussen het bos", bijschrift: "Over de Nickerierivier naar Stondansi" },
      { foto: "stondansi-4.webp", alt: "Smalle boot vaart door een stroomversnelling bij Stondansi", bijschrift: "Door de stroomversnelling" },
      { foto: "stondansi-5.webp", alt: "Donkere rotsen en ondiep water in de rivier bij Stondansi", bijschrift: "Rotsen in de rivier" },
      { foto: "stondansi-6.webp", alt: "Boot tussen de rotsen, met zeilen onder de bomen op de oever", bijschrift: "Aangelegd bij Stondansi" }
    ],
    video: "",
    hoogtepunten: ["Varen door stroomversnellingen", "Aanleggen bij Stondansi-eiland", "Met onze eigen boot en gids"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "tapoeripa",
    vertrek: "Wageningen",
    naam: "Tapoeripa",
    max: 6,
    kort: "Met de boot naar het inheemse dorp Tapoeripa, waar je 1 tot 3 nachten blijft.",
    meer: [
      "Vanaf Wageningen is het ongeveer 2 tot 4 uur varen over de Nickerierivier.",
      "Je bent te gast in het dorp. Vraag daarom altijd toestemming voordat je iemand op de foto zet."
    ],
    dieren: ["Reuzenotters", "Slangen", "Kaaimannen", "Vogels langs de rivier"],
    slapen: [
      { teken: "hangmat", naam: "Hangmat in een lodge", tekst: "Je slaapt in een hangmat, onder het dak van de lodge." }
    ],
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "2 tot 4 dagen", niveau: "", groep: "2 tot 6 personen",
    foto: "tapoeripa.webp", alt: "Bord met de tekst Welkom in Tapoeripa", galerij: [
      { foto: "tapoeripa-boot.webp", alt: "Aluminium boot met een koelbox en touwen aan een houten steiger", bijschrift: "De boot, geladen voor de reis" }
    ], video: "",
    hoogtepunten: ["Kennismaken met de inheemse cultuur", "’s Avonds slangen en kaaimannen zoeken", "Slapen in een hangmat"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "donderskamp",
    vertrek: "Wageningen",
    naam: "Donderskamp",
    max: 5,
    kort: "Per boot naar een inheems dorp aan de Wayomborivier.",
    meer: [
      "Donderskamp is een dorp van de Kalina, die het zelf Konomerume noemen. Je komt er alleen per boot of met een klein vliegtuig. Onderweg vaar je langs Tapoeripa.",
      "De Wayombo loopt door laag, nat bos. In het dorp ben je te gast. Vraag daarom altijd toestemming voordat je iemand op de foto zet."
    ],
    dieren: ["Reuzenotters", "Reigers en ijsvogels", "Papegaaien en ara’s", "Apen langs de oever", "Kaaimannen"],
    dierenGeluk: ["Lamantijn (zeekoe)"],
    slapen: [
      { teken: "hangmat", naam: "Back to basic in het bos", tekst: "Je slaapt in een hangmat. Er is geen toilet of badkamer: je graaft een gaatje en doucht in de rivier, op een plek die de gids aanwijst." }
    ],
    uitvoering: "eigen",
    soort: "meerdaags",
    duur: "2 tot 5 dagen", niveau: "", groep: "2 tot 5 personen",
    foto: "kamp-donderskamp.webp", bijschrift: "Kamp bij Donderskamp",
    alt: "Kamp met zeil, hangmatten en kookspullen tussen de bomen bij Donderskamp",
    galerij: [
      { foto: "donderskamp-varen.webp", alt: "Varen over een smalle rivier door het bos, met reddingsvesten en bagage in de boot", bijschrift: "Onderweg naar Donderskamp" },
      { foto: "tapoeripa.webp", alt: "Bord met de tekst Welkom in Tapoeripa", bijschrift: "Onderweg langs Tapoeripa" }
    ],
    video: "",
    hoogtepunten: ["Het dorp Donderskamp bezoeken", "Varen over twee rivieren", "Slapen in een kamp in het bos"],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "waterloo",
    vertrek: "Nieuw Nickerie",
    naam: "Waterloo",
    max: 10,
    kort: "Wandelen over een oude suikerplantage, waar het bos het heeft overgenomen.",
    meer: [
      "Na de suiker werden hier kokospalmen geplant. Later raakte de plantage verlaten.",
      "In de loop van de jaren zijn er machines weggehaald, maar een aantal staat er nog. De gids vertelt wat je ziet en hoe het vroeger werkte.",
      "Het Rijksmuseum in Amsterdam bewaart foto’s van de gebouwen van rond 1905."
    ],
    dieren: ["Doodshoofdaapjes", "Papegaaien", "Vogels van bos en rivier", "Sapakara, een grote hagedis"],
    dierenGeluk: ["Andere apensoorten"],
    uitvoering: "eigen",
    soort: "dag",
    duur: "1 dag", niveau: "", groep: "",
    foto: "waterloo-1.webp", alt: "Doodshoofdaapje op een tak tussen de bomen bij Waterloo",
    galerij: [
      { foto: "waterloo-2.webp", alt: "Lange verroeste ijzeren buis op de bosgrond, bedekt met mos en bladeren", bijschrift: "Wat er van de plantage over is" },
      { foto: "waterloo-4.webp", alt: "Hoog rond bouwwerk van geklonken ijzer, met een boom ertegenaan gegroeid", bijschrift: "Oud bouwwerk, met een boom ertegenaan" },
      { foto: "waterloo-6.webp", alt: "Betonnen palen tussen jonge bomen en palmen, met rechts een grote roestige buis", bijschrift: "Palen van een oud gebouw, midden in het bos" },
      { foto: "waterloo-3.webp", alt: "Half begraven ronde rand met ribbels, begroeid met jonge palmen", bijschrift: "Het bos groeit over alles heen" },
      { foto: "waterloo-5.webp", alt: "Oude bakstenen muur in het bos, met een grote donkere hagedis erop", bijschrift: "Sapakara op een oude muur" }
    ], video: "",
    hoogtepunten: ["Oude machines en waterwerken", "Resten van de gebouwen", "Veel apen"],
    inbegrepen: [],
    inpaklijst: ["basis", "wandelen"]
  },
  {
    id: "wonotobo",
    vertrek: "Nieuw Nickerie",
    naam: "Wonotobovallen",
    max: 6,
    kort: "Watervallen in de Corantijnrivier, diep in het binnenland van West-Suriname. Dit is ons zwaarste adventure.",
    meer: [
      "Waarom is het zwaar? De reis is lang, je slaapt eenvoudig en er zijn veel rotsen onderweg.",
      "Eerst reis je van Nieuw Nickerie naar Apoera. Dat kan met de auto of met de boot. In Apoera stap je op de boot naar Wonotobo.",
      "Het is niet één waterval. Bij de grens met Guyana splitst de rivier zich in tientallen stromen, tussen zwarte rotsen en beboste eilanden. Met een boot kom je er niet overheen.",
      "In de buurt zijn oude rotstekeningen gevonden, van ver voor de komst van de Europeanen."
    ],
    dieren: ["Ara’s en papegaaien", "Toekans", "Apen", "Kaaimannen"],
    dierenGeluk: ["Reuzenotters", "Tapir"],
    uitvoering: "partner-gids",
    soort: "meerdaags",
    duur: "3 tot 6 dagen", niveau: "", groep: "",
    foto: "wonotobo-1.webp", alt: "Wonotobovallen van boven: wit water tussen donkere rotsen en beboste eilandjes",
    galerij: [
      { foto: "weg-apoera.webp", alt: "Witte auto op een lange, rechte zandweg door het bos, gezien van boven", bijschrift: "De weg van Nickerie naar Apoera" },
      { foto: "wonotobo-2.webp", alt: "Twee watervallen stromen in een donkere rivier bij Wonotobo, met een lichte avondlucht", bijschrift: "Watervallen bij Wonotobo" },
      { foto: "wonotobo-3.webp", alt: "De Corantijnrivier splitst zich rond beboste eilanden bij Wonotobo", bijschrift: "De rivier splitst zich tussen de eilanden" },
      { foto: "wonotobo-4.webp", alt: "Wild stromend water tussen grote donkere rotsen en bos bij Wonotobo", bijschrift: "Veel rotsen en snel water" },
      { foto: "wonotobo-rots-2.webp", alt: "Grote rots met vage, uitgesleten lijnen van een oude tekening", bijschrift: "Oude rotstekening bij Wonotobo" },
      { foto: "wonotobo-rots-1.webp", alt: "Grote ronde rots aan het water, met bos erachter", bijschrift: "Kijk goed: de lijnen zijn vaag" },
      { foto: "wonotobo-gids.webp", alt: "Gids met krullen kijkt uit over het snelle water en de rotsen bij Wonotobo", bijschrift: "Met een gids bij de vallen" }
    ], video: "wonotobo-lucht",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis", "kamp"]
  },
  {
    id: "bigi-pan",
    vertrek: "Nieuw Nickerie",
    naam: "Bigi Pan",
    max: 12,
    kort: "Ondiep water, slik en mangrove vol vogels. Voor een dag, of met een nacht in een lodge boven het water.",
    meer: [
      "Bigi Pan is sinds 1987 een beschermd beheersgebied. Elk jaar komen hier honderdduizenden steltlopers eten, een deel van hen uit Noord-Amerika.",
      "Tegen zonsondergang zoeken de rode ibissen hun slaapbomen op.",
      "Blijf je slapen? In de lodge kun je ook kiezen voor een slaapkamer met bedden."
    ],
    dieren: ["Rode ibissen", "Steltlopers", "Reigers", "Roofvogels", "Kaaimannen"],
    dierenGeluk: ["Flamingo’s"],
    uitvoering: "partner",
    soort: "dag-of-langer",
    duur: "1 tot 3 dagen", niveau: "", groep: "",
    foto: "bigi-pan-1.webp", alt: "Twee steltlopers en een groep rode ibissen in het ondiepe water van Bigi Pan",
    galerij: [
      { foto: "bigi-pan-2.webp", alt: "Houten lodge op palen boven het water van Bigi Pan, met de zon er vlak achter", bijschrift: "Een van de lodges bij Bigi Pan" },
      { foto: "bigi-pan-3.webp", alt: "Groep steltlopers vliegt op uit ondiep water, met mangrove ervoor", bijschrift: "Steltlopers vliegen op" }
    ], video: "bigi-pan-vlag",
    hoogtepunten: ["Rode ibissen bij zonsondergang", "Varen door het Jamaerkanaal", "Slapen boven het water"],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "nickerie",
    vertrek: "Nieuw Nickerie",
    naam: "Heel Nickerie",
    max: 5,
    kort: "Een rondleiding langs alles wat er in Nickerie te zien is.",
    meer: [
      "Nickerie is het rijstdistrict van Suriname. Onderweg zie je hoe de mensen hier wonen en werken.",
      "Op zondag is de markt meestal dicht. Kies dus liever een andere dag."
    ],
    dieren: ["Reigers in de rijstvelden", "Slakkenwouwen", "Geelkaptroepialen", "Doodshoofdaapjes bij Waterloo"],
    dierenGeluk: ["Rode ibissen", "Krabbenetende wasbeer", "Slangen, zoals de papegaaislang"],
    uitvoering: "eigen",
    soort: "dag",
    duur: "1 dag", niveau: "", groep: "",
    foto: "nickerie-1.webp", alt: "Zwarte vogels met gele koppen op een struik naast een rijstveld in Nickerie",
    galerij: [
      { foto: "nickerie-ibis.webp", alt: "Rode ibissen zoeken eten in een nat, omgeploegd rijstveld", bijschrift: "Rode ibissen in een rijstveld" },
      { foto: "nickerie-henarbrug.webp", alt: "Weg met palmen en de torens van de Henarbrug tegen een gele avondlucht", bijschrift: "De Henarbrug tegen de avond" },
      { foto: "nickerie-geiten.webp", alt: "Schapen en geiten op en langs een smalle weg naast een kanaal, gezien vanuit een busje", bijschrift: "Schapen en geiten langs de weg" },
      { foto: "nickerie-aboma.webp", alt: "Jonge anaconda met zwarte vlekken ligt op het asfalt", bijschrift: "Een aboma (anaconda) op de weg" }
    ], video: "",
    hoogtepunten: ["De markt van Nieuw Nickerie", "Polders, sluizen en rijstvelden", "Een korte stop bij Waterloo"],
    inbegrepen: [],
    inpaklijst: ["basis"]
  },
  {
    id: "op-maat",
    naam: "Adventure op maat",
    max: 0,
    kort: "Vertel ons wat je wilt zien en hoeveel tijd je hebt. Dan maken we samen een route.",
    uitvoering: "",
    soort: "op-maat",
    duur: "In overleg", niveau: "", groep: "",
    foto: "", teken: "kompas", alt: "", galerij: [], video: "",
    hoogtepunten: [],
    inbegrepen: [],
    inpaklijst: ["basis"]
  }
];
