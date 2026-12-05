// Lidé náboženské tradice z pole `nabozenstvi` (celek 11, P7): kdo se ukáže na stránce tradice a kam vede Kam dál osoby.
import { describe, expect, it } from 'vitest';
import { data } from '../../src/lib/data';
import { lideTradice, tradiceOsoby } from '../../src/lib/lide-tradice';

const osoba = (id: string, rok: number, nabozenstvi: string[] = []) => ({ id, narozen: { rok }, nabozenstvi });

describe('lideTradice', () => {
  it('vybere jen lidi tradice se stránkou a seřadí je podle narození', () => {
    const lide = [osoba('tomas', 1225, ['krestanstvi']), osoba('augustin', 354, ['krestanstvi']), osoba('filon', -15, ['judaismus']), osoba('bez-stranky', 480, ['krestanstvi'])];
    const vysledek = lideTradice(lide, 'krestanstvi', (id) => id !== 'bez-stranky');
    expect(vysledek.map((o) => o.id)).toEqual(['augustin', 'tomas']);
  });

  it('osoba bez narození se řadí podle doby činnosti', () => {
    const lide = [osoba('b', 500, ['x']), { id: 'a', aktivni: { od: 400 }, nabozenstvi: ['x'] }];
    expect(lideTradice(lide, 'x', () => true).map((o) => o.id)).toEqual(['a', 'b']);
  });
});

describe('tradiceOsoby', () => {
  const stranky = [{ id: 'judaismus', tradice: 'zidovska' }, { id: 'krestanstvi' }];
  it('vede podle pole nabozenstvi, ne podle civilizace', () => {
    expect(tradiceOsoby({ tradice: 'zapadni', nabozenstvi: ['krestanstvi'] }, stranky)).toBe('krestanstvi');
  });
  it('západní osoba bez náboženství na stránku tradice nevede', () => {
    expect(tradiceOsoby({ tradice: 'zapadni', nabozenstvi: [] }, stranky)).toBeUndefined();
  });
  it('bez pole nabozenstvi zůstává záloha přes civilizaci', () => {
    expect(tradiceOsoby({ tradice: 'zidovska', nabozenstvi: [] }, stranky)).toBe('judaismus');
  });
  it('náboženství bez stránky se přeskočí', () => {
    expect(tradiceOsoby({ tradice: 'zapadni', nabozenstvi: ['islam', 'krestanstvi'] }, stranky)).toBe('krestanstvi');
  });
});

describe('data', () => {
  it('Augustin patří ke křesťanství a Filón k judaismu', () => {
    const najdi = (id: string) => data.lide.find((o) => o.id === id)!;
    expect(najdi('augustin').nabozenstvi).toEqual(['krestanstvi']);
    expect(najdi('filon-alexandrijsky').nabozenstvi).toEqual(['judaismus']);
  });
});
