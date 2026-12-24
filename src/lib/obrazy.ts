// Příběh v obrazech (antika-dluh, K2): listování pěti obrazy s jednou otázkou uprostřed. Bez DOM, testy v
// tests/data/obrazy.test.ts. Místo je pořadí listu: obrazy a mezi nimi list s otázkou (před obrazem `pred`).
import type { TBlokObrazy } from './bloky-schema';

type Obrazy = Pick<TBlokObrazy, 'obrazy' | 'pred' | 'moznosti'>;
export type Misto = { druh: 'obraz'; i: number } | { druh: 'otazka' };

/** Pořadí listů: obrazy 1 až pred − 1, otázka, zbytek obrazů. */
export function mista(b: Pick<Obrazy, 'obrazy' | 'pred'>): Misto[] {
  const m: Misto[] = b.obrazy.map((_, i) => ({ druh: 'obraz', i }));
  m.splice(b.pred - 1, 0, { druh: 'otazka' });
  return m;
}
/** Nejzazší list, na který se dá jít: bez odpovědi končí listování otázkou, takže obraz za ní nic neprozradí. */
export const nejdal = (b: Pick<Obrazy, 'obrazy' | 'pred'>, volba: number | null): number => (volba === null ? b.pred - 1 : b.obrazy.length);

/** List po kroku o `o` (1 dál, −1 zpět), v mezích toho, co už se smí ukázat. */
export const posunList = (b: Pick<Obrazy, 'obrazy' | 'pred'>, kde: number, o: number, volba: number | null): number =>
  Math.min(nejdal(b, volba), Math.max(0, kde + o));

/** Kolik pixelů tahu otočí list; kratší tah ho vrátí. */
export const TAH_LISTU = 48;
/** Tah doleva jde dál, doprava zpět. */
export const krokTahu = (dx: number): -1 | 0 | 1 => (dx <= -TAH_LISTU ? 1 : dx >= TAH_LISTU ? -1 : 0);

/** Popisek listu pro čtečku a pro tlačítka v řadě. */
export function popisListu(b: Obrazy & { obrazy: { titulek: string }[] }, kde: number, volba: number | null = 0): string {
  const m = mista(b)[kde];
  if (m.druh === 'otazka') return 'Otázka pro tebe';
  // Titulek obrazu za otázkou by čtečce prozradil, jak to bylo dál.
  if (kde > nejdal(b, volba)) return `Obraz ${m.i + 1} z ${b.obrazy.length}, až po tvojí odpovědi`;
  return `Obraz ${m.i + 1} z ${b.obrazy.length}: ${b.obrazy[m.i].titulek}`;
}

export interface StavObrazu { kde: number; volba: number | null; dosel: boolean }
/** Uložený stav, jen když sedí na blok (YAML se mohl změnit). */
export function platnyStavObrazu(s: unknown, b: Obrazy): StavObrazu | null {
  if (!s || typeof s !== 'object') return null;
  const { kde, volba, dosel } = s as Partial<StavObrazu>;
  const v = volba ?? null;
  if (v !== null && (!Number.isInteger(v) || v < 0 || v >= b.moznosti.length)) return null;
  if (typeof kde !== 'number' || !Number.isInteger(kde) || kde < 0 || kde > nejdal(b, v)) return null;
  return { kde, volba: v, dosel: v !== null && dosel === true };
}
