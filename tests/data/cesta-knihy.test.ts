// Cesta knihy (celek 14, K1): čistá logika bloku a obsah bloku proti datům.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BlokCestaKnihy } from '../../src/lib/bloky-schema';
import {
  rokZastavky, rodic, useky, prosleUseky, ridiciBod, bodNaUseku, stranaPopisku, vZachytu, vetaZastavky, platnyStavKnihy, slovVety,
  type ZastavkaOstrova,
} from '../../src/lib/cesta-knihy';

const cti = (f: string) => parse(readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8'));
const z = (nazev: string, xy: [number, number], odbocka = false): ZastavkaOstrova => ({ nazev, kde: `v ${nazev}`, xy, rok: '1', veta: 'Věta.', odbocka });
// Córdoba, odbočka Fustát, Toledo, Paříž dvakrát.
const trasa = [z('A', [0, 0]), z('B', [100, 0]), z('F', [200, 100], true), z('T', [120, -20]), z('P', [150, -80]), z('P', [150, -80])];

describe('rokZastavky', () => {
  it('př. n. l. s letopočtem, n. l. bez něj, asi s nezlomitelnou mezerou', () => {
    expect(rokZastavky(-335)).toBe('335 př. n. l.');
    expect(rokZastavky(1277)).toBe('1277');
    expect(rokZastavky(830, true)).toBe('asi 830');
    expect(rokZastavky(-1, true)).toBe('asi 1 př. n. l.');
    expect(() => rokZastavky(0)).toThrow();
  });
});

describe('úseky letu', () => {
  it('odbočka patří k předchozí hlavní zastávce', () => {
    expect(rodic(trasa, 2)).toBe(1);
    expect(rodic(trasa, 3)).toBe(3);
  });
  it('na odbočku čárkovaně, z ní zpět přes rodiče a dál po hlavní cestě', () => {
    expect(useky(trasa, 1, 2)).toEqual([{ a: [100, 0], b: [200, 100], odbocka: true }]);
    expect(useky(trasa, 2, 3)).toEqual([
      { a: [200, 100], b: [100, 0], odbocka: true },
      { a: [100, 0], b: [120, -20], odbocka: false },
    ]);
  });
  it('zpět je obrácená cesta tam', () => {
    expect(useky(trasa, 3, 2)).toEqual([
      { a: [120, -20], b: [100, 0], odbocka: false },
      { a: [100, 0], b: [200, 100], odbocka: true },
    ]);
  });
  it('na stejné místo žádný úsek, jen na sousední zastávku', () => {
    expect(useky(trasa, 4, 5)).toEqual([]);
    expect(() => useky(trasa, 0, 2)).toThrow();
  });
  it('prošlá cesta do zastávky n', () => {
    expect(prosleUseky(trasa, 0)).toEqual([]);
    expect(prosleUseky(trasa, 3)).toHaveLength(4);
  });
});

describe('oblouky', () => {
  it('hlavní cesta tam a zpět ohýbá na opačné strany (smyčka), odbočka leží na sobě', () => {
    const tam = { a: [0, 0] as [number, number], b: [100, 0] as [number, number], odbocka: false };
    const zpet = { a: tam.b, b: tam.a, odbocka: false };
    expect(ridiciBod(tam)[1]).toBeLessThan(0);
    expect(ridiciBod(zpet)[1]).toBeGreaterThan(0);
    expect(ridiciBod({ ...tam, odbocka: true })).toEqual(ridiciBod({ ...zpet, odbocka: true }));
  });
  it('bod na oblouku začíná a končí v krajních bodech', () => {
    const u = { a: [10, 20] as [number, number], b: [110, 60] as [number, number], odbocka: false };
    expect(bodNaUseku(u, 0)).toEqual([10, 20]);
    expect(bodNaUseku(u, 1)).toEqual([110, 60]);
  });
});

describe('popisky, zachycení, čtečka, stav', () => {
  it('popisek od druhého bodu a u kraje dovnitř', () => {
    expect(stranaPopisku([500, 100], [600, 100], 1000)).toBe('vlevo');
    expect(stranaPopisku([500, 100], [400, 100], 1000)).toBe('vpravo');
    expect(stranaPopisku([900, 100], undefined, 1000)).toBe('vlevo');
    expect(stranaPopisku([60, 100], [10, 100], 1000)).toBe('vpravo');
  });
  it('zachycení v poloměru', () => {
    expect(vZachytu([0, 0], [30, 40], 50)).toBe(true);
    expect(vZachytu([0, 0], [30, 41], 50)).toBe(false);
  });
  it('věta pro čtečku', () => {
    expect(vetaZastavky({ ...trasa[2], kdo: 'Maimonides' }, 3, 6)).toBe('Odbočka 3 z 6: F, 1. Maimonides. Věta.');
    expect(vetaZastavky(trasa[0], 1, 6)).toBe('Zastávka 1 z 6: A, 1. Věta.');
  });
  it('rozbitý stav znamená začátek', () => {
    expect(platnyStavKnihy({ n: 3 }, 6)).toBe(3);
    for (const s of [null, undefined, {}, { n: 6 }, { n: -1 }, { n: 1.5 }, { n: '2' }]) expect(platnyStavKnihy(s, 6)).toBe(0);
  });
});

describe('obsah bloku cesta-knihy', () => {
  const blok = BlokCestaKnihy.parse(cti('content/bloky/cesta-knihy.yaml'));
  const mista = new Set((cti('data/mista.yaml') as { id: string }[]).map((m) => m.id));
  const lide = new Set((cti('data/lide.yaml') as { id: string }[]).map((o) => o.id));
  const prameny = new Set((cti('data/zdroje.yaml').prameny as { id: string }[]).map((p) => p.id));
  it('místa, osoby a prameny jsou v datech', () => {
    for (const s of blok.zastavky) {
      expect(mista, s.misto).toContain(s.misto);
      if (s.osoba) expect(lide, s.osoba).toContain(s.osoba);
    }
    for (const p of blok.zdroje) expect(prameny, p).toContain(p);
  });
  it('věty zastávek mají nejvýš 25 slov a cesta jde z Athén do Paříže', () => {
    for (const s of blok.zastavky) expect(slovVety(s.veta), s.veta).toBeLessThanOrEqual(25);
    expect(blok.zastavky[0].misto).toBe('athenes');
    expect(blok.zastavky.at(-1)!.misto).toBe('pariz');
    expect(blok.zastavky.filter((s) => s.odbocka).map((s) => s.misto)).toEqual(['fustat']);
  });
  it('schéma odmítne odbočku na konci a osobu spolu s kdo', () => {
    const zaklad = { druh: 'cesta-knihy', obdobi: 3, otazka: 'O?', kniha: 'Kniha' };
    const s = (o: object) => ({ misto: 'athenes', rok: 1, veta: 'V.', ...o });
    expect(BlokCestaKnihy.safeParse({ ...zaklad, zastavky: [s({}), s({}), s({ odbocka: true })] }).success).toBe(false);
    expect(BlokCestaKnihy.safeParse({ ...zaklad, zastavky: [s({}), s({ osoba: 'a', kdo: 'b' }), s({})] }).success).toBe(false);
    expect(BlokCestaKnihy.safeParse({ ...zaklad, zastavky: [s({}), s({ rok: 0 }), s({})] }).success).toBe(false);
  });
});
