/* Zorgt dat dierenkaart.html en dierenkaart-en.html ook zonder internet werkt. Geldt alleen voor die pagina’s.
   Met internet haalt de telefoon altijd de nieuwste versie op. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open("dierenkaart").then(function (c) {
    function bewaard() { return c.match(e.request, { ignoreSearch: true }); }
    var net = fetch(e.request).then(function (r) {
      if (r.status === 200) c.put(e.request, r.clone());
      return r;
    });
    // Bij heel slecht bereik niet eindeloos wachten.
    var traag = new Promise(function (ok) { setTimeout(function () { bewaard().then(function (r) { if (r) ok(r); }); }, 4000); });
    return Promise.race([net, traag]).catch(function () { return bewaard().then(function (r) { return r || Response.error(); }); });
  }));
});
