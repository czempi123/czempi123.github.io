// Závod s želvou (pokus Achilleus a želva): doběhy, kamera a texty kresby. Bez DOM, testy v tests/data/zavod.test.ts.
// Podklad: docs/podklady/antika-dluh.md › b). Důkaz podává Aristotelés (Fyzika VI, 9, 239b14–18); čísla (10 m/s, 1 m/s,
// náskok 90 m) jsou naše, aby se potkali přesně v desáté sekundě na stém metru.
// Doběh n končí v čase 10 − 10^(1 − n) a do setkání pak zbývá 10^(2 − n) metrů: každý další obrázek je týž, jen desetkrát
// bližší. Proto se kamera přibližuje kolem místa setkání a student vidí pořád stejný náskok.

export const RYCHLOST = { achilleus: 10, zelva: 1 } as const;
export const NASKOK = 90;
/** kde a kdy se potkají */
export const SETKANI = { metr: 100, cas: 10 } as const;
/** kam až pustíme čas (s) */
export const KONEC_CASU = 12;
/** kolik doběhů jde naklepat; další už by se měřily v tisícinách milimetru */
export const DOBEHU = 6;
/** od kolikátého doběhu jde pustit čas: napřed si student zkusí, že náskok nemizí */
export const CAS_OD = 3;

export const achilleus = (t: number) => RYCHLOST.achilleus * t;
export const zelva = (t: number) => NASKOK + RYCHLOST.zelva * t;

/** Čas od startu na konci n-tého doběhu. */
export const casDobehu = (n: number) => (n <= 0 ? 0 : SETKANI.cas - 10 ** (1 - n));
/** Jak dlouho n-tý doběh trval. */
export const trvaniDobehu = (n: number) => 9 * 10 ** (1 - n);
/** Náskok želvy po n-tém doběhu v metrech. */
export const naskokPo = (n: number) => NASKOK / 10 ** n;

// ─── Kamera ───────────────────────────────────────────────────────────────────

export const PLATNO = { sirka: 400, vyska: 200, zem: 142 } as const;
/** Výřez dráhy: který metr stojí u bodu X0 a kolik jednotek má metr. */
export interface Vyrez { levy: number; metr: number }
/** kde stojí Achilleus na začátku každého doběhu a kde by se potkali */
export const X0 = 56;
const DELKA = 290;

/** Výřez po n-tém doběhu: od Achillea k místu setkání. */
export const vyrezDobehu = (n: number): Vyrez => ({ levy: SETKANI.metr - 10 ** (2 - n), metr: DELKA / 10 ** (2 - n) });
/** Celá dráha pro spuštěný čas. */
export const CELA_DRAHA: Vyrez = { levy: 0, metr: 290 / 120 };
export const naPlatne = (v: Vyrez, metr: number) => X0 + (metr - v.levy) * v.metr;

/** Výřez mezi dvěma: měřítko roste plynule (geometricky) a bod setkání jede rovně. */
export function mezi(a: Vyrez, b: Vyrez, k: number): Vyrez {
  const metr = a.metr * (b.metr / a.metr) ** k;
  const xa = naPlatne(a, SETKANI.metr);
  const xb = naPlatne(b, SETKANI.metr);
  const x = xa + (xb - xa) * k;
  return { metr, levy: SETKANI.metr - (x - X0) / metr };
}

/** Značky na zemi ve výřezu: metry a popisek. Krok je desetina nebo pětina šířky, na celé dráze dvacet metrů. */
export function znacky(v: Vyrez): { metr: number; hlavni: boolean }[] {
  const sire = (PLATNO.sirka - X0) / v.metr;
  const krok = 10 ** Math.floor(Math.log10(sire) - 0.5);
  const od = Math.ceil((v.levy - X0 / v.metr) / krok);
  const po = Math.floor((v.levy + sire) / krok);
  return Array.from({ length: Math.max(0, po - od + 1) }, (_, i) => od + i)
    .filter((i) => i >= 0)
    .map((i) => ({ metr: i * krok, hlavni: i % 5 === 0 }));
}

// ─── Čísla a texty ────────────────────────────────────────────────────────────

const cislo = (n: number, mist: number) => n.toLocaleString('cs-CZ', { minimumFractionDigits: mist, maximumFractionDigits: mist });
const cele = (n: number) => Math.round(n * 1e6) / 1e6;

/** „9 m“, „90 cm“, „9 mm“, „0,09 mm“ */
export function delka(m: number): string {
  if (m >= 1) return `${cele(m).toLocaleString('cs-CZ', { maximumFractionDigits: m >= 9.95 ? 0 : 1 })}\u00a0m`;
  if (m >= 0.0099) return `${Math.round(m * 100)}\u00a0cm`;
  const mm = cele(m * 1000);
  return `${mm.toLocaleString('cs-CZ', { maximumFractionDigits: 3 })}\u00a0mm`;
}
/** Čas od startu po n-tém doběhu bez zaokrouhlení: 9 s, 9,9 s, 9,99 s… */
export const casTextem = (n: number) => `${cislo(casDobehu(n), Math.max(0, n - 1))}\u00a0s`;
export const sekundy = (t: number) => `${cislo(t, 1)}\u00a0s`;

export const UVODNI = 'Achilleus uběhne deset metrů za sekundu, želva jen jeden. Dostala ale náskok 90 metrů. Pošli ho tam, kde želva stojí teď.';

/** Text po n-tém doběhu. */
export function popisDobehu(n: number): string {
  if (n === 0) return UVODNI;
  const nas = delka(naskokPo(n));
  if (n === 1) return `Achilleus je tam, odkud želva vyšla. Trvalo mu to devět sekund a ona mezitím popolezla o ${nas}. Zkus to znovu.`;
  if (n === 2) return `Doběhl na místo, kde byla před chvílí. Želva už tam není, má náskok ${nas}.`;
  if (n === 3) return `Obrázek vypadá pořád stejně, jen se na něj díváš z desetkrát větší blízky. Náskok: ${nas}.`;
  if (n < DOBEHU) return `Zase o kousek pozdě. Náskok: ${nas}. Kolik doběhů ještě zbývá?`;
  return `Náskok ${nas}, asi jako tloušťka vlasu. Takhle se dá klepat do večera a želva bude pořád vepředu.`;
}

/** Text při spuštěném čase; stejný pro celý úsek, aby ho čtečka nečetla každou desetinu. */
export function popisCasu(t: number): string {
  if (t < SETKANI.cas - 0.05) return 'Teď Achilleus žádná místa nepočítá, jen běží.';
  if (t <= SETKANI.cas + 0.05) return 'Deset sekund, sto metrů: Achilleus a želva jsou přesně vedle sebe.';
  if (t < KONEC_CASU - 0.05) return 'Achilleus je před želvou.';
  return 'V desáté sekundě byli na stém metru vedle sebe, teď vede Achilleus o 18 metrů. Do deseti sekund se vešly všechny doběhy, i ty, které nikdo nenaklepal. Který krok důkazu tedy neplatí?';
}
