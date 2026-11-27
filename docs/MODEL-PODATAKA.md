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
          "audio":  { "hr": "audio/07-a-hr.mp3", "en": "audio/07-a-en.mp3" }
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
| `vrsta` | `"skeniranje"` | ili `"citanje"`, `"slusanje"` — vidi niže |
| `vrijeme` | timestamp | vrijeme uređaja; pravila odbijaju odstupanje veće od 1 h |

Kada se što bilježi:

- **skeniranje** — lokacija otvorena adresom `?l=07` (QR kod preko `/L/07`).
  Otvaranje s popisa lokacija (`?l=07&iz=popis`) se **ne** broji.
- **citanje** — posjetitelj je otvorio tekst priče.
- **slusanje** — posjetitelj je pokrenuo snimku.

Svaki se događaj bilježi najviše jednom po posjetu stranici, za svaki jezik posebno.

Nema osobnih podataka. Vidi [ODLUKE.md](ODLUKE.md), odluka 7.
