/* Dierenkaart: gasten tikken dieren aan die ze hebben gezien.
   De vinkjes staan alleen op de telefoon van de gast (localStorage). Er wordt niets verstuurd. */
(function () {
  "use strict";
  var v = TWA.veilig, T = TWA.t, SLEUTEL = "twa-dierenkaart", dieren = TWA.dierenkaart;
  var vakken = document.getElementById("dierenvakken"), tips = document.getElementById("tips"), filter = document.getElementById("dierenfilter");
  var teller = document.getElementById("teller"), titel = document.getElementById("titel"), naam = document.getElementById("van-wie"), zwemmer = document.getElementById("zwemmer"), water = document.getElementById("water");
  var wis = document.getElementById("wis"), klaar = document.getElementById("alles-gezien");
  var gezien = {}, bewaart = true, plek = "";

  try {
    gezien = JSON.parse(localStorage.getItem(SLEUTEL)) || {};
    localStorage.setItem(SLEUTEL, JSON.stringify(gezien));
  } catch (e) { bewaart = false; gezien = {}; }
  document.getElementById("niet-bewaard").hidden = bewaart;
  function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(gezien)); } catch (e) { /* zonder opslag werkt de kaart tot je hem sluit */ } }

  function kort(id) {
    var k = TWA.kaart.filter(function (x) { return x.trip === id; })[0], t = TWA.tours.filter(function (x) { return x.id === id; })[0];
    return k && k.label || t && t.naam || "";
  }
  function aantal(rij) { return rij.filter(function (d) { return gezien[d.id]; }).length; }
  function datum(t) { return new Date(t).toLocaleDateString(TWA.engelsAan ? "en-US" : "nl-NL", { day: "numeric", month: "short" }); }
  var titels = [[0, T("Klaar voor vertrek")], [1, T("Eerste spoor gevonden")], [4, T("Spoorzoeker")], [8, T("Scherpe kijker")], [12, T("Junglekenner")], [dieren.length, T("Alles gezien!")]];

  [["bomen", T("Hoog in de bomen")], ["rivier", T("In en langs de rivier")], ["moeras", T("In moeras en rijstveld")]].forEach(function (g) {
    var vak = document.createElement("section");
    vak.className = "leefplek leefplek-" + g[0];
    vak.innerHTML = "<h2>" + g[1] + ' <span class="vaktel"></span></h2><div class="vinkrij"></div>';
    vakken.appendChild(vak);
    var rij = dieren.filter(function (d) { return d.leeft === g[0]; });
    vak.rij = rij;
    rij.forEach(function (d) {
      d.knop = document.createElement("button");
      d.knop.type = "button"; d.knop.className = "vinkdier";
      d.knop.innerHTML = '<span class="vinkbeeld"><img src="./assets/img/kaart/' + v(d.teken) + '.svg" width="48" height="48" alt=""><span class="stempel" aria-hidden="true"></span></span><span class="vinknaam">' + v(d.naam) + "</span>";
      d.knop.addEventListener("click", function () {
        if (gezien[d.id]) delete gezien[d.id];
        else { gezien[d.id] = Date.now(); blaadjes(d.knop.querySelector(".vinkbeeld")); }
        bewaar(); toon();
      });
      vak.lastChild.appendChild(d.knop);
      d.tipvak = document.createElement("details");
      d.tipvak.innerHTML = '<summary><img src="./assets/img/kaart/' + v(d.teken) + '.svg" width="48" height="48" alt="">' + v(d.naam) + '</summary><div class="tip">' +
        (d.foto ? '<img src="./assets/img/wildlife/' + v(d.foto) + '" width="1000" height="1000" loading="lazy" decoding="async" alt="">' : "") +
        "<div><p>" + v(d.tip) + "</p><p><strong>" + T("Te zien bij:") + "</strong> " + v(d.plekken.map(kort).filter(Boolean).join(", ")) + '</p><p class="gezien-op"></p></div></div>';
      tips.appendChild(d.tipvak);
    });
  });

  function blaadjes(vak) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < 9; i++) {
      var b = document.createElement("span");
      b.className = "blaadje";
      b.style.setProperty("--hoek-uit", i * 40 + 10 + "deg");
      b.addEventListener("animationend", function () { this.remove(); });
      vak.appendChild(b);
    }
  }

  function toon() {
    var n = aantal(dieren), hier = plek ? dieren.filter(function (d) { return d.plekken.indexOf(plek) >= 0; }) : dieren;
    dieren.forEach(function (d) {
      var ja = !!gezien[d.id];
      d.knop.hidden = d.tipvak.hidden = hier.indexOf(d) < 0;
      d.knop.setAttribute("aria-pressed", ja);
      d.tipvak.querySelector(".gezien-op").textContent = ja ? T("Gezien op {d}", { d: datum(gezien[d.id]) }) : "";
    });
    vakken.querySelectorAll(".leefplek").forEach(function (k) {
      var rij = k.rij.filter(function (d) { return hier.indexOf(d) >= 0; });
      k.hidden = !rij.length;
      k.querySelector(".vaktel").textContent = T("{a} van {b}", { a: aantal(rij), b: rij.length });
    });
    teller.textContent = T("{a} van {b} gezien", { a: aantal(hier), b: hier.length });
    titel.textContent = titels.filter(function (t) { return n >= t[0]; }).pop()[1];
    zwemmer.style.left = water.style.width = aantal(hier) / hier.length * 100 + "%";
    filter.value = plek;
    klaar.hidden = n < dieren.length;
    wis.hidden = !n;
    wis.textContent = T("Opnieuw beginnen");
    wis.dataset.zeker = "";
  }

  TWA.tours.forEach(function (t) {
    if (!dieren.some(function (d) { return d.plekken.indexOf(t.id) >= 0; })) return;
    var o = document.createElement("option");
    o.value = t.id; o.textContent = kort(t.id);
    filter.appendChild(o);
  });
  filter.addEventListener("change", function () { plek = filter.value; toon(); });
  try { naam.value = localStorage.getItem(SLEUTEL + "-naam") || ""; } catch (e) { /* zonder opslag blijft het veld leeg */ }
  naam.addEventListener("input", function () { try { localStorage.setItem(SLEUTEL + "-naam", naam.value); } catch (e) { /* idem */ } });

  wis.addEventListener("click", function () {
    if (!wis.dataset.zeker) { wis.dataset.zeker = "1"; wis.textContent = T("Zeker weten? Tik nog een keer"); return; }
    gezien = {}; bewaar(); toon(); teller.scrollIntoView({ block: "center" });
  });
  document.getElementById("deel").addEventListener("click", function () {
    var rij = dieren.filter(function (d) { return gezien[d.id]; }).map(function (d) { return d.naam.replace(/\u00AD/g, "").toLowerCase(); });
    var link = "https://truewestadventures.nl/" + TWA.pagina("dierenkaart.html");
    var tekst = rij.length ? T("Ik zag {a} van de {b} dieren in West-Suriname: {lijst}.", { a: rij.length, b: dieren.length, lijst: rij.join(", ") }) : T("Welke dieren zie jij in West-Suriname?");
    function whatsapp() { window.open("https://wa.me/?text=" + encodeURIComponent(tekst + "\n" + link), "_blank", "noopener"); }
    if (navigator.share) navigator.share({ title: T("Mijn dierenkaart"), text: tekst, url: link }).catch(function (e) { if (e.name !== "AbortError") whatsapp(); });
    else whatsapp();
  });

  function vanAnker() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (dieren.some(function (d) { return d.plekken.indexOf(id) >= 0; })) { plek = id; toon(); filter.scrollIntoView({ block: "center" }); }
  }
  toon();
  vanAnker();
  addEventListener("hashchange", vanAnker);

  // In het bos is geen bereik. Bewaar de pagina daarom op de telefoon na het eerste bezoek.
  if ("serviceWorker" in navigator && window.caches && location.protocol !== "file:") {
    navigator.serviceWorker.register("./dierenkaart-offline.js", { scope: "./" + TWA.pagina("dierenkaart.html") }).then(function () {
      var nodig = ["./" + TWA.pagina("dierenkaart.html"), "./assets/fonts/bitter.woff2", "./assets/fonts/source-sans-3.woff2", "./assets/img/jungle.svg", "./assets/img/slangenrand.svg", "./assets/img/bladerrand.svg", "./assets/img/menu-aap.svg", "./assets/img/menu-slang.svg", "./assets/img/scene-bomen.svg", "./assets/img/scene-rivier.svg", "./assets/img/scene-moeras.svg"];
      document.querySelectorAll("link[rel=stylesheet], script[src], img[src]").forEach(function (e) { nodig.push(e.getAttribute("href") || e.getAttribute("src")); });
      nodig = nodig.filter(function (u, i) { return nodig.indexOf(u) === i; });
      return caches.open("dierenkaart").then(function (c) { return c.addAll(nodig); });
    }).then(function () { document.getElementById("offline").hidden = false; }).catch(function () { /* dan werkt de kaart alleen met internet */ });
  }
})();
