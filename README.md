# Ogrlica Modrog bisera

Priče Imotske krajine na pet jezika. Posjetitelj skenira QR kod na lokaciji, bira
jezik (hrvatski, engleski, njemački, talijanski, francuski) i bira hoće li priču
pročitati ili poslušati.

Projekt programa RAST (Centar izvrsnosti Splitsko-dalmatinske županije),
studeni 2026. – travanj 2027.

---

## Kako je projekt složen

```
public/                 ← sve što se objavljuje na internetu
  index.html
  css/stil.css
  js/
    app.js              ← ulazna točka: što se prikazuje i kada se bilježi
    prikaz.js           ← slaže HTML (popis, lokacija, priča, gumbi)
    tekstovi.js         ← natpisi sučelja na pet jezika
    baza.js             ← JEDINO mjesto koje zna odakle dolaze podaci
    jezik.js            ← popis jezika i pamćenje odabranog jezika
    firebase-konfig.js  ← podaci o Firebase projektu (upisuju se jednom)
  podaci/price.json     ← SVE priče, prijevodi i lokacije
  audio/                ← smanjeni MP3 zapisi (01-a-hr.mp3, 01-a-en.mp3 …)
  slike/                ← fotografije uz priče (WebP, do 300 KB)
alati/
  provjeri-podatke.mjs  ← provjera price.json prije objave
  pripremi-pages.mjs    ← priprema objave na GitHub Pages i kratke adrese /L/01
  qr/generiraj-qr.mjs   ← QR kodovi i naljepnice za ispis
docs/
  ODLUKE.md             ← zašto je projekt napravljen baš ovako
  QR-OZNAKE.md          ← izrada QR kodova, pilot, registar oznaka
  POSTAVLJANJE.md       ← školski Google račun, Firebase, domena, objava
  MODEL-PODATAKA.md     ← kako se upisuje priča
firebase.json           ← objava i preusmjeravanja /L/07 → lokacija 07
firestore.rules         ← tko smije što u bazi
```

Nema `npm install`, nema alata za izgradnju. Datoteke se otvaraju i rade.

## Pokretanje na svom računalu

Stranica koristi JavaScript module, pa se ne može otvoriti dvoklikom na
`index.html`. Treba je poslužiti malim lokalnim poslužiteljem, na jedan od načina:

- **VS Code:** proširenje *Live Server* → desni klik na `public/index.html` →
  *Open with Live Server*
- **Python:** `python -m http.server 8000 -d public` pa otvoriti
  http://localhost:8000
- **Node:** `npx serve public`

Lokacija se otvara dodavanjem `?l=01` na adresu, npr. http://localhost:8000/?l=01.
Tako otvorena lokacija broji se kao skeniranje QR koda. Lokacije otvorene s popisa
dobivaju `&iz=popis` i ne broje se kao skeniranje.

Dok `firebase-konfig.js` nije popunjen, aplikacija radi u **probnom načinu**:
sve se prikazuje, a skeniranja se samo ispisuju u konzolu preglednika (F12).

## Provjera podataka

```
node alati/provjeri-podatke.mjs
```

Javlja pogreške (npr. dvije lokacije s istim brojem, priča bez hrvatskog teksta,
snimka koja ne postoji) i upozorenja (koji prijevodi još nedostaju). Ista se
provjera automatski pokreće na GitHubu za svaki pull request.

## Objava

Svaka promjena na grani `main` sama se objavljuje na GitHub Pages:
https://projekti.gimnazija-mujevica-im.skole.hr/ (školska poddomena; dok nije upisana u
postavkama Pagesa: https://gimnazija-dr-mate-ujevica-u-imotskom.github.io/ogrlica-modrog-bisera/)

Kratke adrese za QR kodove (`/L/01`) izrađuje `alati/pripremi-pages.mjs`.
Same QR kodove i naljepnice za ispis izrađuje `alati/qr/generiraj-qr.mjs`
(upute: [docs/QR-OZNAKE.md](docs/QR-OZNAKE.md)).
Sve o objavi i školskoj poddomeni: [docs/POSTAVLJANJE.md](docs/POSTAVLJANJE.md).

## Pravila koja se ne krše

1. Firebase projekt i domena su na **školskom** računu; pristup imaju barem dvije osobe.
2. QR kodovi vode na **školsku domenu** (`/L/07`), nikad izravno na adresu aplikacije
   ni na vanjski skraćivač poveznica.
3. Sav pristup podacima ide kroz **`baza.js`**.
4. Priče žive u **`price.json` u Gitu**; izvorne snimke na školskom disku.
5. U bazu se **nikad** ne zapisuju osobni podaci posjetitelja.

Obrazloženje: [docs/ODLUKE.md](docs/ODLUKE.md).
