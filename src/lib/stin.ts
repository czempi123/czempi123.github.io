// Stín pyramidy (profil Thaléta, kapitola Stín): geometrie, měření a texty kresby. Bez DOM, testy v tests/data/stin.test.ts.
// Podklad: docs/podklady/thales.md (Diogenés Laertios I, 27; Plútarchos, Hostina sedmi mudrců 2, 147a; rozměry Chufuovy
// pyramidy: Smarthistory, výška 146 m a základna přes 230 m).

/** Chufuova pyramida v Gíze, metry (původní výška a strana základny). */
export const PYRAMIDA = { vyska: 146, zakladna: 230 } as const;
const PULKA = PYRAMIDA.zakladna / 2;

/** Výška slunce nad obzorem ve stupních. */
export const SLUNCE = { min: 25, max: 75, krok: 1, vychozi: 30 } as const;
/** Výška studenta v centimetrech. */
export const VYSKA = { min: 100, max: 220, vychozi: 170 } as const;
/** O kolik se smí stín lišit od výšky, aby se to bralo jako stejná délka (provaz není pravítko). */
export const TOLERANCE = 0.04;

/** mer: hledá chvíli; kolik: ví kdy, hledá odkud; hotovo: výška je změřená a slunce zase volné. */
export type Faze = 'mer' | 'kolik' | 'hotovo';
export type Odkud = 'bliz' | 'stred' | 'dal';

const rad = (uhel: number) => (uhel * Math.PI) / 180;
const omez = (x: number, od: number, po: number) => Math.min(po, Math.max(od, x));

/** Délka stínu věci dané výšky; stejná jednotka jako výška. U pyramidy od místa přímo pod vrcholem. */
export const delkaStinu = (vyska: number, uhel: number) => vyska / Math.tan(rad(uhel));
/** Kus stínu pyramidy, který vyčnívá z jejího úpatí; vysoké slunce ho schová celý. */
export const videtStin = (uhel: number) => Math.max(0, delkaStinu(PYRAMIDA.vyska, uhel) - PULKA);
/** Je stín stejně dlouhý jako věc sama? */
export const stejneDlouhy = (uhel: number) => Math.abs(1 / Math.tan(rad(uhel)) - 1) <= TOLERANCE;

/** Kolik metrů naměří provaz, když je stín pyramidy stejně dlouhý jako ona, podle toho, odkud se měří. */
export const provaz = (odkud: Odkud) =>
  Math.round(PYRAMIDA.vyska + (odkud === 'bliz' ? -PULKA : odkud === 'dal' ? PULKA : 0));

/** Kolikrát je pyramida vyšší než student; stejný poměr mají v každou chvíli i jejich stíny. */
export const kolikrat = (vyskaCm: number) => Math.round((PYRAMIDA.vyska * 100) / vyskaCm);

/** Výška z pole: jen celé číslo v mezích, jinak null (kresba si nechá poslední platnou). */
export function vyskaZPole(text: string): number | null {
  if (!/^\d{3}$/.test(text.trim())) return null;
  const n = Number(text);
  return n >= VYSKA.min && n <= VYSKA.max ? n : null;
}

/** Rozvržení scény v jednotkách viewBoxu. */
export interface Scena {
  sirka: number; vyska: number;
  /** x osy pyramidy, y země pod ní a kolik jednotek je metr */
  osa: number; zem: number; metr: number;
  /** poloosy elipsy, po které jde slunce kolem vrcholu */
  sx: number; sy: number;
  /** student v popředí: x, y chodidel a kolik jednotek je 170 cm */
  clovekX: number; clovekY: number; clovek170: number;
}
export const SCENY: { siroka: Scena; uzka: Scena } = {
  siroka: { sirka: 1000, vyska: 540, osa: 400, zem: 400, metr: 1.45, sx: 330, sy: 146, clovekX: 660, clovekY: 498, clovek170: 104 },
  uzka: { sirka: 360, vyska: 400, osa: 128, zem: 262, metr: 0.68, sx: 104, sy: 120, clovekX: 178, clovekY: 370, clovek170: 64 },
};

