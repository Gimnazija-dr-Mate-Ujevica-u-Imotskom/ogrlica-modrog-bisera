# QR kodovi i oznake

Kodovi se izrađuju **samo skriptom** iz `price.json`, nikad ručno ni preko
internetskih generatora. Tako kod i podaci ne mogu otići u razmimoilaženje.

## Izrada

Treba Node.js. Jednom, u mapi alata:

```
cd alati/qr
npm install
```

Zatim, svaki put kad se doda ili promijeni lokacija:

```
node generiraj-qr.mjs                       ← školska poddomena (zadano)
node generiraj-qr.mjs --adresa https://…    ← neka druga adresa, samo za probu
```

Rezultat je u mapi `ispis/` u korijenu repozitorija (ne sprema se u Git):

| Datoteka | Čemu služi |
|---|---|
| `ispis/qr/01.svg` … | sam QR kod u vektorskom obliku, za tiskaru |
| `ispis/naljepnice.html` | A4 listovi s četiri naljepnice (9,5 × 13,5 cm), otvoriti u pregledniku i ispisati na **100 %** |
| `ispis/popis.txt` | koja je adresa u kojem kodu i koliko je kod gust (verzija) |

## Što je u kodu

- Kod vodi na kratku adresu `/L/07/`, nikad izravno na aplikaciju.
- **Jezik se ne kodira.** Jedan kod po lokaciji; jezik bira posjetitelj.
- U kodu je npr. `HTTPS://PROJEKTI.GIMNAZIJA-MUJEVICA-IM.SKOLE.HR/L/01/`, sve velikim
  slovima, jer QR tada koristi gušći zapis i kod je krupniji. Na ploči je ispisano
  `projekti.gimnazija-mujevica-im.skole.hr/l/01` (obje inačice rade).
- Za neku drugu adresu skripta velikim slovima piše samo domenu, jer GitHub Pages
  u putanji razlikuje velika i mala slova.
- Postavke koje se ne mijenjaju: razina ispravka **H** (30 %), tiha zona **4 modula**,
  **crno na bijelom**.

Sa školskom poddomenom kod je verzije 5 (37 × 37 kvadratića). S github.io adresom
bio bi verzije 8 (49 × 49), dakle sitniji. Zato **i probne naljepnice idu na školsku
poddomenu**: pilot tada provjerava upravo kod koji će biti na konačnim pločama.

## Naljepnica

Na svakoj su: naziv lokacije, poziv na pet jezika (*Priča · Story · Geschichte ·
Storia · Histoire*), kod od **8 cm**, **ispisana adresa** ispod koda (za stariji
mobitel ili oštećen kod), znak knjige i slušalica te broj lokacije.

Nema datuma ni školske godine, da oznaka ne zastari. Logotipi škole i Geoparka
dodaju se tek uz njihovu suglasnost.

## Pilot (studeni – ožujak)

1. **Ispis:** tri probne naljepnice (vanjska vinilna, **mat** UV laminat). Jedna ide
   namjerno na najgore mjesto: puno južno sunce, izloženo buri.
2. **Provjera prije postavljanja:** svaki kod skenirati s **tri mobitela** (jedan
   stariji) s udaljenosti od 1 m, na papiru u stvarnoj veličini.
3. **Jednom tjedno** učenici provjere skenira li se kod, fotografiraju površinu i
   upišu u [`pilot-provjere.csv`](pilot-provjere.csv).
4. **Ožujak:** na temelju pilota naručuje se konačna serija.

Svaka postavljena oznaka upisuje se u [`registar-oznaka.csv`](registar-oznaka.csv),
s točnim mjestom i jačinom signala. Kad se oznaka ošteti, zamjenjuje se istog
tjedna, bez istraživanja što je na njoj pisalo.

## Gdje se ne smije bušiti

- **Ne u suhozid** — to je baština koju projekt slavi.
- **Ne u zaštićene prirodne površine** oko Modrog i Crvenog jezera.
- Samo na postojeći stup, ogradu ili zid **uz pisanu suglasnost vlasnika i Geoparka**.

## Prije narudžbe konačnih ploča

- [ ] `https://projekti.gimnazija-mujevica-im.skole.hr/L/01/` otvara lokaciju 01, s lokotom (HTTPS)
- [ ] Kodovi izrađeni bez `--adresa` (školska poddomena)
- [ ] Svaki kod provjeren s tri mobitela, s udaljenosti od 1 m
- [ ] Materijal: Dibond 3 mm, UV tisak, **mat** laminat, zaobljeni kutovi, 4 rupe
- [ ] Inox vijci i distanceri naručeni zasebno
- [ ] Pisane suglasnosti vlasnika i Geoparka prikupljene
- [ ] Registar oznaka popunjen
- [ ] Naručena dva komada viška
