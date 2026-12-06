# Model podataka

## Priče i lokacije — `public/podaci/price.json`

```json
{
  "verzija": 1,
  "lokacije": [
    {
      "id": "07",
      "naziv":   { "hr": "…", "en": "…", "de": "…", "it": "…", "fr": "…" },
      "zastita": { "hr": "…", "en": "…", "de": "…", "it": "…", "fr": "…" },
      "price": [
        {
          "id": "07-a",
          "vrsta": "legenda",
          "naslov": { "hr": "…", "en": "…", "de": "…", "it": "…", "fr": "…" },
          "tekst":  { "hr": "…", "en": "…", "de": "…", "it": "…", "fr": "…" },
          "audio":  { "hr": "audio/07-a-hr.mp3", "en": "audio/07-a-en.mp3" },
          "slike": [
            {
              "datoteka": "slike/07-a-1.webp",
              "opis":  { "hr": "…", "en": "…" },
              "izvor": "Obiteljski album, uz dopuštenje vlasnika",
              "ai": false
            }
          ],
          "video": { "url": "https://www.youtube.com/watch?v=…", "ai": true }
        }
      ]
    }
  ]
}
```

| Polje | Pravilo |
|---|---|
| `id` lokacije | Dva znaka, broj: `"01"` … `"99"`. **Nikad se ne mijenja** — isti je broj otisnut na ploči. |
| `naziv` | Naziv lokacije. Hrvatski obavezan. |
| `zastita` | Kratka poruka kako čuvati to mjesto. Hrvatski obavezan. |
| `id` priče | Broj lokacije, crtica, slovo: `"07-a"`, `"07-b"`. |
| `vrsta` | Jedno od: `legenda`, `povijest`, `znamenitost`, `saljiva`, `bastina`. Dok se ne odluči: `neodredeno` (provjera tada samo upozorava). |
| `naslov`, `tekst` | Hrvatski obavezan. Dok prijevod ne postoji, ostaviti `""` — aplikacija tada prikaže hrvatski uz napomenu. |
| `audio` | Samo jezici za koje snimka postoji. Datoteka mora biti u `public/audio/`. Zvuk se **ne** nadomješta drugim jezikom. |

| `slike` | Neobavezno. Svaka slika **mora** imati `izvor` i `ai` (`true` ako ju je izradila umjetna inteligencija). Datoteka u `public/slike/`, po mogućnosti WebP, **do 300 KB**. |
| `video` | Neobavezno. Samo **poveznica** (npr. školski YouTube kanal), nikad datoteka u repozitoriju. `ai: true` ako je video izrađen uz pomoć umjetne inteligencije. |

### Slike i video — pravila

- **Stara fotografija** ide u aplikaciju samo uz dopuštenje vlasnika (obitelj, muzej,
  arhiv), a u `izvor` se upisuje odakle je.
- **Sadržaj izrađen umjetnom inteligencijom** (npr. Grok) uvijek ima `"ai": true`.
  Aplikacija tada uz njega ispisuje da je izrađen uz pomoć umjetne inteligencije,
  da ga posjetitelj ne bi shvatio kao povijesni dokument.
- **Učenici u videu** samo uz pisanu privolu roditelja.
- **Video** se ne stavlja na Firebase: besplatni plan ima oko 360 MB prijenosa dnevno.
- **Gdje su videi:** školski YouTube kanal
  <https://www.youtube.com/channel/UCmG1S_sZEdKM8P-x9-diLDQ>. Poveznica na kanal
  stoji u podnožju svake stranice aplikacije (`public/index.html`). Video za
  pojedinu priču upisuje se u `video.url` kao poveznica na taj video
  (`https://www.youtube.com/watch?v=…` ili `https://youtu.be/…`).

### Redoslijed rada (iz plana projekta)

1. Hrvatski tekst gotov → 2. prijevodi → 3. snimke.
Nakon svake izmjene: `node alati/provjeri-podatke.mjs`.

### Zvučni zapisi

- Naziv: `<id priče>-<jezik>.mp3`, malim slovima, npr. `07-a-de.mp3`
- Format: **MP3, mono, 64–96 kbps** (oko 1 MB za dvije minute)
- Izvornik u punoj kvaliteti ostaje na školskom disku

## Događaji — Firestore, zbirka `dogadaji`

Jedan dokument po događaju. Zapisuje ih `baza.js`; pravila u `firestore.rules`
dopuštaju samo dodavanje, ništa drugo.

| Polje | Primjer | Napomena |
|---|---|---|
| `lokacija` | `"07"` | |
| `jezik` | `"de"` | jezik prikazan u trenutku događaja |
| `vrsta` | `"skeniranje"` | ili `"citanje"`, `"slusanje"`, `"video"` — vidi niže |
| `vrijeme` | timestamp | vrijeme uređaja; pravila odbijaju odstupanje veće od 1 h |

Kada se što bilježi:

- **skeniranje** — lokacija otvorena adresom `?l=07` (QR kod preko `/L/07`).
  Otvaranje s popisa lokacija (`?l=07&iz=popis`) se **ne** broji.
- **citanje** — posjetitelj je otvorio tekst priče.
- **slusanje** — posjetitelj je pokrenuo snimku.
- **video** — posjetitelj je otvorio poveznicu na video.

Svaki se događaj bilježi najviše jednom po posjetu stranici, za svaki jezik posebno.

Nema osobnih podataka. Vidi [ODLUKE.md](ODLUKE.md), odluka 7.
