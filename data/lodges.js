/* LODGES EN APPARTEMENTEN
   slaapplaatsen: "" = nog niet bekend
   max: 5 = hoeveel personen er passen; het formulier waarschuwt bij meer (mag je weglaten)
   Prijzen staan in data/prijzen.js
   van: "eigen" of "partner"
   status: "In aanbouw" toont dat op de site en verbergt de aanvraagknop. Klaar? Maak er "" van.
   foto = bestandsnaam in assets/img/lodges/ ("" = nog geen foto)
   bijschrift = tekst onder de foto (mag je weglaten)
   galerij = extra foto’s onder de grote foto (mag je weglaten)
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
  { id: "post-utrecht", naam: "Lodge Lokono Shikuabana", plaats: "Voorheen Post Utrecht, tegenover Wageningen", soort: "Lodge", van: "eigen", status: "In aanbouw", kort: "Onze eigen lodge, in het inheemse dorp aan de Nickerierivier. Veel mensen kennen het dorp nog als Post Utrecht.", foto: "post-utrecht-dorp.webp", bijschrift: "Het dorp van boven. Foto van de lodge volgt.", alt: "Huizen tussen de bomen aan de Nickerierivier, met steigers en een boot, gezien van boven", hangmat: true, slaapplaatsen: "In hangmatten", voorzieningen: ["Keuken", "Douche", "Toilet"] },
  { id: "wageningen", naam: "Appartement Wageningen", plaats: "Wageningen, Nickerie", soort: "Appartement", van: "partner", status: "", kort: "Een appartement met bedden en airco, op 5 minuten lopen van de Nickerierivier.", foto: "wageningen-1.webp", bijschrift: "Wageningen van boven", alt: "Wageningen van boven, met huizen tussen het groen en bos aan de horizon", galerij: [
      { foto: "wageningen-lucht-1.webp", alt: "Wageningen van boven, met huizen achter de bomen langs de donkere rivier", bijschrift: "Wageningen aan de rivier" },
      { foto: "wageningen-lucht-2.webp", alt: "Silo’s van de rijstfabriek en een steiger met boten aan de rivier in Wageningen", bijschrift: "De silo’s en de steiger" },
      { foto: "wageningen-muur.webp", alt: "Wit gebouwtje met de tekst I love Wageningen en een hart in de kleuren van de vlag", bijschrift: "I love Wageningen" },
      { foto: "wageningen-vlag.webp", alt: "Surinaamse vlag van dichtbij, met een huis op de achtergrond", bijschrift: "De vlag in Wageningen" }
    ], max: 5, slaapplaatsen: "Maximaal 5 personen, in 2 slaapkamers", voorzieningen: ["Slaapkamer met tweepersoonsbed en airco", "Slaapkamer met twee losse bedden", "Extra tweepersoonsmatras voor op de grond", "Nette badkamer met warme douche", "Nette keuken", "Gezellige plek om buiten te zitten"] },
  { id: "nieuw-nickerie", naam: "Appartement Nieuw Nickerie", plaats: "Nieuw Nickerie", soort: "Appartement", van: "partner", status: "", kort: "Een eenvoudige kamer om te overnachten, in de hoofdplaats van het district, met winkels en de markt in de buurt.", foto: "", alt: "", max: 2, slaapplaatsen: "1 kamer voor 2 personen", voorzieningen: ["Tweepersoonsbed", "Airco", "Eenvoudige badkamer"] },
  { id: "apoera", naam: "Lodge in Apoera", plaats: "Apoera, aan de Corantijn", soort: "Lodge", van: "partner", status: "", kort: "In een inheems dorp aan de Corantijnrivier, op de grens met Guyana.", foto: "apoera-1.webp", bijschrift: "De lodge van boven", alt: "Twee houten gebouwen met metalen daken tussen hoge bomen, gezien van boven", galerij: [
      { foto: "apoera-kreek.webp", alt: "Kreek met palmbladeren en zonlicht op het water", bijschrift: "Het water bij de lodge" },
      { foto: "apoera-bar.webp", alt: "Bar van ronde houten palen met palmblad en Surinaamse vlaggetjes", bijschrift: "Bar in Apoera" }
    ], video: "apoera", hangmat: true, slaapplaatsen: "In hangmatten, verdeeld over 2 kampen", voorzieningen: ["Kamp met hangmatten, tafel en banken", "Apart kamp met keuken", "Stromend water voor de afwas, niet om te drinken", "Douche en toilet", "Kampvuur aan het water", "Zwemmen in de kreek"] }
];
