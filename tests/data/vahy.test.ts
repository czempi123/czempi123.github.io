// Váhy (src/lib/vahy.ts): první situace se vyrovná, druhá ne; „Zatím nevím“ má v každé jinou odpověď.
import { describe, expect, it } from 'vitest';
import { NEJMENE, SITUACE, dnu, konecRamene, naklon, popisVah, rozdil, situace, stejne } from '../../src/lib/vahy';

const [snimek, batoh] = [situace('snimek'), situace('batoh')];
const ids = (s: typeof snimek, strana: 'leva' | 'prava', n: number) => s.duvody.filter((d) => d.strana === strana).slice(0, n).map((d) => d.id);
const slova = (s: string) => s.trim().split(/\s+/).length;
const vety = (s: string) => s.split(/(?<=[.?!])\s+/).filter(Boolean);

describe('snímek zprávy', () => {
  it('každý důvod má protějšek: při stejném počtu váhy stojí', () => {
    for (const n of [1, 2, 3]) {
      const p = [...ids(snimek, 'leva', n), ...ids(snimek, 'prava', n)];
      expect(rozdil(snimek, p, dnu(snimek, p.length))).toBe(0);
      expect(stejne(snimek, p)).toBe(n >= NEJMENE);
    }
  });
});

describe('batoh', () => {
  it('při stejném počtu důvodů váhy nestojí a táhnou k Ozvat se', () => {
    for (const n of [1, 2, 3]) {
      const p = [...ids(batoh, 'leva', n), ...ids(batoh, 'prava', n)];
      expect(rozdil(batoh, p, dnu(batoh, p.length))).toBeGreaterThan(0);
    }
  });
  it('důvody nechat to být přesto něco váží', () => {
    const p = ids(batoh, 'prava', 3);
    expect(rozdil(batoh, p, dnu(batoh, 3))).toBeLessThan(0);
  });
  it('dny přibývají s každým položeným důvodem, nejvýš školní týden', () => {
    expect([0, 1, 4, 9].map((t) => dnu(batoh, t))).toEqual([0, 1, 4, 5]);
    expect(dnu(snimek, 4)).toBe(0);
  });
  it('mlčení tu není poctivá odpověď, řekne to i zpětná vazba', () => {
    expect(batoh.odpovedi.find((o) => o.id === 'nevim')!.vazba).toContain('mlčení pomáhá těm, kdo jsou silnější');
  });
});

describe('texty', () => {
  it('metodu připisují Pyrrhónovým pokračovatelům, ne jemu', () => {
    const vse = SITUACE.flatMap((s) => s.odpovedi.map((o) => o.vazba)).join(' ');
    expect(vse).toContain('Pyrrhónovi pokračovatelé');
    expect(vse).not.toMatch(/Pyrrhón (řekl|radil|učil)/);
  });
  it('každá odpověď končí otázkou a věty mají do 25 slov', () => {
    for (const s of SITUACE) {
      for (const o of s.odpovedi) expect(o.vazba, o.id).toMatch(/\?$/);
      const popisy = [0, 1, 2, 3].flatMap((l) => [0, 1, 2, 3].map((p) => popisVah(s, [...ids(s, 'leva', l), ...ids(s, 'prava', p)], dnu(s, l + p))));
      for (const v of [s.uvod, ...popisy, ...s.odpovedi.map((o) => o.vazba)].flatMap(vety)) expect(slova(v), v).toBeLessThanOrEqual(25);
      for (const t of popisy) expect(t).not.toContain('undefined');
    }
  });
});

it('kladný náklon spustí levou misku', () => {
  expect(konecRamene('leva', naklon(2)).y).toBeGreaterThan(konecRamene('prava', naklon(2)).y);
  expect(naklon(99)).toBe(13);
});
