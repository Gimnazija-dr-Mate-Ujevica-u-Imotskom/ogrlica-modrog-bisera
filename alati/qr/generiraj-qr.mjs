// Izrađuje QR kodove i naljepnice za sve lokacije iz price.json.
//
// Pokretanje (jednom: npm install u ovoj mapi):
//   cd alati/qr
//   npm install
//   node generiraj-qr.mjs                         ← školska poddomena (zadano)
//   node generiraj-qr.mjs --adresa https://…      ← neka druga adresa
//
// Rezultat (u mapi ispis/ u korijenu repozitorija, ne sprema se u Git):
//   ispis/qr/01.svg …       ← sam QR kod, za tiskaru
//   ispis/naljepnice.html   ← A4 listovi s naljepnicama, otvoriti u pregledniku i ispisati
//   ispis/popis.txt         ← koja adresa je u kojem kodu
//
// Kodovi se NIKAD ne rade ručno ni preko internetskih generatora: uvijek ovom
// skriptom, iz price.json, da kod i podaci ne odu u razmimoilaženje.
// Pravila (razina H, tiha zona 4, crno na bijelom) — docs/QR-OZNAKE.md.

import QRCode from "qrcode";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const KORIJEN = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ISPIS = join(KORIJEN, "ispis");

// Školska poddomena (CNAME prema GitHub Pagesu, CARNET, prosinac 2026.).
// Ploče na terenu idu SAMO na ovu adresu, nikad na github.io.
const SKOLSKA_ADRESA = "https://projekti.gimnazija-mujevica-im.skole.hr";

const POSTAVKE_QR = {
  errorCorrectionLevel: "H", // čita se i kad je do 30 % koda oštećeno
  margin: 4, // tiha zona: 4 modula bijelog ruba
  color: { dark: "#000000", light: "#FFFFFF" },
};

// --- Ulaz ---

const adresa = procitajAdresu(process.argv.slice(2));
const podaci = JSON.parse(readFileSync(join(KORIJEN, "public/podaci/price.json"), "utf8"));

// --- Izrada ---

rmSync(ISPIS, { recursive: true, force: true });
mkdirSync(join(ISPIS, "qr"), { recursive: true });

const naljepnice = [];
const popis = [];

for (const lokacija of podaci.lokacije) {
  const { kod, ispisana } = adreseZaLokaciju(adresa, lokacija.id);
  const qr = QRCode.create(kod, POSTAVKE_QR);
  const svg = await QRCode.toString(kod, { ...POSTAVKE_QR, type: "svg" });

  writeFileSync(join(ISPIS, "qr", `${lokacija.id}.svg`), svg);

  const nacin = qr.segments.map((s) => s.mode.id).join("+");
  popis.push(`${lokacija.id}  ${kod}  (verzija ${qr.version}, ${nacin})  ${lokacija.naziv.hr}`);
  naljepnice.push({ id: lokacija.id, naziv: lokacija.naziv.hr, svg, ispisana });
}

writeFileSync(join(ISPIS, "popis.txt"), popis.join("\n") + "\n");
writeFileSync(join(ISPIS, "naljepnice.html"), stranicaNaljepnica(naljepnice, adresa));

console.log(popis.join("\n"));
console.log(`\nGotovo: ${naljepnice.length} kodova u ispis/qr/, naljepnice u ispis/naljepnice.html`);
if (adresa !== SKOLSKA_ADRESA) {
  console.log(`Napomena: adresa nije školska poddomena (${SKOLSKA_ADRESA}). Takve kodove ne stavljati na teren.`);
}

// --- Pomoćne funkcije ---

function procitajAdresu(argumenti) {
  const i = argumenti.indexOf("--adresa");
  const a = (i >= 0 ? argumenti[i + 1] : SKOLSKA_ADRESA)?.replace(/\/+$/, "");
  if (!a || !/^https:\/\/[^/]+/i.test(a)) {
    console.error('POGREŠKA: adresa mora počinjati s https://, npr. --adresa https://ogrlica.primjer.hr');
    process.exit(1);
  }
  return a;
}

// Adresa u kodu i adresa ispisana ispod koda.
//
// Ime poslužitelja (domena) ne razlikuje velika i mala slova, pa se piše velikim:
// QR tada koristi gušći zapis i kod je krupniji. Putanja na GitHub Pages RAZLIKUJE
// velika i mala slova, pa se mijenja samo dio do prve kose crte iza domene.
// Ako iza domene stoji samo /L/07/, cijela adresa je velikim slovima.
function adreseZaLokaciju(osnova, id) {
  const url = new URL(`${osnova}/L/${id}/`);
  const domena = `${url.protocol}//${url.host}`.toUpperCase();
  const kod = domena + url.pathname;
  const ispisana = `${url.host}${url.pathname.replace(/\/L\//, "/l/").replace(/\/$/, "")}`;
  return { kod, ispisana };
}

function zastiti(t) {
  return String(t).replace(/[&<>"]/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
}

function stranicaNaljepnica(naljepnice, adresa) {
  const kartice = naljepnice
    .map(
      (n) => `
    <section class="naljepnica">
      <h2>${zastiti(n.naziv)}</h2>
      <p class="poziv">Priča · Story · Geschichte · Storia · Histoire</p>
      <div class="qr">${n.svg}</div>
      <p class="adresa">${zastiti(n.ispisana)}</p>
      <p class="ikone" aria-hidden="true">📖 🎧</p>
      <p class="broj">${zastiti(n.id)}</p>
    </section>`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="utf-8">
<title>Naljepnice — Ogrlica Modrog bisera</title>
<style>
  @page { size: A4; margin: 10mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, "Segoe UI", Roboto, sans-serif; color: #000; }
  .upute { max-width: 190mm; margin: 0 auto 8mm; font-size: 11pt; }
  .upute code { font-size: 10pt; }
  .list { display: grid; grid-template-columns: repeat(2, 95mm); gap: 0; justify-content: center; }
  .naljepnica {
    width: 95mm; height: 135mm; padding: 7mm 6mm;
    border: 0.3mm dashed #999;             /* crta za rezanje */
    display: flex; flex-direction: column; align-items: center; text-align: center;
    break-inside: avoid;
  }
  h2 { font-size: 15pt; margin: 0 0 2mm; line-height: 1.2; }
  .poziv { font-size: 9.5pt; margin: 0 0 3mm; }
  .qr { width: 80mm; height: 80mm; }        /* stranica koda 8 cm: čita se s oko 80 cm */
  .qr svg { width: 100%; height: 100%; display: block; }
  .adresa { font-size: 8pt; margin: 2mm 0 0; word-break: break-all; }
  .ikone { font-size: 14pt; margin: 2mm 0 0; }
  .broj { font-size: 8pt; color: #666; margin: auto 0 0; align-self: flex-end; }
  @media print { .upute { display: none; } .naljepnica { border-color: #ccc; } }
</style>
</head>
<body>
  <div class="upute">
    <p><strong>Naljepnice za ispis</strong> — adresa u kodovima: <code>${zastiti(adresa)}</code></p>
    <p>Ispis: <em>Ispiši → Veličina: 100 % (ne „Prilagodi stranici”)</em>. Prije postavljanja
    svaki kod skenirati s barem tri mobitela, uključujući jedan stariji, s udaljenosti od 1 m.
    Ova se uputa ne ispisuje.</p>
  </div>
  <main class="list">
${kartice}
  </main>
</body>
</html>
`;
}
