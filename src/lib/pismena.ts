// Stejná písmena (profil Démokrita): přeskládání čtyř písmen a tři rozdíly mezi atomy. Bez DOM, testy v tests/data/pismena.test.ts.
// Podklad: docs/podklady/antika-dluh.md › c), tvrzení 4 (Aristotelés, Metafyzika I, 4, 985b13–19: tvar A a N, pořadí AN a NA)
// a 5 (O vzniku a zániku I, 2, 315b14–15: tragédie i komedie ze stejných písmen). Slova kost, skot a stok jsou naše.
// Aristotelův příklad na polohu mají rukopisy různě, proto je na polohu náš: otočené d je p.

export const START = ['T', 'O', 'K', 'S'] as const;
export type Slovo = 'kost' | 'skot' | 'stok';
export const SLOVA: { id: Slovo; napoveda: string; po: string }[] = [
  { id: 'kost', napoveda: 'Pes ji zahrabe na zahradě.', po: 'Kost.' },
  { id: 'skot', napoveda: 'Krávy, býci a telata jedním slovem.', po: 'Skot.' },
  { id: 'stok', napoveda: 'Místo, kde se stékají vody.', po: 'Stok.' },
];

export const slovo = (p: readonly string[]) => p.join('').toLowerCase();
export const jeSlovo = (p: readonly string[]): Slovo | null => SLOVA.find((s) => s.id === slovo(p))?.id ?? null;

/** Prohodí písmena na dvou místech; místo mimo řadu nic nezmění. */
export function prohod(p: readonly string[], a: number, b: number): string[] {
  const n = [...p];
  if (a === b || !(a in n) || !(b in n)) return n;
  [n[a], n[b]] = [n[b], n[a]];
  return n;
}

export const UVODNI = 'Máš čtyři písmena. Klepni na dvě a prohodí se. Schovávají se v nich tři slova.';

export function popisPismen(p: readonly string[], nalezeno: readonly Slovo[], novy: boolean): string {
  const s = jeSlovo(p);
  const zbyva = SLOVA.length - nalezeno.length;
  if (!s) {
    const nic = `${p.join('')} nic neznamená.`;
    return zbyva === 0 ? `${nic} Písmena jsou ale pořád stejná.` : `${nic} ${zbyva === 1 ? 'Chybí ještě jedno slovo.' : zbyva === 2 ? 'Chybí ještě dvě slova.' : 'Zkus prohodit jiná dvě.'}`;
  }
  const jmeno = SLOVA.find((x) => x.id === s)!.po;
  if (zbyva === 0) return `${jmeno} Zvíře, kus těla a voda, a přitom ani jedno písmeno nepřibylo. Podle Démokrita vznikají stejně i věci: atomy zůstávají, mění se jen to, jak jsou poskládané.`;
  if (!novy) return `${jmeno} To už máš. ${zbyva === 1 ? 'Chybí ještě jedno slovo.' : 'Chybí ještě dvě slova.'}`;
  return zbyva === 2 ? `${jmeno} Teď z týchž písmen slož něco úplně jiného.` : `${jmeno} Nic nepřibylo a nic neubylo. Zbývá poslední slovo.`;
}

/** Tři rozdíly mezi atomy podle Aristotelova výkladu Démokrita. */
export const ROZDILY = [
  { id: 'tvar', nazev: 'Tvar', vlevo: 'A', vpravo: 'N' },
  { id: 'poradi', nazev: 'Pořadí', vlevo: 'AN', vpravo: 'NA' },
  { id: 'poloha', nazev: 'Poloha', vlevo: 'd', vpravo: 'p' },
] as const;
export const POPIS_ROZDILU = 'Atomy se podle Démokrita liší jen tvarem, pořadím a polohou. Aristotelés to vysvětloval na písmenech: A není N a AN není NA. Otoč ještě poslední písmeno.';
export const POPIS_OTOCENI = 'Stačilo písmeno otočit a čteš jiné. Jinde Aristotelés připomíná, že ze stejných písmen vzniká tragédie i komedie. Co všechno by šlo poskládat z atomů, které máš v ruce?';
