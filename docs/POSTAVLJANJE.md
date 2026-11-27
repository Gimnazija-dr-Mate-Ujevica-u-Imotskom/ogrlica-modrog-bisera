# Postavljanje: školski račun, Firebase, domena, objava

Ovo se radi **jednom**, redom. Nazivi gumba u Googleovim sučeljima mogu se s
vremenom promijeniti; ako se nešto ne poklapa, traži najsličniju opciju.

---

## 0. Prije svega: dogovor s ravnateljem

- Firebase projekt, domena i račun kod registrara su **na školi**.
- Pristup imaju **barem dvije osobe** (npr. mentorica informatike i koordinatorica).
- Pristupni podaci čuvaju se u tajništvu, uz ostale školske pristupne podatke.
- Domena se plaća iz proračuna projekta (stavka 5 troškovnika).

## 1. Školski Google račun

**Prvo provjeri postoji li već:**

1. U privatnom prozoru preglednika otvori <https://accounts.google.com>.
2. Upiši **službenu e-adresu škole**.
3. *„Nije moguće pronaći vaš Google račun"* → račun ne postoji, idi na korak 4.
4. Traži zaporku → račun postoji. Klikni *„Zaboravili ste zaporku?"*. Google pokaže
   djelomično skriven broj mobitela ili e-adresu za oporavak — po tome se vidi tko
   ga je otvorio. Link za oporavak stiže na školsku poštu.

**Ako ne postoji, otvori ga:**

1. <https://accounts.google.com/signup>
2. Odaberi da je račun *za posao / tvrtku* (ne nužno, ali jasnije je).
3. Kad ponudi novu Gmail adresu, odaberi **„Upotrijebi postojeću e-adresu"** i upiši
   službenu adresu škole.
4. Potvrdni kod stiže na školsku poštu.
5. Kao telefon za oporavak staviti školski broj ili broj osobe koja je dogovorena s
   ravnateljem — i zapisati koji je.

## 2. Firebase projekt

Prijavljen(a) **školskim** računom:

1. <https://console.firebase.google.com> → *Create a project* (Dodaj projekt).
2. Naziv: npr. `ogrlica-modrog-bisera`. ID projekta zapisati — trebat će.
3. Google Analytics: **isključiti** (ne treba nam, a znači praćenje posjetitelja).
4. Plan ostaje **Spark (besplatan)**. Ne dodavati karticu.
5. *Project settings → Users and permissions* → dodati drugu osobu kao **Owner**.

### Firestore baza

1. *Build → Firestore Database → Create database*.
2. Lokacija: europska, npr. `europe-west3` (Frankfurt). **Lokacija se kasnije ne može
   promijeniti.**
3. Način: *production mode* (pravila iz `firestore.rules` objavit ćemo u koraku 4).

### Web aplikacija i podaci za `firebase-konfig.js`

1. *Project settings → General → Your apps → Web* (ikona `</>`).
2. Naziv: `ogrlica-web`. *Firebase Hosting* ne treba označavati ovdje.
3. Iz prikazanog `firebaseConfig` prepisati **`apiKey`** i **`projectId`** u
   `public/js/firebase-konfig.js`.
4. U `.firebaserc` zamijeniti `ZAMIJENI-ID-FIREBASE-PROJEKTA` ID-jem projekta.

`apiKey` nije tajna — bazu štite pravila. Ipak ga je dobro ograničiti:
Google Cloud Console → *APIs & Services → Credentials* → ključ → *Application
restrictions: Websites* → dodati adrese aplikacije (`*.web.app`, školska domena).

## 3. Firebase CLI na računalu

Jednom, na računalu s kojeg se objavljuje (treba Node.js):

```
npm install -g firebase-tools
firebase login          ← prijava ŠKOLSKIM računom
```

## 4. Objava

Iz korijena repozitorija:

```
node alati/provjeri-podatke.mjs     ← mora proći bez pogrešaka
firebase deploy                     ← objavljuje aplikaciju i pravila baze
```

Aplikacija je tada na `https://<id-projekta>.web.app`.

**Provjera preusmjeravanja** nakon prve objave: otvoriti
`https://<id-projekta>.web.app/L/01` i `.../l/01` — oba moraju otvoriti lokaciju 01.

## 5. Domena (prije konačnih ploča, najkasnije u ožujku)

Probne naljepnice mogu voditi na `https://<ID-PROJEKTA>.WEB.APP/L/01`. Konačne ploče
**samo** na školsku domenu.

1. Kupiti domenu na ime škole (ili dogovoriti poddomenu školske domene s
   administratorom / CARNET-om).
2. Firebase konzola → *Hosting → Add custom domain* → upisati domenu.
3. Firebase pokaže DNS zapise; upisati ih kod registrara.
4. Čekati da Firebase javi da je domena povezana i da ima certifikat (može potrajati
   do nekoliko sati).
5. Provjeriti `https://[DOMENA]/L/01`.

## 6. Pristup za učenike (GitHub)

Repozitorij je privatan. Tim učenika dobiva ulogu **Write**:
*Settings → Collaborators and teams → Add teams*. Write dopušta grane i pull
requestove, ali ne mijenjanje postavki repozitorija.
