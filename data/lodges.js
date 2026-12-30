/* LODGES EN APPARTEMENTEN
   slaapplaatsen: "" = nog niet bekend
   max: 5 = hoeveel personen er passen; het formulier waarschuwt bij meer (mag je weglaten)
   Prijzen staan in data/prijzen.js
   van: "eigen" of "partner"
   status: "In aanbouw" toont dat op de site en verbergt de aanvraagknop. Klaar? Maak er "" van.
   foto = bestandsnaam in assets/img/lodges/ ("" = nog geen foto)
   bijschrift = tekst onder de foto (mag je weglaten)
   deel: "verblijf" = foto van de lodge of het appartement zelf, "omgeving" = foto van de buurt. De map maakt daar twee groepen van.
   stand: 0 tot 100 = welk deel je van een staande foto ziet op de pagina (0 = bovenkant, 100 = onderkant). Op het hele scherm zie je altijd de hele foto.
   galerij = de andere foto’s, op volgorde (mag je weglaten). Staat een foto in een andere map? Zet er dan map: "adventures" bij.
   video = de hoofdvideo, bovenaan bij het verblijf. Zonder video staat daar de foto. Bestandsnaam zonder .mp4 in assets/video/, met een naam-poster.webp ernaast (mag je weglaten)
   Nog een video? Zet in galerij een regel met video: "naam" in plaats van foto, met een deel en een bijschrift.
   hangmat: true = gasten slapen in een hangmat; het formulier vraagt dan of ze er zelf een meenemen (mag je weglaten)
   voorzieningen: [] = nog niet bekend */
window.TWA = window.TWA || {};

// Geldt voor alle verblijven. Een regel weg = hij staat niet meer op de site.
TWA.verblijfRegels = [
  ["Aankomst en vertrek", "Tijden in overleg"],
  ["Huisdieren", "Welkom in overleg"],
  ["Aanbetaling", "Niet nodig"]
];

