/* LODGES EN APPARTEMENTEN
   slaapplaatsen: "" = nog niet bekend
   max: 5 = hoeveel personen er passen; het formulier waarschuwt bij meer (mag je weglaten)
   Prijzen staan in data/prijzen.js
   van: "eigen" of "partner"
   status: "In aanbouw" toont dat op de site en verbergt de aanvraagknop. Klaar? Maak er "" van.
   foto = bestandsnaam in assets/img/lodges/ ("" = nog geen foto)
   bijschrift = tekst onder de foto (mag je weglaten)
   deel: "verblijf" = foto van de lodge of het appartement zelf, "omgeving" = foto van de buurt. De galerij maakt daar twee groepen van.
   galerij = de andere foto’s, op volgorde (mag je weglaten). Staat een foto in een andere map? Zet er dan map: "adventures" bij.
   video = bestandsnaam zonder .mp4 in assets/video/, met een naam-poster.webp ernaast (mag je weglaten)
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
  { id: "post-utrecht", naam: "Lodge Lokono Shikuabana", plaats: "Voorheen Post Utrecht, tegenover Wageningen", soort: "Lodge", van: "eigen", status: "In aanbouw", kort: "Onze eigen lodge, in het inheemse dorp aan de Nickerierivier. Veel mensen kennen het dorp nog als Post Utrecht.", foto: "post-utrecht-dorp.webp", deel: "omgeving", bijschrift: "Het dorp van boven", alt: "Huizen tussen de bomen aan de Nickerierivier, met steigers en een boot, gezien van boven", hangmat: true, slaapplaatsen: "In hangmatten", voorzieningen: ["Keuken", "Douche", "Toilet"] },
  { id: "wageningen", naam: "Appartement Wageningen", plaats: "Wageningen, Nickerie", soort: "Appartement", van: "partner", status: "", kort: "Een appartement met bedden en airco, op 5 minuten lopen van de Nickerierivier.", foto: "wageningen-1.webp", deel: "omgeving", bijschrift: "Wageningen van boven", alt: "Wageningen van boven, met huizen tussen het groen en bos aan de horizon", galerij: [
      { deel: "omgeving", foto: "wageningen-lucht-1.webp", alt: "Wageningen van boven, met huizen achter de bomen langs de donkere rivier", bijschrift: "Wageningen aan de rivier" },
      { deel: "omgeving", foto: "wageningen-lucht-2.webp", alt: "Silo’s van de rijstfabriek en een steiger met boten aan de rivier in Wageningen", bijschrift: "De silo’s en de steiger" },
      { deel: "omgeving", foto: "wageningen-muur.webp", alt: "Wit gebouwtje met de tekst I love Wageningen en een hart in de kleuren van de vlag", bijschrift: "I love Wageningen" },
      { deel: "omgeving", foto: "wageningen-vlag.webp", alt: "Surinaamse vlag van dichtbij, met een huis op de achtergrond", bijschrift: "De vlag in Wageningen" }
    ], max: 5, slaapplaatsen: "Maximaal 5 personen, in 2 slaapkamers", voorzieningen: ["Slaapkamer met tweepersoonsbed en airco", "Slaapkamer met twee losse bedden", "Extra tweepersoonsmatras voor op de grond", "Nette badkamer met warme douche", "Nette keuken", "Gezellige plek om buiten te zitten"] },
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
      { deel: "omgeving", foto: "apoera-poort.webp", alt: "Houten poort voor een pad het bos in", bijschrift: "De poort" },
      { deel: "omgeving", foto: "apoera-pad.webp", alt: "Zandpad tussen dichte groene struiken en bomen", bijschrift: "Het pad naar de lodge" },
      { deel: "omgeving", foto: "apoera-zwemmen.webp", alt: "Zandige oever met boomwortels langs een rustige kreek in het bos", bijschrift: "Hier kun je zwemmen" },
      { deel: "omgeving", foto: "apoera-kreek.webp", alt: "Kreek met palmbladeren en zonlicht op het water", bijschrift: "Het water bij de lodge" }
    ], video: "apoera", hangmat: true, slaapplaatsen: "In hangmatten, verdeeld over 2 kampen", voorzieningen: ["Kamp met hangmatten, tafel en banken", "Apart kamp met keuken", "Stromend water voor de afwas, niet om te drinken", "Douche en toilet", "Kampvuur aan het water", "Zwemmen in de kreek"] }
];
