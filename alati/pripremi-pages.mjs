// Priprema mapu _site za objavu na GitHub Pages.
//
// Pokretanje (iz korijena repozitorija):
//   node alati/pripremi-pages.mjs
//
// 1. Kopira sve iz public/ u _site/.
// 2. Za svaku lokaciju iz price.json napravi kratke adrese za QR kodove:
//      _site/L/07/index.html  i  _site/l/07/index.html
//    Svaka samo preusmjeri na ?l=07 (isto što na Firebaseu radi firebase.json).
//
// GitHub Pages ne zna za pravila preusmjeravanja, pa se kratke adrese
// izrađuju kao male stranice. Za lokaciju koja još nema stranicu
// preusmjeravanje radi public/404.html.
//
// Mapa _site se ne sprema u Git (vidi .gitignore); izrađuje je GitHub Action
// "Objava na GitHub Pages" pri svakoj promjeni na grani main.

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { join } from "node:path";

const IZVOR = "public";
const ODREDISTE = "_site";

const podaci = JSON.parse(readFileSync(join(IZVOR, "podaci/price.json"), "utf8"));

rmSync(ODREDISTE, { recursive: true, force: true });
cpSync(IZVOR, ODREDISTE, { recursive: true });

let broj = 0;
for (const lokacija of podaci.lokacije) {
  const id = lokacija.id;
  if (!/^[0-9]{2}$/.test(id)) {
    console.error(`POGREŠKA: lokacija "${id}" nema ispravan broj (dvije znamenke).`);
    process.exit(1);
  }
  for (const slovo of ["L", "l"]) {
    const mapa = join(ODREDISTE, slovo, id);
    mkdirSync(mapa, { recursive: true });
    writeFileSync(join(mapa, "index.html"), stranicaPreusmjeravanja(id));
  }
  broj++;
}

console.log(`Pripremljeno: ${ODREDISTE}/ s kratkim adresama za ${broj} lokacija.`);

// Relativna adresa (../../) radi i na github.io/ogrlica-modrog-bisera/
// i na vlastitoj domeni.
function stranicaPreusmjeravanja(id) {
  const cilj = `../../?l=${id}`;
  return `<!DOCTYPE html>
<html lang="hr">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>Ogrlica Modrog bisera</title>
  <meta http-equiv="refresh" content="0; url=${cilj}">
  <script>location.replace(${JSON.stringify(cilj)});</script>
</head>
<body>
  <p><a href="${cilj}">Otvori priču</a></p>
</body>
</html>
`;
}
