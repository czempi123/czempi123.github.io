// Okno Mezitím jinde (jinde-asie, K1): schéma okna, příznak `okno` u osoby a vložená mapka (src/lib/okno-asie.ts).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { data, mistaPodleId } from '../../src/lib/data';
import { projekce } from '../../src/lib/mapa';
import { VYREZY_OKNA, REKY_OKNA, krajinyOkna } from '../../src/lib/okno-asie';
import { orientaceMapy } from '../../src/lib/orientace';
import { tokyRek } from '../../src/lib/vodstvo';
import { Osoba } from '../../src/lib/schema';
import { OknoJinde } from '../../src/lib/stranky-schema';

const zaklad = { obdobi: 1, nadpis: 'Zkouška', mista: [{ misto: 'sarnath', co: 'tady' }], odkazy: [{ nadtitulek: 'Náboženství', text: 'Buddhismus' }] };

describe('schéma okna', () => {
  it('nejvýš čtyři místa, žádné dvakrát, kotva zvlášť', () => {
    expect(OknoJinde.parse(zaklad).kotva).toBe('athenes');
    const m = (ids: string[]) => OknoJinde.safeParse({ ...zaklad, mista: ids.map((misto) => ({ misto, co: 'tady' })) }).success;
    expect(m(['lumbini', 'sarnath', 'kaladi', 'lojang'])).toBe(true);
    expect(m(['lumbini', 'sarnath', 'kaladi', 'lojang', 'lu'])).toBe(false);
    expect(m(['sarnath', 'sarnath'])).toBe(false);
    expect(m(['athenes'])).toBe(false);
    expect(m([])).toBe(false);
  });
  it('spojnice vede jen mezi místy mapky', () => {
    const s = (od: string, kam: string) => OknoJinde.safeParse({ ...zaklad, spojnice: { od, kam, popis: 'Čára.' } }).success;
    expect(s('sarnath', 'athenes')).toBe(true);
    expect(s('sarnath', 'lojang')).toBe(false);
    expect(s('sarnath', 'sarnath')).toBe(false);
  });
  it('soubory oken patří ke svým obdobím a jejich místa a lidé jsou v datech', () => {
    const slozka = 'src/content/okna';
    for (const f of existsSync(slozka) ? readdirSync(slozka).filter((x) => !x.startsWith('_')) : []) {
      const o = OknoJinde.parse(parse(readFileSync(`${slozka}/${f}`, 'utf8').split(/^---$/m)[1]));
      expect(data.obdobi.find((x) => x.slug === f.replace(/\.mdx?$/, ''))?.id, f).toBe(o.obdobi);
      for (const m of o.mista) expect(mistaPodleId.has(m.misto), m.misto).toBe(true);
      for (const l of o.lide) expect(data.lide.some((x) => x.id === l), l).toBe(true);
    }
  });
});

describe('příznak okno u osoby', () => {
  const konfucius = data.lide.find((l) => l.id === 'konfucius')!;
  it('zná jen hodnotu hlavni', () => {
    expect(Osoba.safeParse({ ...konfucius, okno: 'hlavni' }).success).toBe(true);
    expect(Osoba.safeParse({ ...konfucius, okno: 'vedlejsi' }).success).toBe(false);
  });
  it('patří jen lidem z Asie, nejvýš dvěma na období, a neplete se s hlavní postavou období', () => {
    const vOkne = data.lide.filter((l) => l.okno);
    for (const l of vOkne) {
      expect(['indicka', 'cinska'], l.id).toContain(l.tradice);
      expect(l.hlavni, l.id).toBeUndefined();
    }
    for (const o of data.obdobi) expect(vOkne.filter((l) => l.obdobi === o.id).length, `období ${o.id}`).toBeLessThanOrEqual(2);
  });
});

describe('vložená mapka', () => {
  const ASIE = ['athenes', 'rim', 'lumbini', 'bodhgaja', 'sarnath', 'pataliputra', 'sagala', 'kaladi', 'lojang', 'zou', 'lu'];
  for (const [druh, v] of Object.entries(VYREZY_OKNA)) {
    it(`${druh}: všechna místa okna leží uvnitř`, () => {
      const p = projekce(v, 1e6);
      for (const id of ASIE) {
        const [x, y] = p(mistaPodleId.get(id)!.souradnice as [number, number])!;
        expect(x, id).toBeGreaterThan(12);
        expect(x, id).toBeLessThan(v.sirka - 12);
        expect(y, id).toBeGreaterThan(12);
        expect(y, id).toBeLessThan(v.vyska - 12);
      }
    });
  }
  it('na počítači jsou pojmenované čtyři velké řeky a krajiny doby, žádné město navíc', () => {
    for (const obdobi of [1, 2, 3]) {
      const v = VYREZY_OKNA.notebook;
      const o = orientaceMapy({ vyrez: v, rok: 100, mista: [], zabrane: [], toky: tokyRek(v), krajiny: krajinyOkna(obdobi), jenKrajiny: true, jmenaRek: REKY_OKNA, nejvys: { mesta: 0, reky: 4, krajiny: 3 } });
      expect(o.mesta).toEqual([]);
      expect(o.reky.map((r) => r.nazev).sort()).toEqual([...REKY_OKNA].sort());
      expect(o.krajiny.map((k) => k.nazev)).toEqual(krajinyOkna(obdobi).map((k) => k.nazev));
    }
  });
});
