// Hlavní postavy období (příznak hlavni v lide.yaml): pár lidí, od kterých má student začít.
import { describe, expect, it } from 'vitest';
import { data } from '../../src/lib/data';
import { poradiLidi } from '../../src/lib/herna/aktivity';

describe('hlavní postavy', () => {
  for (const o of data.obdobi.filter((x) => data.lide.some((l) => l.obdobi === x.id))) {
    const hlavni = data.lide.filter((l) => l.obdobi === o.id && l.hlavni);
    it(`období ${o.id} jich má čtyři až sedm a je jich míň než ostatních`, () => {
      expect(hlavni.length).toBeGreaterThanOrEqual(4);
      expect(hlavni.length).toBeLessThanOrEqual(7);
      expect(hlavni.length).toBeLessThan(data.lide.filter((l) => l.obdobi === o.id).length / 2);
    });
    it(`období ${o.id}: hlavní postava není jen medailonek a má atribut`, () => {
      for (const l of hlavni) {
        expect(l.hloubka, l.id).not.toBe('medailonek');
        expect(l.atribut, l.id).toBeTruthy();
      }
    });
  }
  it('v pořadí seznamu stojí první a jdou podle narození', () => {
    const rada = poradiLidi(data.lide.filter((l) => l.obdobi === 1));
    expect(rada.slice(0, 6).map((l) => l.id)).toEqual(['thales', 'herakleitos', 'sokrates', 'demokritos', 'platon', 'aristoteles']);
  });
});
