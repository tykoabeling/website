/* WILDLIFE
   foto = bestandsnaam in assets/img/wildlife/, het liefst vierkant.
   waar = plek waar gasten het dier zien ("" = niets tonen).
   Een dier zonder foto en zonder tekst verschijnt nog niet op de site.
   controleren: true = soort nog laten bevestigen door een gids. */
window.TWA = window.TWA || {};

TWA.wildlife = [
  { id: "reuzenotter", naam: "Reuzenotter", latijn: "Pteronura brasiliensis", kort: "Leeft in familiegroepen en jaagt overdag op vis. Het dier uit ons embleem.", waar: "", foto: "reuzenotter.webp", alt: "Twee reuzenotters met hun kop boven het water" },
  { id: "blauwgele-ara", naam: "Blauwgele ara", latijn: "Ara ararauna", kort: "Vliegt meestal in paren, luid roepend boven de boomtoppen. Ook hij staat in ons embleem.", waar: "", foto: "blauwgele-ara.webp", alt: "Blauwgele ara op een kale tak tegen een blauwe lucht" },
  { id: "brulaap", naam: "Rode brulaap", latijn: "Alouatta macconnelli", kort: "Je hoort hem vaak eerder dan je hem ziet: zijn roep draagt kilometers ver.", waar: "Maratakkarivier", foto: "brulapen.webp", alt: "Twee rode brulapen naast elkaar op een tak, een met een jong" },
  { id: "anaconda", naam: "Groene anaconda", latijn: "Eunectes murinus", kort: "Een van de zwaarste slangen ter wereld, altijd dicht bij water.", waar: "Maratakkarivier", foto: "anaconda.webp", alt: "Opgerolde groene anaconda op een tak boven het water" },
  { id: "kaaiman", naam: "Brilkaaiman", latijn: "Caiman crocodilus", kort: "Ligt vaak stil in ondiep water, met alleen zijn ogen en neus erboven.", waar: "Maratakkarivier", foto: "kaaiman.webp", alt: "Kaaiman half onder water tussen droog gras" },
  { id: "doodshoofdaapje", naam: "Doodshoofdaapje", latijn: "Saimiri sciureus", kort: "Klein, snel en bijna altijd in een groep. Je herkent hem aan zijn oranje poten.", waar: "Waterloo", foto: "doodshoofdaapje.webp", alt: "Doodshoofdaapje loopt over een palmblad" },
  { id: "rode-ibis", naam: "Rode ibis", latijn: "Eudocimus ruber", kort: "Felrood door de kleurstoffen in zijn voedsel, vooral langs de modderige kust.", waar: "Bigi Pan", foto: "rode-ibis.webp", alt: "Groep rode ibissen in ondiep water voor de mangrove" },
  { id: "kapucijnaap", naam: "Bruine kapucijnaap", latijn: "Sapajus apella", kort: "Slimme klimmer die palmvruchten eet.", waar: "", foto: "kapucijnaap.webp", alt: "Kapucijnaap tussen de vruchten van een palm" },
  { id: "slakkenwouw", naam: "Slakkenwouw", latijn: "Rostrhamus sociabilis", kort: "Roofvogel met een dunne haaksnavel. Daarmee haalt hij slakken uit hun huisje.", waar: "", foto: "slakkenwouw.webp", alt: "Donkergrijze slakkenwouw met haaksnavel en oranje poten op een kabel" },
  { id: "amazonepapegaai", naam: "Oranjevleugel\u00ADamazone", latijn: "Amazona amazonica", kort: "Vaak met zijn tweeën, en vooral vroeg en laat op de dag goed te horen.", waar: "", foto: "amazonepapegaai.webp", alt: "Twee groene papegaaien met geel op de kop in een boom" },
  { id: "slang", naam: "Tuinboa", latijn: "Corallus hortulana", kort: "Beweegt zich ’s nachts door de takken. Overdag rust hij, vaak opgerold.", foto: "slang.webp", alt: "Geelbruine slang, gekronkeld om een tak" },
  { id: "toekan", naam: "Toekan", latijn: "Pteroglossus aracari", kort: "Deze kleine soort heet arassari. Je herkent hem aan de lichte snavel en de rode vlek op zijn rug.", waar: "", foto: "toekan.webp", alt: "Kleine toekan met zwarte kop en lichte snavel, boven in een boom", controleren: true },
  { id: "leguaan", naam: "Groene leguaan", latijn: "Iguana iguana", kort: "Klimt graag op takken boven het water om op te warmen in de zon.", waar: "", foto: "leguaan.webp", alt: "Groene leguaan klemt zich vast aan een paal in de rivier" },
  { id: "tijgerreiger", naam: "Tijgerreiger", latijn: "Tigrisoma lineatum", kort: "Dankt zijn naam aan de strepen. Staat doodstil langs de oever te wachten op vis.", waar: "", foto: "tijgerreiger.webp", alt: "Oranje met zwart gestreepte tijgerreiger op een dode stam" },
  { id: "konkoni", naam: "Konkoni", latijn: "Dasyprocta leporina", kort: "Knaagdier van de bosbodem. Hij begraaft zaden, en wat hij vergeet groeit soms uit tot een boom.", waar: "Maratakkarivier", foto: "konkoni.webp", alt: "Bruine konkoni zit in het gras aan de rand van het bos" },
  { id: "wasbeer", naam: "Krabbenetende wasbeer", latijn: "Procyon cancrivorus", kort: "Vooral ’s nachts actief, dicht bij het water. Overdag slaapt hij vaak in een boom.", waar: "Nickerie", foto: "wasbeer.webp", alt: "Wasbeer met donker masker kijkt tussen de takken door naar beneden" },
  { id: "geelkaptroepiaal", naam: "Geelkaptroepiaal", latijn: "Chrysomus icterocephalus", kort: "Leeft in groepen bij moeras en rijstvelden. Alleen het mannetje heeft een felgele kop.", waar: "Nickerie", foto: "geelkaptroepiaal.webp", alt: "Groep zwarte vogels met gele koppen op een struik naast een rijstveld" },
  { id: "piranha", naam: "Piranha", latijn: "", kort: "Vis met rode ogen en vlijmscherpe tanden. Zwem daarom alleen waar de gids zegt dat het kan.", waar: "", foto: "piranha.webp", alt: "Gevangen donkere piranha op de bosgrond, met zichtbare tanden" },
  { id: "hoatzin", naam: "Hoatzin", latijn: "Opisthocomus hoazin", kort: "Vogel met een opvallende kuif. De jongen hebben klauwtjes aan hun vleugels.", foto: "", alt: "" },
  { id: "rode-buizerd", naam: "Rode buizerd", latijn: "", kort: "Roodbruine roofvogel van open en halfopen gebied.", foto: "", alt: "", controleren: true }, // vermoedelijk savannebuizerd, Buteogallus meridionalis
  { id: "papegaaislang", naam: "Papegaaislang", latijn: "", kort: "", foto: "", alt: "", controleren: true }
];
