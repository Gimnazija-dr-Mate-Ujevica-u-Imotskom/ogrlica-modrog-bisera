// app.js — ulazna točka aplikacije: odlučuje ŠTO se prikazuje i KADA se
// nešto bilježi. Kako izgleda, slaže prikaz.js; podatke daje baza.js.
//
// Adrese:
//   /                  → popis lokacija
//   /?l=07             → lokacija 07, otvorena QR kodom (preko /L/07) — broji se kao skeniranje
//   /?l=07&iz=popis    → lokacija 07, otvorena s popisa — ne broji se kao skeniranje

import {
  dohvatiLokacije,
  dohvatiLokaciju,
  zabiljeziSkeniranje,
  zabiljeziCitanje,
  zabiljeziSlusanje,
  zabiljeziVideo,
} from "./baza.js";
import { JEZICI, pocetniJezik, spremiJezik } from "./jezik.js";
import { nacrtajPopis, nacrtajLokaciju, nacrtajPoruku, element } from "./prikaz.js";
import { t } from "./tekstovi.js";

const NASLOV = "Ogrlica Modrog bisera";

const sadrzaj = document.getElementById("sadrzaj");
const izbornikJezika = document.getElementById("jezici");
const vezaNaKanal = document.querySelector("#youtube-kanal .natpis");

const parametri = new URLSearchParams(location.search);
const idLokacije = parametri.get("l");
const izQrKoda = parametri.get("iz") !== "popis";

let jezik = pocetniJezik();

// Svaki se događaj bilježi najviše jednom po posjetu stranici
// (ponovno otvaranje istog teksta ne napuhuje brojke).
const zabiljezeno = new Set();

prikaziIzbornikJezika();
const lokacijaPostoji = await prikazi();

if (idLokacije && lokacijaPostoji && izQrKoda) {
  zabiljeziSkeniranje(idLokacije, jezik); // ne čekamo — priča je već prikazana
}

// Vraća true ako je prikazana postojeća lokacija.
async function prikazi() {
  document.documentElement.lang = jezik;
  if (vezaNaKanal) vezaNaKanal.textContent = t(jezik, "youtubeKanal");
  try {
    if (idLokacije) {
      const lokacija = await dohvatiLokaciju(idLokacije, jezik);
      if (!lokacija) {
        sadrzaj.replaceChildren(...nacrtajPoruku(jezik, "nemaLokacije", true));
        return false;
      }
      document.title = `${lokacija.naziv} · ${NASLOV}`;
      sadrzaj.replaceChildren(...nacrtajLokaciju(lokacija, jezik, naDogadaj));
      return true;
    }

    document.title = NASLOV;
    sadrzaj.replaceChildren(...nacrtajPopis(await dohvatiLokacije(jezik), jezik));
  } catch (greska) {
    console.error(greska);
    sadrzaj.replaceChildren(...nacrtajPoruku(jezik, "greskaUcitavanja"));
  }
  return false;
}

function naDogadaj(vrsta, prica) {
  const kljuc = `${prica.id}:${jezik}:${vrsta}`;
  if (zabiljezeno.has(kljuc)) return;
  zabiljezeno.add(kljuc);

  if (vrsta === "citanje") zabiljeziCitanje(idLokacije, jezik);
  if (vrsta === "slusanje") zabiljeziSlusanje(idLokacije, jezik);
  if (vrsta === "video") zabiljeziVideo(idLokacije, jezik);
}

function prikaziIzbornikJezika() {
  const gumbi = JEZICI.map((j) => {
    const gumb = element("button", j.naziv);
    gumb.type = "button";
    gumb.lang = j.kod;
    gumb.setAttribute("aria-pressed", String(j.kod === jezik));
    gumb.addEventListener("click", async () => {
      if (j.kod === jezik) return;
      jezik = j.kod;
      spremiJezik(jezik);
      for (const g of gumbi) g.setAttribute("aria-pressed", String(g === gumb));
      await prikazi();
    });
    return gumb;
  });
  izbornikJezika.replaceChildren(...gumbi);
}
