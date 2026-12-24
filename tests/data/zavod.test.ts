// Závod s želvou (src/lib/zavod.ts): tabulka doběhů z podkladů, spuštěný čas, kamera, která po každém doběhu ukáže totéž.
import { describe, expect, it } from 'vitest';
import {
  CELA_DRAHA, DOBEHU, KONEC_CASU, NASKOK, PLATNO, SETKANI, UVODNI, achilleus, casDobehu, casTextem, delka, mezi, naPlatne,
  naskokPo, popisCasu, popisDobehu, trvaniDobehu, vyrezDobehu, zelva, znacky,
} from '../../src/lib/zavod';

const dobehy = Array.from({ length: DOBEHU }, (_, i) => i + 1);
const slova = (s: string) => s.trim().split(/\s+/).length;
const vety = (s: string) => s.split(/(?<=[.?!])\s+/).filter(Boolean);

describe('doběhy', () => {
  it('tabulka z podkladů: trvání a náskok potom', () => {
    expect([1, 2, 3, 4].map((n) => Number(trvaniDobehu(n).toFixed(6)))).toEqual([9, 0.9, 0.09, 0.009]);
    expect([1, 2, 3, 4, 5, 6].map((n) => delka(naskokPo(n)))).toEqual(['9\u00a0m', '90\u00a0cm', '9\u00a0cm', '9\u00a0mm', '0,9\u00a0mm', '0,09\u00a0mm']);
    expect([0, 1, 2, 3].map(casTextem)).toEqual(['0\u00a0s', '9\u00a0s', '9,9\u00a0s', '9,99\u00a0s']);
  });
  it('Achilleus vždy doběhne tam, kde želva byla na začátku doběhu, a náskok nikdy nezmizí', () => {
    for (const n of dobehy) {
      expect(achilleus(casDobehu(n))).toBeCloseTo(zelva(casDobehu(n - 1)), 9);
      expect(zelva(casDobehu(n)) - achilleus(casDobehu(n))).toBeCloseTo(naskokPo(n), 9);
      expect(casDobehu(n)).toBeCloseTo(casDobehu(n - 1) + trvaniDobehu(n), 9);
      expect(casDobehu(n)).toBeLessThan(SETKANI.cas);
    }
  });
});

describe('spuštěný čas', () => {
  it('v desáté sekundě jsou oba na stém metru, ve dvanácté vede Achilleus o 18 metrů', () => {
    expect(zelva(0)).toBe(NASKOK);
    expect([achilleus(10), zelva(10)]).toEqual([100, 100]);
    expect(achilleus(KONEC_CASU) - zelva(KONEC_CASU)).toBe(18);
    expect(popisCasu(KONEC_CASU)).toContain('o 18 metrů');
    expect(popisCasu(10)).toContain('vedle sebe');
    expect(popisCasu(9.9)).not.toContain('vedle sebe');
  });
});

describe('kamera', () => {
  it('po každém doběhu stojí oba na stejném místě plátna', () => {
    const kde = (n: number) => [achilleus(casDobehu(n)), zelva(casDobehu(n))].map((m) => naPlatne(vyrezDobehu(n), m));
    for (const n of dobehy) kde(n).forEach((x, i) => expect(x).toBeCloseTo(kde(0)[i], 3));
  });
  it('přiblížení začíná a končí přesně ve výřezech', () => {
    const [a, b] = [vyrezDobehu(0), CELA_DRAHA];
    for (const [k, v] of [[0, a], [1, b]] as const) {
      expect(mezi(a, b, k).metr).toBeCloseTo(v.metr, 9);
      expect(mezi(a, b, k).levy).toBeCloseTo(v.levy, 6);
    }
  });
  it('značek na zemi je v každém výřezu přiměřeně a leží na plátně', () => {
    for (const v of [...[0, ...dobehy].map(vyrezDobehu), CELA_DRAHA]) {
      const z = znacky(v);
      expect(z.length).toBeGreaterThanOrEqual(5);
      expect(z.length).toBeLessThanOrEqual(40);
      for (const m of z) expect(naPlatne(v, m.metr)).toBeLessThanOrEqual(PLATNO.sirka + 0.01);
    }
  });
});

it('věty mají do 25 slov a doběhy neprozradí, kdy se potkají', () => {
  const kroky = dobehy.map(popisDobehu);
  for (const v of [UVODNI, ...kroky, ...[5, 10, 11, 12].map(popisCasu)].flatMap(vety)) expect(slova(v), v).toBeLessThanOrEqual(25);
  for (const v of kroky) expect(v).not.toMatch(/stém|deset sekund/);
});
