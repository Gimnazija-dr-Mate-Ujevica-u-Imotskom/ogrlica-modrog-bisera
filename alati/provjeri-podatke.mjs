// Provjerava public/podaci/price.json prije nego što ode u aplikaciju.
//
// Pokretanje (iz korijena repozitorija):
//   node alati/provjeri-podatke.mjs
//
// POGREŠKE zaustavljaju objavu (npr. dvije lokacije s istim brojem,
// priča bez hrvatskog teksta, snimka koja ne postoji).
// UPOZORENJA samo javljaju što još nedostaje (npr. prijevodi).
//
// Ista provjera pokreće se automatski na GitHubu za svaki pull request.

import { readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const JEZICI = ["hr", "en", "de", "it", "fr"];
const VRSTE = ["legenda", "povijest", "znamenitost", "saljiva", "bastina"];
const DATOTEKA = "public/podaci/price.json";

const pogreske = [];
const upozorenja = [];

let podaci;
try {
  podaci = JSON.parse(readFileSync(DATOTEKA, "utf8"));
} catch (e) {
  console.error(`POGREŠKA: ${DATOTEKA} nije ispravan JSON.\n  ${e.message}`);
  process.exit(1);
}

if (!Array.isArray(podaci.lokacije)) {
  console.error(`POGREŠKA: ${DATOTEKA} mora imati popis "lokacije".`);
  process.exit(1);
}

function provjeriVisejezicno(polje, gdje, { obavezno = true } = {}) {
  if (typeof polje !== "object" || polje === null) {
    pogreske.push(`${gdje}: nedostaje.`);
    return;
  }
  for (const kljuc of Object.keys(polje)) {
    if (!JEZICI.includes(kljuc)) pogreske.push(`${gdje}: nepoznat jezik "${kljuc}".`);
  }
  if (obavezno && !polje.hr) pogreske.push(`${gdje}: nema hrvatskog teksta.`);
  const nedostaju = JEZICI.filter((j) => j !== "hr" && !polje[j]);
  if (nedostaju.length) upozorenja.push(`${gdje}: nema prijevoda (${nedostaju.join(", ")}).`);
}

const idLokacija = new Set();
const idPrica = new Set();

for (const [i, l] of podaci.lokacije.entries()) {
  const gdje = `lokacija ${l.id ?? `#${i + 1}`}`;

  if (typeof l.id !== "string" || !/^[0-9]{2}$/.test(l.id)) {
    pogreske.push(`${gdje}: "id" mora biti dvoznamenkast niz, npr. "07".`);
  } else if (idLokacija.has(l.id)) {
    pogreske.push(`${gdje}: isti "id" ima još jedna lokacija.`);
  }
  idLokacija.add(l.id);

  provjeriVisejezicno(l.naziv, `${gdje} → naziv`);
  provjeriVisejezicno(l.zastita, `${gdje} → zastita`);

  if (!Array.isArray(l.price) || l.price.length === 0) {
    pogreske.push(`${gdje}: mora imati barem jednu priču.`);
    continue;
  }

  for (const [k, p] of l.price.entries()) {
    const gdjeP = `${gdje} → priča ${p.id ?? `#${k + 1}`}`;

    if (typeof p.id !== "string" || !p.id.startsWith(`${l.id}-`)) {
      pogreske.push(`${gdjeP}: "id" mora počinjati brojem lokacije, npr. "${l.id}-a".`);
    } else if (idPrica.has(p.id)) {
      pogreske.push(`${gdjeP}: isti "id" ima još jedna priča.`);
    }
    idPrica.add(p.id);

    if (p.vrsta === "neodredeno") {
      upozorenja.push(`${gdjeP}: "vrsta" još nije određena.`);
    } else if (!VRSTE.includes(p.vrsta)) {
      pogreske.push(`${gdjeP}: "vrsta" mora biti jedno od: ${VRSTE.join(", ")} (ili "neodredeno" dok se ne odluči).`);
    }

    provjeriVisejezicno(p.naslov, `${gdjeP} → naslov`);
    provjeriVisejezicno(p.tekst, `${gdjeP} → tekst`);

    for (const [jezik, putanja] of Object.entries(p.audio ?? {})) {
      if (!JEZICI.includes(jezik)) {
        pogreske.push(`${gdjeP} → audio: nepoznat jezik "${jezik}".`);
      } else if (!/^audio\/[a-z0-9-]+\.mp3$/.test(putanja)) {
        pogreske.push(`${gdjeP} → audio.${jezik}: putanja mora biti oblika "audio/01-a-${jezik}.mp3".`);
      } else if (!existsSync(join("public", putanja))) {
        pogreske.push(`${gdjeP} → audio.${jezik}: datoteka public/${putanja} ne postoji.`);
      }
    }

    // Slike: svaka mora imati izvor i oznaku je li izrađena umjetnom inteligencijom.
    for (const [n, s] of (p.slike ?? []).entries()) {
      const gdjeS = `${gdjeP} → slika ${n + 1}`;
      if (typeof s.datoteka !== "string" || !/^slike\/[a-z0-9-]+\.(webp|jpg|jpeg|png)$/.test(s.datoteka)) {
        pogreske.push(`${gdjeS}: "datoteka" mora biti oblika "slike/${p.id}-1.webp".`);
      } else if (!existsSync(join("public", s.datoteka))) {
        pogreske.push(`${gdjeS}: datoteka public/${s.datoteka} ne postoji.`);
      } else if (statSync(join("public", s.datoteka)).size > 300 * 1024) {
        upozorenja.push(`${gdjeS}: slika ima više od 300 KB — smanjiti (slab signal na terenu).`);
      }
      if (typeof s.izvor !== "string" || !s.izvor.trim()) {
        pogreske.push(`${gdjeS}: nedostaje "izvor". Bez izvora slika ne ide u aplikaciju.`);
      }
      if (typeof s.ai !== "boolean") {
        pogreske.push(`${gdjeS}: "ai" mora biti true ili false (je li slika izrađena umjetnom inteligencijom).`);
      }
      if (s.opis !== undefined) provjeriVisejezicno(s.opis, `${gdjeS} → opis`, { obavezno: false });
    }

    // Video: samo poveznica (npr. YouTube), uz oznaku umjetne inteligencije.
    if (p.video !== undefined) {
      if (typeof p.video.url !== "string" || !p.video.url.startsWith("https://")) {
        pogreske.push(`${gdjeP} → video: "url" mora počinjati s https://`);
      }
      if (typeof p.video.ai !== "boolean") {
        pogreske.push(`${gdjeP} → video: "ai" mora biti true ili false.`);
      }
    }
  }
}

for (const u of upozorenja) console.log(`upozorenje: ${u}`);
for (const p of pogreske) console.error(`POGREŠKA:   ${p}`);

console.log(
  `\n${podaci.lokacije.length} lokacija, ${idPrica.size} priča · ` +
    `${pogreske.length} pogrešaka, ${upozorenja.length} upozorenja`,
);
process.exit(pogreske.length ? 1 : 0);
