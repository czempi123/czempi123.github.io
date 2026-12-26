// Stav prvků pro třídu (vzorové hodiny): počty hlasů, otevřené stopy a čas zapisuje učitel na plátně. Platí jen pro
// tuhle kartu prohlížeče (sessionStorage) a do deníku nepatří: je to výsledek třídy, ne odpověď studenta.
const PREDPONA = 'atlas-trida-';

export function nactiStav<T>(id: string, platny: (x: unknown) => x is T): T | null {
  try {
    const x: unknown = JSON.parse(sessionStorage.getItem(PREDPONA + id) ?? 'null');
    return platny(x) ? x : null;
  } catch {
    return null;
  }
}
export function ulozStav(id: string, stav: unknown): void {
  try {
    sessionStorage.setItem(PREDPONA + id, JSON.stringify(stav));
  } catch { /* bez úložiště platí stav jen na téhle stránce */ }
}
export function smazStav(id: string): void {
  try {
    sessionStorage.removeItem(PREDPONA + id);
  } catch { /* nic */ }
}

export const NEJVIC = 99;
/** Celé číslo 0 až 99 z čehokoli, co přijde z pole nebo úložiště. */
export const pocet = (x: unknown): number => {
  const n = Math.floor(Number(x));
  return Number.isFinite(n) ? Math.min(NEJVIC, Math.max(0, n)) : 0;
};
export type Pocty = Record<string, number>;
export const jsouPocty = (x: unknown): x is Pocty => !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every((n) => typeof n === 'number');
export const jsouPoctyKaret = (x: unknown): x is Record<string, number[]> =>
  !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every((r) => Array.isArray(r) && r.length === 6 && r.every((n) => typeof n === 'number'));
/** Čára v místnosti: pět míst mezi dvěma kraji, ke každé kartě pět počtů. */
export const MIST = 5;
export const jsouMista = (x: unknown): x is Record<string, number[]> =>
  !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every((r) => Array.isArray(r) && r.length === MIST && r.every((n) => typeof n === 'number'));
/** Žebřík „A proč?“: ke každému začátku odpovědi po příčkách a kde se třída zastavila. */
export interface StavZebriku { odpovedi: string[]; konec?: string }
export const jsouZebriky = (x: unknown): x is Record<string, StavZebriku> =>
  !!x && typeof x === 'object' && !Array.isArray(x) && Object.values(x).every((r) => !!r && typeof r === 'object' && jeSeznam((r as StavZebriku).odpovedi) && ['string', 'undefined'].includes(typeof (r as StavZebriku).konec));
export const jeSeznam = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');

export const soucet = (c: number[]): number => c.reduce((a, b) => a + b, 0);
/** „1 hlas“, „3 hlasy“, „12 hlasů“ */
export const hlasu = (n: number): string => `${n} ${n === 1 ? 'hlas' : n >= 2 && n <= 4 ? 'hlasy' : 'hlasů'}`;
/** Čas časomíry „4:05“. */
export const minuty = (s: number): string => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
