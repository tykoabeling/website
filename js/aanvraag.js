/* De formulieren: contact.html (adventure), lodge-aanvraag.html (verblijf) en ervaringen.html (reactie van een gast).
   De antwoorden worden een WhatsApp-bericht of e-mail. Er wordt niets opgeslagen of door de website zelf verstuurd. */
(function () {
  "use strict";
  var c = TWA.site.contact, v = TWA.veilig, T = TWA.t;
  var form = document.getElementById("aanvraag");
  var velden = form.elements;
  var melding = document.getElementById("melding");
  var vraag = new URLSearchParams(location.search);

  function zoek(lijst, id) { return lijst.filter(function (x) { return x.id === id; })[0]; }
  // Eerste letter klein, zodat een antwoord midden in een zin past. Het Engelse "I" en afkortingen blijven groot.
  function klein(s) { return /^(I|[A-Z]{2,})\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
  function vul(select, lijst) { lijst.forEach(function (x) { select.add(new Option(x.naam, x.id)); }); }
  function datum(d) { return !d ? "" : TWA.engelsAan ? new Date(d + "T12:00:00").toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }) : d.split("-").reverse().join("-"); }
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
      velden.tour.add(new Option(T("Weet ik nog niet"), "onbekend"));
      // Keuze overnemen van bijv. contact.html?tour=stondansi
      if (zoek(TWA.tours, vraag.get("tour"))) velden.tour.value = vraag.get("tour");

      function groep() {
        var t = zoek(TWA.tours, velden.tour.value), n = Number(velden.personen.value);
        hulp.textContent = !t || !t.max ? "" :
          n > t.max ? T("Bij dit adventure gaan normaal maximaal {n} personen mee. Stuur je aanvraag gerust, dan kijken we wat er kan.", { n: t.max }) :
          T("Bij dit adventure gaan maximaal {n} personen mee.", { n: t.max });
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
        var r = [T("Ik wil graag een adventure aanvragen."), "",
          T("Naam:") + " " + tekstVan(velden.naam),
          T("Adventure:") + " " + (t ? t.naam : T("weet ik nog niet")),
          T("Periode:") + " " + (van && tot ? T("{a} tot en met {b}", { a: van, b: tot }) : van ? T("vanaf {a}", { a: van }) : tot ? T("tot en met {a}", { a: tot }) : T("nog niet bekend")),
          T("Aantal personen:") + " " + velden.personen.value,
          T("Vervoer naar de startplaats:") + " " + klein(velden.vervoer.value)];
        if (tekstVan(velden.gezondheid)) r.push(T("Allergieën of medisch:") + " " + tekstVan(velden.gezondheid), T("Toestemming om dit te gebruiken: ja"));
        return { onderwerp: T("Aanvraag") + (t ? ": " + t.naam : ""), regels: r };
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
      function nachten(n) { return n + " " + (n === 1 ? T("nacht") : T("nachten")); }
      function toon() {
        var l = gekozen(), n = aantalNachten();
        kaartje.hidden = !l;
        if (l) kaartje.innerHTML = '<img src="./assets/img/' + (l.foto ? "lodges/" + v(l.foto) : "kaart/" + (l.soort === "Lodge" ? "hut" : "huis") + ".svg") + '" width="1200" height="900" alt="' + v(l.foto ? l.alt : "") + '">' +
          "<div><strong>" + v(l.naam) + "</strong><p>" + v(l.plaats) + "</p>" + (l.bijschrift ? "<p>" + T("Foto:") + " " + v(klein(l.bijschrift)) + "</p>" : "") +
          "<p>" + T("Prijs:") + " " + v(TWA.prijs(l.id) ? T("{p} per nacht, voor het hele verblijf", { p: TWA.euro(TWA.prijs(l.id)) }) : T("op aanvraag")) + "</p>" +
          (l.slaapplaatsen ? "<p>" + T("Slapen:") + " " + v(klein(l.slaapplaatsen)) + "</p>" : "") +
          (l.voorzieningen.length ? "<p>" + T("Aanwezig:") + " " + v(l.voorzieningen.map(klein).join(", ")) + "</p>" : "") + "</div>";
        document.getElementById("hangmatvak").hidden = !(l && l.hangmat);
        document.getElementById("beddenvak").hidden = !!(l && l.hangmat);
        document.getElementById("leeftijdvak").hidden = !(Number(velden.kinderen.value) > 0);
        var prijs = l ? TWA.prijs(l.id) : 0, mensen = Number(velden.volwassenen.value) + Number(velden.kinderen.value);
        hulp.textContent = n > 0 ? (prijs ? T("Dat is {n}, samen {p}.", { n: nachten(n), p: TWA.euro(prijs * n) }) : T("Dat is {n}.", { n: nachten(n) })) : "";
        document.getElementById("slaaphulp").textContent = !l || !l.max ? "" :
          mensen > l.max ? T("Hier kunnen maximaal {n} personen slapen. Stuur je aanvraag gerust, dan kijken we wat er kan.", { n: l.max }) :
          T("Hier kunnen maximaal {n} personen slapen.", { n: l.max });
      }
      form.addEventListener("input", toon);
      form.addEventListener("change", toon);
      toon();

      return function () {
        var l = gekozen(), kinderen = Number(velden.kinderen.value);
        var info = [].filter.call(velden.info, function (x) { return x.checked; }).map(function (x) { return klein(x.value); });
        var r = [T("Ik wil graag een verblijf huren."), "",
          T("Verblijf:") + " " + l.naam,
          T("Aankomst:") + " " + datum(velden.van.value),
          T("Vertrek:") + " " + datum(velden.tot.value) + " (" + nachten(aantalNachten()) + ")"];
        if (velden.flexibel.checked) r.push(T("Data: kunnen iets schuiven"));
        r.push("", T("Volwassenen:") + " " + velden.volwassenen.value);
        r.push(T("Kinderen:") + " " + (kinderen > 0 ? kinderen + (tekstVan(velden.leeftijden) ? " (" + tekstVan(velden.leeftijden) + ")" : "") : T("geen")));
        if (l.hangmat) r.push(T("Zelf een hangmat mee:") + " " + klein(velden.hangmat.value));
        else if (tekstVan(velden.bedden)) r.push(T("Slaapplaatsen:") + " " + tekstVan(velden.bedden));
        if (tekstVan(velden.huisdier)) r.push(T("Huisdier:") + " " + tekstVan(velden.huisdier));
        r.push(T("Verblijf voor onszelf:") + " " + klein(velden.delen.value), "",
          T("Aankomsttijd:") + " " + klein(velden.tijd.value),
          T("Vervoer:") + " " + klein(velden.vervoer.value));
        if (info.length) r.push(T("Meer weten over:") + " " + info.join(", "));
        r.push("", T("Naam:") + " " + tekstVan(velden.naam));
        if (tekstVan(velden.telefoon)) r.push(T("Telefoon:") + " " + tekstVan(velden.telefoon));
        return { onderwerp: T("Verblijf huren:") + " " + l.naam, regels: r };
      };
    },

    ervaring: function () {
      vul(velden.bezocht, TWA.tours.filter(function (t) { return t.id !== "op-maat"; }).concat(TWA.lodges));
      return function () {
        return { onderwerp: T("Ervaring van een gast"), regels: [T("Dit is mijn ervaring voor op de website."), "",
          T("Naam:") + " " + tekstVan(velden.naam) + (velden.plaatsen.value === "anoniem" ? " " + T("(niet op de website)") : ""),
          T("Bezocht:") + " " + velden.bezocht.selectedOptions[0].text,
          T("Wanneer:") + " " + tekstVan(velden.wanneer),
          T("Sterren:") + " " + velden.sterren.value + "/5", "",
          tekstVan(velden.reactie), "",
          velden.plaatsen.value === "anoniem" ? T("Mijn reactie mag anoniem worden geplaatst.") : T("Jullie mogen mijn voornaam en reactie op de site zetten.")] };
      };
    }
  };
  var maak = formulieren[form.dataset.soort]();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = e.submitter && e.submitter.value === "email";
    var b = maak(), link;
    var regels = [T("Hallo {naam},", { naam: TWA.site.naam }), ""].concat(b.regels);
    if (velden.opmerkingen && tekstVan(velden.opmerkingen)) regels.push("", T("Opmerkingen:"), tekstVan(velden.opmerkingen));
    var tekst = regels.join("\n");
    if (mail) {
      link = "mailto:" + (form.dataset.soort === "ervaring" ? c.email : c.emailBoekingen || c.email) + "?subject=" + encodeURIComponent(b.onderwerp) + "&body=" + encodeURIComponent(tekst.replace(/\n/g, "\r\n"));
      location.href = link;
    } else {
      link = "https://wa.me/" + c.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(tekst);
      window.open(link, "_blank", "noopener,noreferrer");
    }
    melding.innerHTML = T("Je bericht staat klaar in {waar}. Vergeet daar niet op verzenden te drukken. Gebeurt er niets?", { waar: mail ? T("je mailprogramma") : "WhatsApp" }) + " " +
      '<a href="' + v(link) + '"' + (mail ? "" : ' target="_blank" rel="noopener noreferrer"') + ">" + T("Open het bericht opnieuw") + "</a>.";
    melding.hidden = false;
  });

  function rij(naam, link, tekst, extern) {
    return "<div><dt>" + naam + '</dt><dd><a href="' + v(link) + '"' + (extern ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + v(tekst) + "</a></dd></div>";
  }
  var gegevens = document.querySelector("[data-contactgegevens]");
  if (gegevens) gegevens.innerHTML =
    (c.whatsapp ? rij("WhatsApp", "https://wa.me/" + c.whatsapp.replace(/\D/g, ""), c.telefoon || "+" + c.whatsapp, true) : "") +
    (c.telefoon ? rij(T("Telefoon"), "tel:" + c.telefoon.replace(/[^+\d]/g, ""), c.telefoon) : "") +
    (c.emailBoekingen ? rij(T("Boekingen"), "mailto:" + c.emailBoekingen, c.emailBoekingen) : "") +
    (c.email ? rij(T("Vragen"), "mailto:" + c.email, c.email) : "") +
    (c.instagram ? rij("Instagram", "https://www.instagram.com/" + encodeURIComponent(c.instagram.replace("@", "")) + "/", "@" + c.instagram.replace("@", ""), true) : "");
})();
