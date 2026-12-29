/* Surinaamse vlag als scroll-indicator. De ster toont waar je op de pagina bent
   en is met de muis te verslepen. Bij "minder beweging" volgt hij zonder animatie. */
(function () {
  "use strict";
  var el = document.createElement("div");
  el.className = "scrollvlag";
  el.setAttribute("aria-hidden", "true"); // toetsenbord en schermlezer gebruiken gewoon de pagina zelf
  el.innerHTML = '<div class="scrollvlag-baan"></div><div class="scrollvlag-ster"><svg viewBox="0 0 24 24">' +
    '<path d="M12 1.8l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.2l-6.200 3.700 1.600-7L2 9.100l7.100-.7z" fill="#ecc81d" stroke="#101a14" stroke-width="1.200" stroke-linejoin="round"/></svg></div>';
  document.body.appendChild(el);

  var ster = el.querySelector(".scrollvlag-ster");
  var rustig = matchMedia("(prefers-reduced-motion: reduce)");
  var nu = 0, frame = 0, sleept = false;

  function ruimte() { return document.documentElement.scrollHeight - innerHeight; }
  function doel() { var r = ruimte(); return r > 0 ? Math.min(1, Math.max(0, scrollY / r)) : 0; }
  function teken() {
    var d = doel();
    nu = rustig.matches || sleept || Math.abs(d - nu) < 0.0005 ? d : nu + (d - nu) * 0.16;
    ster.style.transform = "translateY(" + (nu * el.clientHeight).toFixed(1) + "px)" + (rustig.matches ? "" : " rotate(" + (nu * 360).toFixed(1) + "deg)");
    frame = nu === d ? 0 : requestAnimationFrame(teken);
  }
  function vraag() { if (!frame) frame = requestAnimationFrame(teken); }
  function meet() { el.hidden = ruimte() < 200; vraag(); }

  function naar(e) {
    var b = el.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (e.clientY - b.top) / b.height));
    window.scrollTo({ top: p * ruimte(), behavior: "instant" });
  }
  function los() { sleept = false; el.classList.remove("sleept"); }
  el.addEventListener("pointerdown", function (e) {
    if (e.button) return;
    e.preventDefault(); sleept = true; el.classList.add("sleept"); el.setPointerCapture(e.pointerId); naar(e);
  });
  el.addEventListener("pointermove", function (e) { if (sleept) naar(e); });
  el.addEventListener("pointerup", los);
  el.addEventListener("pointercancel", los);

  addEventListener("scroll", vraag, { passive: true });
  addEventListener("resize", meet);
  new ResizeObserver(meet).observe(document.body);
  meet();
})();
