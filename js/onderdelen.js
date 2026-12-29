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
  var hier = location.pathname.split("/").pop() || "index.html";

  // Alleen ingevulde contactgegevens worden getoond.
  TWA.contactlinks = function () {
    var l = [];
    if (c.whatsapp) l.push({ tekst: "WhatsApp", link: "https://wa.me/" + c.whatsapp.replace(/\D/g, ""), extern: true });
    if (c.telefoon) l.push({ tekst: "Bellen", link: "tel:" + c.telefoon.replace(/[^+\d]/g, "") });
    if (c.email) l.push({ tekst: "E-mail", link: "mailto:" + c.email });
    if (c.instagram) l.push({ tekst: "Instagram", link: "https://www.instagram.com/" + encodeURIComponent(c.instagram.replace("@", "")) + "/", extern: true });
    return l;
  };
  function a(l) {
    return '<a href="' + v(l.link) + '"' + (l.extern ? ' target="_blank" rel="noopener noreferrer"' : "") +
      (l.link === hier ? ' aria-current="page"' : "") + ">" + v(l.tekst) + "</a>";
  }
  function lijst(items) { return "<ul>" + items.map(function (l) { return "<li>" + a(l) + "</li>"; }).join("") + "</ul>"; }

  var kop = document.querySelector("[data-kop]");
  kop.innerHTML = '<div class="kop-binnen">' +
    '<a class="kop-logo" href="index.html"><img src="./assets/logo/logo-horizontaal.webp" width="900" height="306" alt="' + v(site.naam) + ', naar home"></a>' +
    '<button class="menuknop" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
    '<nav class="menu" id="menu" aria-label="Hoofdmenu">' + lijst(site.menu) + "</nav></div>";

  var knop = kop.querySelector(".menuknop");
  var menu = kop.querySelector(".menu");
  function zet(open) {
    menu.classList.toggle("open", open);
    kop.classList.toggle("open", open);
    knop.setAttribute("aria-expanded", String(open));
    knop.textContent = open ? "Sluiten" : "Menu";
  }
  knop.addEventListener("click", function () { zet(!menu.classList.contains("open")); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { zet(false); knop.focus(); }
  });
  function vast() { kop.classList.toggle("vast", window.scrollY > 40); }
  window.addEventListener("scroll", vast, { passive: true });
  vast();

  var links = TWA.contactlinks();
  document.querySelector("[data-voet]").innerHTML = '<div class="binnen voet-binnen">' +
    '<img src="./assets/logo/logo-merch.webp" width="600" height="600" loading="lazy" decoding="async" alt="">' +
    "<div><strong>" + v(site.naam) + "</strong><small>" + v(site.label) + "</small><small>© " + new Date().getFullYear() + " " + v(site.naam) + "</small></div>" +
    '<nav aria-label="Voetmenu">' + lijst(site.menu) + (links.length ? lijst(links) : "") + "</nav></div>";

  var balk = document.createElement("nav");
  balk.className = "actiebalk";
  balk.setAttribute("aria-label", "Snel contact");
  balk.innerHTML = links.slice(0, 2).concat({ tekst: "Aanvraag doen", link: "contact.html" }).map(a).join("");
  document.body.appendChild(balk);
})();
