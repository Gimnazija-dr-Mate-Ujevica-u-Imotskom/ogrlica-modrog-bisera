// app.js — ulazna točka aplikacije.
//
// Ovo je OSNOVNI KOSTUR (korak 1): pokazuje da podaci, jezici i bilježenje
// rade zajedno. Pravo sučelje (odabir tekst/zvuk, izgled, anketa) gradi se
// u koraku 2.
//
// Adrese:
//   /            → popis lokacija
//   /?l=07       → lokacija 07 (ovamo vodi QR kod preko /L/07)

import { dohvatiLokacije, dohvatiLokaciju, zabiljeziSkeniranje } from "./baza.js";
import { JEZICI, pocetniJezik, spremiJezik } from "./jezik.js";

const sadrzaj = document.getElementById("sadrzaj");
const izbornikJezika = document.getElementById("jezici");

let jezik = pocetniJezik();
const idLokacije = new URLSearchParams(location.search).get("l");

prikaziIzbornikJezika();
const lokacijaPostoji = await prikazi();

if (idLokacije && lokacijaPostoji) {
  zabiljeziSkeniranje(idLokacije, jezik); // ne čekamo — priča je već prikazana
}

// Vraća true ako je prikazana postojeća lokacija.
async function prikazi() {
  document.documentElement.lang = jezik;
  try {
    if (idLokacije) {
      return await prikaziLokaciju(idLokacije);
    }
    await prikaziPopis();
  } catch (greska) {
    console.error(greska);
    sadrzaj.replaceChildren(element("p", "Priče se trenutno ne mogu učitati. Pokušajte ponovno."));
  }
  return false;
}

async function prikaziPopis() {
  const lokacije = await dohvatiLokacije(jezik);
  const popis = document.createElement("ul");
  for (const l of lokacije) {
    const veza = element("a", l.naziv);
    veza.href = `?l=${encodeURIComponent(l.id)}`;
    const stavka = document.createElement("li");
    stavka.append(veza);
    popis.append(stavka);
  }
  sadrzaj.replaceChildren(popis);
}

async function prikaziLokaciju(id) {
  const l = await dohvatiLokaciju(id, jezik);
  if (!l) {
    sadrzaj.replaceChildren(element("p", "Ova lokacija ne postoji."));
    return false;
  }

  const dijelovi = [element("h2", l.naziv)];
  for (const p of l.price) {
    const clanak = document.createElement("article");
    clanak.append(element("h3", p.naslov));
    if (p.prijevodNedostaje) {
      clanak.append(element("p", "(Prijevod uskoro — prikazan je hrvatski tekst.)", "napomena"));
    }
    clanak.append(element("p", p.tekst));
    dijelovi.push(clanak);
  }
  dijelovi.push(element("p", l.zastita, "zastita"));

  sadrzaj.replaceChildren(...dijelovi);
  return true;
}

function prikaziIzbornikJezika() {
  const gumbi = JEZICI.map((j) => {
    const gumb = element("button", j.naziv);
    gumb.lang = j.kod;
    gumb.setAttribute("aria-pressed", String(j.kod === jezik));
    gumb.addEventListener("click", async () => {
      jezik = j.kod;
      spremiJezik(jezik);
      for (const g of gumbi) g.setAttribute("aria-pressed", String(g === gumb));
      await prikazi();
    });
    return gumb;
  });
  izbornikJezika.replaceChildren(...gumbi);
}

// Tekst se uvijek upisuje kao textContent, nikad kao HTML —
// tako ni pogreška u podacima ne može ubaciti kod u stranicu.
function element(oznaka, tekst, klasa) {
  const el = document.createElement(oznaka);
  el.textContent = tekst;
  if (klasa) el.className = klasa;
  return el;
}
