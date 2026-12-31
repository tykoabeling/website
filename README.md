# True West Adventures: handleiding

Een gewone website van HTML, CSS en JavaScript. Er is geen bouwstap: bestand aanpassen, uploaden, klaar.

## Waar staat wat?

| Wat wil je aanpassen? | Bestand |
|---|---|
| Telefoon, e-mail, Instagram, menu | `data/site.js` |
| Tours | `data/tours.js` |
| **Prijzen** | `data/prijzen.js` |
| Inpaklijsten | `data/inpaklijsten.js` |
| Lodges en appartementen | `data/lodges.js` |
| Plekken op de kaart | `data/kaart.js` |
| Dieren op de pagina Wildlife | `data/wildlife.js` |
| Dieren om af te vinken | `data/dierenkaart.js` |
| Ervaringen van gasten | `data/ervaringen.js` |
| **Engelse vertaling** van alle databestanden en knoppen | `data/engels.js` |
| Kleuren, letters, ruimte | `css/variabelen.css` |
| Vaste teksten op een pagina | het `.html`-bestand van die pagina |

Bovenaan elk databestand staat uitleg over de velden.

## Regels bij aanpassen

- Verander alleen de tekst **tussen** de aanhalingstekens: `naam: "Stondansi"`.
- Laat komma's, haakjes en aanhalingstekens staan.
- Een aanhalingsteken in je tekst? Gebruik `’` in plaats van `"`.
- Weet je iets niet, laat dan `""` of `[]` staan. Het verschijnt dan niet op de site.
- Bewaar eerst een kopie. Is een pagina leeg na een wijziging, dan mist er bijna altijd een komma of aanhalingsteken.

## Nederlands en Engels

Elke pagina bestaat twee keer: `adventures.html` is Nederlands, `adventures-en.html` is Engels. De vlaggen bovenaan wisselen tussen die twee.

- Verander je een **vaste tekst** in een pagina? Doe het ook in het bestand met `-en`.
- Verander je een zin in de map `data`? Pas dan in `data/engels.js` dezelfde zin aan, links Nederlands en rechts Engels. De linkerkant moet letter voor letter gelijk zijn, anders blijft die zin op de Engelse site Nederlands.
- Prijzen, telefoonnummer en e-mail staan op één plek en gelden voor beide talen.

## Een ervaring van een gast plaatsen

Een gast vult het formulier op `ervaringen.html` in. Het bericht komt bij jullie binnen via WhatsApp of e-mail en staat dus nog **niet** op de site.

1. Lees het bericht en controleer of deze gast echt mee was.
2. Open `data/ervaringen.js` en kopieer het voorbeeld dat daar staat.
3. Vul naam, adventure, maand, sterren en tekst in. Koos de gast voor anoniem? Laat `naam: ""` leeg. Verander niets aan de woorden van de gast.
4. Upload het bestand. De reactie staat nu op Ervaringen, en de nieuwste ook op de homepage.

Plaats ook kritische reacties, en laat alleen beledigingen en reclame weg. Dat staat zo op de site beloofd.

## De pagina Voor de dorpen

De tekst staat in `dorpen.html` en `dorpen-en.html`. Het percentage dat jullie zelf aan Post Utrecht geven vul je één keer in, bij `dorpProcent` in `data/site.js`. Laat je dat leeg, dan staat er "een deel van onze winst".

## De boekingsvoorwaarden

Die staan in `voorwaarden.html` en `voorwaarden-en.html`. Dezelfde annuleringsregels staan kort in `adventures.html` en `adventures-en.html`. Verander je een termijn, pas hem dan overal aan, en ook de datum onderaan.

Wat bij elk adventure is inbegrepen staat bovenaan `data/tours.js`, bij `standaardInbegrepen` en `nietInbegrepen`.

## Een tour toevoegen

1. Open `data/tours.js` en kopieer een heel blok, van `{` tot en met `}`.
2. Zet tussen twee blokken een komma.
3. Geef het blok een eigen `id`, zonder spaties of hoofdletters.
4. Vul de rest in. De tour staat vanzelf op de homepage, bij Adventures en in het formulier.

Bij `soort` kies je het kopje op de pagina Adventures: `"dag"`, `"dag-of-langer"`, `"meerdaags"` of `"op-maat"`. De teksten van de kopjes staan in `js/paginas.js`, bij `soorten`.

De volgorde in het bestand is de volgorde op de site.

## Veiligheid en "Goed om te weten"

De teksten over veiligheid staan in `veiligheid.html`. De vragen onder de tours staan onderaan in `adventures.html`.

## Een prijs invullen

Open `data/prijzen.js` en typ het bedrag tussen de aanhalingstekens, zonder euroteken: `"apoera": "50"`. Leeg betekent "Op aanvraag". Komt er een nieuwe tour of lodge bij, voeg dan een regel toe met hetzelfde `id`.

## De privacytekst

Die staat in `privacy.html`. Pas hem aan als je iets anders doet dan er staat, bijvoorbeeld berichten langer bewaren. Verander dan ook de datum onderaan.

## Een inpaklijst wijzigen

Pas de regels aan in `data/inpaklijsten.js`. Bij een tour kies je welke lijsten erbij horen: `inpaklijst: ["basis", "kamp"]`.

## Foto's van een lodge

Zet de foto in `assets/img/lodges/` en voeg hem toe aan `galerij` in `data/lodges.js`. Met `deel: "verblijf"` komt hij onder "De lodge" of "Het appartement", met `deel: "omgeving"` onder "De omgeving". Liggende foto's (3 bij 2) passen het best. De eerste foto (`foto`) staat ook op de kaart en bij de aanvraag.

