/* Vult de pagina's met de inhoud uit de map data/.
   Een onderdeel verschijnt waar de HTML het vraagt, bijv. <div data-toon="tours-home">. */
(function () {
  "use strict";
  var v = TWA.veilig;

  function foto(map, item, b, h) {
    return '<img src="./assets/img/' + map + "/" + v(item.foto) + '" alt="' + v(item.alt) + '" width="' + b + '" height="' + h + '" loading="lazy" decoding="async">';
  }
  function metFoto(x) { return x.foto; }
  function zonderFoto(x) { return !x.foto; }

  var uitvoering = { "eigen": "Eigen tour", "met-gids": "Onze gids kan mee" };
  function merkje(t) { return uitvoering[t.uitvoering] ? '<span class="merkje">' + uitvoering[t.uitvoering] + "</span>" : ""; }

  var tonen = {
    // Tours met foto krijgen een groot beeld; de andere staan er als regel onder.
    "tours-home": function () {
      return '<div class="tours-groot">' + TWA.tours.filter(metFoto).map(function (t) {
        return '<article class="tour"><a href="adventures.html#' + v(t.id) + '"><div class="tour-beeld">' + foto("adventures", t, 1200, 900) +
          "</div><h3>" + v(t.naam) + "</h3><div>" + merkje(t) + '<p class="gedempt">' + v(t.kort) + "</p></div></a></article>";
      }).join("") + '</div><div class="tours-klein">' + TWA.tours.filter(zonderFoto).map(function (t) {
        return '<article class="regel"><a href="adventures.html#' + v(t.id) + '"><h3>' + v(t.naam) + "</h3><div>" + merkje(t) + '<p class="gedempt">' + v(t.kort) + "</p></div></a></article>";
      }).join("") + "</div>";
    },
    "lodges-home": function () {
      return '<ul class="plaatsen">' + TWA.lodges.map(function (l) {
        return "<li><h3>" + v(l.naam) + '</h3><span class="gedempt">' + v(l.plaats) + "</span></li>";
      }).join("") + "</ul>";
    },
    "wildlife-home": function () {
      var rest = TWA.wildlife.filter(function (d) { return !d.foto && !d.controleren; }).map(function (d) { return d.naam.toLowerCase(); });
      return '<div class="dieren">' + TWA.wildlife.filter(metFoto).slice(0, 3).map(function (d) {
        return '<article class="dier">' + foto("wildlife", d, 1000, 1000) + "<h3>" + v(d.naam) + "</h3><p class=\"gedempt\">" + v(d.kort) + "</p></article>";
      }).join("") + "</div>" + (rest.length > 1 ? '<p class="dieren-ook gedempt">Ook in de gids: ' + v(rest.slice(0, -1).join(", ") + " en " + rest[rest.length - 1]) + ".</p>" : "");
    }
  };
  document.querySelectorAll("[data-toon]").forEach(function (el) {
    var f = tonen[el.dataset.toon];
    if (f) el.innerHTML = f();
  });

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
