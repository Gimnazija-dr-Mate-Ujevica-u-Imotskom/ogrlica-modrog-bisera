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
node generiraj-qr.mjs                                        ← probna adresa (github.io)
node generiraj-qr.mjs --adresa https://<školska-poddomena>   ← konačne ploče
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
- Domena se piše **velikim slovima** (`HTTPS://…`), jer QR tada koristi gušći zapis i
  kod je krupniji. Na GitHub Pagesu putanja razlikuje velika i mala slova, pa
  skripta velikim slovima piše samo domenu. Na školskoj poddomeni cijela adresa
  je velikim slovima.
- Postavke koje se ne mijenjaju: razina ispravka **H** (30 %), tiha zona **4 modula**,
  **crno na bijelom**.

**Probna i konačna adresa nisu iste gustoće.** S probnom adresom (github.io) kod
je verzije 8 (49 × 49 kvadratića), a sa školskom poddomenom verzije 4 (33 × 33).
Konačni kod je zato krupniji i lakše se čita. Probne naljepnice služe za
provjeru materijala, mjesta i signala, a ne za konačnu veličinu koda.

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

- [ ] Školska poddomena radi, `https://<poddomena>/L/01/` otvara lokaciju 01
- [ ] Kodovi izrađeni s `--adresa https://<poddomena>`
- [ ] Svaki kod provjeren s tri mobitela, s udaljenosti od 1 m
- [ ] Materijal: Dibond 3 mm, UV tisak, **mat** laminat, zaobljeni kutovi, 4 rupe
- [ ] Inox vijci i distanceri naručeni zasebno
- [ ] Pisane suglasnosti vlasnika i Geoparka prikupljene
- [ ] Registar oznaka popunjen
- [ ] Naručena dva komada viška
