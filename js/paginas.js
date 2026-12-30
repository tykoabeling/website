/* Vult de pagina's met de inhoud uit de map data/.
   Een onderdeel verschijnt waar de HTML het vraagt, bijv. <div data-toon="tours-home">. */
(function () {
  "use strict";
  var v = TWA.veilig, T = TWA.t, P = TWA.pagina;

  function foto(map, item, b, h) {
    return '<img src="./assets/img/' + map + "/" + v(item.foto) + '" alt="' + v(item.alt) + '" width="' + b + '" height="' + h + '" loading="lazy" decoding="async">';
  }
  function film(x, b, h) {
    return !x.video ? "" : '<div class="blok-video" data-video><video muted loop playsinline preload="none" width="' + b + '" height="' + h + '" poster="./assets/video/' + v(x.video) + '-poster.webp" src="./assets/video/' + v(x.video) + '.mp4" aria-label="Video: ' + v(x.naam) + '"></video><button class="videoknop" type="button" hidden>Video afspelen</button></div>';
  }
  function metFoto(x) { return x.foto; }

  var uitvoering = {
    "eigen": { kort: T("TWA adventures"), lang: T("Door True West Adventures") },
    "partner-gids": { kort: T("Altijd met onze gids"), lang: T("Door een andere organisatie, altijd met onze gids") },
    "partner": { kort: T("Onze gids kan mee"), lang: T("Door een andere organisatie, onze gids kan mee") }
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
    { id: "dag", naam: T("Dag-adventures"), uitleg: T("Dezelfde dag weer terug.") },
    { id: "dag-of-langer", naam: T("Dag-adventure of langer"), uitleg: T("Jij kiest: één dag, of blijven slapen.") },
    { id: "meerdaags", naam: T("Meerdaagse adventures"), uitleg: T("Je bent minstens één nacht onderweg.") },
    { id: "op-maat", naam: T("Op maat"), uitleg: T("Zit jouw adventure er niet bij? Dan maken we samen een route.") }
  ];
  function vanSoort(s) { return TWA.tours.filter(function (t) { return t.soort === s.id; }); }

  function tourPrijs(t) {
    var p = TWA.prijs(t.id);
    return (p ? T("Vanaf {p} voor de hele groep.", { p: TWA.euro(p) }) : T("Op aanvraag.")) + (t.duur === T("1 dag") ? " " + T("Hangt af van het aantal personen.") : " " + T("Hangt af van het aantal dagen en personen."));
  }

  // Een tour op de pagina Adventures: een regel die je openvouwt.
  function tourBlok(t) {
    var feiten = [[T("Duur"), t.duur], [T("Vertrek"), t.vertrek && T("Vanaf {p}", { p: t.vertrek })], [T("Niveau"), t.niveau], [T("Groep"), t.groep || (t.max ? T("Maximaal {n} personen", { n: t.max }) : "")], [T("Uitvoering"), (uitvoering[t.uitvoering] || {}).lang], [T("Prijs"), tourPrijs(t)]]
      .filter(function (f) { return f[1]; });
    var beeld = !t.foto ? "" : '<div class="blok-beeld">' + beeldMetTekst(t, "adventures") + film(t, 960, 720) + t.galerij.map(function (g) { return beeldMetTekst(g, "adventures"); }).join("") + "</div>";
    var lijsten = t.inpaklijst.map(function (n) { return TWA.inpaklijsten[n]; }).filter(Boolean);
    return '<details class="trip" id="' + v(t.id) + '"><summary>' +
      '<span class="trip-foto">' + (t.foto ? foto("adventures", { foto: t.foto, alt: "" }, 1200, 900) : teken(t.teken || "kompas")) + "</span>" +
      '<h3>' + v(t.naam) + "</h3>" +
      '<span class="trip-feiten"><strong>' + v(t.duur || T("Duur in overleg")) + "</strong>" + (t.max ? "<span>" + T("Max. {n} personen", { n: t.max }) + "</span>" : "") + "</span>" +
      '<span class="trip-kort">' + v(t.kort) + "</span>" +
      '<span class="trip-knop" aria-hidden="true"></span></summary>' +
      '<div class="trip-inhoud' + (t.foto ? "" : " zonder-beeld") + '"><div class="blok-tekst">' + (t.meer || []).map(function (p) { return "<p>" + v(p) + "</p>"; }).join("") + '<dl class="feiten">' + feiten.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + v(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (t.hoogtepunten.length ? "<h4>" + T("Hoogtepunten") + "</h4>" + punten(t.hoogtepunten) : "") +
      (t.dieren ? "<h4>" + T("Dieren die je kunt zien") + "</h4>" + punten(t.dieren) + (t.dierenGeluk ? '<p class="geluk"><strong>' + T("Met geluk:") + '</strong> ' + v(t.dierenGeluk.join(", ").toLowerCase()) + ".</p>" : "") + '<p class="geluk"><a class="verder" href="' + P("dierenkaart.html") + '#' + v(t.id) + '">' + T("Vink deze dieren af") + '</a></p>' : "") +
      (t.slapen ? "<h4>" + (t.slapen.length > 1 ? T("Overnachten kan op {n} manieren", { n: t.slapen.length }) : T("Overnachten")) + "</h4>" + '<ol class="slapen">' + t.slapen.map(function (s) { return "<li>" + (s.teken ? teken(s.teken) : "") + "<div><strong>" + v(s.naam) + "</strong>" + v(s.tekst) + "</div></li>"; }).join("") + "</ol>" : "") +
      (t.soort === "op-maat" ? "" : "<h4>" + T("Inbegrepen") + "</h4>" + punten(t.inbegrepen.length ? t.inbegrepen : TWA.standaardInbegrepen) + '<div class="niet-erbij"><h4>' + T("Niet inbegrepen") + '</h4>' + punten(TWA.nietInbegrepen) + "</div>") +
      (lijsten.length ? '<details class="inpak"><summary>' + T("Inpaklijst") + '</summary>' + lijsten.map(function (l) { return "<h5>" + v(l.titel) + "</h5>" + punten(l.items); }).join("") + "</details>" : "") +
      '<a class="knop" href="' + P("contact.html") + '?tour=' + encodeURIComponent(t.id) + '">' + T("Vraag dit adventure aan") + '</a>' + (t.id === "op-maat" ? "" : '<a class="verder" href="' + P("kaart.html") + '#' + v(t.id) + '">' + T("Volg de route op de kaart") + '</a>') + '<p class="hulp">' + T("Allergie of medische klachten?") + ' <a href="' + P("veiligheid.html") + '">' + T("Lees dit eerst") + '</a>.</p></div>' + beeld + "</div></details>";
  }

  // Een lodge of appartement op de pagina Lodges.
  var verblijven = [
    { id: "lodges", soort: "Lodge", naam: T("Lodges"), uitleg: T("Slapen dicht bij de natuur en de rivier."), teken: "hut" },
    { id: "appartementen", soort: "Appartement", naam: T("Appartementen"), uitleg: T("Slapen in een woonplaats, met voorzieningen in de buurt."), teken: "huis" }
  ];
  function teken(naam) { return '<img src="./assets/img/kaart/' + v(naam) + '.svg" alt="" width="48" height="48" loading="lazy" decoding="async">'; }
  // Boven aan elk verblijf: de video, of anders de eerste foto. Alle andere beelden zitten in een map die je openklapt.
  // Tikken op een beeld maakt het groot, via js/galerij.js.
  function galerij(l, s) {
    var beelden = (l.video ? [{ video: l.video, deel: "verblijf", bijschrift: T("Video van de lodge"), naam: l.naam }] : []).concat(l.foto ? [l] : [], l.galerij || []);
    if (l.video && l.foto) beelden[1] = { foto: l.foto, alt: l.alt, bijschrift: l.bijschrift, deel: l.deel, stand: l.stand };
    if (!beelden.length) return '<div class="galerij"><div class="verblijf-teken">' + teken(s.teken) + "<span>" + T("Foto volgt") + "</span></div></div>";
    var groepen = { verblijf: l.soort === "Lodge" ? T("De lodge") : T("Het appartement"), omgeving: T("De omgeving") };
    var eerste = beelden[0], rest = beelden.slice(1);
    function deel(b) { return b.deel || "verblijf"; }
    function tekst(b) { return v(b.bijschrift || b.alt); }
    function knop(b, soort) {
      var bron = b.video ? "video/" + v(b.video) + "-poster.webp" : "img/" + v(b.map || "lodges") + "/" + v(b.foto);
      return '<button class="' + soort + '" type="button" data-vergroot data-alt="' + v(b.alt || b.bijschrift) + '" data-tekst="' + tekst(b) + '" data-kop="' + v(groepen[deel(b)]) + '"' + (b.video ? ' data-film="./assets/video/' + v(b.video) + '.mp4"' : "") + '>' +
        '<span class="beeldvak"><img src="./assets/' + bron + '" alt=""' + (b.stand == null ? "" : ' data-stand="' + v(b.stand) + '"') + ' width="1200" height="800" loading="lazy" decoding="async">' + (b.video ? '<span class="speelteken">Video</span>' : "") + "</span>" +
        '<span class="beeldtekst">' + tekst(b) + "</span></button>";
    }
    function aantal(n, een, meer) { return !n ? "" : n === 1 ? T(een) : T(meer, { n: n }); }
    var films = rest.filter(function (b) { return b.video; }).length;
    var telling = [aantal(rest.length - films, "1 foto", "{n} foto’s"), aantal(films, "1 video", "{n} video’s")].filter(Boolean);
    var inhoud = Object.keys(groepen).map(function (g) {
      var dit = rest.filter(function (b) { return deel(b) === g; });
      return !dit.length ? "" : "<h4>" + groepen[g] + '</h4><ul class="map-beelden">' + dit.map(function (b) { return "<li>" + knop(b, "map-beeld") + "</li>"; }).join("") + "</ul>";
    }).join("");
    return '<div class="galerij" data-galerij="' + v(T("Foto’s van {n}", { n: l.naam })) + '">' +
      (l.video ? '<div class="hoofdbeeld">' + film({ video: l.video, naam: l.naam }, 960, 600) + '<p class="beeldtekst">' + tekst(eerste) + "</p></div>" : knop(eerste, "hoofdbeeld")) +
      (beelden.some(function (b) { return deel(b) === "verblijf"; }) ? "" : '<p class="galerij-nota">' + (l.soort === "Lodge" ? T("Foto’s van de lodge zelf volgen nog.") : T("Foto’s van het appartement zelf volgen nog.")) + "</p>") +
      (!rest.length ? "" : '<details class="map"><summary><span class="map-teken" aria-hidden="true"></span><span class="map-naam"><strong>' + (films ? T("Meer foto’s en video’s") : T("Meer foto’s")) + "</strong><small>" + (telling.length > 1 ? T("{a} en {b}", { a: telling[0], b: telling[1] }) : telling[0]) + '</small></span><span class="map-knop"><span class="als-dicht">' + T("Open de map") + '</span><span class="als-open">' + T("Sluit de map") + "</span></span></summary>" + '<div class="map-inhoud">' + inhoud + "</div></details>") + "</div>";
  }
  function lodgeBlok(l) {
    var s = verblijven.filter(function (x) { return x.soort === l.soort; })[0] || verblijven[0];
    var feiten = [[T("Plaats"), l.plaats], [T("Van"), l.van === "partner" ? T("Een van onze partners") : l.van === "eigen" ? "True West Adventures" : ""], [T("Slaapplaatsen"), l.slaapplaatsen], [T("Status"), l.status], [T("Prijs"), l.status ? "" : TWA.prijs(l.id) ? T("{p} per nacht, voor het hele verblijf", { p: TWA.euro(TWA.prijs(l.id)) }) : T("Op aanvraag")]].concat(l.status ? [] : TWA.verblijfRegels).filter(function (f) { return f[1]; });
    return '<article class="verblijf" id="' + v(l.id) + '">' +
      galerij(l, s) +
      '<div class="verblijf-tekst"><h3>' + v(l.naam) + "</h3><p>" + v(l.kort) + "</p>" +
      '<dl class="feiten">' + feiten.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + v(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      (l.voorzieningen.length ? "<h4>" + T("Voorzieningen") + "</h4>" + punten(l.voorzieningen) : "") +
      '<p class="verblijf-alleen">' + T("Alleen overnachting") + '</p>' +
      '<div class="verblijf-knoppen">' + (l.status ? "" : '<a class="knop" href="' + P("lodge-aanvraag.html") + '?verblijf=' + encodeURIComponent(l.id) + '">' + T("Vraag dit verblijf aan") + '</a>') +
      '<a class="verder" href="' + P("kaart.html") + '#' + v(l.id) + '">' + T("Bekijk op de kaart") + '</a></div></div></article>';
  }

  // Een dier op de pagina Wildlife.
  function dierTekst(d) {
    return (d.latijn ? '<p class="latijn" lang="la">' + v(d.latijn) + "</p>" : "") + '<p class="gedempt">' + v(d.kort) + "</p>" +
      (d.waar ? '<p class="merkje">' + T("Gezien bij:") + ' ' + v(d.waar) + "</p>" : "");
  }

  // Filterknoppen: een knop is altijd gekozen, de andere groepen zijn dan verborgen.
  function filterknoppen(groepen, alles) {
    var totaal = groepen.reduce(function (t, g) { return t + g.n; }, 0);
    return [{ id: "", naam: alles, n: totaal }].concat(groepen).filter(function (g) { return g.n; }).map(function (g) {
      return '<button type="button" data-groep="' + g.id + '" aria-pressed="' + !g.id + '">' + g.naam + (g.id === "soort-op-maat" ? "" : " <span>" + g.n + "</span>") + "</button>";
    }).join("");
  }
  function kiesGroep(id) {
    document.querySelectorAll("[data-groep]").forEach(function (k) { k.setAttribute("aria-pressed", k.dataset.groep === id); });
    document.querySelectorAll(".soort").forEach(function (s) { s.hidden = !!id && s.id !== id; });
  }

  // Reacties van gasten uit data/ervaringen.js.
  function reactie(r) {
    return '<figure class="reactie"><blockquote>' + v(r.tekst) + "</blockquote><figcaption>" +
      (r.sterren ? '<span class="sterren" role="img" aria-label="' + r.sterren + ' ' + T("van de 5 sterren") + '">' + "★★★★★".slice(0, r.sterren) + "<i>" + "★★★★★".slice(r.sterren) + "</i></span>" : "") +
      "<strong>" + v(r.naam || T("Anoniem")) + "</strong><span>" + v([r.bezocht, r.wanneer].filter(Boolean).join(", ")) + "</span></figcaption></figure>";
  }

  var tonen = {
    // De pagina Voor de dorpen.
    "dorp-deel": function () {
      var p = TWA.site.dorpProcent;
      return p ? T("Van onze inkomsten gaat {n}% rechtstreeks naar de kas van dit dorp.", { n: p }) : T("Een deel van onze inkomsten gaat rechtstreeks naar de kas van dit dorp.");
    },
    "dorp-home": function () {
      var p = TWA.site.dorpProcent;
      return p ? T("Van onze inkomsten gaat {n}% rechtstreeks naar de kas van Post Utrecht, het dorp waar we thuis zijn.", { n: p }) : T("Een deel van onze inkomsten gaat rechtstreeks naar de kas van Post Utrecht, het dorp waar we thuis zijn.");
    },
    "dorp-knoppen": function () {
      var c = TWA.site.contact, vraag = T("Hallo True West Adventures, ik wil graag iets bijdragen aan Lokono Shikuabana (Post Utrecht). Hoe kan dat?");
      return (c.whatsapp ? '<a class="knop" href="https://wa.me/' + c.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(vraag) + '" target="_blank" rel="noopener noreferrer">' + T("Vraag het via WhatsApp") + "</a>" : "") +
        (c.email ? '<a class="verder" href="mailto:' + v(c.email) + "?subject=" + encodeURIComponent(T("Bijdrage voor Post Utrecht")) + "&body=" + encodeURIComponent(vraag) + '">' + T("Stuur een e-mail") + "</a>" : "");
    },
    "ervaringen-alle": function () {
      return TWA.ervaringen.length ? '<div class="reacties">' + TWA.ervaringen.map(reactie).join("") + "</div>" : '<p class="reacties-leeg">' + T("Er staan hier nog geen reacties. Was jij met ons mee? Dan kun jij de eerste zijn.") + '</p>';
    },
    "ervaringen-home": function () { return TWA.ervaringen.length ? '<div class="reacties">' + TWA.ervaringen.slice(0, 3).map(reactie).join("") + "</div>" : ""; },
    "lodges-alle": function () {
      return verblijven.map(function (s) {
        var rij = TWA.lodges.filter(function (l) { return l.soort === s.soort; });
        return !rij.length ? "" : '<section class="soort" id="' + s.id + '" aria-labelledby="kop-' + s.id + '"><div class="soort-kop"><h2 id="kop-' + s.id + '">' + s.naam + '</h2><p class="gedempt">' + s.uitleg + '</p></div><div class="verblijven">' + rij.map(lodgeBlok).join("") + "</div></section>";
      }).join("");
    },
    "lodges-sprong": function () {
      return filterknoppen(verblijven.map(function (s) { return { id: s.id, naam: s.naam, n: TWA.lodges.filter(function (l) { return l.soort === s.soort; }).length }; }), T("Alles"));
    },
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
      return filterknoppen(soorten.map(function (s) { return { id: "soort-" + s.id, naam: s.naam, n: vanSoort(s).length }; }), T("Alle adventures"));
    },
    // De eerste vier tours met foto krijgen een groot beeld; de andere staan er als regel onder.
    "tours-home": function () {
      var groot = TWA.tours.filter(metFoto).slice(0, 4);
      return '<div class="tours-groot">' + groot.map(function (t) {
        return '<article class="tour"><a href="' + P("adventures.html") + '#' + v(t.id) + '"><div class="tour-beeld">' + foto("adventures", t, 1200, 900) +
          "</div><h3>" + v(t.naam) + "</h3><div>" + merkje(t) + '<p class="gedempt">' + v(t.kort) + "</p></div></a></article>";
      }).join("") + '</div><div class="tours-klein">' + TWA.tours.filter(function (t) { return groot.indexOf(t) < 0; }).map(function (t) {
        return '<article class="regel"><a href="' + P("adventures.html") + '#' + v(t.id) + '"><h3>' + v(t.naam) + "</h3><div>" + merkje(t) + '<p class="gedempt">' + v(t.kort) + "</p></div></a></article>";
      }).join("") + "</div>";
    },
    "lodges-home": function () {
      return '<ul class="plaatsen">' + TWA.lodges.map(function (l) {
        return "<li><h3>" + v(l.naam) + '</h3><span class="gedempt">' + v(l.status || l.plaats) + "</span></li>";
      }).join("") + "</ul>";
    },
    "wildlife-home": function () {
      var rest = TWA.wildlife.filter(function (d) { return d.kort && !d.controleren && TWA.wildlife.filter(metFoto).slice(0, 4).indexOf(d) < 0; }).slice(0, 8).map(function (d) { return d.naam.toLowerCase(); }).concat(T("nog meer dieren"));
      return '<div class="dieren">' + TWA.wildlife.filter(metFoto).slice(0, 4).map(function (d) {
        return '<article class="dier">' + foto("wildlife", d, 1000, 1000) + "<h3>" + v(d.naam) + "</h3><p class=\"gedempt\">" + v(d.kort) + "</p></article>";
      }).join("") + "</div>" + (rest.length > 1 ? '<p class="dieren-ook gedempt">' + T("Ook in de gids:") + ' ' + v(rest.slice(0, -1).join(", ") + T(" en ") + rest[rest.length - 1]) + ".</p>" : "");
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
    var groep = anker.closest(".soort");
    if (groep && groep.hidden) kiesGroep("");
    if (anker.matches("details")) anker.open = true;
    anker.scrollIntoView({ behavior: "instant" });
  }
  document.querySelectorAll("[data-groep]").forEach(function (k) {
    k.addEventListener("click", function () {
      kiesGroep(k.dataset.groep);
      // Valt het resultaat buiten beeld, zoals op een telefoon? Schuif er dan naartoe.
      var eerste = document.querySelector(".soort:not([hidden])");
      if (k.dataset.groep && eerste.getBoundingClientRect().top > innerHeight * 0.6) eerste.scrollIntoView();
    });
  });
  naarAnker();
  addEventListener("hashchange", naarAnker);
})();
