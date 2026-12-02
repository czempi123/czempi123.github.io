// Shluky blízkých míst na mini mapě (celek 11, P7): Thagaste, Madaura a Hippo Regius leží do 90 km od sebe.
import { describe, expect, it } from 'vitest';
import { popiskyMist, shlukyMist } from '../../src/lib/mapa';

describe('shlukyMist', () => {
  it('spojí body blíž než mez, i přes prostředníka; vzdálený bod zůstane sám', () => {
    expect(shlukyMist([[0, 0], [50, 0], [100, 0], [300, 300]], 60)).toEqual([[0, 1, 2], [3]]);
  });
  it('blízké body se spojí, jen když to podmínka dovolí', () => {
    expect(shlukyMist([[0, 0], [10, 0]], 60, () => false)).toEqual([[0], [1]]);
  });
});

describe('popiskyMist', () => {
  it('místa, jejichž popisky se potkají, dostanou společný popisek se jmény od severu k jihu', () => {
    const body = [
      { xy: [100, 220] as [number, number], nazev: 'Thagaste', radky: ['narození', 'pobyt asi 370 n. l.'] },
      { xy: [100, 228] as [number, number], nazev: 'Madaura', radky: ['studium'] },
      { xy: [100, 212] as [number, number], nazev: 'Hippo Regius', radky: ['smrt 430 n. l.'] },
      { xy: [400, 60] as [number, number], nazev: 'Milán', radky: ['působení 384 n. l.'] },
    ];
    const p = popiskyMist(body, 520);
    expect(p).toHaveLength(2);
    expect(p[0].cleny).toEqual([2, 0, 1]);
    expect(p[0].xy).toEqual([100, 212]);
    expect(p[0].nazev).toBe('Hippo Regius');
    expect(p[0].radky.map((r) => r.trim())).toEqual(['Thagaste', 'Madaura']);
    expect(p[1]).toMatchObject({ nazev: 'Milán', radky: ['působení 384 n. l.'], cleny: [3] });
  });
  it('vzdálená místa zůstanou samostatná se svými řádky', () => {
    const p = popiskyMist([
      { xy: [50, 50], nazev: 'Athény', radky: ['narození'] },
      { xy: [300, 300], nazev: 'Korinth', radky: ['pobyt'] },
    ], 520);
    expect(p.map((x) => x.cleny)).toEqual([[0], [1]]);
  });
});
