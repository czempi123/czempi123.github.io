// Společný portrét dvou rovnocenných osob (celek 15, K2: Abelárd a Héloïsa). Čisté funkce bez DOM a Astra:
// pořadí dvojice, strana pisatele dopisu, dopisy osoby pro její kartu v hlavičce, místa, kde se životy potkaly,
// a kontrola frontmatteru. Šablonu skládají HlavickaDvojice.astro, Kapitola.astro (od, komu) a DvaZivotyDvojice.astro.
// Rovnocennost: žádná osoba není „hlavní“. Pořadí na stránce je časové (kdo se narodil dřív, stojí vlevo a píše
// zleva), ne podle toho, kdo je v `osoba` a kdo v `dalsi`; obě karty i obě strany dopisů vypadají stejně.
import type { TOsoba } from './schema';
import { zivotOsoby, ROLE_MISTA } from './cas-mapy';
import { rok, rozpeti } from './casy';

const fmtRok = (r: number) => rok(r, 'jen-pnl');

type OsobaDvojice = Pick<TOsoba, 'id' | 'narozen' | 'zemrel' | 'aktivni'>;

/** Začátek života (nebo činnosti) pro řazení; bez dat na konec. */
const zacatek = (o: OsobaDvojice) => zivotOsoby(o)?.od ?? Number.POSITIVE_INFINITY;

/** Dvojice v časovém pořadí: dřív narozený první, při shodě podle id. */
export function poradiDvojice<T extends OsobaDvojice>(osoby: readonly T[]): T[] {
  return [...osoby].sort((x, y) => zacatek(x) - zacatek(y) || x.id.localeCompare(y.id));
}

/** Strana pisatele: „a“ = dřív narozený z dvojice (vlevo), „b“ = druhý (vpravo). Strana je stálá pro všechny dopisy. */
export function stranaDopisu(od: OsobaDvojice, komu: OsobaDvojice): 'a' | 'b' {
  return poradiDvojice([od, komu])[0].id === od.id ? 'a' : 'b';
}

export interface KapitolaDopisu { cislo: string; kotva: string; nazev: string; od?: string; komu?: string; adresat?: string }

/** Dopisy, které osoba napsala, v pořadí kapitol (odkazy na kartě osoby v hlavičce). */
export function dopisyOsoby(kapitoly: readonly KapitolaDopisu[], id: string): KapitolaDopisu[] {
  return kapitoly.filter((k) => k.od === id);
}

type Pobyt = TOsoba['mista'][number];
/** „studium asi 1100–1117“, „narození 1079“, „působení“: role a čas pobytu. */
export function popisPobytu(m: Pobyt): string {
  const asi = m.priblizne ? 'asi ' : '';
  const cas = m.rok !== undefined ? fmtRok(m.rok)
    : m.od !== undefined && m.do !== undefined ? rozpeti(m.od, m.do)
    : m.od !== undefined ? `od ${fmtRok(m.od)}`
    : m.do !== undefined ? `do ${fmtRok(m.do)}`
    : '';
  return cas ? `${ROLE_MISTA[m.role]} ${asi}${cas}` : ROLE_MISTA[m.role];
}

export interface SpolecneMisto { misto: string; a: string[]; b: string[] }

/**
 * Místa, kde žili oba (Paříž, Paraclet): id místa a u každé osoby role s časem. Pořadí podle prvního roku
 * kohokoli z dvojice; místa bez roku na konec. `a` a `b` jsou osoby v časovém pořadí (poradiDvojice).
 */
export function spolecnaMista(a: Pick<TOsoba, 'mista'>, b: Pick<TOsoba, 'mista'>): SpolecneMisto[] {
  const vB = new Set(b.mista.map((m) => m.misto));
  const ids = [...new Set(a.mista.map((m) => m.misto))].filter((id) => vB.has(id));
  const prvni = (id: string) => Math.min(...[...a.mista, ...b.mista].filter((m) => m.misto === id).map((m) => m.rok ?? m.od ?? m.do ?? Number.POSITIVE_INFINITY));
  return ids
    .sort((x, y) => prvni(x) - prvni(y))
    .map((id) => ({
      misto: id,
      a: a.mista.filter((m) => m.misto === id).map(popisPobytu),
      b: b.mista.filter((m) => m.misto === id).map(popisPobytu),
    }));
}

/** Chyby frontmatteru společného portrétu: rovnocenná dvojice má právě dvě osoby, dopis píše jedna druhé. */
export function chybyDvojice(fm: { osoba: string; dalsi?: string[]; rovnocenni?: true; kapitoly: readonly KapitolaDopisu[] }): string[] {
  const chyby: string[] = [];
  const osoby = [fm.osoba, ...(fm.dalsi ?? [])];
  if (fm.rovnocenni && osoby.length !== 2) chyby.push(`rovnocenni: true chce právě dvě osoby, stránka má ${osoby.length}`);
  for (const k of fm.kapitoly) {
    if (!k.od && !k.komu && !k.adresat) continue;
    if (!fm.rovnocenni) { chyby.push(`kapitola ${k.cislo}: dopis (od, komu) patří jen do společného portrétu (rovnocenni: true)`); continue; }
    if (!k.od) chyby.push(`kapitola ${k.cislo}: dopis potřebuje pisatele (od)`);
    if (!k.komu === !k.adresat) chyby.push(`kapitola ${k.cislo}: dopis má buď komu (osoba stránky), nebo adresat (text)`);
    else if (k.od && k.od === k.komu) chyby.push(`kapitola ${k.cislo}: od a komu je táž osoba`);
    for (const id of [k.od, k.komu]) if (id && !osoby.includes(id)) chyby.push(`kapitola ${k.cislo}: „${id}“ není osoba stránky`);
  }
  return chyby;
}
