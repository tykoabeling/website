/* Aanvraagformulier: zet de antwoorden om in een WhatsApp-bericht of e-mail.
   Er wordt niets opgeslagen of door de website zelf verstuurd. */
(function () {
  "use strict";
  var c = TWA.site.contact, v = TWA.veilig;
  var form = document.getElementById("aanvraag");
  var velden = form.elements;
  var hulp = document.getElementById("groephulp");
  var melding = document.getElementById("melding");

  function zoek(lijst, id) { return lijst.filter(function (x) { return x.id === id; })[0]; }
  function vul(select, lijst) { lijst.forEach(function (x) { select.add(new Option(x.naam, x.id)); }); }
  vul(velden.tour, TWA.tours);
  velden.tour.add(new Option("Geen adventure, alleen overnachten", "geen"));
  velden.tour.add(new Option("Weet ik nog niet", "onbekend"));
  vul(velden.verblijf, TWA.lodges.filter(function (l) { return !l.status; }));

  // Keuze overnemen van bijv. contact.html?tour=stondansi
  var vraag = new URLSearchParams(location.search);
  if (zoek(TWA.tours, vraag.get("tour"))) velden.tour.value = vraag.get("tour");
  if (zoek(TWA.lodges, vraag.get("verblijf"))) {
    velden.verblijf.value = vraag.get("verblijf");
    if (!velden.tour.value) velden.tour.value = "geen";
  }

  // Datums: niet in het verleden, en de einddatum niet voor de begindatum.
  var nu = new Date();
  var vandaag = nu.getFullYear() + "-" + ("0" + (nu.getMonth() + 1)).slice(-2) + "-" + ("0" + nu.getDate()).slice(-2);
  velden.van.min = velden.tot.min = vandaag;
  velden.van.addEventListener("change", function () { velden.tot.min = velden.van.value || vandaag; });

  function groep() {
    var t = zoek(TWA.tours, velden.tour.value), n = Number(velden.personen.value);
    hulp.textContent = !t || !t.max ? "" :
      n > t.max ? "Bij dit adventure gaan normaal maximaal " + t.max + " personen mee. Stuur je aanvraag gerust, dan kijken we wat er kan." :
      "Bij dit adventure gaan maximaal " + t.max + " personen mee.";
  }
  velden.tour.addEventListener("change", groep);
  velden.personen.addEventListener("input", groep);
  groep();

  function datum(d) { return d ? d.split("-").reverse().join("-") : ""; }
  function bericht() {
    var t = zoek(TWA.tours, velden.tour.value), l = zoek(TWA.lodges, velden.verblijf.value);
    var van = datum(velden.van.value), tot = datum(velden.tot.value);
    var r = ["Hallo " + TWA.site.naam + ",", "", "Ik wil graag een aanvraag doen.", "",
      "Naam: " + velden.naam.value.trim(),
      "Adventure: " + (t ? t.naam : velden.tour.value === "geen" ? "geen, alleen overnachten" : "weet ik nog niet"),
      "Periode: " + (van && tot ? van + " tot en met " + tot : van ? "vanaf " + van : tot ? "tot en met " + tot : "nog niet bekend"),
      "Aantal personen: " + velden.personen.value];
    if (l) r.push("Overnachting: " + l.naam);
    if (velden.gezondheid.value.trim()) r.push("Allergieën of medisch: " + velden.gezondheid.value.trim());
    if (velden.opmerkingen.value.trim()) r.push("", "Opmerkingen:", velden.opmerkingen.value.trim());
    return r.join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = e.submitter && e.submitter.value === "email";
    var tekst = bericht(), t = zoek(TWA.tours, velden.tour.value), link;
    if (mail) {
      link = "mailto:" + (c.emailBoekingen || c.email) + "?subject=" + encodeURIComponent("Aanvraag" + (t ? ": " + t.naam : "")) + "&body=" + encodeURIComponent(tekst.replace(/\n/g, "\r\n"));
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
  document.querySelector("[data-contactgegevens]").innerHTML =
    (c.whatsapp ? rij("WhatsApp", "https://wa.me/" + c.whatsapp.replace(/\D/g, ""), c.telefoon || "+" + c.whatsapp, true) : "") +
    (c.telefoon ? rij("Telefoon", "tel:" + c.telefoon.replace(/[^+\d]/g, ""), c.telefoon) : "") +
    (c.emailBoekingen ? rij("Boekingen", "mailto:" + c.emailBoekingen, c.emailBoekingen) : "") +
    (c.email ? rij("Vragen", "mailto:" + c.email, c.email) : "") +
    (c.instagram ? rij("Instagram", "https://www.instagram.com/" + encodeURIComponent(c.instagram.replace("@", "")) + "/", "@" + c.instagram.replace("@", ""), true) : "");
})();
