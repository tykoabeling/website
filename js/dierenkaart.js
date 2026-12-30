/* Dierenkaart: gasten tikken dieren aan die ze hebben gezien.
   De vinkjes staan alleen op de telefoon van de gast (localStorage). Er wordt niets verstuurd. */
(function () {
  "use strict";
  var v = TWA.veilig, SLEUTEL = "twa-dierenkaart", dieren = TWA.dierenkaart;
  var rooster = document.getElementById("dierenrooster"), filter = document.getElementById("dierenfilter");
  var teller = document.getElementById("teller"), titel = document.getElementById("titel"), zwemmer = document.getElementById("zwemmer"), water = document.getElementById("water");
  var plaatselijk = document.getElementById("plaatselijk"), wis = document.getElementById("wis"), klaar = document.getElementById("alles-gezien");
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
  function datum(t) { return new Date(t).toLocaleDateString("nl-NL", { day: "numeric", month: "short" }); }
  var titels = [[0, "Klaar voor vertrek"], [1, "Eerste spoor gevonden"], [4, "Spoorzoeker"], [8, "Scherpe kijker"], [12, "Junglekenner"], [dieren.length, "Alles gezien!"]];

  dieren.forEach(function (d) {
    var el = document.createElement("article");
    el.className = "vinkdier";
    el.innerHTML = '<button type="button" class="vinkknop">' +
      '<span class="vinkbeeld">' + (d.foto ? '<img class="vinkfoto" src="./assets/img/wildlife/' + v(d.foto) + '" width="1000" height="1000" loading="lazy" decoding="async" alt="">' : "") +
      '<img class="' + (d.foto ? "vinkteken" : "vinktekening") + '" src="./assets/img/kaart/' + v(d.teken) + '.svg" width="48" height="48" alt="">' +
      '<span class="stempel" aria-hidden="true"><b>Gezien</b><i></i></span></span>' +
      '<span class="vinknaam"><span class="vakje" aria-hidden="true"></span>' + v(d.naam) + "</span></button>" +
      "<p>" + v(d.tip) + '</p><p class="vinkplek">' + v(d.plekken.map(kort).filter(Boolean).join(", ")) + "</p>";
    d.el = el;
    d.knop = el.querySelector("button");
    d.knop.addEventListener("click", function () {
      if (gezien[d.id]) delete gezien[d.id];
      else { gezien[d.id] = Date.now(); blaadjes(el.querySelector(".vinkbeeld")); }
      bewaar(); toon();
    });
    rooster.appendChild(el);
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
      d.el.hidden = hier.indexOf(d) < 0;
      d.el.classList.toggle("gezien", ja);
      d.knop.setAttribute("aria-pressed", ja);
      if (ja) d.el.querySelector(".stempel i").textContent = datum(gezien[d.id]);
    });
    teller.textContent = n + " van " + dieren.length + " gezien";
    titel.textContent = titels.filter(function (t) { return n >= t[0]; }).pop()[1];
    zwemmer.style.left = water.style.width = n / dieren.length * 100 + "%";
    plaatselijk.textContent = plek ? kort(plek) + ": " + aantal(hier) + " van " + hier.length + " gezien" : "Alle dieren van onze trips";
    filter.querySelectorAll("button").forEach(function (k) { k.setAttribute("aria-pressed", k.dataset.plek === plek); });
    klaar.hidden = n < dieren.length;
    wis.hidden = !n;
    wis.textContent = "Opnieuw beginnen";
    wis.dataset.zeker = "";
  }

  [""].concat(TWA.tours.map(function (t) { return t.id; }).filter(function (id) { return dieren.some(function (d) { return d.plekken.indexOf(id) >= 0; }); })).forEach(function (id) {
    var k = document.createElement("button");
    k.type = "button"; k.dataset.plek = id; k.textContent = id ? kort(id) : "Alle dieren";
    k.addEventListener("click", function () { plek = id; toon(); });
    filter.appendChild(k);
  });

  wis.addEventListener("click", function () {
    if (!wis.dataset.zeker) { wis.dataset.zeker = "1"; wis.textContent = "Zeker weten? Tik nog een keer"; return; }
    gezien = {}; bewaar(); toon(); teller.scrollIntoView({ block: "center" });
  });
  document.getElementById("deel").addEventListener("click", function () {
    var rij = dieren.filter(function (d) { return gezien[d.id]; }).map(function (d) { return d.naam.replace(/\u00AD/g, "").toLowerCase(); });
    var link = "https://truewestadventures.nl/dierenkaart.html";
    var tekst = rij.length ? "Ik zag " + rij.length + " van de " + dieren.length + " dieren in West-Suriname: " + rij.join(", ") + "." : "Welke dieren zie jij in West-Suriname?";
    function whatsapp() { window.open("https://wa.me/?text=" + encodeURIComponent(tekst + "\n" + link), "_blank", "noopener"); }
    if (navigator.share) navigator.share({ title: "Mijn dierenkaart", text: tekst, url: link }).catch(function (e) { if (e.name !== "AbortError") whatsapp(); });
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
    navigator.serviceWorker.register("./dierenkaart-offline.js", { scope: "./dierenkaart.html" }).then(function () {
      var nodig = ["./dierenkaart.html", "./assets/fonts/bitter.woff2", "./assets/fonts/source-sans-3.woff2", "./assets/img/jungle.svg", "./assets/img/slangenrand.svg", "./assets/img/menu-aap.svg", "./assets/img/menu-slang.svg"];
      document.querySelectorAll("link[rel=stylesheet], script[src], img[src]").forEach(function (e) { nodig.push(e.getAttribute("href") || e.getAttribute("src")); });
      nodig = nodig.filter(function (u, i) { return nodig.indexOf(u) === i; });
      return caches.open("dierenkaart").then(function (c) { return c.addAll(nodig); });
    }).then(function () { document.getElementById("offline").hidden = false; }).catch(function () { /* dan werkt de kaart alleen met internet */ });
  }
})();