Bovenaan staat de hoofdvideo (`video`). Is die er niet, dan staat daar de eerste foto. Alle andere beelden komen in de map die gasten openklappen. Heb je later een promovideo van een appartement? Zet `naam.mp4` en `naam-poster.webp` in `assets/video/` en vul bij `video` de naam in.

De zin "Foto's van de lodge zelf volgen nog" verdwijnt vanzelf bij de eerste foto met `deel: "verblijf"`.

## Een lodge toevoegen of openen

Kopieer een blok in `data/lodges.js`. Is een lodge tijdelijk dicht? Zet dan bij `status` een korte tekst, bijvoorbeeld `"In aanbouw"`. De aanvraagknop verdwijnt dan vanzelf.

De regels over aankomst, huisdieren en aanbetaling staan bovenaan `data/lodges.js`, bij `verblijfRegels`. Ze gelden voor alle verblijven. Dezelfde afspraken staan ook in de tekst van `lodge-aanvraag.html`, `contact.html` en `adventures.html`.

Er zijn twee formulieren: `contact.html` voor adventures en `lodge-aanvraag.html` voor lodges en appartementen. Een nieuwe lodge staat vanzelf in het formulier. Slapen gasten er in een hangmat? Zet dan `hangmat: true` bij de lodge.

## De kaart

In `data/kaart.js` staat per plek waar hij ligt en welk plaatje erbij hoort. Klopt een plek niet? Open Google Maps, houd je vinger op de juiste plek en neem de twee getallen over bij `plek`. Weet je een plek niet zeker, zet er dan `ongeveer: true` bij.

De rivieren en wegen staan in `data/kaart-lijnen.js`. Dat bestand pas je niet met de hand aan. Laat de bronvermelding onder de kaart staan, want die is verplicht.

## De dierenkaart

Gasten vinken op `dierenkaart.html` af wat ze zien. De dieren staan in `data/dierenkaart.js`. Een foto toevoegen: zet hem vierkant in `assets/img/wildlife/` en vul de bestandsnaam in bij `foto`. De foto staat bij de tips onder de kaart. Met `leeft` kies je het vak: `bomen`, `rivier` of `moeras`.

De vinkjes staan op de telefoon van de gast. Het bestand `dierenkaart-offline.js` zorgt dat de pagina ook zonder internet werkt.

## Een dier toevoegen

Kopieer een regel in `data/wildlife.js`. Dieren met een foto komen als kaart bovenaan, de andere als regel eronder.

## Een foto toevoegen

1. Ga naar https://squoosh.app en open je foto. De foto blijft op je eigen apparaat.
2. Verklein met **Resize** en kies **WebP**, kwaliteit ongeveer 78.
3. Upload het bestand naar de juiste map en zet de bestandsnaam bij `foto`. Beschrijf bij `alt` wat je ziet.

| Soort | Map | Breedte | Vorm |
|---|---|---|---|
| Tour | `assets/img/adventures/` | 1200 | liggend, 4:3 |
| Lodge | `assets/img/lodges/` | 1200 | liggend, 4:3 |
| Dier | `assets/img/wildlife/` | 1000 | vierkant |
| Homepage bovenaan | video `assets/video/home-kreek.mp4`, met foto `assets/img/bg-home-kreek.webp` voor tijdens het laden | 960 of groter | liggend |

- Bestandsnamen: kleine letters, geen spaties, bijvoorbeeld `waterloo-1.webp`.
- Houd een foto onder ongeveer 300 kB. AVIF mag ook en is vaak kleiner.
- Vervang je een foto, geef de nieuwe dan een **andere naam**. Browsers bewaren oude beelden 30 dagen.
- Nog geen foto van een tour? Zet dan bij `teken` een plaatje uit `assets/img/kaart/`, bijvoorbeeld `"reiger"`.
- Verandert de kaart of de dierenkaart flink? De twee voorbeelden op de homepage zijn gewone beelden: `kaart-voorbeeld.webp` en `dierenkaart-voorbeeld.webp`.
- Extra foto’s bij een tour zet je in `galerij`. Met `bijschrift` zet je er tekst onder.

## Uploaden bij mijn.host

1. Log in op DirectAdmin en zet onder **SSL-certificaten** een gratis certificaat aan voor `truewestadventures.nl`, met en zonder `www`.
2. Open **Bestandsbeheer** en ga naar `domains/truewestadventures.nl/public_html/`.
3. Verwijder de standaard `index.html` van de hoster, als die er staat.
4. Upload de zip en pak hem daar uit. `index.html` moet direct in `public_html` staan, niet in een submap.
5. Controleer of `.htaccess` is meegekomen. Dat is een verborgen bestand.
6. Maak de mailboxen `info@` en `boekingen@` aan als ze nog niet bestaan.
7. Open de site op je telefoon en stuur jezelf een testaanvraag.

Daarna: meld `https://truewestadventures.nl/sitemap.xml` aan in Google Search Console.

## Nog controleren

- Dierenkaart: klopt de lijst per adventure? Zie `plekken` in `data/dierenkaart.js`.
- Inpaklijsten: voorstel, laten nakijken door een gids.
- Dieren per tour (`dieren` in `data/tours.js`) en de pagina `veiligheid.html`: laten nakijken door een gids.
- Soorten laten bevestigen: rode buizerd en papegaaislang. Zie `controleren: true` in `data/wildlife.js`.
