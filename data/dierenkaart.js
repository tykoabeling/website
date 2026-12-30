/* DIERENKAART: de dieren die gasten kunnen afvinken.
   Alleen dieren die veel voorkomen op de plekken waar we komen.
   - naam    \u00AD in een lange naam is de plek waar hij op een smal scherm mag afbreken
   - leeft   bomen, rivier of moeras: in welk vak het dier staat
   - teken   plaatje uit assets/img/kaart/
   - foto    bestandsnaam in assets/img/wildlife/, vierkant te zien bij de tips
   - tip     zo herken of vind je het dier, in een korte zin
   - plekken de id's van de trips uit data/tours.js waar je het dier vaak ziet
   Verander een id niet meer als de site online staat: dan raken gasten hun vinkje kwijt. */
window.TWA = window.TWA || {};

TWA.dierenkaart = [
  { id: "reuzenotter", naam: "Reuzen\u00ADotter", leeft: "rivier", teken: "otter", foto: "reuzenotter.webp", tip: "Let op koppen boven het water en luid gesnuif. Je ziet ze niet altijd, maar wel vaak.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "tapoeripa", "donderskamp"] },
  { id: "brulaap", naam: "Rode brulaap", leeft: "bomen", teken: "brulaap", foto: "brulapen.webp", tip: "Je hoort hem vaak al voordat het licht wordt.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "wonotobo"] },
  { id: "doodshoofdaapje", naam: "Doods\u00ADhoofd\u00ADaapje", leeft: "bomen", teken: "aap", foto: "doodshoofdaapje.webp", tip: "Zie je er één? Dan zijn er meer.", plekken: ["waterloo", "nickerie", "maratakka", "donderskamp", "wonotobo"] },
  { id: "kapucijnaap", naam: "Bruine kapucijnaap", leeft: "bomen", teken: "kapucijn", foto: "kapucijnaap.webp", tip: "Kijk in palmen met rijpe vruchten.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "wonotobo"] },
  { id: "luiaard", naam: "Luiaard", leeft: "bomen", teken: "luiaard", foto: "luiaard.webp", tip: "Lijkt op een bol mos, hoog in de boom.", plekken: ["maratakka"] },
  { id: "blauwgele-ara", naam: "Blauwgele ara", leeft: "bomen", teken: "ara", foto: "blauwgele-ara.webp", tip: "Vliegt met zijn tweeën en roept hard.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "wonotobo", "tapoeripa"] },
  { id: "papegaai", naam: "Amazone\u00ADpapegaai", leeft: "bomen", teken: "papegaai", foto: "amazonepapegaai.webp", tip: "Groen, luidruchtig en vroeg wakker.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "waterloo", "wonotobo", "tapoeripa"] },
  { id: "toekan", naam: "Toekan", leeft: "bomen", teken: "toekan", foto: "toekan.webp", tip: "Zit graag in de top van een hoge boom.", plekken: ["maratakka", "wonotobo"] },
  { id: "ijsvogel", naam: "IJsvogel", leeft: "rivier", teken: "ijsvogel", foto: "", tip: "Zit stil op een tak vlak boven het water.", plekken: ["bigi-pan", "maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "tapoeripa"] },
  { id: "rode-ibis", naam: "Rode ibis", leeft: "moeras", teken: "ibis", foto: "rode-ibis.webp", tip: "Tegen zonsondergang zie je hele groepen.", plekken: ["bigi-pan"] },
  { id: "zilverreiger", naam: "Grote zilver\u00ADreiger", leeft: "moeras", teken: "reiger", foto: "", tip: "Helemaal wit, met een gele snavel.", plekken: ["bigi-pan", "nickerie"] },
  { id: "sokoireiger", naam: "Sokoi\u00ADreiger", leeft: "moeras", teken: "sokoi", foto: "", tip: "Een grote grijze reiger met een zwarte pet.", plekken: ["bigi-pan", "stondansi", "donderskamp", "tapoeripa"] },
  { id: "slakkenwouw", naam: "Slakken\u00ADwouw", leeft: "moeras", teken: "wouw", foto: "slakkenwouw.webp", tip: "Zoekt slakken boven de rijstvelden.", plekken: ["nickerie", "bigi-pan"] },
  { id: "steltkluut", naam: "Steltkluut", leeft: "moeras", teken: "steltkluut", foto: "", tip: "Zwart en wit, op heel lange roze poten.", plekken: ["bigi-pan"] },
  { id: "kaaiman", naam: "Brilkaaiman", leeft: "rivier", teken: "kaaiman", foto: "kaaiman.webp", tip: "In het donker lichten zijn ogen op.", plekken: ["maratakka", "maratakka-expeditie", "bigi-pan", "stondansi", "donderskamp", "wonotobo", "tapoeripa"] },
  { id: "leguaan", naam: "Groene leguaan", leeft: "rivier", teken: "leguaan", foto: "leguaan.webp", tip: "Ligt te zonnen op takken boven de rivier.", plekken: ["wonotobo", "bigi-pan"] },
  { id: "slang", naam: "Slang", leeft: "rivier", teken: "slang", foto: "slang.webp", tip: "Elke soort telt. Kijk van een afstand.", plekken: ["maratakka", "maratakka-expeditie", "tapoeripa"] },
  { id: "tijgerreiger", naam: "Tijger\u00ADreiger", leeft: "rivier", teken: "tijgerreiger", foto: "tijgerreiger.webp", tip: "Oranje met zwarte strepen. Staat doodstil langs de oever.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "tapoeripa"] },
  { id: "konkoni", naam: "Konkoni", leeft: "rivier", teken: "konkoni", foto: "konkoni.webp", tip: "Kijk op de grond, aan de rand van het bos. Hij rent snel weg.", plekken: ["maratakka"] },
  { id: "wasbeer", naam: "Krabben\u00ADetende wasbeer", leeft: "moeras", teken: "wasbeer", foto: "wasbeer.webp", tip: "Zoek naar zijn zwarte masker. Overdag slaapt hij vaak in een boom.", plekken: ["nickerie"] }
];
