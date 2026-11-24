// Minutový film (větev film-0): čistá časová logika rámu Film.svelte, bez DOM a Astra.
// Film je řada záběrů s délkou v sekundách. Nepovinné zastavení stojí za záběrem `po` (číslováno od 1):
// film tam čeká na volbu studenta a záběry za ním jsou zamčené, dokud nezvolí. Uplynulý čas `t` se počítá
// od začátku filmu v sekundách; záběry mají indexy od 0.

export interface ZaberCasu {
  /** délka záběru v sekundách */
  delka: number;
}
export interface ZastaveniCasu {
  /** číslo záběru (od 1), za kterým film čeká na volbu */
  po: number;
}

/** Celková délka filmu v sekundách (i se záběry za zastavením). */
export function celkovaDelka(zabery: readonly ZaberCasu[]): number {
  return zabery.reduce((s, z) => s + z.delka, 0);
}

/** Čas začátku záběru `i` v sekundách. */
export function zacatekZaberu(zabery: readonly ZaberCasu[], i: number): number {
  let s = 0;
  for (let j = 0; j < Math.min(i, zabery.length); j++) s += zabery[j].delka;
  return s;
}

/** Index záběru, který běží v čase `t`; před začátkem první, po konci poslední. */
export function zaberVCase(zabery: readonly ZaberCasu[], t: number): number {
  if (!zabery.length) return 0;
  let s = 0;
  for (let i = 0; i < zabery.length; i++) {
    s += zabery[i].delka;
    if (t < s) return i;
  }
  return zabery.length - 1;
}

/** Kolik záběrů je teď k vidění: před volbou jen po zastavení, po volbě všechny. */
export function odemcenych(pocet: number, zastaveni: ZastaveniCasu | undefined, zvoleno: boolean): number {
  if (!zastaveni || zvoleno) return pocet;
  return Math.max(1, Math.min(zastaveni.po, pocet));
}

/** Je záběr `i` odemčený? */
export function jeOdemceny(i: number, pocet: number, zastaveni: ZastaveniCasu | undefined, zvoleno: boolean): boolean {
  return i >= 0 && i < odemcenych(pocet, zastaveni, zvoleno);
}

/** Čas, ve kterém přehrávání skončí: konec posledního odemčeného záběru (zastavení, nebo konec filmu). */
export function konecPrehravani(zabery: readonly ZaberCasu[], zastaveni: ZastaveniCasu | undefined, zvoleno: boolean): number {
  return zacatekZaberu(zabery, odemcenych(zabery.length, zastaveni, zvoleno));
}

/** Další záběr, nebo null, když další není odemčený (zastavení před volbou) nebo film končí. */
export function dalsiZaber(i: number, pocet: number, zastaveni: ZastaveniCasu | undefined, zvoleno: boolean): number | null {
  return i + 1 < odemcenych(pocet, zastaveni, zvoleno) ? i + 1 : null;
}

/** Předchozí záběr, nebo null na prvním. */
export function predchoziZaber(i: number): number | null {
  return i > 0 ? i - 1 : null;
}

/** Od začátku: první záběr, čas nula. */
export const OD_ZACATKU = { zaber: 0, t: 0 } as const;

/** Index záběru, za kterým film čeká (od 0), nebo null bez zastavení. */
export function zaberZastaveni(pocet: number, zastaveni: ZastaveniCasu | undefined): number | null {
  if (!zastaveni) return null;
  return Math.max(0, Math.min(zastaveni.po, pocet) - 1);
}

/** Čeká film v záběru `i` na volbu? (je na záběru zastavení a student ještě nezvolil) */
export function cekaNaVolbu(i: number, pocet: number, zastaveni: ZastaveniCasu | undefined, zvoleno: boolean): boolean {
  return !zvoleno && zaberZastaveni(pocet, zastaveni) === i;
}

/**
 * Jeden krok přehrávání: čas se posune o `dt` sekund, ale nejvýš na konec odemčené části.
 * `dobehl` říká, že film došel k zastavení nebo na konec a přehrávání se má zastavit.
 */
export function posunCasu(
  zabery: readonly ZaberCasu[],
  t: number,
  dt: number,
  zastaveni: ZastaveniCasu | undefined,
  zvoleno: boolean,
): { t: number; zaber: number; dobehl: boolean } {
  const konec = konecPrehravani(zabery, zastaveni, zvoleno);
  const nove = Math.min(Math.max(0, t + dt), konec);
  const dobehl = nove >= konec;
  const posledni = odemcenych(zabery.length, zastaveni, zvoleno) - 1;
  return { t: nove, zaber: Math.min(zaberVCase(zabery, nove), posledni), dobehl };
}

/** Délka filmu slovy pro hlavní tlačítko: „asi minuta“, „12 sekund“, „asi 2 minuty“. */
export function delkaSlovy(sekund: number): string {
  const s = Math.round(sekund);
  if (s < 45) return `${s} ${s === 1 ? 'sekunda' : s >= 2 && s <= 4 ? 'sekundy' : 'sekund'}`;
  if (s <= 80) return 'asi minuta';
  const m = Math.round(s / 60);
  return `asi ${m} ${m >= 2 && m <= 4 ? 'minuty' : 'minut'}`;
}

/** Ukazatel pod plátnem: „Záběr 3 z 8“ (počítá i zamčené záběry). */
export function ukazatelZaberu(i: number, pocet: number): string {
  return `Záběr ${i + 1} z ${pocet}`;
}

/** Uložený stav filmu v deníku (blok podle id). */
export interface StavFilmu {
  /** zvolená možnost zastavení, nebo null */
  volba: number | null;
  /** věta po filmu */
  veta: string;
  /** student došel na poslední záběr (věta po filmu se ukáže i po obnovení) */
  konec: boolean;
}

/** Neplatný nebo cizí stav filmu zahodí (možnost mimo rozsah, chybějící pole). */
export function platnyStavFilmu(s: unknown, pocetMoznosti: number): StavFilmu | undefined {
  if (!s || typeof s !== 'object') return undefined;
  const o = s as Record<string, unknown>;
  const volba = o.volba === null || o.volba === undefined ? null : o.volba;
  if (volba !== null && !(Number.isInteger(volba) && (volba as number) >= 0 && (volba as number) < pocetMoznosti)) return undefined;
  return {
    volba: volba as number | null,
    veta: typeof o.veta === 'string' ? o.veta : '',
    konec: o.konec === true,
  };
}
