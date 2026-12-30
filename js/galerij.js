/* Pagina Lodges: tik op een foto of video en hij komt groot in beeld. Vegen of pijlen brengen je naar de volgende. */
(function () {
  "use strict";
  var T = TWA.t;
  function rustig() { return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; }

  // Zet pijlen en een teller bij een rij. Geeft terug hoe je naar een foto springt.
  function bedien(rij, kader, bijWissel) {
    var n = rij.children.length, nu = 0, doel = 0, rust;
    var teller = document.createElement("span");
    teller.className = "galerij-teller";
    var pijlen = [[-1, "Vorige", "vorige"], [1, "Volgende", "volgende"]].map(function (p) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "pijl pijl-" + p[2];
      k.setAttribute("aria-label", T(p[1]));
      k.addEventListener("click", function () { naar(doel + p[0]); });
      return k;
    });
    function naar(i, direct) {
      i = (i + n) % n;
      if (Math.abs(i - nu) > 1) direct = true; // een verre foto meteen tonen, niet langs alles heen schuiven
      doel = i;
      rij.scrollTo({ left: i * rij.clientWidth, behavior: direct ? "auto" : rustig() });
      if (direct) toon(i);
    }
    function toon(i) {
      nu = i;
      teller.textContent = (i + 1) + " / " + n;
      if (bijWissel) bijWissel(i);
    }
    if (n > 1) { pijlen.forEach(function (k) { kader.appendChild(k); }); kader.appendChild(teller); }
    rij.addEventListener("scroll", function () {
      var i = Math.round(rij.scrollLeft / (rij.clientWidth || 1));
      if (i !== nu && i >= 0 && i < n) toon(i);
      clearTimeout(rust);
      rust = setTimeout(function () { doel = nu; }, 200);
    }, { passive: true });
    [rij].concat(pijlen).forEach(function (el) {
      el.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        naar(doel + (e.key === "ArrowRight" ? 1 : -1));
      });
    });
    addEventListener("resize", function () { if (rij.clientWidth) rij.scrollLeft = nu * rij.clientWidth; });
    toon(0);
    return naar;
  }

  // Een venster over het hele scherm, voor alle verblijven samen.
  var venster = document.createElement("dialog");
  venster.className = "groot";
  document.body.appendChild(venster);
  venster.addEventListener("close", function () { venster.textContent = ""; document.documentElement.classList.remove("groot-open"); });
  function vergroot(galerij, knop) {
    var rij = document.createElement("ul"), knoppen = [].slice.call(galerij.querySelectorAll("[data-vergroot]"));
    rij.className = "galerij-rij";
    rij.tabIndex = 0;
    rij.setAttribute("aria-label", galerij.dataset.galerij);
    knoppen.forEach(function (k) {
      var li = document.createElement("li"), bron = k.querySelector("img"), beeld, p = document.createElement("p"), groep = document.createElement("strong");
      if (k.dataset.film) {
        beeld = document.createElement("video");
        beeld.muted = beeld.loop = beeld.playsInline = beeld.controls = true;
        beeld.preload = "none";
        beeld.poster = bron.getAttribute("src");
        beeld.src = k.dataset.film;
        beeld.setAttribute("aria-label", T("Video: {n}", { n: k.dataset.tekst }));
      } else {
        beeld = document.createElement("img");
        beeld.src = bron.getAttribute("src");
        beeld.alt = k.dataset.alt;
      }
      p.className = "galerij-tekst";
      groep.textContent = k.dataset.kop;
      p.append(groep, " " + k.dataset.tekst);
      li.append(beeld, p);
      rij.appendChild(li);
    });
    var dicht = document.createElement("button");
    dicht.type = "button";
    dicht.className = "groot-dicht";
    dicht.textContent = T("Sluiten");
    dicht.addEventListener("click", function () { venster.close(); });
    venster.setAttribute("aria-label", galerij.dataset.galerij);
    venster.appendChild(dicht);
    venster.appendChild(rij);
    venster.showModal();
    document.documentElement.classList.add("groot-open");
    bedien(rij, venster, function (i) {
      [].forEach.call(rij.children, function (li, n) {
        var film = li.querySelector("video");
        if (!film) return;
        if (n !== i) film.pause();
        else if (rustig() === "smooth") film.play().catch(function () {});
      });
    })(knoppen.indexOf(knop), true);
    rij.focus();
  }

  document.querySelectorAll("[data-galerij]").forEach(function (g) {
    g.querySelectorAll("[data-stand]").forEach(function (i) { i.style.objectPosition = "50% " + i.dataset.stand + "%"; });
    g.querySelectorAll("[data-vergroot]").forEach(function (k) { k.addEventListener("click", function () { vergroot(g, k); }); });
  });
})();
