/* PLEKKEN OP DE KAART
   Nieuwe plek: kopieer een blok en pas het aan.
   - trip of verblijf   de id uit data/tours.js of data/lodges.js. Naam, foto en tekst komen daarvandaan.
   - plek               [noorderbreedte, westerlengte], bijvoorbeeld [5.7711, -56.6877].
                        In Google Maps: houd je vinger op de plek, dan zie je deze twee getallen.
   - teken              plaatje uit assets/img/kaart/: otter, slang, kaaiman, ara, aap, toekan, ibis, reiger,
                        hut (lodge) of huis (appartement)
   - ligging            korte uitleg over de plek
   - ongeveer: true     de plek is een schatting; dat staat er dan bij
   Heeft een trip een vaarroute in data/kaart-lijnen.js, dan verschijnt die als je de trip aanklikt. */
window.TWA = window.TWA || {};

TWA.kaart = [
  { trip: "maratakka", plek: [5.4357, -56.7307], teken: "otter", ligging: "De Maratakka komt bij Wageningen uit in de Nickerierivier." },
  { trip: "maratakka-expeditie", plek: [5.115, -56.9527], teken: "slang", ligging: "Aan het einde van de Maratakka, diep in het bos." },
  { trip: "stondansi", plek: [5.115, -56.5167], teken: "kaaiman", ligging: "Ver stroomopwaarts in de Nickerierivier, voorbij Tapoeripa.", ongeveer: true },
  { trip: "donderskamp", plek: [5.3507, -56.3667], teken: "ara", ligging: "Aan de Wayomborivier, voorbij Tapoeripa." },
  { trip: "waterloo", plek: [5.935, -56.9626], teken: "aap", ligging: "Aan de Nickerierivier, vlak bij Nieuw Nickerie.", ongeveer: true },
  { trip: "nickerie", plek: [5.9467, -56.9922], teken: "reiger", ligging: "Je begint op de markt van Nieuw Nickerie en rijdt daarna de polders in.", ongeveer: true },
  { trip: "bigi-pan", plek: [5.9573, -56.8627], teken: "ibis", ligging: "Tussen Nieuw Nickerie en de zee, ten oosten van de stad." },
  { trip: "wonotobo", plek: [4.37, -57.95], teken: "toekan", ligging: "In de Corantijnrivier, op de grens met Guyana." },
  { verblijf: "post-utrecht", plek: [5.7655, -56.681], teken: "hut", ligging: "Aan de Nickerierivier, tegenover Wageningen.", ongeveer: true },
  { verblijf: "apoera", plek: [5.1824, -57.1638], teken: "hut", ligging: "In het dorp Apoera, aan de Corantijnrivier.", ongeveer: true },
  { verblijf: "wageningen", plek: [5.7711, -56.6877], teken: "huis", ligging: "In Wageningen, op 5 minuten lopen van de rivier.", ongeveer: true },
  { verblijf: "nieuw-nickerie", plek: [5.9421, -56.9894], teken: "huis", ligging: "In de stad Nieuw Nickerie.", ongeveer: true }
];

/* Namen op de kaart: vanaf = hoe ver je ingezoomd moet zijn (0 = altijd). soort: stad, rivier, land of zee. */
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
  { naam: "Atlantische Oceaan", plek: [6.35, -56.1], soort: "zee", vanaf: 0 },
  { naam: "SURINAME", plek: [4.0, -56.0], soort: "land", vanaf: 0 },
  { naam: "GUYANA", plek: [5.1, -58.2], soort: "land", vanaf: 0 },
  { naam: "FRANS-GUYANA", plek: [4.0, -53.4], soort: "land", vanaf: 0 },
  { naam: "BRAZILIË", plek: [1.55, -55.6], soort: "land", vanaf: 0 },
  { naam: "Corantijn", plek: [4.85, -57.45], soort: "rivier", vanaf: 0 },
  { naam: "Nickerierivier", plek: [5.62, -56.545], soort: "rivier", vanaf: 1 },
  { naam: "Maratakka", plek: [5.6, -56.7], soort: "rivier", vanaf: 1 },
  { naam: "Wayombo", plek: [5.4, -56.22], soort: "rivier", vanaf: 1 }
];
