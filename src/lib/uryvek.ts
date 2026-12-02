// Úryvek s otázkou (celek 11, K1): čistá logika bloku bez DOM. Stav bloku, fáze, zápis do deníku a co se kde ukáže.
// Ostrov: src/components/ostrovy/Uryvek.svelte. Testy: tests/data/uryvek.test.ts.
import type { TBlokUryvek, TVetaUryvku } from './bloky-schema';

/** Uložený stav bloku v deníku (`bloky[id]`). */
export interface StavUryvku {
  /** věta, kterou student označil (před potvrzením se dá měnit) */
  vyber: number | null;
  /** první věta je potvrzená a zapsaná v deníku */
  potvrzeno: boolean;
  /** zvolený důvod „Proč zrovna tahle?“, nebo null */
  duvod: number | null;
  /** otázka na důvod je za ním (zvolil, nebo přeskočil) */
  duvodHotovo: boolean;
  /** věty, které student zkusil, v pořadí; první je ta potvrzená */
  oznacene: number[];
  /** věta, jejíž zpětná vazba je právě vidět */
  posledni: number | null;
  /** odpovídající věty jsou zvýrazněné a je vidět Co z toho plyne */
  odkryto: boolean;
}

export const PRAZDNY_STAV: StavUryvku = { vyber: null, potvrzeno: false, duvod: null, duvodHotovo: false, oznacene: [], posledni: null, odkryto: false };

/** Kde student v bloku je: čte a hledá větu, odpovídá na Proč zrovna tahle?, zkouší další věty, nebo je odkryto. */
export type FazeUryvku = 'cteni' | 'duvod' | 'zkouseni' | 'odkryto';

export function fazeUryvku(s: StavUryvku, maDuvody: boolean): FazeUryvku {
  if (!s.potvrzeno) return 'cteni';
  if (maDuvody && !s.duvodHotovo) return 'duvod';
  return s.odkryto ? 'odkryto' : 'zkouseni';
}

const indexVety = (x: unknown, pocet: number): x is number => typeof x === 'number' && Number.isInteger(x) && x >= 0 && x < pocet;

/** Přečte uložený stav a zahodí ho, když neodpovídá bloku (autor ubral větu nebo důvod). */
export function platnyStavUryvku(s: unknown, pocetVet: number, pocetDuvodu: number): StavUryvku | null {
  if (!s || typeof s !== 'object') return null;
  const x = s as Partial<StavUryvku>;
  const vyber = indexVety(x.vyber, pocetVet) ? x.vyber : null;
  const potvrzeno = x.potvrzeno === true && vyber !== null;
  const oznacene = Array.isArray(x.oznacene) ? [...new Set(x.oznacene.filter((i): i is number => indexVety(i, pocetVet)))] : [];
  if (potvrzeno && oznacene[0] !== vyber) return null;
  if (!potvrzeno && oznacene.length) return null;
  const posledni = indexVety(x.posledni, pocetVet) && oznacene.includes(x.posledni) ? x.posledni : (oznacene.at(-1) ?? null);
  return {
    vyber,
    potvrzeno,
    duvod: potvrzeno && indexVety(x.duvod, pocetDuvodu) ? x.duvod : null,
    duvodHotovo: potvrzeno && x.duvodHotovo === true,
    oznacene,
    posledni,
    odkryto: potvrzeno && x.odkryto === true,
  };
}

/** Potvrdí první označenou větu. */
export function potvrd(s: StavUryvku): StavUryvku {
  if (s.vyber === null || s.potvrzeno) return s;
  return { ...s, potvrzeno: true, oznacene: [s.vyber], posledni: s.vyber };
}

/** Další věta po potvrzení: ukáže se její zpětná vazba a přibude mezi zkoušené (podruhé se nepřidá). */
export function zkus(s: StavUryvku, i: number): StavUryvku {
  if (!s.potvrzeno) return { ...s, vyber: i };
  return { ...s, oznacene: s.oznacene.includes(i) ? s.oznacene : [...s.oznacene, i], posledni: i };
}

/** Text zápisu do deníku: první označená věta v uvozovkách a její místo („II, 8, 16“). */
export function zapisUryvku(v: Pick<TVetaUryvku, 'text' | 'misto'>): string {
  return `„${v.text.trim()}“ (${v.misto})`;
}

/**
 * Titulek zpětné vazby: začátek věty v uvozovkách, nejvýš `slov` slov. Kratší věta celá bez tečky na konci.
 * Čárka nebo středník na konci useknutého začátku zmizí.
 */
export function zacatekVety(text: string, slov = 5): string {
  const s = text.trim().split(/\s+/);
  if (s.length <= slov + 1) return `„${s.join(' ').replace(/[.…]+$/, '')}“`;
  return `„${s.slice(0, slov).join(' ').replace(/[,;:]+$/, '')}…“`;
}

/** Odpovídající věty bloku (indexy). */
export const odpovidajici = (b: Pick<TBlokUryvek, 'vety'>): number[] => b.vety.flatMap((v, i) => (v.odpovida ? [i] : []));

/** Našel student všechny odpovídající věty? */
export const nalezenoVse = (b: Pick<TBlokUryvek, 'vety'>, s: Pick<StavUryvku, 'oznacene'>): boolean =>
  odpovidajici(b).every((i) => s.oznacene.includes(i));

/** Místo se po odkrytí píše jen u první věty každého místa, aby se „II, 8, 16“ neopakovalo pětkrát po sobě. */
export function ukazatMisto(vety: Pick<TVetaUryvku, 'misto'>[], i: number): boolean {
  return i === 0 || vety[i].misto !== vety[i - 1].misto;
}

/** Odstavce úryvku: indexy vět, nový odstavec začíná větou s `odstavec: true`. */
export function odstavceUryvku(vety: Pick<TVetaUryvku, 'odstavec'>[]): number[][] {
  const ven: number[][] = [];
  vety.forEach((v, i) => {
    if (i === 0 || v.odstavec) ven.push([]);
    ven[ven.length - 1].push(i);
  });
  return ven;
}
