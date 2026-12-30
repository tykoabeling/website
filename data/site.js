/* ALGEMENE GEGEVENS
   Leeg laten ("") = de knop of regel verschijnt niet op de website.
   Let op: laat aanhalingstekens en komma's staan. */
window.TWA = window.TWA || {};

TWA.site = {
  naam: "True West Adventures",
  label: "Westside Expeditions",
  slogan: "Kleine boot, groot verhaal",
  motto: "The river shows the way.", // Engels, staat klein in de voet

  contact: {
    whatsapp: "31619671553",       // internationaal, alleen cijfers
    telefoon: "+31 6 19671553",    // zoals je het wilt tonen
    email: "info@truewestadventures.nl",              // algemene vragen
    emailBoekingen: "boekingen@truewestadventures.nl", // aanvragen via het formulier
    instagram: ""                  // alleen de naam, zonder @
  },

  // Hoeveel van jullie winst (na aftrek van de kosten) gaat naar de kas van Post Utrecht? Vul alleen het getal in, bijvoorbeeld "5". Leeg = "een deel".
  dorpProcent: "5",

  // De volgorde hier is de volgorde in het menu.
  menu: [
    { tekst: "Home", link: "index.html" },
    { tekst: "Adventures", link: "adventures.html" },
    { tekst: "Lodges", link: "lodges.html" },
    { tekst: "Kaart", link: "kaart.html" },
    { tekst: "Wildlife", link: "wildlife.html" },
    { tekst: "Dierenkaart", link: "dierenkaart.html", teken: "otter" },
    { tekst: "Over ons", link: "over-ons.html" },
    { tekst: "Ervaringen", link: "ervaringen.html" },
    { tekst: "Veiligheid", link: "veiligheid.html", breed: true }, // breed: op een kleiner computerscherm alleen onderaan de pagina
    { tekst: "Contact", link: "contact.html" }
  ],

  // Extra links onderaan elke pagina.
  voetmenu: [
    { tekst: "Voor de dorpen", link: "dorpen.html" },
    { tekst: "Maratakka", link: "maratakka.html" },
    { tekst: "Boekingsvoorwaarden", link: "voorwaarden.html" },
    { tekst: "Privacy", link: "privacy.html" }
  ]
};
