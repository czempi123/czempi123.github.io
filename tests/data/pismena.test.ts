// Stejná písmena (src/lib/pismena.ts): tatáž čtyři písmena, tři slova a rozdíly mezi atomy podle Aristotela.
import { describe, expect, it } from 'vitest';
import { POPIS_OTOCENI, POPIS_ROZDILU, ROZDILY, SLOVA, START, jeSlovo, popisPismen, prohod, type Slovo } from '../../src/lib/pismena';

const serad = (s: string) => [...s.toLowerCase()].sort().join('');

it('všechna tři slova jsou z týchž čtyř písmen a začátek slovo není', () => {
  for (const s of SLOVA) expect(serad(s.id), s.id).toBe(serad(START.join('')));
  expect(jeSlovo(START)).toBeNull();
});

describe('prohazování', () => {
  it('prohodí dvě místa a původní řadu nechá', () => {
    const p = [...START];
    expect(prohod(p, 0, 2)).toEqual(['K', 'O', 'T', 'S']);
    expect(p).toEqual([...START]);
  });
  it('mimo řadu nic nezmění', () => expect(prohod(START, 0, 7)).toEqual([...START]));
});

describe('texty', () => {
  const kost = ['K', 'O', 'S', 'T'];
  it('počítá, kolik slov chybí', () => {
    expect(popisPismen(START, [], false)).toBe('TOKS nic neznamená. Zkus prohodit jiná dvě.');
    expect(popisPismen(START, ['kost'], false)).toContain('Chybí ještě dvě slova.');
    expect(popisPismen(kost, ['kost', 'skot'], false)).toContain('Chybí ještě jedno slovo.');
  });
  it('Démokritos přijde až s posledním slovem', () => {
    expect(popisPismen(kost, ['kost'], true)).not.toContain('Démokrit');
    expect(popisPismen(kost, ['skot', 'stok', 'kost'] as Slovo[], true)).toContain('Podle Démokrita');
  });
  it('tvar a pořadí jsou Aristotelovy příklady, třetí (Z) se nepoužívá', () => {
    expect(ROZDILY.map((r) => r.vlevo + r.vpravo)).toEqual(['AN', 'ANNA', 'dp']);
    expect(POPIS_ROZDILU + POPIS_OTOCENI).not.toMatch(/\bZ\b/);
  });
});
