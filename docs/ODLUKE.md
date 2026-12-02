# Odluke

Zašto je projekt napravljen baš ovako. Svaka odluka ima razlog; prije nego što
se neka promijeni, pročitati razlog.

---

## 1. Školski račun, ne privatni

Firebase projekt, domena i račun kod registrara otvaraju se na **službenoj e-adresi
škole**, a pristup imaju **najmanje dvije osobe**. Pristupni podaci čuvaju se
ondje gdje škola čuva ostale pristupne podatke.

**Zašto:** najčešći način na koji ovakav projekt umre nije tehnički, nego to što je
otvoren na privatnom računu nastavnika koji ode iz škole.

## 2. QR vodi na školsku domenu, ne na aplikaciju

QR kod sadrži `HTTPS://[DOMENA]/L/07` (velikim slovima), a ne adresu aplikacije.
Preusmjeravanje je statično pravilo u `firebase.json`.

**Zašto:** ploča na terenu traje dulje od aplikacije. Ako se aplikacija preseli,
mijenja se jedan redak, a ne deset ploča. Velika slova daju krupniji QR kod.
Preusmjeravanje je **302 (privremeno)**, da ga preglednici ne zapamte zauvijek.

Firebase Dynamic Links su ugašeni, a Cloud Functions traže plan s karticom —
zato statično pravilo, a ne funkcija.

*Dopuna 2. 12. 2026.:* stranica se objavljuje na GitHub Pages, koji nema pravila
preusmjeravanja. Zato `alati/pripremi-pages.mjs` pri svakoj objavi izradi malu
stranicu `L/07/index.html` za svaku lokaciju. Adresa na ploči ostaje ista (`/L/07`).

## 3. Sav pristup podacima kroz `baza.js`

Nijedna druga datoteka ne zna za Firebase.

**Zašto:** ako se Firebase jednog dana mora zamijeniti, prepisuje se jedna
datoteka, a ne cijela aplikacija. *Odvoji ono što se mijenja od onoga što ostaje.*

## 4. Priče u Gitu, ne samo u bazi

Sve priče, prijevodi i lokacije su u `public/podaci/price.json`, u Gitu.
U Firestoreu su samo brojači (događaji skeniranja, čitanja, slušanja).

**Zašto:** aplikacija se može prepisati u mjesec dana, a snimke kazivača ne mogu
se ponoviti. Ono najvrjednije ne smije ovisiti o tuđoj usluzi.

## 5. Zvučni zapisi uz aplikaciju (Hosting), ne u Cloud Storageu

Smanjeni MP3 zapisi idu u `public/audio/` i objavljuju se zajedno s aplikacijom.
Izvorne snimke u punoj kvaliteti čuvaju se na školskom disku i **ne idu u Git**.

**Zašto:** prema Firebaseovim stranicama, od 3. veljače 2026. Cloud Storage for
Firebase traži Blaze plan (vezanu karticu) i za postojeće i za nove projekte.
Hosting na besplatnom planu nema to ograničenje.
Izvor: <https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024>

Ograničenja besplatnog plana za Hosting (prema <https://firebase.google.com/pricing>,
provjereno studeni 2026. — mogu se promijeniti):
10 GB pohrane i 360 MB prijenosa dnevno. Uz MP3 mono 64–96 kbps (oko 1 MB za
dvije minute) to je otprilike nekoliko stotina slušanja dnevno.

## 6. Bilježenje preko REST sučelja, bez Firebase biblioteke

`baza.js` zapisuje događaj jednim `fetch` pozivom na Firestore REST sučelje.

**Zašto:** stranica ostaje lagana (bitno uz slab signal u selima), nema verzije
biblioteke koja zastarijeva, a kod se može pročitati od početka do kraja.
Ako zatreba više mogućnosti, biblioteka se uvodi u `baza.js` i nigdje drugdje.

## 7. Bez osobnih podataka posjetitelja

Događaj sadrži samo lokaciju, jezik, vrstu (skeniranje/čitanje/slušanje) i vrijeme.
Nema IP adrese, identifikatora uređaja ni kolačića za praćenje. Odabrani jezik
pamti se samo u pregledniku posjetitelja.

**Zašto:** projekt ne treba znati *tko* je bio na lokaciji, nego *koliko* ljudi.
Tako nema obveza oko privole za praćenje.

## 8. Čisti HTML, CSS i JavaScript, bez okvira i alata za izgradnju

ES moduli (`<script type="module">`), jedna datoteka za jedan posao, bez
`npm install` za samu aplikaciju.

**Zašto:** projekt mora moći održavati sljedeća generacija učenika. Dosadan kod je
održiv kod.
