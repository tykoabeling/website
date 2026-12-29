/* De kaart van Suriname. Tekent de lijnen uit data/kaart-lijnen.js en de plekken uit data/kaart.js.
   Er wordt niets van een ander bedrijf geladen: de kaart staat helemaal op deze website. */
(function () {
  "use strict";
  var v = TWA.veilig, L = TWA.kaartlijnen;
  var vak = document.getElementById("kaart"), doek = vak.querySelector("canvas"), laag = vak.querySelector(".kaart-plekken");
  var kaartje = document.getElementById("kaartje"), lijst = document.getElementById("kaartlijst");
  var ctx = doek.getContext("2d");
  var rustig = matchMedia("(prefers-reduced-motion: reduce)");
  var soorten = {
    trip: { naam: "Adventures", enkel: "Adventure", teken: "otter" },
    lodge: { naam: "Lodges", enkel: "Lodge", teken: "hut" },
    appartement: { naam: "Appartementen", enkel: "Appartement", teken: "huis" }
  };

  // Eenheden: 0,0001 graad vanaf 59 graden west en 7 graden noord.
  function punt(p) { return [(p[1] + 59) * 1e4, (7 - p[0]) * 1e4]; }
  function zoek(rij, id) { return rij.filter(function (x) { return x.id === id; })[0]; }
  var plekken = TWA.kaart.map(function (k) {
    var bron = k.trip ? zoek(TWA.tours, k.trip) : zoek(TWA.lodges, k.verblijf);
    if (!bron) return null;
    var p = punt(k.plek);
    return { k: k, bron: bron, id: bron.id, x: p[0], y: p[1], soort: k.trip ? "trip" : bron.soort === "Appartement" ? "appartement" : "lodge", route: L.routes[bron.id] };
  }).filter(Boolean);
  var namen = TWA.kaartnamen.map(function (n) { var p = punt(n.plek); return { naam: n.naam, soort: n.soort, vanaf: n.vanaf, x: p[0], y: p[1] }; });

  var pad = {};
  ["buur", "land", "rand", "betwist", "water", "rivier", "weg"].forEach(function (n) { pad[n] = new Path2D(L[n]); });

  /* ---------- Beeld ---------- */
  var b = 0, h = 0, cx = 0, cy = 0, z = 1, gekozen = null, laatste = null, uit = {}, bezig = 0, plan = 0;
  var HEEL = [9100, 9600, 50400, 51800], WEST = [9800, 9300, 28200, 27400], MAX = .55;
  function passend(r, marge) { return Math.min((b - marge * 2) / (r[2] - r[0]), (h - marge * 2) / (r[3] - r[1])); }
  function min() { return passend(HEEL, 0) * .9; }
  function klem(t, a, c) { return Math.max(a, Math.min(c, t)); }
  function begrens() { z = klem(z, min(), MAX); cx = klem(cx, HEEL[0], HEEL[2]); cy = klem(cy, HEEL[1] - 4000, HEEL[3]); }
  function trap() { return z > .11 ? 2 : z > .0165 ? 1 : 0; }

  // Schuif tekens die over elkaar vallen uit elkaar; een lijntje wijst naar de echte plek.
  var vorige = 0;
  function spreid() {
    var sleutel = z.toFixed(6) + JSON.stringify(uit);
    if (sleutel === vorige) return;
    vorige = sleutel;
    var zicht = plekken.filter(function (p) { return !uit[p.soort]; }), D = 50;
    zicht.forEach(function (p, i) { p.dx = Math.cos(i * 2.4) * .5; p.dy = Math.sin(i * 2.4) * .5; });
    for (var n = 0; n < 160; n++) {
      zicht.forEach(function (p) { p.dx *= .97; p.dy *= .97; });
      for (var i = 0; i < zicht.length; i++) for (var j = i + 1; j < zicht.length; j++) {
        var p = zicht[i], q = zicht[j], x = (q.x - p.x) * z + q.dx - p.dx, y = (q.y - p.y) * z + q.dy - p.dy, a = Math.hypot(x, y) || .01;
        if (a < D) { var d = (D - a) / 2 / a; p.dx -= x * d; p.dy -= y * d; q.dx += x * d; q.dy += y * d; }
      }
    }
  }

  function teken() {
    plan = 0;
    begrens();
    var dpr = Math.min(devicePixelRatio || 1, 2);
    if (doek.width !== Math.round(b * dpr) || doek.height !== Math.round(h * dpr)) { doek.width = Math.round(b * dpr); doek.height = Math.round(h * dpr); }
    function scherm(x, y) { return [(x - cx) * z + b / 2, (y - cy) * z + h / 2]; }
    function op(p, dx, dy) { return scherm(p.x, p.y).map(function (n, i) { return n + (i ? dy : dx); }); }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#a9cbd3";
    ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.setTransform(z * dpr, 0, 0, z * dpr, (b / 2 - cx * z) * dpr, (h / 2 - cy * z) * dpr);
    ctx.lineJoin = ctx.lineCap = "round";
    function vul(n, kleur) { ctx.fillStyle = kleur; ctx.fill(pad[n], "evenodd"); }
    function lijn(p, kleur, dik, streep) { ctx.strokeStyle = kleur; ctx.lineWidth = dik / z; ctx.setLineDash((streep || []).map(function (s) { return s / z; })); ctx.stroke(p); ctx.setLineDash([]); }
    vul("buur", "#dcdccb");
    lijn(pad.buur, "#b9baa4", 1);
    vul("land", "#bdd2a6");
    vul("betwist", "#cdd6b6");
    lijn(pad.betwist, "#6f7f68", 1, [4, 4]);
    lijn(pad.rand, "#5f7a58", 1.3);
    vul("water", "#7fb2c1");
    lijn(pad.rivier, "#7fb2c1", trap() ? 1.8 : 1);
    lijn(pad.weg, "#fff8e6", trap() ? 3 : 1.6);
    lijn(pad.weg, "#b9a06c", trap() ? 1.3 : .7);
    if (gekozen && gekozen.route) {
      gekozen.pad = gekozen.pad || new Path2D(gekozen.route);
      lijn(gekozen.pad, "#ffffff", 7);
      lijn(gekozen.pad, "#b40a2d", 3.5, [1, 7]);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    spreid();
    var bezet = [[b - 66, 0, b, 128]]; // de zoomknoppen
    function vrij(r) { return bezet.every(function (q) { return r[2] < q[0] || r[0] > q[2] || r[3] < q[1] || r[1] > q[3]; }); }
    var zicht = plekken.filter(function (p) { return !uit[p.soort]; });
    zicht.forEach(function (p) {
      var s = scherm(p.x, p.y), t = op(p, p.dx, p.dy);
      p.sx = t[0]; p.sy = t[1];
      bezet.push([t[0] - 23, t[1] - 23, t[0] + 23, t[1] + 23]);
      if (Math.hypot(p.dx, p.dy) > 6) {
        ctx.strokeStyle = "#18211b"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(t[0], t[1]); ctx.stroke();
      }
      ctx.fillStyle = "#18211b"; ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s[0], s[1], 1.7, 0, 7); ctx.fill();
    });

    // Namen: alleen als er plek is.
    function tekst(t, x, y, stijl, kleur, uitlijn) {
      ctx.font = stijl; ctx.textAlign = uitlijn || "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 3.5; ctx.strokeStyle = "rgb(255 255 255 / .85)"; ctx.strokeText(t, x, y);
      ctx.fillStyle = kleur; ctx.fillText(t, x, y);
    }
    zicht.forEach(function (p) {
      if (!trap() && p !== gekozen && b < 700) return;
      ctx.font = "700 14px 'Source Sans 3', sans-serif";
      var w = ctx.measureText(p.bron.naam).width;
      [[p.sx + 27, p.sy], [p.sx - 27 - w, p.sy], [p.sx - w / 2, p.sy + 32], [p.sx - w / 2, p.sy - 32]].some(function (q) {
        var r = [q[0] - 2, q[1] - 9, q[0] + w + 2, q[1] + 9];
        if (!vrij(r) || r[0] < 0 || r[2] > b) return false;
        bezet.push(r);
        tekst(p.bron.naam, q[0], q[1], ctx.font, "#18211b", "left");
        return true;
      });
    });
    namen.forEach(function (n) {
      if (n.vanaf > trap()) return;
      var s = scherm(n.x, n.y), stad = n.soort === "stad";
      if (s[0] < -60 || s[0] > b + 60 || s[1] < -20 || s[1] > h + 20) return;
      ctx.font = { stad: "600 13px 'Source Sans 3', sans-serif", rivier: "italic 600 13px 'Source Sans 3', sans-serif", zee: "italic 600 15px 'Source Sans 3', sans-serif", land: "700 14px Bitter, serif" }[n.soort];
      var w = ctx.measureText(n.naam).width;
      (stad ? [[s[0] + 8 + w / 2, s[1]], [s[0] - 8 - w / 2, s[1]], [s[0], s[1] + 15], [s[0], s[1] - 15]] : [[n.soort !== "zee" ? s[0] : klem(s[0], w / 2 + 8, b - w / 2 - 8), s[1]]]).some(function (q) {
        var r = [q[0] - w / 2 - 2, q[1] - 8, q[0] + w / 2 + 2, q[1] + 8];
        if (!vrij(r) || r[0] < 0 || r[2] > b) return false;
        bezet.push(r);
        if (stad) { ctx.fillStyle = "#4b564e"; ctx.fillRect(s[0] - 3, s[1] - 3, 6, 6); }
        tekst(n.naam, q[0], q[1], ctx.font, n.soort === "rivier" || n.soort === "zee" ? "#1f5564" : n.soort === "land" ? "#4b564e" : "#333d36");
        return true;
      });
    });

    // Schaal: een graad is ongeveer 111 kilometer.
    var km = [1, 2, 5, 10, 20, 50, 100, 200].filter(function (k) { return k / 111 * 1e4 * z > 45; })[0] || 200, lang = km / 111 * 1e4 * z;
    var sx = b - 14, sy = h - 14;
    ctx.fillStyle = "rgb(255 255 255 / .75)"; ctx.fillRect(sx - lang - 8, sy - 24, lang + 16, 32);
    ctx.strokeStyle = "#18211b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy - 5); ctx.lineTo(sx, sy); ctx.lineTo(sx - lang, sy); ctx.lineTo(sx - lang, sy - 5); ctx.stroke();
    tekst(km + " km", sx - lang / 2, sy - 13, "600 13px 'Source Sans 3', sans-serif", "#18211b");

    plekken.forEach(function (p) {
      p.knop.hidden = !!uit[p.soort];
      p.knop.style.transform = "translate(" + (p.sx - 22) + "px," + (p.sy - 22) + "px)";
      // Tekens buiten beeld zijn niet te bereiken met de tabtoets; de lijst eronder wel.
      p.knop.style.visibility = p.sx < -22 || p.sy < -22 || p.sx > b + 22 || p.sy > h + 22 ? "hidden" : "";
    });
    inzoom.disabled = z >= MAX * .999;
    uitzoom.disabled = z <= min() * 1.001;
  }
  function ververs() { if (!plan) plan = requestAnimationFrame(teken); }

  function vlieg(x, y, naar) {
    cancelAnimationFrame(bezig);
    naar = klem(naar, min(), MAX);
    if (rustig.matches) { cx = x; cy = y; z = naar; ververs(); return; }
    var t0 = performance.now(), a = [cx, cy, z];
    (function stap(t) {
      var f = klem((t - t0) / 650, 0, 1), e = 1 - Math.pow(1 - f, 3), nz = a[2] * Math.pow(naar / a[2], e);
      // Het midden schuift mee met de schaal, zodat de beweging recht blijft.
      var deel = Math.abs(naar / a[2] - 1) < .01 ? e : (1 / nz - 1 / a[2]) / (1 / naar - 1 / a[2]);
      z = nz; cx = a[0] + (x - a[0]) * deel; cy = a[1] + (y - a[1]) * deel;
      ververs();
      if (f < 1) bezig = requestAnimationFrame(stap);
    })(t0);
  }
  function toon(r, marge, onder) {
    var nz = Math.min((b - marge * 2) / Math.max(r[2] - r[0], 1), (h - marge * 2 - (onder || 0)) / Math.max(r[3] - r[1], 1));
    nz = klem(nz, min(), .06);
    vlieg((r[0] + r[2]) / 2, (r[1] + r[3]) / 2 + (onder || 0) / 2 / nz, nz);
  }
  function rondom(p) {
    var r = [p.x, p.y, p.x, p.y], x = 0, y = 0;
    if (p.route) (p.route.match(/-?\d+/g) || []).map(Number).forEach(function (n, i, rij) {
      if (i % 2) return;
      x += n; y += rij[i + 1];
      r = [Math.min(r[0], x), Math.min(r[1], y), Math.max(r[2], x), Math.max(r[3], y)];
    });
    return r;
  }
  // Zoom met de knoppen rond de laatst gekozen plek, of anders rond het midden.
  function knopzoom(f) {
    var nz = klem(z * f, min(), MAX), p = laatste, x = cx, y = cy;
    if (p && p.sx > 0 && p.sy > 0 && p.sx < b && p.sy < h) { x = p.x; y = p.y; }
    vlieg(x + (cx - x) * z / nz, y + (cy - y) * z / nz, nz);
  }
  function zoomOp(factor, px, py) {
    cancelAnimationFrame(bezig);
    var nz = klem(z * factor, min(), MAX);
    cx += (px - b / 2) * (1 / z - 1 / nz); cy += (py - h / 2) * (1 / z - 1 / nz);
    z = nz; ververs();
  }

  /* ---------- Plekken, lijst en kaartje ---------- */
  function icoon(t) { return '<img src="./assets/img/kaart/' + v(t) + '.svg" width="48" height="48" alt="">'; }
  plekken.forEach(function (p) {
    p.knop = document.createElement("button");
    p.knop.type = "button";
    p.knop.className = "plek plek-" + p.soort;
    p.knop.setAttribute("aria-label", soorten[p.soort].enkel + ": " + p.bron.naam);
    p.knop.innerHTML = icoon(p.k.teken);
    p.knop.addEventListener("click", function () { kies(p); });
    laag.appendChild(p.knop);
  });

  function sluit() {
    var terug = gekozen && kaartje.contains(document.activeElement) ? gekozen.knop : null;
    gekozen = null; kaartje.hidden = true; markeer(); ververs();
    if (terug) terug.focus({ preventScroll: true });
  }
  function markeer() {
    plekken.forEach(function (p) {
      p.knop.classList.toggle("gekozen", p === gekozen);
      p.regel.setAttribute("aria-pressed", p === gekozen);
    });
  }
  function kies(p, vanLijst) {
    if (uit[p.soort]) { uit[p.soort] = false; filters(); }
    gekozen = laatste = p;
    var t = p.bron, trip = p.soort === "trip";
    var map = trip ? "adventures" : "lodges";
    kaartje.innerHTML = '<button class="kaartje-dicht" type="button" aria-label="Sluiten">×</button>' +
      (t.foto ? '<img class="kaartje-foto" src="./assets/img/' + map + "/" + v(t.foto) + '" width="1200" height="900" alt="">' : '<span class="kaartje-foto kaartje-teken plek-' + p.soort + '">' + icoon(p.k.teken) + "</span>") +
      '<div><p class="kaartje-soort">' + v(trip ? soorten.trip.enkel + ", " + t.duur.charAt(0).toLowerCase() + t.duur.slice(1) : t.soort + ", alleen overnachting") + "</p>" +
      "<h2>" + v(t.naam) + "</h2><p>" + v(p.k.ligging) + "</p>" +
      (p.route ? '<p class="kaartje-route">Vaarroute vanaf Wageningen</p>' : "") +
      '<a class="knop" href="' + (trip ? "adventures.html#" : "lodges.html#") + v(t.id) + '">' + (trip ? "Bekijk deze trip" : "Bekijk dit verblijf") + "</a>" +
      (p.k.ongeveer ? '<p class="hulp">De plek op de kaart is bij benadering.</p>' : "") + "</div>";
    kaartje.hidden = false;
    kaartje.querySelector("button").addEventListener("click", sluit);
    markeer();
    // Zorg dat de hele kaart in beeld is, ook als je maar een stukje zag.
    var r = vak.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 70) vak.scrollIntoView({ behavior: rustig.matches ? "instant" : "smooth", block: "center" });
    var smal = b < 700, onder = smal ? kaartje.offsetHeight + 12 : 0;
    toon(p.route ? rondom(p) : [p.x - 1500, p.y - 1500, p.x + 1500, p.y + 1500], p.route ? 55 : 20, onder);
    if (vanLijst) kaartje.focus({ preventScroll: true });
  }

  var knoppen = document.getElementById("kaartfilter");
  Object.keys(soorten).forEach(function (s) {
    var k = document.createElement("button");
    k.type = "button"; k.dataset.soort = s; k.innerHTML = '<span class="plek plek-' + s + '">' + icoon(soorten[s].teken) + "</span>" + soorten[s].naam;
    k.addEventListener("click", function () {
      uit[s] = !uit[s];
      if (gekozen && uit[gekozen.soort]) sluit();
      filters(); ververs();
    });
    knoppen.appendChild(k);

    var deel = document.createElement("section");
    deel.innerHTML = "<h2>" + soorten[s].naam + "</h2>" + (s === "trip" ? "" : '<p class="gedempt">Alleen overnachting</p>') + "<ul></ul>";
    plekken.filter(function (p) { return p.soort === s; }).forEach(function (p) {
      var li = document.createElement("li");
      li.innerHTML = '<button type="button"><span class="plek plek-' + s + '">' + icoon(p.k.teken) + "</span><span><strong>" + v(p.bron.naam) + "</strong><small>" + v(s === "trip" ? p.bron.duur : p.bron.plaats) + "</small></span></button>";
      p.regel = li.firstChild;
      p.regel.addEventListener("click", function () { kies(p, true); });
      deel.lastChild.appendChild(li);
    });
    lijst.appendChild(deel);
  });
  function filters() { knoppen.querySelectorAll("button").forEach(function (k) { k.setAttribute("aria-pressed", !uit[k.dataset.soort]); }); }
  filters(); markeer();

  /* ---------- Bediening ---------- */
  var inzoom = document.getElementById("inzoomen"), uitzoom = document.getElementById("uitzoomen");
  inzoom.addEventListener("click", function () { knopzoom(1.8); });
  uitzoom.addEventListener("click", function () { knopzoom(1 / 1.8); });
  document.getElementById("heel-suriname").addEventListener("click", function () { if (gekozen) sluit(); laatste = null; toon(HEEL, 45); });
  document.getElementById("west-suriname").addEventListener("click", function () { if (gekozen) sluit(); laatste = null; toon(WEST, 30); });

  var vingers = {}, actief = false;
  function lijstVingers() { return Object.keys(vingers).map(function (i) { return vingers[i]; }); }
  laag.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button) return;
    actief = true;
    cancelAnimationFrame(bezig);
    vingers[e.pointerId] = { x: e.clientX, y: e.clientY };
  });
  addEventListener("pointermove", function (e) {
    var oud = vingers[e.pointerId];
    if (!oud) return;
    var alle = lijstVingers();
    if (alle.length === 1) {
      cx -= (e.clientX - oud.x) / z; cy -= (e.clientY - oud.y) / z;
    } else {
      var ander = alle.filter(function (q) { return q !== oud; })[0], vakje = vak.getBoundingClientRect();
      var was = Math.hypot(oud.x - ander.x, oud.y - ander.y) || 1, is = Math.hypot(e.clientX - ander.x, e.clientY - ander.y) || 1;
      cx -= (e.clientX - oud.x) / 2 / z; cy -= (e.clientY - oud.y) / 2 / z;
      zoomOp(is / was, (e.clientX + ander.x) / 2 - vakje.left, (e.clientY + ander.y) / 2 - vakje.top);
    }
    oud.x = e.clientX; oud.y = e.clientY;
    ververs();
  });
  ["pointerup", "pointercancel"].forEach(function (n) { addEventListener(n, function (e) { delete vingers[e.pointerId]; }); });
  // Met het muiswiel zoom je pas nadat je op de kaart hebt geklikt, zodat de pagina gewoon scrolt.
  vak.addEventListener("mouseleave", function () { actief = false; });
  vak.addEventListener("wheel", function (e) {
    if (!actief && !e.ctrlKey) return;
    e.preventDefault();
    var r = vak.getBoundingClientRect();
    zoomOp(Math.exp(-klem(e.deltaY, -120, 120) * .0025), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  laag.addEventListener("dblclick", function (e) {
    if (e.target.closest("button")) return;
    var r = vak.getBoundingClientRect();
    zoomOp(1.8, e.clientX - r.left, e.clientY - r.top);
  });
  laag.addEventListener("keydown", function (e) {
    var s = 60 / z, k = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key];
    if (k) { cx += k[0]; cy += k[1]; ververs(); e.preventDefault(); }
    else if (e.key === "+" || e.key === "=") knopzoom(1.8);
    else if (e.key === "-") knopzoom(1 / 1.8);
  });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && gekozen) sluit(); });

  function maat() {
    var eerst = !b;
    b = vak.clientWidth; h = vak.clientHeight;
    if (eerst) { z = klem(passend(WEST, 30), min(), MAX); cx = (WEST[0] + WEST[2]) / 2; cy = (WEST[1] + WEST[3]) / 2; }
    ververs();
  }
  new ResizeObserver(maat).observe(vak);
  maat();
  if (document.fonts) document.fonts.ready.then(ververs);
  function vanAnker() {
    var id = decodeURIComponent(location.hash.slice(1)), p = plekken.filter(function (q) { return q.id === id; })[0];
    if (p) kies(p, true);
  }
  addEventListener("hashchange", vanAnker);
  vanAnker();
})();
