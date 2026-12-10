// Článek (celek 13, K1): čistá logika bloku bez DOM. Stav, fáze, pořadí částí podle Summy, zápis do deníku.
// Ostrov: src/components/ostrovy/Clanek.svelte. Testy: tests/data/clanek.test.ts.
import type { TBlokClanek } from './bloky-schema';

/** Index možnosti „Odpovím po svém“ ve stavu bloku. */
export const VLASTNI = -1;

/**
 * Kde student v bloku je: odpovídá na hlavní námitku (`pokus`), čte Naproti tomu a Odpovídám (`telo`), nebo
 * má odkrytou i odpověď na svou námitku (`odpoved`).
 */
export type FazeClanku = 'pokus' | 'telo' | 'odpoved';

/** Uložený stav bloku v deníku (`bloky[id]`). */
export interface StavClanku {
  /** zvolená možnost (index), VLASTNI pro vlastní odpověď, nebo null */
  volba: number | null;
  /** text vlastní odpovědi */
  vlastni: string;
  faze: FazeClanku;
}

export const PRAZDNY_STAV: StavClanku = { volba: null, vlastni: '', faze: 'pokus' };

type Tvar = Pick<TBlokClanek, 'namitky' | 'moznosti' | 'odpovidam'> & { vlastni?: unknown };

/** Index hlavní námitky (na tu odpovídá student). */
export const hlavniNamitka = (b: Pick<TBlokClanek, 'namitky'>): number => b.namitky.findIndex((n) => n.hlavni);

/** Má blok třetí zastavení: odpověď autora na hlavní námitku? */
export const maOdpoved = (b: Pick<TBlokClanek, 'namitky'>): boolean => !!b.namitky[hlavniNamitka(b)]?.odpoved;

/** Poslední fáze bloku: s odpovědí na hlavní námitku `odpoved`, bez ní `telo`. */
export const konecClanku = (b: Pick<TBlokClanek, 'namitky'>): FazeClanku => (maOdpoved(b) ? 'odpoved' : 'telo');

/** Fáze po stisku hlavního tlačítka; poslední fáze zůstane. */
export function dalsiFaze(f: FazeClanku, b: Pick<TBlokClanek, 'namitky'>): FazeClanku {
  if (f === 'pokus') return 'telo';
  return konecClanku(b);
}

/** Smí student odpověď potvrdit? Zvolil možnost, nebo napsal vlastní odpověď. */
export function lzePotvrdit(s: StavClanku): boolean {
  if (s.volba === VLASTNI) return s.vlastni.trim().length > 0;
  return s.volba !== null;
}

const FAZE: FazeClanku[] = ['pokus', 'telo', 'odpoved'];

/** Přečte uložený stav a zahodí ho, když neodpovídá bloku (autor ubral možnost nebo pole na psaní). */
export function platnyStavClanku(s: unknown, b: Tvar): StavClanku | null {
  if (!s || typeof s !== 'object') return null;
  const x = s as Partial<StavClanku>;
  const vlastni = typeof x.vlastni === 'string' ? x.vlastni : '';
  let volba: number | null = null;
  if (x.volba === VLASTNI && b.vlastni) volba = VLASTNI;
  else if (typeof x.volba === 'number' && Number.isInteger(x.volba) && x.volba >= 0 && x.volba < b.moznosti.length) volba = x.volba;
  else if (x.volba !== null && x.volba !== undefined) return null;
  let faze: FazeClanku = FAZE.includes(x.faze as FazeClanku) ? (x.faze as FazeClanku) : 'pokus';
  if (faze === 'odpoved' && !maOdpoved(b)) faze = 'telo';
  const stav = { volba, vlastni, faze };
  // Odkrytý článek bez platné odpovědi by ukázal Tomáše dřív než studenta.
  if (faze !== 'pokus' && !lzePotvrdit(stav)) return null;
  return stav;
}

/** Text zápisu do deníku: zvolená možnost, nebo vlastní odpověď. */
export function zapisClanku(s: StavClanku, b: Pick<TBlokClanek, 'moznosti'>): string {
  if (s.volba === VLASTNI) return s.vlastni.trim();
  return s.volba === null ? '' : b.moznosti[s.volba].text;
}

/** Zpětná vazba ke studentově odpovědi. */
export function zpetnaClanku(s: StavClanku, b: Pick<TBlokClanek, 'moznosti'> & { vlastni?: { zpetna: string } }): string {
  if (s.volba === VLASTNI) return b.vlastni?.zpetna ?? '';
  return s.volba === null ? '' : b.moznosti[s.volba].zpetna;
}

const RADOVE = ['prvnímu', 'druhému', 'třetímu', 'čtvrtému', 'pátému', 'šestému', 'sedmému', 'osmému'];

/** Nadpis odpovědi k námitce podle Summy: „K prvnímu“, „K druhému“… (i je index od nuly). */
export const kNamitce = (i: number): string => `K ${RADOVE[i] ?? `${i + 1}.`}`;

/** Část článku v pořadí Summy. */
export type CastClanku =
  | { druh: 'namitka'; i: number; hlavni: boolean }
  | { druh: 'naprotiTomu' }
  | { druh: 'odpovidam' }
  | { druh: 'odpoved'; i: number; hlavni: boolean };

/**
 * Části článku v pořadí Summy, které jsou ve fázi vidět: námitky, Naproti tomu, Odpovídám, odpovědi k námitkám.
 * Námitky jsou vidět vždy; Naproti tomu a Odpovídám od fáze `telo`; odpovědi k námitkám až na konci, všechny naráz
 * a v pořadí námitek (blok je nepřehází, jen ty na rozbalení nechá zavřené).
 */
export function castiClanku(b: Pick<TBlokClanek, 'namitky' | 'odpovidam'>, faze: FazeClanku): CastClanku[] {
  const casti: CastClanku[] = b.namitky.map((n, i) => ({ druh: 'namitka', i, hlavni: n.hlavni }));
  if (faze === 'pokus') return casti;
  casti.push({ druh: 'naprotiTomu' });
  if (b.odpovidam) casti.push({ druh: 'odpovidam' });
  if (faze === 'odpoved') b.namitky.forEach((n, i) => n.odpoved && casti.push({ druh: 'odpoved', i, hlavni: n.hlavni }));
  return casti;
}