TWA.lodges = [
  { id: "post-utrecht", naam: "Lodge Lokono Shikuabana", plaats: "Voorheen Post Utrecht, tegenover Wageningen", soort: "Lodge", van: "eigen", status: "In aanbouw", kort: "Onze eigen lodge, in het inheemse dorp aan de Nickerierivier. Veel mensen kennen het dorp nog als Post Utrecht.", foto: "post-utrecht-dorp.webp", deel: "omgeving", bijschrift: "Het dorp van boven", alt: "Huizen tussen de bomen aan de Nickerierivier, met steigers en een boot, gezien van boven", galerij: [
      { deel: "omgeving", foto: "post-utrecht-avond.webp", alt: "Volle maan boven de rivier, met een lange boot aan de oever en licht aan de overkant", bijschrift: "De rivier bij volle maan" }
    ], hangmat: true, slaapplaatsen: "In hangmatten", voorzieningen: ["Keuken", "Douche", "Toilet"] },
  { id: "wageningen", naam: "Appartement Wageningen", plaats: "Wageningen, Nickerie", soort: "Appartement", van: "partner", status: "", kort: "Een appartement met bedden en airco, op 5 minuten lopen van de Nickerierivier.", foto: "wageningen-terras.webp", deel: "verblijf", stand: 45, bijschrift: "Het overdekte terras", alt: "Overdekt terras met tegels, planten, een tafel met stoelen en een hangmat", galerij: [
      { deel: "verblijf", stand: 50, foto: "wageningen-veranda.webp", alt: "Hangmat op de veranda, met een tafel, vier stoelen en planten", bijschrift: "Buiten zitten, met een hangmat" },
      { deel: "verblijf", stand: 80, foto: "wageningen-keuken.webp", alt: "Open keuken met een bar, vier krukken en een magnetron, met de woonkamer erachter", bijschrift: "Keuken en woonkamer" },
      { deel: "verblijf", stand: 62, foto: "wageningen-slaapkamer.webp", alt: "Slaapkamer met een groot tweepersoonsbed met houten hoofdeinde", bijschrift: "Slaapkamer met tweepersoonsbed" },
      { deel: "verblijf", stand: 80, foto: "wageningen-bedden.webp", alt: "Slaapkamer met twee losse bedden, donkere gordijnen en airco", bijschrift: "Slaapkamer met twee losse bedden" },
      { deel: "verblijf", foto: "wageningen-badkamer.webp", alt: "Badkamer met donkere tegels, een douche met gordijn en een boiler", bijschrift: "Badkamer met warme douche" },
      { deel: "verblijf", stand: 55, foto: "wageningen-gang.webp", alt: "Gang met een spiegel, links een slaapkamer en rechts de badkamer", bijschrift: "Slaapkamer en badkamer naast elkaar" },
      { deel: "verblijf", foto: "wageningen-avond.webp", alt: "Het terras in de avond, met lampjes in de tuin en licht in huis", bijschrift: "Het terras in de avond" },
      { deel: "omgeving", foto: "wageningen-1.webp", alt: "Wageningen van boven, met huizen tussen het groen en bos aan de horizon", bijschrift: "Wageningen van boven" },
      { deel: "omgeving", foto: "wageningen-lucht-1.webp", alt: "Wageningen van boven, met huizen achter de bomen langs de donkere rivier", bijschrift: "Wageningen aan de rivier" },
      { deel: "omgeving", foto: "wageningen-lucht-2.webp", alt: "Silo’s van de rijstfabriek en een steiger met boten aan de rivier in Wageningen", bijschrift: "De silo’s en de steiger" },
      { deel: "omgeving", foto: "wageningen-muur.webp", alt: "Wit gebouwtje met de tekst I love Wageningen en een hart in de kleuren van de vlag", bijschrift: "I love Wageningen" },
      { deel: "omgeving", foto: "wageningen-vlag.webp", alt: "Surinaamse vlag van dichtbij, met een huis op de achtergrond", bijschrift: "De vlag in Wageningen" }
    ], max: 5, slaapplaatsen: "Maximaal 5 personen, in 2 slaapkamers", voorzieningen: ["Slaapkamer met tweepersoonsbed en airco", "Slaapkamer met twee losse bedden en airco", "Extra tweepersoonsmatras voor op de grond", "Nette badkamer met warme douche", "Nette keuken met magnetron", "Tv", "Gezellige plek om buiten te zitten"] },
  { id: "nieuw-nickerie", naam: "Appartement Nieuw Nickerie", plaats: "Nieuw Nickerie", soort: "Appartement", van: "partner", status: "", kort: "Een eenvoudige kamer om te overnachten, in de hoofdplaats van het district, met winkels en de markt in de buurt.", foto: "", alt: "", galerij: [
      { deel: "omgeving", map: "adventures", foto: "nickerie-henarbrug.webp", alt: "Weg met palmen en de torens van de Henarbrug tegen een gele avondlucht", bijschrift: "De Henarbrug tegen de avond" },
      { deel: "omgeving", map: "adventures", foto: "nickerie-ibis.webp", alt: "Rode ibissen zoeken eten in een nat, omgeploegd rijstveld", bijschrift: "Rode ibissen in een rijstveld" }
    ], max: 2, slaapplaatsen: "1 kamer voor 2 personen", voorzieningen: ["Tweepersoonsbed", "Airco", "Eenvoudige badkamer"] },
  { id: "apoera", naam: "Lodge in Apoera", plaats: "Apoera, aan de Corantijn", soort: "Lodge", van: "partner", status: "", kort: "In een inheems dorp aan de Corantijnrivier, op de grens met Guyana.", foto: "apoera-kamp.webp", deel: "verblijf", bijschrift: "Een van de twee kampen", alt: "Open houten gebouw met een schuin metalen dak op een open plek in het bos", galerij: [
      { deel: "verblijf", foto: "apoera-kampen.webp", alt: "Tweede open gebouw met een houten vloer en banken onder hoge bomen", bijschrift: "Het andere kamp" },
      { deel: "verblijf", foto: "apoera-keuken.webp", alt: "Houten gebouwtje met douche en toilet, gezien vanaf het aanrecht in de open keuken", bijschrift: "Vanuit de keuken zie je de douche en het toilet" },
      { deel: "verblijf", foto: "apoera-bar.webp", alt: "Bar van ronde houten palen met palmblad en Surinaamse vlaggetjes", bijschrift: "Bar in Apoera" },
      { deel: "verblijf", foto: "apoera-kampvuur.webp", alt: "Rook van een kampvuur tussen de bomen, vlak bij de kreek", bijschrift: "Kampvuur aan het water" },
      { deel: "verblijf", foto: "apoera-1.webp", alt: "Twee houten gebouwen met metalen daken tussen hoge bomen, gezien van boven", bijschrift: "De lodge van boven" },
      { deel: "omgeving", video: "apoera-kabalebo", bijschrift: "Apoera en de Corantijn van boven" },
      { deel: "omgeving", foto: "apoera-poort.webp", alt: "Houten poort voor een pad het bos in", bijschrift: "De poort" },
      { deel: "omgeving", foto: "apoera-pad.webp", alt: "Zandpad tussen dichte groene struiken en bomen", bijschrift: "Het pad naar de lodge" },
      { deel: "omgeving", foto: "apoera-boomstam.webp", alt: "Brede boomstam over de kreek, met een zwemmer in het water en het kamp erachter", bijschrift: "Zwemmen vlak bij het kamp" },
      { deel: "omgeving", foto: "apoera-zwemmen.webp", alt: "Zandige oever met boomwortels langs een rustige kreek in het bos", bijschrift: "Hier kun je zwemmen" },
      { deel: "omgeving", foto: "apoera-kreek.webp", alt: "Kreek met palmbladeren en zonlicht op het water", bijschrift: "Het water bij de lodge" }
    ], video: "apoera", hangmat: true, slaapplaatsen: "In hangmatten, verdeeld over 2 kampen", voorzieningen: ["Kamp met hangmatten, tafel en banken", "Apart kamp met keuken", "Stromend water voor de afwas, niet om te drinken", "Douche en toilet", "Kampvuur aan het water", "Zwemmen in de kreek"] }
];
