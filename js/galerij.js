/* Fotogalerij op de pagina Lodges: pijlen, kleine foto's en foto's op het hele scherm.
   Zonder dit bestand kun je de foto's nog steeds opzij vegen. */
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
    rij.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      naar(doel + (e.key === "ArrowRight" ? 1 : -1));
    });
    addEventListener("resize", function () { if (rij.clientWidth) rij.scrollLeft = nu * rij.clientWidth; });
    toon(0);
    return naar;
  }

  // Een venster over het hele scherm, voor alle galerijen samen.
  var venster = document.createElement("dialog");
  venster.className = "groot";
  document.body.appendChild(venster);
  venster.addEventListener("close", function () { venster.textContent = ""; document.documentElement.classList.remove("groot-open"); });
  function vergroot(galerij, foto) {
    var rij = document.createElement("ul"), fotos = [].slice.call(galerij.querySelectorAll(".galerij-foto"));
    rij.className = "galerij-rij";
    rij.tabIndex = 0;
    rij.setAttribute("aria-label", galerij.querySelector(".galerij-rij").getAttribute("aria-label"));
    fotos.forEach(function (f) {
      var li = document.createElement("li"), img = f.querySelector("img").cloneNode();
      img.loading = "eager";
      li.appendChild(img);
      li.appendChild(f.parentNode.querySelector(".galerij-tekst").cloneNode(true));
      rij.appendChild(li);
    });
    var dicht = document.createElement("button");
    dicht.type = "button";
    dicht.className = "groot-dicht";
    dicht.textContent = T("Sluiten");
    dicht.addEventListener("click", function () { venster.close(); });
    venster.setAttribute("aria-label", rij.getAttribute("aria-label"));
    venster.appendChild(dicht);
    venster.appendChild(rij);
    venster.showModal();
    document.documentElement.classList.add("groot-open");
    bedien(rij, venster)(fotos.indexOf(foto), true);
    rij.focus();
  }

  document.querySelectorAll("[data-galerij]").forEach(function (g) {
    g.querySelectorAll("[data-stand]").forEach(function (i) { i.style.objectPosition = "50% " + i.dataset.stand + "%"; });
    var mini = [].slice.call(g.querySelectorAll("[data-dia]"));
    var naar = bedien(g.querySelector(".galerij-rij"), g.querySelector(".galerij-kader"), function (i) {
      mini.forEach(function (m) { if (+m.dataset.dia === i) m.setAttribute("aria-current", "true"); else m.removeAttribute("aria-current"); });
    });
    mini.forEach(function (m) { m.addEventListener("click", function () { naar(+m.dataset.dia); }); });
    g.querySelectorAll(".galerij-foto").forEach(function (f) { f.addEventListener("click", function () { vergroot(g, f); }); });
  });
})();
