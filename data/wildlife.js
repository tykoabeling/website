/* WILDLIFE
   foto = bestandsnaam in assets/img/wildlife/, het liefst vierkant.
   waar = plek waar gasten het dier zien ("" = niets tonen).
   Een dier zonder foto en zonder tekst verschijnt nog niet op de site.
   controleren: true = soort nog laten bevestigen door een gids. */
window.TWA = window.TWA || {};

TWA.wildlife = [
  { id: "reuzenotter", naam: "Reuzenotter", latijn: "Pteronura brasiliensis", kort: "Leeft in familiegroepen en jaagt overdag op vis. Het dier uit ons embleem.", waar: "", foto: "reuzenotter.webp", alt: "Twee reuzenotters met hun kop boven het water" },
  { id: "brulaap", naam: "Rode brulaap", latijn: "Alouatta macconnelli", kort: "Je hoort hem vaak eerder dan je hem ziet: zijn roep draagt kilometers ver.", waar: "Maratakkarivier", foto: "brulapen.webp", alt: "Twee rode brulapen naast elkaar op een tak, een met een jong" },
  { id: "anaconda", naam: "Groene anaconda", latijn: "Eunectes murinus", kort: "Een van de zwaarste slangen ter wereld, altijd dicht bij water.", waar: "Maratakkarivier", foto: "anaconda.webp", alt: "Opgerolde groene anaconda op een tak boven het water" },
  { id: "kaaiman", naam: "Brilkaaiman", latijn: "Caiman crocodilus", kort: "Ligt vaak stil in ondiep water, met alleen zijn ogen en neus erboven.", waar: "Maratakkarivier", foto: "kaaiman.webp", alt: "Kaaiman half onder water tussen droog gras" },
  { id: "doodshoofdaapje", naam: "Doodshoofdaapje", latijn: "Saimiri sciureus", kort: "Klein, snel en bijna altijd in een groep. Je herkent hem aan zijn oranje poten.", waar: "Waterloo", foto: "doodshoofdaapje.webp", alt: "Doodshoofdaapje loopt over een palmblad" },
  { id: "rode-ibis", naam: "Rode ibis", latijn: "Eudocimus ruber", kort: "Felrood door de kleurstoffen in zijn voedsel, vooral langs de modderige kust.", waar: "Bigi Pan", foto: "rode-ibis.webp", alt: "Groep rode ibissen in ondiep water voor de mangrove" },
  { id: "kapucijnaap", naam: "Bruine kapucijnaap", latijn: "Sapajus apella", kort: "Slimme klimmer die palmvruchten eet.", waar: "", foto: "kapucijnaap.webp", alt: "Kapucijnaap tussen de vruchten van een palm" },
  { id: "slakkenwouw", naam: "Slakkenwouw", latijn: "Rostrhamus sociabilis", kort: "Roofvogel met een dunne haaksnavel. Daarmee haalt hij slakken uit hun huisje.", waar: "", foto: "slakkenwouw.webp", alt: "Donkergrijze slakkenwouw met haaksnavel en oranje poten op een kabel" },
  { id: "amazonepapegaai", naam: "Oranjevleugelamazone", latijn: "Amazona amazonica", kort: "Vaak met zijn tweeën, en vooral vroeg en laat op de dag goed te horen.", waar: "", foto: "amazonepapegaai.webp", alt: "Twee groene papegaaien met geel op de kop in een boom" },
  { id: "slang", naam: "Tuinboa", latijn: "Corallus hortulana", kort: "Beweegt zich ’s nachts door de takken. Overdag rust hij, vaak opgerold.", foto: "slang.webp", alt: "Geelbruine slang, gekronkeld om een tak" },
  { id: "blauwgele-ara", naam: "Blauwgele ara", latijn: "Ara ararauna", kort: "Vliegt meestal in paren, luid roepend boven de boomtoppen.", foto: "", alt: "" },
  { id: "hoatzin", naam: "Hoatzin", latijn: "Opisthocomus hoazin", kort: "Vogel met een opvallende kuif. De jongen hebben klauwtjes aan hun vleugels.", foto: "", alt: "" },
  { id: "rode-buizerd", naam: "Rode buizerd", latijn: "", kort: "Roodbruine roofvogel van open en halfopen gebied.", foto: "", alt: "", controleren: true }, // vermoedelijk savannebuizerd, Buteogallus meridionalis
  { id: "papegaaislang", naam: "Papegaaislang", latijn: "", kort: "", foto: "", alt: "", controleren: true }
];
