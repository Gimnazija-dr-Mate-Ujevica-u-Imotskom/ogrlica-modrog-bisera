// baza.js — JEDINO mjesto u projektu koje zna odakle dolaze podaci.
//
// Ostatak aplikacije zove samo funkcije iz ove datoteke i ne zna čime su
// izvedene. Ako se Firebase jednog dana zamijeni nečim drugim, mijenja se
// samo ova datoteka. (Vidi docs/ODLUKE.md, odluka 3.)
//
// - Priče i lokacije čitaju se iz podaci/price.json (u Gitu, uz aplikaciju).
// - Događaji (skeniranje, čitanje, slušanje) zapisuju se u Firestore
//   preko REST sučelja — jedan fetch, bez ikakve biblioteke.

import { firebaseKonfig } from "./firebase-konfig.js";
import { ZADANI_JEZIK } from "./jezik.js";

const PUTANJA_PRICA = "podaci/price.json";

// Događaji se zapisuju u bazu samo s objavljene školske stranice.
// Svugdje drugdje (localhost, učeničke kopije) radi probni način.
const SKOLSKA_DOMENA = "projekti.gimnazija-mujevica-im.skole.hr";

let podaci = null; // učitava se jednom, pri prvom pozivu

async function ucitajPodatke() {
  if (podaci) return podaci;
  const odgovor = await fetch(PUTANJA_PRICA);
  if (!odgovor.ok) {
    throw new Error(`Ne mogu učitati ${PUTANJA_PRICA} (status ${odgovor.status})`);
  }
  podaci = await odgovor.json();
  return podaci;
}

// Iz višejezičnog polja { hr: "...", en: "..." } vraća tekst na traženom
// jeziku. Ako prijevod još ne postoji, vraća hrvatski i to javlja.
function naJeziku(polje, jezik) {
  const tekst = polje?.[jezik];
  if (tekst) return { tekst, prijevodNedostaje: false };
  return { tekst: polje?.[ZADANI_JEZIK] ?? "", prijevodNedostaje: jezik !== ZADANI_JEZIK };
}

/** Vraća popis svih lokacija: [{ id, naziv }] na traženom jeziku. */
export async function dohvatiLokacije(jezik) {
  const { lokacije } = await ucitajPodatke();
  return lokacije.map((l) => ({ id: l.id, naziv: naJeziku(l.naziv, jezik).tekst }));
}

/**
 * Vraća jednu lokaciju sa svim pričama na traženom jeziku,
 * ili null ako lokacija ne postoji.
 */
export async function dohvatiLokaciju(idLokacije, jezik) {
  const { lokacije } = await ucitajPodatke();
  const l = lokacije.find((x) => x.id === idLokacije);
  if (!l) return null;

  const price = l.price.map((p) => {
    const naslov = naJeziku(p.naslov, jezik);
    const tekst = naJeziku(p.tekst, jezik);
    return {
      id: p.id,
      vrsta: p.vrsta,
      naslov: naslov.tekst,
      tekst: tekst.tekst,
      audio: p.audio?.[jezik] ?? null, // zvuk se NE nadomješta drugim jezikom
      prijevodNedostaje: tekst.prijevodNedostaje,
      slike: (p.slike ?? []).map((s) => ({
        datoteka: s.datoteka,
        opis: naJeziku(s.opis, jezik).tekst,
        izvor: s.izvor,
        ai: s.ai === true,
      })),
      video: p.video ? { url: p.video.url, ai: p.video.ai === true } : null,
    };
  });

  return {
    id: l.id,
    naziv: naJeziku(l.naziv, jezik).tekst,
    zastita: naJeziku(l.zastita, jezik).tekst,
    price,
  };
}

/** Zapisuje da je netko skenirao QR kod na lokaciji. */
export function zabiljeziSkeniranje(idLokacije, jezik) {
  return zabiljeziDogadaj(idLokacije, jezik, "skeniranje");
}

/** Zapisuje da je netko otvorio priču za čitanje. */
export function zabiljeziCitanje(idLokacije, jezik) {
  return zabiljeziDogadaj(idLokacije, jezik, "citanje");
}

/** Zapisuje da je netko pokrenuo zvučnu snimku. */
export function zabiljeziSlusanje(idLokacije, jezik) {
  return zabiljeziDogadaj(idLokacije, jezik, "slusanje");
}

/** Zapisuje da je netko otvorio video priče. */
export function zabiljeziVideo(idLokacije, jezik) {
  return zabiljeziDogadaj(idLokacije, jezik, "video");
}

// Događaj nikad ne sadrži osobne podatke: samo lokaciju, jezik, vrstu i vrijeme.
// Pogreška pri zapisu nikad ne smije zaustaviti aplikaciju — posjetitelj
// mora dobiti priču i kad baza ne radi.
async function zabiljeziDogadaj(idLokacije, jezik, vrsta) {
  const dogadaj = { lokacija: idLokacije, jezik, vrsta, vrijeme: new Date().toISOString() };

  const { apiKey, projectId } = firebaseKonfig;
  if (location.hostname !== SKOLSKA_DOMENA || !apiKey || !projectId) {
    console.info("[probni način] događaj nije zapisan u bazu:", dogadaj);
    return;
  }

  const url =
    `https://firestore.googleapis.com/v1/projects/${projectId}` +
    `/databases/(default)/documents/dogadaji?key=${apiKey}`;

  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true, // zapis se dovrši i ako posjetitelj odmah zatvori stranicu
      body: JSON.stringify({
        fields: {
          lokacija: { stringValue: dogadaj.lokacija },
          jezik: { stringValue: dogadaj.jezik },
          vrsta: { stringValue: dogadaj.vrsta },
          vrijeme: { timestampValue: dogadaj.vrijeme },
        },
      }),
    });
  } catch (greska) {
    console.warn("Događaj nije zapisan:", greska);
  }
}
