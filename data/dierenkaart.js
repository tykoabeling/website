/* DIERENKAART: de dieren die gasten kunnen afvinken.
   Alleen dieren die veel voorkomen op de plekken waar we komen.
   - naam    \u00AD in een lange naam is de plek waar hij op een smal scherm mag afbreken
   - teken   plaatje uit assets/img/kaart/
   - foto    bestandsnaam in assets/img/wildlife/, vierkant ("" = de tekening is te zien)
   - tip     zo herken of vind je het dier, in een korte zin
   - plekken de id's van de trips uit data/tours.js waar je het dier vaak ziet
   Verander een id niet meer als de site online staat: dan raken gasten hun vinkje kwijt. */
window.TWA = window.TWA || {};

TWA.dierenkaart = [
  { id: "reuzenotter", naam: "Reuzenotter", groep: "zoogdier", teken: "otter", foto: "reuzenotter.webp", tip: "Let op koppen boven het water en luid gesnuif.", plekken: ["maratakka", "maratakka-expeditie"] },
  { id: "brulaap", naam: "Rode brulaap", groep: "zoogdier", teken: "brulaap", foto: "brulapen.webp", tip: "Je hoort hem vaak al voordat het licht wordt.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "wonotobo"] },
  { id: "doodshoofdaapje", naam: "Doodshoofd\u00ADaapje", groep: "zoogdier", teken: "aap", foto: "doodshoofdaapje.webp", tip: "Zie je er één? Dan zijn er meer.", plekken: ["waterloo", "nickerie", "maratakka", "donderskamp", "wonotobo"] },
  { id: "kapucijnaap", naam: "Bruine kapucijnaap", groep: "zoogdier", teken: "kapucijn", foto: "kapucijnaap.webp", tip: "Kijk in palmen met rijpe vruchten.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "wonotobo"] },
  { id: "luiaard", naam: "Luiaard", groep: "zoogdier", teken: "luiaard", foto: "", tip: "Lijkt op een bol mos, hoog in de boom.", plekken: ["maratakka"] },
  { id: "blauwgele-ara", naam: "Blauwgele ara", groep: "vogel", teken: "ara", foto: "", tip: "Vliegt met zijn tweeën en roept hard.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "wonotobo"] },
  { id: "papegaai", naam: "Amazone\u00ADpapegaai", groep: "vogel", teken: "papegaai", foto: "amazonepapegaai.webp", tip: "Groen, luidruchtig en vroeg wakker.", plekken: ["maratakka", "maratakka-expeditie", "stondansi", "donderskamp", "waterloo", "wonotobo"] },
  { id: "toekan", naam: "Toekan", groep: "vogel", teken: "toekan", foto: "", tip: "Zit graag in de top van een hoge boom.", plekken: ["maratakka", "wonotobo"] },
  { id: "ijsvogel", naam: "IJsvogel", groep: "vogel", teken: "ijsvogel", foto: "", tip: "Zit stil op een tak vlak boven het water.", plekken: ["bigi-pan", "maratakka", "maratakka-expeditie", "stondansi", "donderskamp"] },
  { id: "rode-ibis", naam: "Rode ibis", groep: "vogel", teken: "ibis", foto: "rode-ibis.webp", tip: "Tegen zonsondergang zie je hele groepen.", plekken: ["bigi-pan"] },
  { id: "zilverreiger", naam: "Grote zilverreiger", groep: "vogel", teken: "reiger", foto: "", tip: "Helemaal wit, met een gele snavel.", plekken: ["bigi-pan", "nickerie"] },
  { id: "sokoireiger", naam: "Sokoireiger", groep: "vogel", teken: "sokoi", foto: "", tip: "Een grote grijze reiger met een zwarte pet.", plekken: ["bigi-pan", "stondansi", "donderskamp"] },
  { id: "slakkenwouw", naam: "Slakkenwouw", groep: "vogel", teken: "wouw", foto: "slakkenwouw.webp", tip: "Zoekt slakken boven de rijstvelden.", plekken: ["nickerie", "bigi-pan"] },
  { id: "steltkluut", naam: "Steltkluut", groep: "vogel", teken: "steltkluut", foto: "", tip: "Zwart en wit, op heel lange roze poten.", plekken: ["bigi-pan"] },
  { id: "kaaiman", naam: "Brilkaaiman", groep: "reptiel", teken: "kaaiman", foto: "kaaiman.webp", tip: "In het donker lichten zijn ogen op.", plekken: ["maratakka", "maratakka-expeditie", "bigi-pan", "stondansi", "donderskamp", "wonotobo"] },
  { id: "leguaan", naam: "Groene leguaan", groep: "reptiel", teken: "leguaan", foto: "", tip: "Ligt te zonnen op takken boven de rivier.", plekken: ["wonotobo", "bigi-pan"] },
  { id: "slang", naam: "Slang", groep: "reptiel", teken: "slang", foto: "slang.webp", tip: "Elke soort telt. Kijk van een afstand.", plekken: ["maratakka", "maratakka-expeditie"] }
];
