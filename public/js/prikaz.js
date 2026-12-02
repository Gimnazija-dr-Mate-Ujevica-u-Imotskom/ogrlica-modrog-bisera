// prikaz.js — slaže HTML elemente stranice. Ne zna odakle dolaze podaci
// i ništa ne zapisuje; samo crta ono što dobije.

import { t } from "./tekstovi.js";

/** Popis svih lokacija. */
export function nacrtajPopis(lokacije, jezik) {
  const uvod = element("p", t(jezik, "odaberiLokaciju"), "uvod");

  const popis = element("ul", null, "popis-lokacija");
  for (const l of lokacije) {
    const veza = element("a", null);
    // iz=popis: otvaranje s popisa ne broji se kao skeniranje QR koda
    veza.href = `?l=${encodeURIComponent(l.id)}&iz=popis`;
    veza.append(element("span", l.id, "broj"), element("span", l.naziv));
    const stavka = element("li", null);
    stavka.append(veza);
    popis.append(stavka);
  }
  return [uvod, popis];
}

/**
 * Jedna lokacija s pričama.
 * naDogadaj(vrsta, prica) se pozove kad posjetitelj otvori tekst, pokrene zvuk
 * ili otvori video.
 */
export function nacrtajLokaciju(lokacija, jezik, naDogadaj) {
  const dijelovi = [element("h2", lokacija.naziv)];

  for (const prica of lokacija.price) {
    dijelovi.push(nacrtajPricu(prica, jezik, naDogadaj));
  }

  const zastita = element("aside", null, "zastita");
  zastita.append(element("h3", t(jezik, "cuvajMjesto")), element("p", lokacija.zastita));
  dijelovi.push(zastita);

  dijelovi.push(vezaNaPopis(jezik));
  return dijelovi;
}

function nacrtajPricu(prica, jezik, naDogadaj) {
  const clanak = element("article", null, "prica");
  clanak.append(element("h3", prica.naslov));

  const gumbi = element("div", null, "gumbi");
  clanak.append(gumbi);

  // --- Tekst ---
  const tekst = element("div", null, "tekst");
  tekst.id = `tekst-${prica.id}`;
  tekst.hidden = true;
  if (prica.prijevodNedostaje) {
    tekst.append(element("p", t(jezik, "prijevodUskoro"), "napomena"));
    tekst.lang = "hr";
  }
  for (const odlomak of prica.tekst.split(/\n\s*\n/)) {
    tekst.append(element("p", odlomak.trim()));
  }

  const gumbCitaj = gumb("📖", t(jezik, "procitaj"));
  gumbCitaj.setAttribute("aria-controls", tekst.id);
  gumbCitaj.setAttribute("aria-expanded", "false");
  gumbCitaj.addEventListener("click", () => {
    const otvori = tekst.hidden;
    tekst.hidden = !otvori;
    gumbCitaj.setAttribute("aria-expanded", String(otvori));
    gumbCitaj.lastChild.textContent = t(jezik, otvori ? "sakrij" : "procitaj");
    if (otvori) naDogadaj("citanje", prica);
  });
  gumbi.append(gumbCitaj);

  // --- Zvuk ---
  if (prica.audio) {
    const zvuk = document.createElement("audio");
    zvuk.controls = true;
    zvuk.preload = "none"; // ništa se ne preuzima dok posjetitelj ne klikne
    zvuk.src = prica.audio;
    zvuk.hidden = true;
    zvuk.addEventListener("play", () => naDogadaj("slusanje", prica));

    const gumbSlusaj = gumb("🎧", t(jezik, "poslusaj"));
    gumbSlusaj.addEventListener("click", () => {
      zvuk.hidden = false;
      zvuk.play().catch(() => {}); // ako preglednik ne dopusti, ostaju kontrole
    });
    gumbi.append(gumbSlusaj);
    clanak.append(zvuk);
  } else {
    const gumbSlusaj = gumb("🎧", t(jezik, "poslusaj"));
    gumbSlusaj.disabled = true;
    gumbi.append(gumbSlusaj);
    clanak.append(element("p", t(jezik, "nemaSnimke"), "napomena"));
  }

  // --- Video (na YouTubeu; ništa se ne učitava dok posjetitelj ne klikne) ---
  if (prica.video) {
    const veza = element("a", null, "gumb gumb-video");
    veza.href = prica.video.url;
    veza.target = "_blank";
    veza.rel = "noopener";
    const i = element("span", "▶", "ikona");
    i.setAttribute("aria-hidden", "true");
    veza.append(i, element("span", t(jezik, "pogledajVideo")));
    veza.addEventListener("click", () => naDogadaj("video", prica));
    clanak.append(veza);
    if (prica.video.ai) clanak.append(element("p", t(jezik, "izradioAI"), "napomena oznaka-ai"));
  }

  // --- Slike ---
  for (const s of prica.slike) {
    clanak.append(nacrtajSliku(s, jezik));
  }

  clanak.append(tekst);
  return clanak;
}

function nacrtajSliku(slika, jezik) {
  const figura = element("figure", null, "slika");
  const img = document.createElement("img");
  img.src = slika.datoteka;
  img.alt = slika.opis;
  img.loading = "lazy";
  img.decoding = "async";
  figura.append(img);

  const potpis = element("figcaption", null);
  if (slika.opis) potpis.append(element("span", slika.opis, "opis"));
  potpis.append(element("span", `${t(jezik, "izvor")}: ${slika.izvor}`, "izvor"));
  if (slika.ai) potpis.append(element("span", t(jezik, "izradioAI"), "oznaka-ai"));
  figura.append(potpis);
  return figura;
}

/** Poruka umjesto sadržaja (nepostojeća lokacija, greška pri učitavanju). */
export function nacrtajPoruku(jezik, kljuc, sVezomNaPopis = false) {
  const dijelovi = [element("p", t(jezik, kljuc), "poruka")];
  if (sVezomNaPopis) dijelovi.push(vezaNaPopis(jezik));
  return dijelovi;
}

function vezaNaPopis(jezik) {
  const veza = element("a", `← ${t(jezik, "sveLokacije")}`, "natrag");
  veza.href = "./";
  return veza;
}

function gumb(ikona, natpis) {
  const g = element("button", null, "gumb");
  g.type = "button";
  const i = element("span", ikona, "ikona");
  i.setAttribute("aria-hidden", "true");
  g.append(i, element("span", natpis));
  return g;
}

// Tekst se uvijek upisuje kao textContent, nikad kao HTML —
// tako ni pogreška u podacima ne može ubaciti kod u stranicu.
export function element(oznaka, tekst, klasa) {
  const el = document.createElement(oznaka);
  if (tekst != null) el.textContent = tekst;
  if (klasa) el.className = klasa;
  return el;
}
