/* De formulieren: contact.html (adventure), lodge-aanvraag.html (verblijf) en ervaringen.html (reactie van een gast).
   De antwoorden worden een WhatsApp-bericht of e-mail. Er wordt niets opgeslagen of door de website zelf verstuurd. */
(function () {
  "use strict";
  var c = TWA.site.contact, v = TWA.veilig;
  var form = document.getElementById("aanvraag");
  var velden = form.elements;
  var melding = document.getElementById("melding");
  var vraag = new URLSearchParams(location.search);

  function zoek(lijst, id) { return lijst.filter(function (x) { return x.id === id; })[0]; }
  function vul(select, lijst) { lijst.forEach(function (x) { select.add(new Option(x.naam, x.id)); }); }
  function datum(d) { return d ? d.split("-").reverse().join("-") : ""; }
  function dagErna(d, n) { var x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  function tekstVan(veld) { return veld.value.trim(); }

  // Datums: niet in het verleden, en de einddatum niet voor de begindatum. Bij een verblijf is het minstens een nacht.
  var nu = new Date();
  var vandaag = nu.getFullYear() + "-" + ("0" + (nu.getMonth() + 1)).slice(-2) + "-" + ("0" + nu.getDate()).slice(-2);
  var nacht = form.dataset.soort === "verblijf" ? 1 : 0;
  function grens() { velden.tot.min = dagErna(velden.van.value || vandaag, nacht); }
  if (velden.van) {
    velden.van.min = vandaag;
    velden.van.addEventListener("change", grens);
    grens();
  }

  // Elk formulier geeft een onderwerp en de regels van het bericht terug.
  var formulieren = {
    adventure: function () {
      var hulp = document.getElementById("groephulp");
      vul(velden.tour, TWA.tours);
      velden.tour.add(new Option("Weet ik nog niet", "onbekend"));
      // Keuze overnemen van bijv. contact.html?tour=stondansi
      if (zoek(TWA.tours, vraag.get("tour"))) velden.tour.value = vraag.get("tour");

      function groep() {
        var t = zoek(TWA.tours, velden.tour.value), n = Number(velden.personen.value);
        hulp.textContent = !t || !t.max ? "" :
          n > t.max ? "Bij dit adventure gaan normaal maximaal " + t.max + " personen mee. Stuur je aanvraag gerust, dan kijken we wat er kan." :
          "Bij dit adventure gaan maximaal " + t.max + " personen mee.";
      }
      velden.tour.addEventListener("change", groep);
      velden.personen.addEventListener("input", groep);
      groep();

      // Gezondheidsgegevens mogen alleen met toestemming mee.
      function toestemming() {
        var nodig = !!tekstVan(velden.gezondheid);
        document.getElementById("toestemmingvak").hidden = !nodig;
        velden.toestemming.required = nodig;
      }
      velden.gezondheid.addEventListener("input", toestemming);
      toestemming();

      return function () {
        var t = zoek(TWA.tours, velden.tour.value), van = datum(velden.van.value), tot = datum(velden.tot.value);
        var r = ["Ik wil graag een adventure aanvragen.", "",
          "Naam: " + tekstVan(velden.naam),
          "Adventure: " + (t ? t.naam : "weet ik nog niet"),
          "Periode: " + (van && tot ? van + " tot en met " + tot : van ? "vanaf " + van : tot ? "tot en met " + tot : "nog niet bekend"),
          "Aantal personen: " + velden.personen.value,
          "Vervoer naar de startplaats: " + velden.vervoer.value.toLowerCase()];
        if (tekstVan(velden.gezondheid)) r.push("Allergieën of medisch: " + tekstVan(velden.gezondheid), "Toestemming om dit te gebruiken: ja");
        return { onderwerp: "Aanvraag" + (t ? ": " + t.naam : ""), regels: r };
      };
    },

    verblijf: function () {
      var kaartje = document.getElementById("gekozen"), hulp = document.getElementById("nachten");
      vul(velden.verblijf, TWA.lodges.filter(function (l) { return !l.status; }));
      // Keuze overnemen van bijv. lodge-aanvraag.html?verblijf=apoera
      var gevraagd = zoek(TWA.lodges, vraag.get("verblijf"));
      if (gevraagd && !gevraagd.status) velden.verblijf.value = gevraagd.id;

      function gekozen() { return zoek(TWA.lodges, velden.verblijf.value); }
      function aantalNachten() { return Math.round((Date.parse(velden.tot.value) - Date.parse(velden.van.value)) / 864e5) || 0; }
      function nachten(n) { return n + (n === 1 ? " nacht" : " nachten"); }
      function toon() {
        var l = gekozen(), n = aantalNachten();
        kaartje.hidden = !l;
        if (l) kaartje.innerHTML = '<img src="./assets/img/' + (l.foto ? "lodges/" + v(l.foto) : "kaart/" + (l.soort === "Lodge" ? "hut" : "huis") + ".svg") + '" width="1200" height="900" alt="' + v(l.foto ? l.alt : "") + '">' +
          "<div><strong>" + v(l.naam) + "</strong><p>" + v(l.plaats) + "</p>" + (l.bijschrift ? "<p>Foto: " + v(l.bijschrift.charAt(0).toLowerCase() + l.bijschrift.slice(1)) + "</p>" : "") +
          "<p>Prijs: " + v(TWA.prijs(l.id) ? TWA.euro(TWA.prijs(l.id)) + " per nacht, voor het hele verblijf" : "op aanvraag") + "</p>" +
          (l.slaapplaatsen ? "<p>Slapen: " + v(l.slaapplaatsen.charAt(0).toLowerCase() + l.slaapplaatsen.slice(1)) + "</p>" : "") +
          (l.voorzieningen.length ? "<p>Aanwezig: " + v(l.voorzieningen.join(", ").toLowerCase()) + "</p>" : "") + "</div>";
        document.getElementById("hangmatvak").hidden = !(l && l.hangmat);
        document.getElementById("beddenvak").hidden = !!(l && l.hangmat);
        document.getElementById("leeftijdvak").hidden = !(Number(velden.kinderen.value) > 0);
        var prijs = l ? TWA.prijs(l.id) : 0, mensen = Number(velden.volwassenen.value) + Number(velden.kinderen.value);
        hulp.textContent = n > 0 ? "Dat is " + nachten(n) + (prijs ? ", samen " + TWA.euro(prijs * n) : "") + "." : "";
        document.getElementById("slaaphulp").textContent = !l || !l.max ? "" :
          mensen > l.max ? "Hier kunnen maximaal " + l.max + " personen slapen. Stuur je aanvraag gerust, dan kijken we wat er kan." :
          "Hier kunnen maximaal " + l.max + " personen slapen.";
      }
      form.addEventListener("input", toon);
      form.addEventListener("change", toon);
      toon();

      return function () {
        var l = gekozen(), kinderen = Number(velden.kinderen.value);
        var info = [].filter.call(velden.info, function (x) { return x.checked; }).map(function (x) { return x.value.toLowerCase(); });
        var r = ["Ik wil graag een verblijf huren.", "",
          "Verblijf: " + l.naam,
          "Aankomst: " + datum(velden.van.value),
          "Vertrek: " + datum(velden.tot.value) + " (" + nachten(aantalNachten()) + ")"];
        if (velden.flexibel.checked) r.push("Data: kunnen iets schuiven");
        r.push("", "Volwassenen: " + velden.volwassenen.value);
        r.push("Kinderen: " + (kinderen > 0 ? kinderen + (tekstVan(velden.leeftijden) ? " (" + tekstVan(velden.leeftijden) + ")" : "") : "geen"));
        if (l.hangmat) r.push("Zelf een hangmat mee: " + velden.hangmat.value.toLowerCase());
        else if (tekstVan(velden.bedden)) r.push("Slaapplaatsen: " + tekstVan(velden.bedden));
        if (tekstVan(velden.huisdier)) r.push("Huisdier: " + tekstVan(velden.huisdier));
        r.push("Verblijf voor onszelf: " + velden.delen.value.toLowerCase(), "",
          "Aankomsttijd: " + velden.tijd.value.toLowerCase(),
          "Vervoer: " + velden.vervoer.value.toLowerCase());
        if (info.length) r.push("Meer weten over: " + info.join(", "));
        r.push("", "Naam: " + tekstVan(velden.naam));
        if (tekstVan(velden.telefoon)) r.push("Telefoon: " + tekstVan(velden.telefoon));
        return { onderwerp: "Verblijf huren: " + l.naam, regels: r };
      };
    },

    ervaring: function () {
      vul(velden.bezocht, TWA.tours.filter(function (t) { return t.id !== "op-maat"; }).concat(TWA.lodges));
      return function () {
        return { onderwerp: "Ervaring van een gast", regels: ["Dit is mijn ervaring voor op de website.", "",
          "Naam: " + tekstVan(velden.naam),
          "Bezocht: " + velden.bezocht.selectedOptions[0].text,
          "Wanneer: " + tekstVan(velden.wanneer),
          "Sterren: " + velden.sterren.value + " van de 5", "",
          tekstVan(velden.reactie), "",
          "Jullie mogen mijn naam en reactie op de website plaatsen: ja"] };
      };
    }
  };
  var maak = formulieren[form.dataset.soort]();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = e.submitter && e.submitter.value === "email";
    var b = maak(), link;
    var regels = ["Hallo " + TWA.site.naam + ",", ""].concat(b.regels);
    if (velden.opmerkingen && tekstVan(velden.opmerkingen)) regels.push("", "Opmerkingen:", tekstVan(velden.opmerkingen));
    var tekst = regels.join("\n");
    if (mail) {
      link = "mailto:" + (form.dataset.soort === "ervaring" ? c.email : c.emailBoekingen || c.email) + "?subject=" + encodeURIComponent(b.onderwerp) + "&body=" + encodeURIComponent(tekst.replace(/\n/g, "\r\n"));
      location.href = link;
    } else {
      link = "https://wa.me/" + c.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(tekst);
      window.open(link, "_blank", "noopener,noreferrer");
    }
    melding.innerHTML = "Je bericht staat klaar in " + (mail ? "je mailprogramma" : "WhatsApp") + ". Vergeet daar niet op verzenden te drukken. Gebeurt er niets? " +
      '<a href="' + v(link) + '"' + (mail ? "" : ' target="_blank" rel="noopener noreferrer"') + ">Open het bericht opnieuw</a>.";
    melding.hidden = false;
  });

  function rij(naam, link, tekst, extern) {
    return "<div><dt>" + naam + '</dt><dd><a href="' + v(link) + '"' + (extern ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + v(tekst) + "</a></dd></div>";
  }
  var gegevens = document.querySelector("[data-contactgegevens]");
  if (gegevens) gegevens.innerHTML =
    (c.whatsapp ? rij("WhatsApp", "https://wa.me/" + c.whatsapp.replace(/\D/g, ""), c.telefoon || "+" + c.whatsapp, true) : "") +
    (c.telefoon ? rij("Telefoon", "tel:" + c.telefoon.replace(/[^+\d]/g, ""), c.telefoon) : "") +
    (c.emailBoekingen ? rij("Boekingen", "mailto:" + c.emailBoekingen, c.emailBoekingen) : "") +
    (c.email ? rij("Vragen", "mailto:" + c.email, c.email) : "") +
    (c.instagram ? rij("Instagram", "https://www.instagram.com/" + encodeURIComponent(c.instagram.replace("@", "")) + "/", "@" + c.instagram.replace("@", ""), true) : "");
})();
