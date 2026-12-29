/* WILDLIFE
   foto = bestandsnaam in assets/img/wildlife/, het liefst vierkant.
   waar = plek waar gasten het dier zien ("" = niets tonen).
   Een dier zonder foto en zonder tekst verschijnt nog niet op de site.
   controleren: true = soort nog laten bevestigen door een gids. */
window.TWA = window.TWA || {};

TWA.wildlife = [
  { id: "brulaap", naam: "Rode brulaap", latijn: "Alouatta macconnelli", kort: "Je hoort hem vaak eerder dan je hem ziet: zijn roep draagt kilometers ver.", waar: "Maratakkarivier", foto: "brulaap.webp", alt: "Rode brulaap op een boomstronk aan de Maratakka" },
  { id: "slang", naam: "Boomboa", latijn: "", kort: "Beweegt zich ’s nachts door de takken. Overdag rust hij, vaak opgerold.", foto: "slang.webp", alt: "Geelbruine slang, gekronkeld om een tak", controleren: true }, // vermoedelijk tuinboa, Corallus hortulana
  { id: "reuzenotter", naam: "Reuzenotter", latijn: "Pteronura brasiliensis", kort: "Leeft in familiegroepen en jaagt overdag op vis. Het dier uit ons embleem.", foto: "reuzenotter-embleem.webp", alt: "Tekening van een reuzenotter in het water, uit het embleem" },
  { id: "blauwgele-ara", naam: "Blauwgele ara", latijn: "Ara ararauna", kort: "Vliegt meestal in paren, luid roepend boven de boomtoppen.", foto: "blauwgele-ara-embleem.webp", alt: "Tekening van een vliegende blauwgele ara, uit het embleem" },
  { id: "hoatzin", naam: "Hoatzin", latijn: "Opisthocomus hoazin", kort: "Vogel met een opvallende kuif. De jongen hebben klauwtjes aan hun vleugels.", foto: "", alt: "" },
  { id: "rode-ibis", naam: "Rode ibis", latijn: "Eudocimus ruber", kort: "Felrood door de kleurstoffen in zijn voedsel, vooral langs de modderige kust.", foto: "", alt: "" },
  { id: "rode-buizerd", naam: "Rode buizerd", latijn: "", kort: "Roodbruine roofvogel van open en halfopen gebied.", foto: "", alt: "", controleren: true }, // vermoedelijk savannebuizerd, Buteogallus meridionalis
  { id: "anaconda", naam: "Groene anaconda", latijn: "Eunectes murinus", kort: "Een van de zwaarste slangen ter wereld, altijd dicht bij water.", foto: "", alt: "" },
  { id: "papegaaislang", naam: "Papegaaislang", latijn: "", kort: "", foto: "", alt: "", controleren: true }
];
