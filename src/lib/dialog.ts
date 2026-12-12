// Logika bloku Dialog (celek 12, K1): stav rozhovoru, přepis výměn a co jde do deníku. Bez DOM a bez Astra,
// testy v tests/data/dialog.test.ts. Ostrov je src/components/ostrovy/Dialog.svelte.
//
// Rozhovor má 1 až 3 uzly. Uzel se ukáže, až student odpoví na předchozí (`dosazeno`). Odpověď na uzel je volba
// a u volby s doplňkem i volba doplňku. „Odpovědět jinak“ vrátí jen ten uzel; ostatní výměny zůstanou.
import type { TBlokDialog, TUzelDialogu, TVolbaDialogu } from './bloky-schema';

export interface OdpovedUzlu {
  volba: number;
  /** volba doplňující otázky; null, dokud na ni student neodpověděl */
  doplnek: number | null;
}

export interface StavDialogu {
  odpovedi: (OdpovedUzlu | null)[];
  /** kolik uzlů je vidět (1 až počet uzlů) */
  dosazeno: number;
}

type Blok = Pick<TBlokDialog, 'uzly'>;
type Replika = string | { text: string; misto: string };

/** Řádek přepisu: mluvčí, student („Ty“), nebo popis děje. */
export type Radek =
  | { druh: 'mluvci'; jmeno: string; text: string; misto?: string; proc?: string }
  | { druh: 'ty'; text: string }
  | { druh: 'scena'; text: string };

export const prazdnyStav = (blok: Blok): StavDialogu => ({ odpovedi: blok.uzly.map(() => null), dosazeno: 1 });

const textRepliky = (r: Replika) => (typeof r === 'string' ? r : r.text);
const mistoRepliky = (r: Replika) => (typeof r === 'string' ? undefined : r.misto);

function mluvci(jmeno: string, r: Replika, proc?: string): Radek {
  const misto = mistoRepliky(r);
  return { druh: 'mluvci', jmeno, text: textRepliky(r), ...(misto ? { misto } : {}), ...(proc ? { proc } : {}) };
}

/** Uzel je zodpovězený celý: volba, a má-li doplněk, i jeho volba. */
export function uzelHotovy(blok: Blok, stav: StavDialogu, i: number): boolean {
  const o = stav.odpovedi[i];
  if (!o) return false;
  return !blok.uzly[i].volby[o.volba]?.doplnek || o.doplnek !== null;
}

/** Na co uzel čeká: na volbu, na volbu doplňku, nebo na nic (hotovo). */
export function cekaNa(blok: Blok, stav: StavDialogu, i: number): 'volba' | 'doplnek' | null {
  const o = stav.odpovedi[i];
  if (!o) return 'volba';
  return uzelHotovy(blok, stav, i) ? null : 'doplnek';
}

/** Volby, ze kterých student právě vybírá (uzel, nebo doplněk zvolené volby). */
export function nabidka(blok: Blok, stav: StavDialogu, i: number): { text: string }[] {
  const c = cekaNa(blok, stav, i);
  if (c === 'volba') return blok.uzly[i].volby;
  if (c === 'doplnek') return blok.uzly[i].volby[stav.odpovedi[i]!.volba].doplnek!.volby;
  return [];
}

function posun(blok: Blok, stav: StavDialogu, i: number): number {
  return uzelHotovy(blok, stav, i) ? Math.min(blok.uzly.length, Math.max(stav.dosazeno, i + 2)) : stav.dosazeno;
}

/** Student vybral volbu `k` v uzlu `i` (nebo v jeho doplňku, když na něj uzel čeká). */
export function zvol(blok: Blok, stav: StavDialogu, i: number, k: number): StavDialogu {
  if (i >= stav.dosazeno) return stav;
  const c = cekaNa(blok, stav, i);
  if (c === null || k < 0 || k >= nabidka(blok, stav, i).length) return stav;
  const odpovedi = [...stav.odpovedi];
  odpovedi[i] = c === 'volba' ? { volba: k, doplnek: null } : { ...odpovedi[i]!, doplnek: k };
  const novy = { ...stav, odpovedi };
  return { ...novy, dosazeno: posun(blok, novy, i) };
}

/** „Odpovědět jinak“: uzel znovu čeká na volbu, ostatní výměny i viditelné uzly zůstanou. */
export function odpovedetJinak(stav: StavDialogu, i: number): StavDialogu {
  const odpovedi = [...stav.odpovedi];
  odpovedi[i] = null;
  return { ...stav, odpovedi };
}

/** Celý rozhovor je dokončený. */
export const hotovo = (blok: Blok, stav: StavDialogu): boolean => blok.uzly.every((_, i) => uzelHotovy(blok, stav, i));

/** Řádek studenta: jeho volba, nebo popis děje (mlčení). */
function radekStudenta(v: { text: string; scena?: string }): Radek {
  return v.scena ? { druh: 'scena', text: v.scena } : { druh: 'ty', text: v.text };
}

/**
 * Přepis uzlu `i`: scéna, (připomenutí), replika mluvčího, a po volbě řádek studenta, odpověď, doplněk a návrat.
 * `pripominka` je uložená odpověď z dřívějšího bloku (text volby), nebo null, když žádná není.
 */
export function prepisUzlu(blok: Blok, stav: StavDialogu, i: number, pripominka: string | null = null): Radek[] {
  const u: TUzelDialogu = blok.uzly[i] as TUzelDialogu;
  const radky: Radek[] = [];
  if (u.scena) radky.push({ druh: 'scena', text: u.scena });
  if (u.pripomen) {
    radky.push(mluvci(u.mluvci, pripominka ? `${u.pripomen.uvod} „${pripominka}“` : u.pripomen.bez));
  }
  radky.push(mluvci(u.mluvci, u.replika));
  const o = stav.odpovedi[i];
  if (!o) return radky;
  const v: TVolbaDialogu = u.volby[o.volba];
  radky.push(radekStudenta(v));
  if (v.predOdpovedi) radky.push({ druh: 'scena', text: v.predOdpovedi });
  const kdo = v.mluvci ?? u.mluvci;
  if (v.odpoved) radky.push(mluvci(kdo, v.odpoved, v.proc));
  if (v.doplnek) {
    radky.push(mluvci(kdo, v.doplnek.replika, v.odpoved ? undefined : v.proc));
    if (o.doplnek === null) return radky;
    const d = v.doplnek.volby[o.doplnek];
    radky.push({ druh: 'ty', text: d.text });
    radky.push(mluvci(kdo, d.odpoved, d.proc));
  }
  radky.push(mluvci(u.mluvci, u.navrat));
  return radky;
}

/** Uzel, jehož odpověď jde do deníku (nejvýš jeden), nebo -1. Chybějící `ukladat` znamená false. */
export const ukladanyUzel = (blok: Blok): number => blok.uzly.findIndex((u) => u.ukladat === true);

/** Zápis do deníku: jen z uzlu s ukladat: true, a jen když na něj student odpověděl. Jinak null. */
export function zapisDialogu(blok: Blok, stav: StavDialogu): { otazka: string; odpoved: string } | null {
  const i = ukladanyUzel(blok);
  if (i < 0) return null;
  const o = stav.odpovedi[i];
  if (!o) return null;
  const u = blok.uzly[i];
  return { otazka: `${u.mluvci}: ${textRepliky(u.replika)}`, odpoved: u.volby[o.volba].text };
}
