/* Video's met een pauzeknop: elk vak met data-video. */
(function () {
  "use strict";
  var T = TWA.t;
  // Video: speelt alleen in beeld, en niet vanzelf bij "minder beweging" of databesparing.
  document.querySelectorAll("[data-video]").forEach(function (vak) {
    var film = vak.querySelector("video"), knop = vak.querySelector("button");
    var wil = !matchMedia("(prefers-reduced-motion: reduce)").matches && !(navigator.connection && navigator.connection.saveData);
    function label() {
      var tekst = film.paused ? T("Video afspelen") : T("Video pauzeren");
      // Met data-icoon is de knop alleen een tekentje, zoals bovenaan de homepage.
      if ("icoon" in knop.dataset) { knop.setAttribute("aria-label", tekst); knop.classList.toggle("staat-stil", film.paused); } else knop.textContent = tekst;
    }
    function speel() { var p = film.play(); if (p) p.catch(label); }
    film.addEventListener("play", label);
    film.addEventListener("pause", label);
    knop.hidden = false;
    label();
    knop.addEventListener("click", function () { wil = film.paused; if (wil) speel(); else film.pause(); });
    new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { if (wil) speel(); } else film.pause(); }, { threshold: 0.25 }).observe(vak);
  });
})();
