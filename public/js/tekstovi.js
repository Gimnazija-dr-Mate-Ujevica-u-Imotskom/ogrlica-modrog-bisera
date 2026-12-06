// tekstovi.js — natpisi sučelja (gumbi, napomene) na svih pet jezika.
//
// Ovdje su SAMO natpisi aplikacije. Priče i poruke o zaštiti su u
// podaci/price.json.
//
// Prijevode natpisa neka pregledaju mentori stranih jezika.

import { ZADANI_JEZIK } from "./jezik.js";

const TEKSTOVI = {
  hr: {
    pogledajVideo: "Pogledaj video",
    youtubeKanal: "Videozapisi na školskom YouTube kanalu",
    izvor: "Izvor",
    izradioAI: "Izrađeno uz pomoć umjetne inteligencije.",
    procitaj: "Pročitaj",
    poslusaj: "Poslušaj",
    sakrij: "Sakrij tekst",
    nemaSnimke: "Snimka na ovom jeziku još ne postoji.",
    prijevodUskoro: "Prijevod uskoro — prikazan je hrvatski tekst.",
    cuvajMjesto: "Kako čuvati ovo mjesto",
    sveLokacije: "Sve lokacije",
    odaberiLokaciju: "Odaberite mjesto i poslušajte njegovu priču.",
    nemaLokacije: "Ova lokacija ne postoji.",
    greskaUcitavanja: "Priče se trenutno ne mogu učitati. Provjerite vezu i pokušajte ponovno.",
  },
  en: {
    pogledajVideo: "Watch the video",
    youtubeKanal: "Videos on our school’s YouTube channel",
    izvor: "Source",
    izradioAI: "Created with the help of artificial intelligence.",
    procitaj: "Read",
    poslusaj: "Listen",
    sakrij: "Hide text",
    nemaSnimke: "A recording in this language is not available yet.",
    prijevodUskoro: "Translation coming soon — showing the Croatian text.",
    cuvajMjesto: "How to protect this place",
    sveLokacije: "All locations",
    odaberiLokaciju: "Choose a place and listen to its story.",
    nemaLokacije: "This location does not exist.",
    greskaUcitavanja: "The stories cannot be loaded right now. Check your connection and try again.",
  },
  de: {
    pogledajVideo: "Video ansehen",
    youtubeKanal: "Videos auf dem YouTube-Kanal unserer Schule",
    izvor: "Quelle",
    izradioAI: "Mit Hilfe künstlicher Intelligenz erstellt.",
    procitaj: "Lesen",
    poslusaj: "Anhören",
    sakrij: "Text ausblenden",
    nemaSnimke: "Eine Aufnahme in dieser Sprache gibt es noch nicht.",
    prijevodUskoro: "Übersetzung folgt — der kroatische Text wird angezeigt.",
    cuvajMjesto: "Wie man diesen Ort schützt",
    sveLokacije: "Alle Orte",
    odaberiLokaciju: "Wählen Sie einen Ort und hören Sie seine Geschichte.",
    nemaLokacije: "Diesen Ort gibt es nicht.",
    greskaUcitavanja: "Die Geschichten können gerade nicht geladen werden. Bitte Verbindung prüfen und erneut versuchen.",
  },
  it: {
    pogledajVideo: "Guarda il video",
    youtubeKanal: "Video sul canale YouTube della nostra scuola",
    izvor: "Fonte",
    izradioAI: "Realizzato con l’aiuto dell’intelligenza artificiale.",
    procitaj: "Leggi",
    poslusaj: "Ascolta",
    sakrij: "Nascondi il testo",
    nemaSnimke: "La registrazione in questa lingua non è ancora disponibile.",
    prijevodUskoro: "Traduzione in arrivo — è mostrato il testo croato.",
    cuvajMjesto: "Come proteggere questo luogo",
    sveLokacije: "Tutti i luoghi",
    odaberiLokaciju: "Scegli un luogo e ascolta la sua storia.",
    nemaLokacije: "Questo luogo non esiste.",
    greskaUcitavanja: "Al momento non è possibile caricare le storie. Controlla la connessione e riprova.",
  },
  fr: {
    pogledajVideo: "Voir la vidéo",
    youtubeKanal: "Vidéos sur la chaîne YouTube de notre école",
    izvor: "Source",
    izradioAI: "Réalisé à l’aide de l’intelligence artificielle.",
    procitaj: "Lire",
    poslusaj: "Écouter",
    sakrij: "Masquer le texte",
    nemaSnimke: "L’enregistrement dans cette langue n’est pas encore disponible.",
    prijevodUskoro: "Traduction à venir — le texte croate est affiché.",
    cuvajMjesto: "Comment protéger ce lieu",
    sveLokacije: "Tous les lieux",
    odaberiLokaciju: "Choisissez un lieu et écoutez son histoire.",
    nemaLokacije: "Ce lieu n’existe pas.",
    greskaUcitavanja: "Les histoires ne peuvent pas être chargées pour le moment. Vérifiez la connexion et réessayez.",
  },
};

/** Vraća natpis na traženom jeziku (ili hrvatski ako ga nema). */
export function t(jezik, kljuc) {
  return TEKSTOVI[jezik]?.[kljuc] ?? TEKSTOVI[ZADANI_JEZIK][kljuc] ?? kljuc;
}
