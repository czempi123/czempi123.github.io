// Stín pyramidy (src/lib/stin.ts): poctivá geometrie, měření a texty kresby.
import { describe, expect, it } from 'vitest';
import {
  ODKUD, PYRAMIDA, SCENY, SLUNCE, UVODNI, VYSKA, delkaStinu, kolikrat, poMereni, poVolbe, polohaSlunce, provaz,
  stejneDlouhy, stinStudenta, uhelZBodu, videtStin, vrchol, vyskaZPole,
} from '../../src/lib/stin';

const uhly = Array.from({ length: SLUNCE.max - SLUNCE.min + 1 }, (_, i) => SLUNCE.min + i);

describe('stín a slunce', () => {
  it('při 45 stupních je stín stejně dlouhý jako věc; níž je delší, výš kratší', () => {
    expect(delkaStinu(170, 45)).toBeCloseTo(170);
    expect(stinStudenta(170, 30)).toBe(294);
    expect(stinStudenta(170, 60)).toBe(98);
    expect(uhly.filter(stejneDlouhy)).toEqual([44, 45, 46]);
  });

  it('poměr stínu pyramidy a studenta je v každou chvíli stejný jako poměr výšek', () => {
    for (const u of uhly) expect((delkaStinu(PYRAMIDA.vyska, u) * 100) / delkaStinu(170, u)).toBeCloseTo((PYRAMIDA.vyska * 100) / 170);
    expect(kolikrat(170)).toBe(86);
  });

  it('vysoké slunce schová stín celý pod pyramidu', () => {
    expect(videtStin(30)).toBeGreaterThan(100);
    expect(videtStin(45)).toBeCloseTo(31);
    expect(videtStin(52)).toBe(0);
  });

  it('jen provaz od místa pod vrcholem ukáže výšku', () => {
    expect(ODKUD.map((o) => provaz(o.id))).toEqual([31, 146, 261]);
    expect(provaz('stred')).toBe(PYRAMIDA.vyska);
  });
});

describe('scéna', () => {
  for (const [nazev, s] of Object.entries(SCENY)) {
    it(`${nazev}: slunce, vrchol a konec stínu leží na jedné přímce a všechno se vejde na plátno`, () => {
      const v = vrchol(s);
      for (const u of uhly) {
        const p = polohaSlunce(s, u);
        const konec = s.osa + delkaStinu(PYRAMIDA.vyska, u) * s.metr;
        expect((v.y - p.y) / (v.x - p.x)).toBeCloseTo((s.zem - v.y) / (konec - s.osa));
        expect(konec).toBeLessThan(s.sirka);
        expect(p.x).toBeGreaterThan(20);
        expect(p.y).toBeGreaterThan(20);
        // Tažení: místo slunce dá zpátky tentýž úhel.
        expect(uhelZBodu(s, p.x, p.y)).toBe(u);
      }
      // Nejvyšší student s nejdelším stínem zůstane na plátně.
      expect(s.clovekX + delkaStinu((s.clovek170 * VYSKA.vychozi) / 170, SLUNCE.min)).toBeLessThan(s.sirka);
    });
  }

  it('ukazatel mimo dráhu dá nejbližší kraj', () => {
    const s = SCENY.siroka;
    const v = vrchol(s);
    expect(uhelZBodu(s, v.x - 100, v.y + 50)).toBe(SLUNCE.min);
    expect(uhelZBodu(s, v.x + 100, v.y - 50)).toBe(SLUNCE.max);
  });
});

describe('výška z pole', () => {
  it('bere jen celé centimetry v mezích', () => {
    expect(vyskaZPole('163')).toBe(163);
    for (const t of ['', '16', '99', '221', '1,7', 'abc']) expect(vyskaZPole(t), t).toBeNull();
  });
});

describe('texty', () => {
  const texty = [UVODNI, ...[30, 45, 50, 60].map((u) => poMereni(170, u)), ...ODKUD.map((o) => poVolbe(o.id, 170))];
  it('věty mají nejvýš 25 slov', () => {
    for (const t of texty) for (const v of t.split(/(?<=[.?!])\s/)) expect(v.split(/\s+/).length, v).toBeLessThanOrEqual(25);
  });
  it('špatné měření výšku neprozradí a končí otázkou', () => {
    for (const u of [30, 50, 60]) {
      expect(poMereni(170, u)).toMatch(/\?$/);
      expect(poMereni(170, u)).not.toMatch(/146|45/);
    }
    for (const o of ['bliz', 'dal'] as const) expect(poVolbe(o, 170)).not.toContain('146');
  });
});
