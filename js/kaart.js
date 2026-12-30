/* De kaart van Suriname. Tekent de lijnen uit data/kaart-lijnen.js en de plekken uit data/kaart.js.
   Er wordt niets van een ander bedrijf geladen: de kaart staat helemaal op deze website. */
(function () {
  "use strict";
  var v = TWA.veilig, T = TWA.t, L = TWA.kaartlijnen;
  var vak = document.getElementById("kaart"), doek = vak.querySelector("canvas"), laag = vak.querySelector(".kaart-plekken");
  var kaartje = document.getElementById("kaartje"), lijst = document.getElementById("kaartlijst");
  var ctx = doek.getContext("2d");
  var rustig = matchMedia("(prefers-reduced-motion: reduce)");
  var soorten = {
    trip: { naam: T("Adventures"), enkel: T("Adventure"), teken: "otter" },
    lodge: { naam: T("Lodges"), enkel: T("Lodge"), teken: "hut" },
    appartement: { naam: T("Appartementen"), enkel: T("Appartement"), teken: "huis" },
    info: { naam: T("Informatie"), enkel: T("Informatiecentrum"), teken: "info" }
  };

  // Eenheden: 0,0001 graad vanaf 59 graden west en 7 graden noord.
  function punt(p) { return [(p[1] + 59) * 1e4, (7 - p[0]) * 1e4]; }
  function zoek(rij, id) { return rij.filter(function (x) { return x.id === id; })[0]; }
  var plekken = TWA.kaart.map(function (k) {
    var bron = k.info ? { id: k.info, naam: k.naam, plaats: k.plaats } : k.trip ? zoek(TWA.tours, k.trip) : zoek(TWA.lodges, k.verblijf);
    if (!bron) return null;
    var p = punt(k.plek);
    return { k: k, bron: bron, id: bron.id, x: p[0], y: p[1], soort: k.info ? "info" : k.trip ? "trip" : bron.soort === "Appartement" ? "appartement" : "lodge", route: L.routes[bron.id] };
  }).filter(Boolean);
  var namen = TWA.kaartnamen.map(function (n) { return { naam: n.naam, soort: n.soort, vanaf: n.vanaf, plekken: [n.plek].concat(n.anders || []).map(punt) }; });

  var pad = {};
  ["buur", "land", "rand", "betwist", "water", "rivier", "weg"].forEach(function (n) { pad[n] = new Path2D(L[n]); });

  /* ---------- Beeld ---------- */
  var b = 0, h = 0, cx = 0, cy = 0, z = 1, gekozen = null, laatste = null, uit = {}, bezig = 0, plan = 0;
  var HEEL = [9100, 9600, 50400, 51800], WEST = [9800, 9300, 28200, 27400], BREED = [9800, 9300, 41500, 27400], MAX = .55;
  function passend(r, marge) { return Math.min((b - marge * 2) / (r[2] - r[0]), (h - marge * 2) / (r[3] - r[1])); }
  function min() { return passend(HEEL, 0) * .9; }
  function klem(t, a, c) { return Math.max(a, Math.min(c, t)); }
  function begrens() { z = klem(z, min(), MAX); cx = klem(cx, HEEL[0], HEEL[2]); cy = klem(cy, HEEL[1] - 4000, HEEL[3]); }
  // Is er een route gekozen, dan is alleen die te zien. Zo kun je de stippellijn goed volgen.
  function telt(p) { return !uit[p.soort] && (!gekozen || !gekozen.route || p === gekozen); }
  function trap() { return z > .11 ? 2 : z > .0165 ? 1 : 0; }

  // Schuif tekens die over elkaar vallen uit elkaar; een lijntje wijst naar de echte plek.
  var vorige = 0;
  function spreid() {
    var sleutel = z.toFixed(6) + JSON.stringify(uit) + (gekozen && gekozen.route ? gekozen.id : "");
    if (sleutel === vorige) return;
    vorige = sleutel;
    var zicht = plekken.filter(telt), D = 50;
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
    var zee = ctx.createLinearGradient(0, 0, 0, doek.height);
    zee.addColorStop(0, "#6fa9b8"); zee.addColorStop(1, "#a5ced6");
    ctx.fillStyle = zee;
    ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.setTransform(z * dpr, 0, 0, z * dpr, (b / 2 - cx * z) * dpr, (h / 2 - cy * z) * dpr);
    ctx.lineJoin = ctx.lineCap = "round";
    function vul(n, kleur) { ctx.fillStyle = kleur; ctx.fill(pad[n], "evenodd"); }
    function lijn(p, kleur, dik, streep) { ctx.strokeStyle = kleur; ctx.lineWidth = dik / z; ctx.setLineDash((streep || []).map(function (s) { return s / z; })); ctx.stroke(p); ctx.setLineDash([]); }
    // Ondiep water langs de kust
    [[26, .16], [15, .22], [6, .4]].forEach(function (r) { var k = "rgb(214 238 238 / " + r[1] + ")"; lijn(pad.buur, k, r[0]); lijn(pad.rand, k, r[0]); });
    vul("buur", "#e3dfcd");
    lijn(pad.buur, "#b5b09a", 1);
    // Aan de kust licht, naar het zuiden toe steeds dichter bos
    var groen = ctx.createLinearGradient(0, 10000, 0, 45000);
    groen.addColorStop(0, "#cfe0a9"); groen.addColorStop(.18, "#a9cc8c"); groen.addColorStop(.5, "#86b272"); groen.addColorStop(1, "#6d9d62");
    vul("land", groen);
    vul("betwist", "rgb(167 193 141 / .75)");
    bomen();
    lijn(pad.betwist, "#6f7f68", 1, [4, 4]);
    lijn(pad.rand, "rgb(255 255 255 / .55)", 4.5);
    lijn(pad.rand, "#35593a", 1.8);
    vul("water", "#4f97ad");
    lijn(pad.rivier, "#4f97ad", trap() ? 2.2 : 1.1);
    lijn(pad.weg, "#fff8e6", trap() ? 3 : 1.6);
    lijn(pad.weg, "#a8743a", trap() ? 1.4 : .8);
    plekken.forEach(function (p) {
      if (!p.route || !telt(p)) return;
      p.pad = p.pad || new Path2D(p.route.map(function (d) { return d[1]; }).join(""));
      if (p === gekozen) { var d = b < 700 ? .84 : 1; lijn(p.pad, "#ffffff", 10 * d); lijn(p.pad, "#b40a2d", 5.5 * d, [.1, 9.5 * d]); }
      else { lijn(p.pad, "rgb(255 255 255 / .6)", 4); lijn(p.pad, "#b40a2d", 2.6, [.1, 5.5]); }
    });

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    spreid();
    var bezet = [[b - 66, 0, b, 128]]; // de zoomknoppen
    if (!kaartje.hidden) bezet.push([kaartje.offsetLeft, kaartje.offsetTop, kaartje.offsetLeft + kaartje.offsetWidth, kaartje.offsetTop + kaartje.offsetHeight]);
    function vrij(r) { return bezet.every(function (q) { return r[2] < q[0] || r[0] > q[2] || r[3] < q[1] || r[1] > q[3]; }); }
    var zicht = plekken.filter(telt), start = gekozen && gekozen.route ? langs(gekozen)[0] : null, gehad = {};
    if (start) gehad[gekozen.bron.vertrek] = true;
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
      ctx.font = "700 14px 'Source Sans 3', sans-serif";
      var naam = p.k.label || p.bron.naam, w = ctx.measureText(naam).width, extra = p === gekozen ? 6 : 0;
      [[p.sx + 27 + extra, p.sy], [p.sx - 27 - extra - w, p.sy], [p.sx - w / 2, p.sy + 32 + extra], [p.sx - w / 2, p.sy - 32 - extra]].some(function (q) {
        var r = [q[0] - 2, q[1] - 9, q[0] + w + 2, q[1] + 9];
        if (!vrij(r) || r[0] < 0 || r[2] > b) return false;
        bezet.push(r);
        gehad[naam] = true;
        tekst(naam, q[0], q[1], ctx.font, "#18211b", "left");
        return true;
      });
    });
    if (start && gekozen.k.overstap) {
      var os = punt(gekozen.k.overstap.plek), op1 = scherm(os[0], os[1]), zin = gekozen.k.overstap.tekst;
      gehad[zin.split(":")[0]] = true;
      ctx.fillStyle = "#b40a2d"; ctx.beginPath(); ctx.arc(op1[0], op1[1], 9, 0, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(op1[0], op1[1], 5.5, 0, 7); ctx.fill();
      ctx.font = "700 14px 'Source Sans 3', sans-serif";
      // Past de zin niet naast de stip, dan komt hij over twee regels.
      var regels = op1[0] + 16 + ctx.measureText(zin).width < b - 6 ? [zin] : zin.split(": ").map(function (r, i) { return i ? r : r + ":"; });
      var breed = Math.max.apply(null, regels.map(function (r) { return ctx.measureText(r).width; }));
      regels.forEach(function (r, i) { tekst(r, op1[0] + 16, op1[1] + (i - (regels.length - 1) / 2) * 17, ctx.font, "#18211b", "left"); });
      bezet.push([op1[0] - 10, op1[1] - 18, op1[0] + 18 + breed, op1[1] + 18]);
    }
    if (start) {
      var st = scherm(start[0], start[1]), woord = T("Start:") + " " + gekozen.bron.vertrek;
      ctx.font = "700 15px 'Source Sans 3', sans-serif";
      var sw = ctx.measureText(woord).width + 20, opties = [[st[0] - sw / 2, st[1] - 46], [st[0] + 16, st[1] - 14], [st[0] - 16 - sw, st[1] - 14], [st[0] - sw / 2, st[1] + 20], [st[0] + 34, st[1] - 14], [st[0] - 34 - sw, st[1] - 14], [st[0] - sw / 2, st[1] - 64], [st[0] - sw / 2, st[1] + 34]].map(function (q) { return [klem(q[0], 6, b - sw - 6), q[1]]; });
      var gek = opties.filter(function (q) { return q[1] > 4 && vrij([q[0], q[1], q[0] + sw, q[1] + 28]); })[0] || opties[0];
      bezet.push([gek[0], gek[1], gek[0] + sw, gek[1] + 28]);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(st[0], st[1], 11, 0, 7); ctx.fill();
      ctx.fillStyle = "#b40a2d"; ctx.beginPath(); ctx.arc(st[0], st[1], 8, 0, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(st[0], st[1], 3, 0, 7); ctx.fill();
      ctx.fillStyle = "#b40a2d"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(gek[0], gek[1], sw, 28, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(woord, gek[0] + sw / 2, gek[1] + 15);
    }
    namen.forEach(function (n) {
      if (n.vanaf > trap() || n.soort === "stad" && gehad[n.naam]) return;
      var stad = n.soort === "stad", alle = n.plekken.map(function (q) { return scherm(q[0], q[1]); }), s = alle[0];
      if (stad && (s[0] < 0 || s[0] > b || s[1] < 0 || s[1] > h)) return;
      ctx.font = { stad: "600 13px 'Source Sans 3', sans-serif", rivier: "italic 600 13px 'Source Sans 3', sans-serif", zee: "italic 600 15px 'Source Sans 3', sans-serif", land: "700 " + (b < 700 ? 15 : 18) + "px Bitter, serif" }[n.soort];
      var w = ctx.measureText(n.naam).width;
      (stad ? [[s[0] + 8 + w / 2, s[1]], [s[0] - 8 - w / 2, s[1]], [s[0], s[1] + 15], [s[0], s[1] - 15]] : alle).some(function (q) {
        var r = [q[0] - w / 2 - 2, q[1] - 8, q[0] + w / 2 + 2, q[1] + 8];
        if (!vrij(r) || r[0] < 0 || r[2] > b || r[1] < 0 || r[3] > h) return false;
        bezet.push(r);
        if (stad) { ctx.fillStyle = "#4b564e"; ctx.fillRect(s[0] - 3, s[1] - 3, 6, 6); }
        tekst(n.naam, q[0], q[1], ctx.font, n.soort === "rivier" || n.soort === "zee" ? "#0f4757" : n.soort === "land" ? n.naam === "SURINAME" ? "#1f4a28" : "#6a5f45" : "#333d36");
        return true;
      });
    });

    // Schaal: een graad is ongeveer 111 kilometer.
    var km = [1, 2, 5, 10, 20, 50, 100, 200].filter(function (k) { return k / 111 * 1e4 * z > 45; })[0] || 200, lang = km / 111 * 1e4 * z;
    var sx = b - 14, sy = h - 14;
    if (boot) {
      var bs = scherm(boot.x, boot.y);
      ctx.save(); ctx.translate(bs[0], bs[1]); ctx.scale(boot.spiegel ? -1 : 1, 1);
      ctx.lineJoin = "round"; ctx.lineWidth = 2.5; ctx.strokeStyle = "#fff"; ctx.fillStyle = "#b40a2d";
      ctx.beginPath();
      if (boot.hoe === "weg") {
        ctx.moveTo(-14, 3); ctx.lineTo(-14, -4); ctx.lineTo(-9, -5); ctx.lineTo(-6, -11); ctx.lineTo(5, -11); ctx.lineTo(9, -5); ctx.lineTo(15, -3); ctx.lineTo(15, 3); ctx.closePath(); ctx.stroke(); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.fillRect(-4, -9, 4, 4); ctx.fillRect(1.5, -9, 4, 4);
        ctx.fillStyle = "#18211b"; ctx.beginPath(); ctx.arc(-8, 4, 3.6, 0, 7); ctx.arc(9, 4, 3.6, 0, 7); ctx.fill();
      } else {
      ctx.moveTo(-15, -4); ctx.lineTo(17, -7); ctx.quadraticCurveTo(11, 5, 6, 5); ctx.lineTo(-11, 5); ctx.closePath(); ctx.stroke(); ctx.fill();
      ctx.fillStyle = "#18211b"; ctx.beginPath(); ctx.arc(-5, -10, 3.2, 0, 7); ctx.arc(4, -11, 3.2, 0, 7); ctx.fill(); ctx.fillRect(-7.5, -8, 5, 5); ctx.fillRect(1.5, -9, 5, 5);
      }
      ctx.restore();
    }
    // Windroos: het noorden is boven.
    if (b > 700 || !gekozen) {
      ctx.save(); ctx.translate(32, h - 34);
      ctx.fillStyle = "rgb(255 255 255 / .85)"; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill();
      ctx.fillStyle = "#b40a2d"; ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(5, 4); ctx.lineTo(-5, 4); ctx.fill();
      ctx.fillStyle = "#18211b"; ctx.beginPath(); ctx.moveTo(0, 17); ctx.lineTo(5, 4); ctx.lineTo(-5, 4); ctx.fill();
      ctx.font = "700 11px 'Source Sans 3', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.fillText("N", 0, -12);
      ctx.restore();
    }
    if (b > 700 || !gekozen) {
      ctx.fillStyle = "rgb(255 255 255 / .75)"; ctx.fillRect(sx - lang - 8, sy - 24, lang + 16, 32);
      ctx.strokeStyle = "#18211b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, sy - 5); ctx.lineTo(sx, sy); ctx.lineTo(sx - lang, sy); ctx.lineTo(sx - lang, sy - 5); ctx.stroke();
      tekst(km + " km", sx - lang / 2, sy - 13, "600 13px 'Source Sans 3', sans-serif", "#18211b");
    }

    plekken.forEach(function (p) {
      p.knop.hidden = !telt(p);
      p.knop.style.transform = "translate(" + (p.sx - 22) + "px," + (p.sy - 22) + "px)";
      // Tekens buiten beeld zijn niet te bereiken met de tabtoets; de lijst eronder wel.
      p.knop.style.visibility = p.sx < -22 || p.sy < -22 || p.sx > b + 22 || p.sy > h + 22 ? "hidden" : "";
    });
    inzoom.disabled = z >= MAX * .999;
    uitzoom.disabled = z <= min() * 1.001;
  }
  // Kleine boompjes in het bos, alleen op Surinaams land en niet te dicht op elkaar.
  var bosje = {}, proef = document.createElement("canvas").getContext("2d");
  function bomen() {
    var stap = Math.pow(2, Math.round(Math.log2(62 / z))), r = 5 / z;
    ctx.fillStyle = "rgb(38 82 45 / .3)"; ctx.strokeStyle = "rgb(38 82 45 / .3)"; ctx.lineWidth = 1.2 / z;
    ctx.beginPath();
    for (var i = Math.floor((cx - b / 2 / z) / stap) - 1; i <= (cx + b / 2 / z) / stap + 1; i++) for (var j = Math.floor((cy - h / 2 / z) / stap) - 1; j <= (cy + h / 2 / z) / stap + 1; j++) {
      var s = stap + "," + i + "," + j, boom = bosje[s];
      if (boom === undefined) {
        var a = Math.abs(Math.sin(i * 127.1 + j * 311.7) * 43758.5) % 1, c = Math.abs(Math.sin(i * 269.5 + j * 183.3) * 43758.5) % 1;
        boom = [(i + a * .8) * stap, (j + c * .8) * stap, .75 + a * .5];
        // Aan de kust liggen rijstvelden en moeras: daar staan minder bomen.
        if (boom[1] < 11500 || !proef.isPointInPath(pad.land, boom[0], boom[1], "evenodd") || proef.isPointInPath(pad.water, boom[0], boom[1], "evenodd")) boom = null;
        bosje[s] = boom;
      }
      if (!boom) continue;
      var x = boom[0], y = boom[1], g = r * boom[2];
      ctx.moveTo(x + g, y - g); ctx.arc(x, y - g, g, 0, 7);
      ctx.moveTo(x + g * 1.5, y - g * .3); ctx.arc(x + g * .8, y - g * .3, g * .7, 0, 7);
      ctx.rect(x - g * .15, y, g * .3, g * .9);
    }
    ctx.fill();
  }

  // Een bootje vaart een keer langs de route. Gaat een stuk over de weg, dan rijdt daar een autootje.
  var vaart = 0, boot = null;
  function langs(p) {
    if (!p.punten) {
      var lang = 0, rij = [];
      p.route.forEach(function (deel) {
        var x = 0, y = 0;
        deel[1].match(/-?\d+/g).map(Number).forEach(function (n, i, alle) {
          if (i % 2) return;
          x += n; y += alle[i + 1];
          var vorig = rij[rij.length - 1];
          if (vorig) lang += Math.hypot(x - vorig[0], y - vorig[1]);
          rij.push([x, y, lang, deel[0]]);
        });
      });
      p.punten = rij;
    }
    return p.punten;
  }
  function vaar(p) {
    cancelAnimationFrame(vaart); boot = null;
    if (!p || !p.route || rustig.matches) return;
    var rij = langs(p), t0 = performance.now() + 700;
    (function stap(t) {
      if (gekozen !== p) { boot = null; return; }
      var doel = klem((t - t0) / 7000, 0, 1) * rij[rij.length - 1][2], i = 1;
      while (i < rij.length - 1 && rij[i][2] < doel) i++;
      var a = rij[i - 1], c = rij[i], f = (doel - a[2]) / (c[2] - a[2] || 1);
      boot = { x: a[0] + (c[0] - a[0]) * f, y: a[1] + (c[1] - a[1]) * f, spiegel: c[0] < a[0], hoe: c[3] };
      ververs();
      if (t < t0 + 7000) vaart = requestAnimationFrame(stap); else { boot = null; ververs(); }
    })(performance.now());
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
  function toon(r, marge, onder, dicht, links) {
    links = links || 0;
    var nz = Math.min((b - marge * 2 - links) / Math.max(r[2] - r[0], 1), (h - marge * 2 - (onder || 0)) / Math.max(r[3] - r[1], 1));
    nz = klem(nz, min(), dicht || .06);
    // Een beetje naar links, zodat niets onder de zoomknoppen valt.
    vlieg((r[0] + r[2]) / 2 + ((dicht ? 22 : 0) - links / 2) / nz, (r[1] + r[3]) / 2 + (onder || 0) / 2 / nz, nz);
  }
  function rondom(p) {
    return (p.route ? langs(p) : []).reduce(function (r, q) {
      return [Math.min(r[0], q[0]), Math.min(r[1], q[1]), Math.max(r[2], q[0]), Math.max(r[3], q[1])];
    }, [p.x, p.y, p.x, p.y]);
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
    gekozen = null; kaartje.hidden = true; boot = null; markeer(); ververs();
    if (terug) terug.focus({ preventScroll: true });
  }
  function markeer() {
    plekken.forEach(function (p) {
      p.knop.classList.toggle("gekozen", p === gekozen);
      p.regel.setAttribute("aria-pressed", p === gekozen);
      if (p.keuze) p.keuze.setAttribute("aria-pressed", p === gekozen);
    });
  }
  function kies(p, vanLijst) {
    if (uit[p.soort]) { uit[p.soort] = false; filters(); }
    gekozen = laatste = p;
    var t = p.bron, trip = p.soort === "trip", info = p.soort === "info";
    var map = trip ? "adventures" : "lodges";
    var dieren = trip ? TWA.dierenkaart.filter(function (d) { return d.plekken.indexOf(t.id) >= 0; }).slice(0, 6) : [];
    kaartje.classList.toggle("kaartje-kort", !!p.route);
    kaartje.innerHTML = '<button class="kaartje-dicht" type="button" aria-label="' + T("Sluiten") + '">×</button>' +
      (t.foto ? '<img class="kaartje-foto" src="./assets/img/' + map + "/" + v(t.foto) + '" width="1200" height="900" alt="">' : '<span class="kaartje-foto kaartje-teken plek-' + p.soort + '">' + icoon(p.k.teken) + "</span>") +
      '<div><p class="kaartje-soort">' + v(info ? soorten.info.enkel : trip ? soorten.trip.enkel + ", " + t.duur.charAt(0).toLowerCase() + t.duur.slice(1) : T(t.soort) + T(", alleen overnachting")) + "</p>" +
      "<h2>" + v(t.naam) + "</h2><p>" + v(p.k.route || p.k.ligging) + "</p>" +
      (p.route ? '<p class="kaartje-route">' + T("Volg de rode stippellijn vanaf {p}", { p: v(t.vertrek) }) + "</p>" : "") +
      (dieren.length ? '<a class="kaartje-dieren" href="' + TWA.pagina("dierenkaart.html") + '#' + v(t.id) + '"><span>' + T("Dieren die je hier vaak ziet") + '</span>' + dieren.map(function (d) { return '<img src="./assets/img/kaart/' + v(d.teken) + '.svg" width="48" height="48" alt="' + v(d.naam.replace(/\u00AD/g, "")) + '">'; }).join("") + "</a>" : "") +
      (info ? '<a class="knop" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=' + p.k.plek.join("%2C") + '">' + T("Open in Google Maps") + '</a>' : '<a class="knop" href="' + TWA.pagina(trip ? "adventures.html" : "lodges.html") + "#" + v(t.id) + '">' + (trip ? T("Bekijk dit adventure") : T("Bekijk dit verblijf")) + "</a>") +
      (p.k.ongeveer ? '<p class="hulp">' + T("De plek op de kaart is bij benadering.") + '</p>' : "") + "</div>";
    kaartje.hidden = false;
    kaartje.querySelector("button").addEventListener("click", sluit);
    markeer();
    // Zorg dat de hele kaart in beeld is, ook als je maar een stukje zag.
    var r = vak.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 70) vak.scrollIntoView({ behavior: rustig.matches ? "instant" : "smooth", block: "center" });
    var smal = b < 700, onder = smal ? kaartje.offsetHeight + 12 : 0;
    toon(p.route ? rondom(p) : [p.x - 1500, p.y - 1500, p.x + 1500, p.y + 1500], p.route ? 72 : 20, onder, p.route ? .3 : 0, smal ? 0 : kaartje.offsetWidth + 12);
    if (vanLijst) kaartje.focus({ preventScroll: true });
    vaar(p);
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
    deel.innerHTML = "<h2>" + soorten[s].naam + "</h2>" + (s === "trip" || s === "info" ? "" : '<p class="gedempt">' + T("Alleen overnachting") + '</p>') + "<ul></ul>";
    plekken.filter(function (p) { return p.soort === s; }).forEach(function (p) {
      var li = document.createElement("li");
      li.innerHTML = '<button type="button"><span class="plek plek-' + s + '">' + icoon(p.k.teken) + "</span><span><strong>" + v(p.bron.naam) + "</strong><small>" + v(s === "trip" ? p.bron.duur + T(", vanaf {p}", { p: p.bron.vertrek }) : p.bron.plaats) + "</small></span></button>";
      p.regel = li.firstChild;
      p.regel.addEventListener("click", function () { kies(p, true); });
      deel.lastChild.appendChild(li);
    });
    lijst.appendChild(deel);
  });
  function filters() { knoppen.querySelectorAll("button").forEach(function (k) { k.setAttribute("aria-pressed", !uit[k.dataset.soort]); }); }
  // Kies je route: de trips per startplaats
  var keuze = document.getElementById("routekeuze"), starts = [];
  plekken.forEach(function (p) { if (p.route && starts.indexOf(p.bron.vertrek) < 0) starts.push(p.bron.vertrek); });
  starts.forEach(function (plaats) {
    var groep = document.createElement("div");
    groep.setAttribute("role", "group"); groep.setAttribute("aria-label", T("Adventures vanaf {p}", { p: plaats }));
    groep.innerHTML = "<h2>" + T("Start in {p}", { p: v(plaats) }) + "</h2><div></div>";
    plekken.forEach(function (p) {
      if (!p.route || p.bron.vertrek !== plaats) return;
      p.keuze = document.createElement("button");
      p.keuze.type = "button"; p.keuze.innerHTML = '<span class="plek plek-trip">' + icoon(p.k.teken) + "</span>" + v(p.k.label);
      p.keuze.addEventListener("click", function () { kies(p, true); });
      groep.lastChild.appendChild(p.keuze);
    });
    keuze.appendChild(groep);
  });
  filters(); markeer();

  /* ---------- Bediening ---------- */
  var inzoom = document.getElementById("inzoomen"), uitzoom = document.getElementById("uitzoomen");
  inzoom.addEventListener("click", function () { knopzoom(1.8); });
  uitzoom.addEventListener("click", function () { knopzoom(1 / 1.8); });
  document.getElementById("heel-suriname").addEventListener("click", function () { if (gekozen) sluit(); laatste = null; toon(HEEL, 45); });
  document.getElementById("west-suriname").addEventListener("click", function () { if (gekozen) sluit(); laatste = null; toon(b > 700 ? BREED : WEST, 40); });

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
    if (eerst) { var w = b > 700 ? BREED : WEST; z = klem(passend(w, 40), min(), MAX); cx = (w[0] + w[2]) / 2; cy = (w[1] + w[3]) / 2; }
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
