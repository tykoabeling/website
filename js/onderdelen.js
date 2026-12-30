/* Kop, menu, voet en mobiele actiebalk: op elke pagina hetzelfde. */
(function () {
  "use strict";
  var site = TWA.site;
  var c = site.contact;

  // Maakt tekst uit de databestanden veilig voor gebruik in HTML.
  TWA.veilig = function (t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (x) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[x];
    });
  };
  var v = TWA.veilig;

  // TAAL: pagina's met lang="en" (naam-en.html) halen hun teksten uit data/engels.js.
  // Staat een zin daar niet in, dan blijft hij Nederlands.
  var engels = document.documentElement.lang === "en", boek = engels && TWA.engels || {};
  TWA.engelsAan = engels;
  TWA.t = function (tekst, waarden) {
    return (Object.prototype.hasOwnProperty.call(boek, tekst) ? boek[tekst] : tekst).replace(/\{(\w+)\}/g, function (x, n) { return waarden && n in waarden ? waarden[n] : x; });
  };
  // Zelfde pagina in de gekozen taal: "contact.html?tour=x" wordt "contact-en.html?tour=x".
  TWA.pagina = function (link) { return engels ? link.replace(/^([a-z-]+?)(-en)?\.html/, "$1-en.html") : link; };
  // Deze velden zijn namen voor de code en worden nooit vertaald.
  var nietVertalen = ["id", "deel", "map", "foto", "soort", "van", "uitvoering", "teken", "video", "latijn", "trip", "verblijf", "info", "leeft", "plekken", "inpaklijst", "link", "whatsapp", "email", "emailBoekingen", "telefoon"];
  function vertaal(x) {
    Object.keys(x).forEach(function (k) {
      if (typeof x[k] === "string") { if (nietVertalen.indexOf(k) < 0) x[k] = TWA.t(x[k]); }
      else if (x[k] && typeof x[k] === "object" && nietVertalen.indexOf(k) < 0) vertaal(x[k]);
    });
  }
  if (engels) [site.menu, site.voetmenu, TWA.tours, TWA.standaardInbegrepen, TWA.nietInbegrepen, TWA.lodges, TWA.verblijfRegels, TWA.wildlife, TWA.dierenkaart, TWA.kaart, TWA.kaartnamen, TWA.inpaklijsten].forEach(function (x) { if (x) vertaal(x); });
  [site.menu, site.voetmenu].forEach(function (rij) { rij.forEach(function (l) { l.link = TWA.pagina(l.link); }); });
  var t = TWA.t;
  // Prijs uit data/prijzen.js: een getal, of 0 als er nog geen (goed) bedrag staat.
  TWA.prijs = function (id) { return Number(String((TWA.prijzen || {})[id] || "").replace(",", ".")) || 0; };
  TWA.euro = function (n) { return (engels ? "€" : "€\u00A0") + n.toLocaleString(engels ? "en-US" : "nl-NL", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  var hier = location.pathname.split("/").pop() || "index.html";
  if (!/\.html$/.test(hier)) hier += ".html";

  // Alleen ingevulde contactgegevens worden getoond.
  TWA.contactlinks = function () {
    var l = [];
    if (c.whatsapp) l.push({ tekst: "WhatsApp", link: "https://wa.me/" + c.whatsapp.replace(/\D/g, ""), extern: true });
    if (c.telefoon) l.push({ tekst: t("Bellen"), pad: "Bellen", link: "tel:" + c.telefoon.replace(/[^+\d]/g, "") });
    if (c.email) l.push({ tekst: t("E-mail"), link: "mailto:" + c.email });
    if (c.instagram) l.push({ tekst: "Instagram", link: "https://www.instagram.com/" + encodeURIComponent(c.instagram.replace("@", "")) + "/", extern: true });
    return l;
  };
  function a(l) {
    return '<a href="' + v(l.link) + '"' + (l.extern ? ' target="_blank" rel="noopener noreferrer"' : "") +
      (l.link === hier ? ' aria-current="page"' : "") + ">" + (l.teken ? '<img class="menu-teken" src="./assets/img/kaart/' + v(l.teken) + '.svg" width="48" height="48" alt="">' : "") + v(l.tekst) + "</a>";
  }
  function lijst(items) { return "<ul>" + items.map(function (l) { return (l.breed ? '<li class="breed">' : "<li>") + a(l) + "</li>"; }).join("") + "</ul>"; }

  // Twee vlaggen: naar dezelfde pagina in de andere taal.
  function taalknop(taal, tekst) {
    var bestand = document.querySelector(".dwaal") ? "index.html" : hier.replace(/-en\.html$/, ".html");
    if (taal === "en") bestand = bestand.replace(/\.html$/, "-en.html");
    return '<a href="' + v(bestand + location.search + location.hash) + '" data-taal hreflang="' + taal + '" lang="' + taal + '" title="' + tekst + '"' + ((taal === "en") === engels ? ' aria-current="true"' : "") + '><img src="./assets/img/vlag-' + (taal === "en" ? "us" : "nl") + '.svg" width="30" height="20" alt="' + tekst + '"></a>';
  }

  var kop = document.querySelector("[data-kop]");
  kop.innerHTML = '<div class="kop-binnen">' +
    '<a class="kop-logo" href="' + TWA.pagina("index.html") + '"><img src="./assets/logo/logo-horizontaal.webp" width="900" height="306" alt="' + v(site.naam) + '' + t(", naar home") + '"></a>' +
    '<div class="taal" role="group" aria-label="Taal / Language">' + taalknop("nl", "Nederlands") + taalknop("en", "English") + "</div>" +
    '<button class="menuknop" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
    '<nav class="menu" id="menu" aria-label="' + t("Hoofdmenu") + '">' + lijst(site.menu) + "</nav></div>";

  // Neem de plek op de pagina mee, zoals adventures.html#stondansi.
  kop.querySelectorAll("[data-taal]").forEach(function (l) {
    l.addEventListener("click", function () { l.href = l.getAttribute("href").split("#")[0] + location.hash; });
  });

  var knop = kop.querySelector(".menuknop");
  var menu = kop.querySelector(".menu");
  function zet(open) {
    menu.classList.toggle("open", open);
    kop.classList.toggle("open", open);
    knop.setAttribute("aria-expanded", String(open));
    knop.textContent = open ? t("Sluiten") : "Menu";
    // Achter het open menu kun je niet scrollen of tabben.
    document.documentElement.classList.toggle("menu-dicht", open);
    document.querySelectorAll("main, .voet, .actiebalk").forEach(function (el) { el.inert = open; });
  }
  knop.addEventListener("click", function () { zet(!menu.classList.contains("open")); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { zet(false); knop.focus(); }
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) zet(false); });
  matchMedia("(min-width: 861px)").addEventListener("change", function (e) { if (e.matches) zet(false); });
  // Laad de tekeningen van het menu alvast, zodat ze er meteen staan.
  if (matchMedia("(max-width: 860px)").matches) window.addEventListener("load", function () {
    ["menu-aap", "menu-slang"].forEach(function (n) { new Image().src = "./assets/img/" + n + ".svg"; });
  });
  function vast() { kop.classList.toggle("vast", window.scrollY > 40); }
  window.addEventListener("scroll", vast, { passive: true });
  vast();

  var links = TWA.contactlinks();
  document.querySelector("[data-voet]").innerHTML = '<div class="binnen voet-binnen">' +
    '<img src="./assets/logo/logo-merch.webp" width="600" height="600" loading="lazy" decoding="async" alt="">' +
    "<div><strong>" + v(site.naam) + "</strong><small>" + v(site.label) + "</small>" + (site.motto ? '<small class="motto" lang="en">' + v(site.motto) + "</small>" : "") + "<small>© " + new Date().getFullYear() + " " + v(site.naam) + "</small><small>" + t("Alle foto’s en video’s zijn door ons zelf gemaakt.") + "</small></div>" +
    '<nav aria-label="' + t("Voetmenu") + '">' + lijst(site.menu.concat(site.voetmenu)) + (links.length ? lijst(links) : "") + "</nav></div>";

  var balk = document.createElement("nav");
  balk.className = "actiebalk";
  balk.setAttribute("aria-label", t("Snel contact"));
  var tekens = {
    "WhatsApp": "M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zM8.7 8c.4 4 3.3 6.900 7.300 7.300l.6-1.900-2.200-1.100-1 .9a6 6 0 0 1-2.600-2.600l.9-1L10.600 7.400z",
    "Bellen": "M6 3.500 9 3l1.700 4.200-2.100 1.700a12 12 0 0 0 6.500 6.500l1.700-2.100L21 15l-.5 3c-.2 1.500-1.300 2.500-2.800 2.400A15.500 15.500 0 0 1 3.600 6.300C3.500 4.800 4.500 3.700 6 3.500z",
    "Aanvraag": "M5 5h14v15H5zM5 9.500h14M9 3v4M15 3v4M8.500 14.500l2.300 2.200 4.500-4.400"
  };
  balk.innerHTML = "<div>" + links.slice(0, 2).concat({ tekst: t("Aanvraag"), pad: "Aanvraag", link: TWA.pagina(/^lodge/.test(hier) ? "lodge-aanvraag.html" : "contact.html") }).map(function (l) {
    return a(l).replace(">", '><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' + tekens[l.pad || l.tekst] + '"/></svg>');
  }).join("") + "</div>";
  document.body.appendChild(balk);

  // Hoogte van de kop en de actiebalk, zodat er nooit tekst achter blijft hangen.
  function meet() {
    var w = document.documentElement.style;
    w.setProperty("--kop-hoog", kop.offsetHeight + "px");
    // De bladerrand steekt boven de balk uit en telt dus mee.
    var rand = balk.offsetHeight ? parseFloat(getComputedStyle(balk, "::before").height) || 0 : 0;
    w.setProperty("--balk-hoog", balk.offsetHeight + rand + "px");
  }
  new ResizeObserver(meet).observe(kop);
  new ResizeObserver(meet).observe(balk);
})();
