// Zastav šíp (src/lib/sip.ts): tahy, mez zastavení a texty.
import { describe, expect, it } from 'vitest';
import {
  MISTA, OKAMZIKU, doletel, hrot, novySip, odpovez, popisSipu, porovnej, sklon, vystrel, zastav, type StavSipu,
} from '../../src/lib/sip';

const chyt = (s: StavSipu, kde: number, hybe: boolean) => odpovez(zastav(vystrel(s), kde), hybe);
const slova = (s: string) => s.trim().split(/\s+/).length;
const vety = (s: string) => s.split(/(?<=[.?!])\s+/).filter(Boolean);

describe('tahy', () => {
  it('tři okamžiky, po každém odpověď, potom porovnání', () => {
    let s = novySip();
    MISTA.forEach((m, i) => {
      s = chyt(s, m, i === 1);
      expect(s.faze).toBe('odpoved');
      expect(s.okamziky).toHaveLength(i + 1);
    });
    expect(vystrel(s)).toBe(s);
    s = porovnej(s);
    expect(s.faze).toBe('hotovo');
    expect(popisSipu(s)).toContain('Aristotela');
  });
  it('kdo nestihne zastavit, zkusí to znovu a o okamžiky nepřijde', () => {
    const s = doletel(vystrel(chyt(novySip(), 0.5, false)));
    expect(s.faze).toBe('terc');
    expect(s.okamziky).toEqual([0.5]);
    expect(vystrel(s).faze).toBe('leti');
  });
  it('tah, který do fáze nepatří, nic nezmění', () => {
    const s = novySip();
    expect(zastav(s, 0.5)).toBe(s);
    expect(odpovez(s, true)).toBe(s);
    expect(porovnej(chyt(s, 0.5, true)).faze).toBe('odpoved');
  });
  it('zastavený šíp je vždy mezi lukem a terčem', () => {
    expect(zastav(vystrel(novySip()), 0).kde).toBeGreaterThan(0);
    expect(zastav(vystrel(novySip()), 1).kde).toBeLessThan(1);
    expect(hrot(1)).toBeGreaterThan(hrot(0));
    expect(sklon(0)).toBeCloseTo(-sklon(1));
  });
});

it('Aristotelova odpověď přijde až na konci a věty mají do 25 slov', () => {
  const texty: string[] = [];
  for (const hybe of [true, false]) {
    let s = novySip();
    texty.push(popisSipu(s));
    for (let i = 0; i < OKAMZIKU; i++) {
      const z = zastav(vystrel(s), MISTA[i]);
      s = odpovez(z, hybe);
      texty.push(popisSipu(z), popisSipu(s));
    }
    for (const t of texty) expect(t).not.toContain('Aristotel');
  }
  texty.push(popisSipu(doletel(vystrel(novySip()))), popisSipu({ ...novySip(), faze: 'hotovo' }));
  for (const v of texty.flatMap(vety)) expect(slova(v), v).toBeLessThanOrEqual(25);
});
