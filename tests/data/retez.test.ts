// Řetěz (celek 11, K1; cesta 10, krok 4): geometrie článků a kůlu a texty pod kresbou podle Vyznání VIII, 5, 10.
import { describe, it, expect } from 'vitest';
import { CLANKY, DVERE, KOTNIK, KUL, PLATNO, POCET, POPISY_RETEZU, POSTAVA, ZEM, drzi, popisRetezu, stupenRetezu } from '../../src/lib/retez';

const slova = (s: string) => s.trim().split(/\s+/).length;

describe('řetěz', () => {
  it('čtyři články v pořadí z Vyznání: chtění, touha, zvyk, nutnost', () => {
    expect(CLANKY.map((c) => c.nazev)).toEqual(['chtění', 'touha', 'zvyk', 'nutnost']);
    expect(POCET).toBe(4);
  });
  it('články se zaklesnou do sebe, první u kotníku, jen poslední zasahuje do kůlu', () => {
    for (let i = 1; i < POCET; i++) expect(CLANKY[i].x).toBeLessThan(CLANKY[i - 1].x + CLANKY[i - 1].sirka);
    expect(CLANKY[0].x - KOTNIK.x).toBeLessThan(15);
    const konec = (i: number) => CLANKY[i].x + CLANKY[i].sirka;
    expect(konec(POCET - 1)).toBeGreaterThan(KUL.x);
    expect(konec(POCET - 2)).toBeLessThan(KUL.x);
    expect(KUL.x + KUL.sirka).toBeLessThanOrEqual(PLATNO.sirka);
  });
  it('řetěz drží jen celý', () => {
    expect([1, 2, 3, 4].map(drzi)).toEqual([false, false, false, true]);
  });
  it('postava stojí mezi dveřmi a řetězem, všechno na zemi a v plátně', () => {
    expect(DVERE.x + DVERE.sirka).toBeLessThan(POSTAVA.x - 30);
    expect(DVERE.y + DVERE.vyska).toBe(ZEM);
    expect(POSTAVA.spodek).toBe(ZEM);
    for (const c of CLANKY) expect(c.y + c.vyska).toBeLessThanOrEqual(ZEM);
  });
  it('popisek článku se vejde do článku (11,5 jednotky na znak asi 6,5)', () => {
    for (const c of CLANKY) expect(c.nazev.length * 6.5).toBeLessThan(c.sirka - 6);
  });
});

describe('texty pod kresbou', () => {
  it('každý stupeň má text, věty do 25 slov, poslední říká, že nikdo cizí nespoutal', () => {
    for (let n = 1; n <= POCET; n++) {
      const t = popisRetezu(n);
      expect(t).toContain(CLANKY[n - 1].nazev.replace('chtění', 'chtění'));
      for (const v of t.split(/(?<=[.?!])\s+/)) expect(slova(v), v).toBeLessThanOrEqual(25);
    }
    expect(POPISY_RETEZU[4]).toMatch(/Nikdo cizí/);
  });
  it('posuvník čte stupeň i mimo rozsah', () => {
    expect(stupenRetezu(2)).toBe('2 ze 4: touha');
    expect(stupenRetezu(0)).toBe('1 ze 4: chtění');
    expect(popisRetezu(9)).toBe(POPISY_RETEZU[4]);
  });
});
