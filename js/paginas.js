/* Vult de pagina's met de inhoud uit de map data/.
   Een onderdeel verschijnt waar de HTML het vraagt, bijv. <div data-toon="tours-home">. */
(function () {
  "use strict";
  var v = TWA.veilig;

  function foto(map, item, b, h) {
    return '<img src="./assets/img/' + map + "/" + v(item.foto) + '" alt="' + v(item.alt) + '" width="' + b + '" height="' + h + '" loading="lazy" decoding="async">';
  }
  function metFoto(x) { return x.foto; }

  var uitvoering = {
    "eigen": { kort: "Eigen tour", lang: "Door True West Adventures" },
    "partner-gids": { kort: "Altijd met onze gids", lang: "Door een andere organisatie, altijd met onze gids" },
    "partner": { kort: "Onze gids kan mee", lang: "Door een andere organisatie, onze gids kan mee" }
  };
  function merkje(t) {
    var delen = [uitvoering[t.uitvoering] && uitvoering[t.uitvoering].kort, t.duur].filter(Boolean);
    return delen.length ? '<span class="merkje">' + v(delen.join(", ").replace(/, (.)/, function (m) { return m.toLowerCase(); })) + "</span>" : "";
  }
  function punten(items) { return "<ul class=\"punten\">" + items.map(function (i) { return "<li>" + v(i) + "</li>"; }).join("") + "</ul>"; }

  function beeldMetTekst(b, map) {
    return "<figure>" + foto(map, b, 1200, 900) + (b.bijschrift ? "<figcaption>" + v(b.bijschrift) + "</figcaption>" : "") + "</figure>";
  }

  // De kopjes op de pagina Adventures, in deze volgorde.
  var soorten = [
    { id: "dag", naam: "Dagtrips", uitleg: "Dezelfde dag weer terug." },
    { id: "dag-of-langer", naam: "Dagtrip of langer", uitleg: "Jij kiest: één dag, of blijven slapen." },
    { id: "meerdaags", naam: "Meerdaagse trips", uitleg: "Je bent minstens één nacht onderweg." },
    { id: "op-maat", naam: "Op maat", uitleg: "Zit jouw trip er niet bij? Dan maken we samen een route." }
  ];
  function vanSoort(s) { return TWA.tours.filter(function (t) { return t.soort === s.id; }); }

  // Een tour op de pagina Adventures: een regel die je openvouwt.
  function tourBlok(t) {
    var feiten = [["Duur", t.duur], ["Niveau", t.niveau], ["Groep", t.groep || (t.max ? "Maximaal " + t.max + " personen" : "")], ["Uitvoering", (uitvoering[t.uitvoering] || {}).lang], ["Prijs", t.inbegrepen.length ? "Op aanvraag" : "Op aanvraag, met overzicht van wat is inbegrepen"]]
      .filter(function (f) { return f[1]; });
    var beeld = !t.foto ? "" : '<div class="blok-beeld">' + beeldMetTekst(t, "adventures") + t.galerij.map(function (g) { return beeldMetTekst(g, "adventures"); }).join("") +
      (t.video ? '<div class="blok-video" data-video><video muted loop playsinline preload="none" width="960" height="720" poster="./assets/video/' + v(t.video) + '-poster.webp" src="./assets/video/' + v(t.video) + '.mp4" aria-label="Video: ' + v(t.naam) + '"></video><button class="videoknop" type="button" hidden>Video afspelen</button></div>' : "") + "</div>";
    var lijsten = t.inpaklijst.map(function (n) { return TWA.inpaklijsten[n]; }).filter(Boolean);
    return '<details class="trip" id="' + v(t.id) + '"><summary>' +
      '<span class="trip-foto">' + (t.foto ? foto("adventures", { foto: t.foto, alt: "" }, 1200, 900) : '<img class="embleem" src="./assets/logo/logo-embleem.webp" alt="" width="400" height="400" loading="lazy" decoding="async">') + "</span>" +
      '<h3>' + v(t.naam) + "</h3>" +
      '<span class="trip-feiten"><strong>' + v(t.duur || "Duur in overleg") + "</strong>" + (t.max ? "<span>Max. " + t.max + " personen</span>" : "") + "</span>" +
      '<span class="trip-kort">' + v(t.kort) + "</span>" +
      '<span class="trip-knop" aria-hidden="true"></span></summary>' +
      '<div class="trip-inhoud' + (t.foto ? "" : " zonder-beeld") + '"><div class="blok-tekst">' + (t.meer || []).map(function (p) { return "<p>" + v(p) + "</p>"; }).join("") + '<dl class="feiten">' + feiten.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + v(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (t.hoogtepunten.length ? "<h4>Hoogtepunten</h4>" + punten(t.hoogtepunten) : "") +
      (t.dieren ? "<h4>Dieren die je kunt zien</h4>" + punten(t.dieren) + (t.dierenGeluk ? '<p class="geluk"><strong>Met geluk:</strong> ' + v(t.dierenGeluk.join(", ").toLowerCase()) + ".</p>" : "") : "") +
      (t.slapen ? "<h4>Waar slaap je?</h4>" + '<ul class="slapen">' + t.slapen.map(function (s) { return "<li><strong>" + v(s.naam) + "</strong>" + v(s.tekst) + "</li>"; }).join("") + "</ul>" : "") +
      (t.inbegrepen.length ? "<h4>Inbegrepen</h4>" + punten(t.inbegrepen) : "") +
      (lijsten.length ? '<details class="inpak"><summary>Inpaklijst</summary>' + lijsten.map(function (l) { return "<h5>" + v(l.titel) + "</h5>" + punten(l.items); }).join("") + "</details>" : "") +
      '<a class="knop" href="contact.html?tour=' + encodeURIComponent(t.id) + '">Vraag deze tour aan</a><p class="hulp">Allergie of medische klachten? <a href="veiligheid.html">Lees dit eerst</a>.</p></div>' + beeld + "</div></details>";
  }

  // Een lodge of appartement op de pagina Lodges.
  function lodgeBlok(l) {
    var feiten = [["Plaats", l.plaats], ["Soort", l.soort], ["Van", l.van === "partner" ? "Een van onze partners" : l.van === "eigen" ? "True West Adventures" : ""], ["Status", l.status], ["Slapen", l.slaapplaatsen], ["Prijs", l.status ? "" : "Op aanvraag"]].filter(function (f) { return f[1]; });
    return '<article class="blok' + (l.foto ? "" : " zonder-beeld") + '" id="' + v(l.id) + '">' +
      (l.foto ? '<div class="blok-beeld">' + beeldMetTekst(l, "lodges") + "</div>" : "") +
      '<div class="blok-kop"><h2>' + v(l.naam) + "</h2><p>" + v(l.kort) + "</p></div>" +
      '<div class="blok-tekst"><dl class="feiten">' + feiten.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + v(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (l.voorzieningen.length ? "<h3>Voorzieningen</h3>" + punten(l.voorzieningen) : "") +
      (l.status ? "" : '<a class="knop" href="contact.html?verblijf=' + encodeURIComponent(l.id) + '">Vraag beschikbaarheid</a>') + "</div></article>";
  }

  // Een dier op de pagina Wildlife.
  function dierTekst(d) {
    return (d.latijn ? '<p class="latijn" lang="la">' + v(d.latijn) + "</p>" : "") + '<p class="gedempt">' + v(d.kort) + "</p>" +
      (d.waar ? '<p class="merkje">Gezien bij: ' + v(d.waar) + "</p>" : "");
  }

  var tonen = {
    "lodges-alle": function () { return TWA.lodges.map(lodgeBlok).join(""); },
    "wildlife-alle": function () {
      return '<div class="dieren">' + TWA.wildlife.filter(metFoto).map(function (d) {
        return '<article class="dier" id="' + v(d.id) + '">' + foto("wildlife", d, 1000, 1000) + "<h2>" + v(d.naam) + "</h2>" + dierTekst(d) + "</article>";
      }).join("") + '</div><div class="tours-klein">' + TWA.wildlife.filter(function (d) { return !d.foto && d.kort; }).map(function (d) {
        return '<article class="regel dierregel" id="' + v(d.id) + '"><h2>' + v(d.naam) + "</h2><div>" + dierTekst(d) + "</div></article>";
      }).join("") + "</div>";
    },
    "tours-alle": function () {
      return soorten.map(function (s) {
        var tours = vanSoort(s);
        return !tours.length ? "" : '<section class="soort" id="soort-' + s.id + '" aria-labelledby="kop-' + s.id + '"><div class="soort-kop"><h2 id="kop-' + s.id + '">' + s.naam + '</h2><p class="gedempt">' + s.uitleg + "</p></div>" + tours.map(tourBlok).join("") + "</section>";
      }).join("");
    },
    "tours-sprong": function () {
      return soorten.map(function (s) {
        var n = vanSoort(s).length;
        return n ? '<a href="#soort-' + s.id + '">' + s.naam + (n > 1 ? " <span>" + n + "</span>" : "") + "</a>" : "";
      }).join("");
    },
    // De eerste zes tours met foto krijgen een groot beeld; de andere staan er als regel onder.
    "tours-home": function () {
      var groot = TWA.tours.filter(metFoto).slice(0, 6);
      return '<div class="tours-groot">' + groot.map(function (t) {
        return '<article class="tour"><a href="adventures.html#' + v(t.id) + '"><div class="tour-beeld">' + foto("adventures", t, 1200, 900) +
          "</div><h3>" + v(t.naam) + "</h3><div>" + merkje(t) + '<p class="gedempt">' + v(t.kort) + "</p></div></a></article>";
      }).join("") + '</div><div class="tours-klein">' + TWA.tours.filter(function (t) { return groot.indexOf(t) < 0; }).map(function (t) {
        return '<article class="regel"><a href="adventures.html#' + v(t.id) + '"><h3>' + v(t.naam) + "</h3><div>" + merkje(t) + '<p class="gedempt">' + v(t.kort) + "</p></div></a></article>";
      }).join("") + "</div>";
    },
    "lodges-home": function () {
      return '<ul class="plaatsen">' + TWA.lodges.map(function (l) {
        return "<li><h3>" + v(l.naam) + '</h3><span class="gedempt">' + v(l.status || l.plaats) + "</span></li>";
      }).join("") + "</ul>";
    },
    "wildlife-home": function () {
      var rest = TWA.wildlife.filter(function (d) { return d.kort && !d.controleren && TWA.wildlife.filter(metFoto).slice(0, 4).indexOf(d) < 0; }).map(function (d) { return d.naam.toLowerCase(); });
      return '<div class="dieren">' + TWA.wildlife.filter(metFoto).slice(0, 4).map(function (d) {
        return '<article class="dier">' + foto("wildlife", d, 1000, 1000) + "<h3>" + v(d.naam) + "</h3><p class=\"gedempt\">" + v(d.kort) + "</p></article>";
      }).join("") + "</div>" + (rest.length > 1 ? '<p class="dieren-ook gedempt">Ook in de gids: ' + v(rest.slice(0, -1).join(", ") + " en " + rest[rest.length - 1]) + ".</p>" : "");
    }
  };
  document.querySelectorAll("[data-toon]").forEach(function (el) {
    var f = tonen[el.dataset.toon];
    if (f) el.innerHTML = f();
  });

  // De inhoud komt na het laden: spring daarom zelf naar bijv. adventures.html#waterloo, en vouw die tour open.
  function naarAnker() {
    var anker = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!anker) return;
    if (anker.matches("details")) anker.open = true;
    anker.scrollIntoView({ behavior: "instant" });
  }
  naarAnker();
  addEventListener("hashchange", naarAnker);

  // Video: speelt alleen in beeld, en niet vanzelf bij "minder beweging".
  document.querySelectorAll("[data-video]").forEach(function (vak) {
    var film = vak.querySelector("video"), knop = vak.querySelector("button");
    var wil = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    function label() { knop.textContent = film.paused ? "Video afspelen" : "Video pauzeren"; }
    function speel() { var p = film.play(); if (p) p.catch(label); }
    film.addEventListener("play", label);
    film.addEventListener("pause", label);
    knop.hidden = false;
    label();
    knop.addEventListener("click", function () { wil = film.paused; if (wil) speel(); else film.pause(); });
    new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { if (wil) speel(); } else film.pause(); }, { threshold: 0.25 }).observe(vak);
  });
})();
