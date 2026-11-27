// jezik.js — koji jezici postoje i koji je jezik posjetitelj odabrao.
//
// Jezik se NE kodira u QR. Jedan kod po lokaciji; jezik bira posjetitelj,
// a aplikacija ga pamti za sljedeću lokaciju.

export const ZADANI_JEZIK = "hr";

// Nazivi jezika pišu se na samom tom jeziku, da ih stranac prepozna.
export const JEZICI = [
  { kod: "hr", naziv: "Hrvatski" },
  { kod: "en", naziv: "English" },
  { kod: "de", naziv: "Deutsch" },
  { kod: "it", naziv: "Italiano" },
  { kod: "fr", naziv: "Français" },
];

const KLJUC = "ogrlica.jezik";
const podrzani = JEZICI.map((j) => j.kod);

/** Jezik s kojim se aplikacija otvara. */
export function pocetniJezik() {
  const spremljen = procitajSpremljen();
  if (podrzani.includes(spremljen)) return spremljen;

  // Prvi jezik iz postavki mobitela koji podržavamo (npr. "de-AT" → "de").
  for (const j of navigator.languages ?? [navigator.language]) {
    const kod = j?.slice(0, 2).toLowerCase();
    if (podrzani.includes(kod)) return kod;
  }
  return "en"; // stranac čiji jezik nemamo najvjerojatnije razumije engleski
}

/** Pamti odabrani jezik za sljedeće skeniranje. */
export function spremiJezik(kod) {
  if (!podrzani.includes(kod)) return;
  try {
    localStorage.setItem(KLJUC, kod);
  } catch {
    // privatni način preglednika ponekad ne dopušta spremanje — nije važno
  }
}

function procitajSpremljen() {
  try {
    return localStorage.getItem(KLJUC);
  } catch {
    return null;
  }
}
