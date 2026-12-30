/* PLEKKEN OP DE KAART
   Nieuwe plek: kopieer een blok en pas het aan.
   - trip of verblijf   de id uit data/tours.js of data/lodges.js. Naam, foto en tekst komen daarvandaan.
   - plek               [noorderbreedte, westerlengte], bijvoorbeeld [5.7711, -56.6877].
                        In Google Maps: houd je vinger op de plek, dan zie je deze twee getallen.
   - teken              plaatje uit assets/img/kaart/: otter, slang, kaaiman, ara, aap, toekan, ibis, reiger,
                        hut (lodge), huis (appartement) of info
   - info               eigen naam voor een plek die geen trip of verblijf is, zoals een informatiecentrum.
                        Zet er dan ook naam en plaats bij.
   - label              korte naam op de kaart
   - ligging            korte uitleg over de plek
   - ongeveer: true     de plek is een schatting; dat staat er dan bij
   - route              hoe je er komt, in een korte zin
   - overstap           plek onderweg waar je overstapt, met de tekst die erbij komt
   De rode stippellijnen staan in data/kaart-lijnen.js. De startplaats is "vertrek" in data/tours.js. */
window.TWA = window.TWA || {};

TWA.kaart = [
  { trip: "maratakka", label: "Maratakka", plek: [5.4357, -56.7307], teken: "otter", ligging: "De Maratakka komt bij Wageningen uit in de Nickerierivier.",
    route: "Met de boot over de Nickerierivier en dan de Maratakka op." },
  { trip: "maratakka-expeditie", label: "Einde Maratakka", plek: [5.115, -56.9527], teken: "slang", ligging: "Aan het einde van de Maratakka, diep in het bos.",
    route: "Met de boot de Maratakka op, tot aan het einde." },
  { trip: "stondansi", label: "Stondansi", plek: [5.115, -56.5167], teken: "kaaiman", ligging: "Ver stroomopwaarts in de Nickerierivier, voorbij Tapoeripa.",
    route: "Met de boot over de Nickerierivier, langs Tapoeripa." },
  { trip: "donderskamp", label: "Donderskamp", plek: [5.3507, -56.3667], teken: "ara", ligging: "Aan de Wayomborivier, voorbij Tapoeripa.",
    route: "Met de boot langs Tapoeripa en dan de Wayombo op." },
  { trip: "tapoeripa", label: "Tapoeripa", plek: [5.3753, -56.5537], teken: "ijsvogel", ligging: "Inheems dorp aan de Nickerierivier.",
    route: "Ongeveer 2 tot 4 uur varen over de Nickerierivier." },
  { trip: "waterloo", label: "Waterloo", plek: [5.935, -56.9626], teken: "aap", ligging: "Aan de Nickerierivier, vlak bij Nieuw Nickerie.",
    route: "Over de weg langs de Nickerierivier. Het is vlakbij." },
  { trip: "nickerie", label: "Heel Nickerie", plek: [5.9467, -56.9922], teken: "reiger", ligging: "Je begint op de markt van Nieuw Nickerie en rijdt daarna de polders in.",
    route: "Een rondleiding langs alles wat er in Nickerie te zien is. De lijn is een voorbeeld van de route." },
  { trip: "bigi-pan", label: "Bigi Pan", plek: [5.9573, -56.8627], teken: "ibis", ligging: "Tussen Nieuw Nickerie en de zee, ten oosten van de stad.",
    route: "Over de weg naar het Jamaerkanaal en dan met de boot verder." },
  { trip: "wonotobo", label: "Wonotobo", plek: [4.37, -57.95], teken: "toekan", ligging: "In de Corantijnrivier, op de grens met Guyana.",
    route: "Naar Apoera ga je met de auto of de boot. Daar pak je de boot naar Wonotobo.",
    overstap: { tekst: "Apoera: boot naar Wonotobo", plek: [5.1824, -57.1638] } },
  { verblijf: "post-utrecht", label: "Lokono Shikuabana", plek: [5.7655, -56.681], teken: "hut", ligging: "Aan de Nickerierivier, tegenover Wageningen." },
  { verblijf: "apoera", label: "Lodge Apoera", plek: [5.1824, -57.1638], teken: "hut", ligging: "In het dorp Apoera, aan de Corantijnrivier." },
  { verblijf: "wageningen", label: "Wageningen", plek: [5.7711, -56.6877], teken: "huis", ligging: "In Wageningen, op 5 minuten lopen van de rivier." },
  { verblijf: "nieuw-nickerie", label: "Nieuw Nickerie", plek: [5.9421, -56.9894], teken: "huis", ligging: "In de stad Nieuw Nickerie." },
  { info: "tic-wakapasi", naam: "TIC 1 Wakapasi", label: "TIC 1 Wakapasi", plaats: "Paramaribo", plek: [5.829, -55.1503], teken: "info",
    ligging: "Toeristisch informatiecentrum in Paramaribo, aan de Wakapasi bij de Palmentuin. Handig voor vragen voordat je naar het westen reist." }
];

/* Namen op de kaart: vanaf = hoe ver je ingezoomd moet zijn (0 = altijd). soort: stad, rivier, land of zee.
   anders = plekken waar de naam mag staan als de eerste niet in beeld is. */
TWA.kaartnamen = [
  { naam: "Paramaribo", plek: [5.8248, -55.1704], soort: "stad", vanaf: 0 },
  { naam: "Nieuw Nickerie", plek: [5.9421, -56.9894], soort: "stad", vanaf: 0 },
  { naam: "Wageningen", plek: [5.7711, -56.6877], soort: "stad", vanaf: 0 },
  { naam: "Apoera", plek: [5.1824, -57.1638], soort: "stad", vanaf: 0 },
  { naam: "Luchthaven Zanderij", plek: [5.4528, -55.1878], soort: "stad", vanaf: 0 },
  { naam: "Totness", plek: [5.8771, -56.3308], soort: "stad", vanaf: 1 },
  { naam: "Tapoeripa", plek: [5.3753, -56.5537], soort: "stad", vanaf: 1 },
  { naam: "Donderskamp", plek: [5.3507, -56.3656], soort: "stad", vanaf: 1 },
  { naam: "Lokono Shikuabana", plek: [5.7655, -56.681], soort: "stad", vanaf: 2 },
  { naam: "Albina", plek: [5.4985, -54.0575], soort: "stad", vanaf: 0 },
  { naam: "Atlantische Oceaan", plek: [6.3, -56.1], soort: "zee", vanaf: 0, anders: [[6.2, -56.6], [6.5, -56.0]] },
  { naam: "SURINAME", plek: [4.0, -56.0], soort: "land", vanaf: 0, anders: [[4.4, -56.6], [4.7, -56.9]] },
  { naam: "GUYANA", plek: [5.1, -58.2], soort: "land", vanaf: 0, anders: [[5.55, -57.72], [5.3, -57.75], [4.9, -57.95], [5.8, -57.5], [5.55, -57.45], [4.3, -58.3]] },
  { naam: "FRANS-GUYANA", plek: [4.0, -53.2], soort: "land", vanaf: 0 },
  { naam: "BRAZILIË", plek: [1.55, -55.6], soort: "land", vanaf: 0 },
  { naam: "Corantijn", plek: [4.85, -57.45], soort: "rivier", vanaf: 0 },
  { naam: "Nickerierivier", plek: [5.62, -56.545], soort: "rivier", vanaf: 1 },
  { naam: "Maratakka", plek: [5.6, -56.7], soort: "rivier", vanaf: 1 },
  { naam: "Wayombo", plek: [5.4, -56.22], soort: "rivier", vanaf: 1 }
];