export const vrchol = (s: Scena) => ({ x: s.osa, y: s.zem - PYRAMIDA.vyska * s.metr });

/** Kde na elipse stojí slunce: vždy na přímce, která jde přes vrchol pyramidy na konec stínu. */
export function polohaSlunce(s: Scena, uhel: number) {
  const c = Math.cos(rad(uhel));
  const i = Math.sin(rad(uhel));
  const r = 1 / Math.sqrt((c / s.sx) ** 2 + (i / s.sy) ** 2);
  const v = vrchol(s);
  return { x: v.x - r * c, y: v.y - r * i };
}

/** Výška slunce podle místa, kam ho student přetáhl (jednotky viewBoxu). */
export function uhelZBodu(s: Scena, x: number, y: number): number {
  const v = vrchol(s);
  const uhel = (Math.atan2(v.y - y, v.x - x) * 180) / Math.PI;
  // Za vrcholem nebo pod obzorem: nejbližší kraj, ne skok na druhou stranu.
  if (uhel < -90) return SLUNCE.max;
  return Math.round(omez(uhel, SLUNCE.min, SLUNCE.max));
}

const cislo = (n: number) => n.toLocaleString('cs-CZ', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
/** Délka stínu studenta: „170 cm“. */
export const stinStudenta = (vyskaCm: number, uhel: number) => Math.round(delkaStinu(vyskaCm, uhel));
export const vMetrech = (cm: number) => `${cislo(cm / 100)}\u00a0m`;

export const ODKUD: { id: Odkud; nazev: string }[] = [
  { id: 'bliz', nazev: 'Od úpatí na straně stínu' },
  { id: 'stred', nazev: 'Od místa pod vrcholem' },
  { id: 'dal', nazev: 'Od úpatí na druhé straně' },
];

export const UVODNI = 'Na vrchol s provazem nedosáhneš. Stín ale leží na zemi a měnit ho umí slunce. Posuň slunce tam, kde ti stín prozradí výšku pyramidy, a změř ho.';

/** Text po klepnutí na Změřit: co provaz ukázal a na co se podívat. */
export function poMereni(vyskaCm: number, uhel: number): string {
  const stin = stinStudenta(vyskaCm, uhel);
  if (stejneDlouhy(uhel)) {
    return 'Tvůj stín je teď stejně dlouhý jako ty. Slunce svítí na pyramidu stejně jako na tebe, takže i její stín měří tolik co ona. Odkud ho ale začneš měřit? Kus ho leží pod pyramidou.';
  }
  const ty = `Ty měříš ${vyskaCm}\u00a0cm a tvůj stín měl při měření ${stin}\u00a0cm.`;
  if (videtStin(uhel) === 0) return `${ty} Slunce stálo tak vysoko, že se stín pyramidy celý schoval pod ni. Kdy bude tvůj stín říkat pravdu?`;
  return stin > vyskaCm
    ? `${ty} Stín přeháněl, a u pyramidy přeháněl stejně. Kdy bude tvůj stín říkat pravdu?`
    : `${ty} Stín ubíral, a pyramidě ubíral stejně. Kdy bude tvůj stín říkat pravdu?`;
}

/** Text po volbě, odkud natáhnout provaz. */
export function poVolbe(odkud: Odkud, vyskaCm: number): string {
  const m = `${provaz(odkud)}\u00a0m`;
  if (odkud === 'bliz') return `Provaz ukázal ${m}. To je jen kus stínu, který z pyramidy vyčnívá. Tvůj stín začíná u tvých nohou, přímo pod hlavou. Kde začíná stín vrcholu?`;
  if (odkud === 'dal') return `Provaz ukázal ${m}. Přidal jsi celou šířku pyramidy, a z ní do stínu vrcholu patří jen půlka. Co leží přímo pod vrcholem?`;
  return `Provaz ukázal ${m}. Tak vysoká byla Chufuova pyramida, když ji dostavěli. Pohni teď znovu sluncem. Oba stíny se mění, ale ten její je pořád ${kolikrat(vyskaCm)}krát delší než tvůj.`;
}
