// Kamera Mapy a času (src/lib/mapa-kamera.ts): výchozí pohled, meze, přiblížení kolem bodu, štítky u okraje
// a místo pro rozvinutý lísteček.
import { describe, expect, it } from 'vitest';
import {
  MEZE_PRIBLIZENI, dostanDoVolna, mistoKRozvinuti, omezKameru, pohledNaZivot, pribliz, rozmistiKraje, rozvinListek, vychoziPohled, type Kamera, type Volno,
} from '../../src/lib/mapa-kamera';
import type { Obdelnik } from '../../src/lib/mapa-listky';

const podklad = { sirka: 1000, vyska: 700, rezerva: [550, 665] as [number, number] };
const volno: Volno = { x: 0, y: 0, w: 1440, h: 680 };
const naPlose = (b: [number, number], k: Kamera) => [(b[0] - k.x) * k.s, (b[1] - k.y) * k.s];
const prekryva = (a: Obdelnik, b: Obdelnik) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

describe('kamera', () => {
  it('výchozí pohled má střed období uprostřed volné části', () => {
    for (const v of [volno, { ...volno, w: 1020 }, { ...volno, h: 370 }]) {
      const [x, y] = naPlose([500, 350], vychoziPohled(podklad, v, false));
      expect(x).toBeCloseTo(v.w / 2, 6);
      expect(y).toBeCloseTo(v.h / 2, 6);
    }
  });

  it('přiblížení nechá bod pod prstem na místě', () => {
    const k: Kamera = { x: 120, y: 40, s: 1.1 };
    const bod: [number, number] = [k.x + 300 / k.s, k.y + 200 / k.s];
    const [x, y] = naPlose(bod, pribliz(k, 1.6, 300, 200));
    expect(x).toBeCloseTo(300, 6);
    expect(y).toBeCloseTo(200, 6);
  });

  it('nahloučený život člověka mapa přiblíží a rozloží, rozlehlý a jediné místo nechá být', () => {
    const doma = vychoziPohled(podklad, volno, false).s;
    const hus: [number, number][] = [[520, 200], [524, 188], [470, 214]];
    const k = pohledNaZivot(hus, podklad, volno, false)!;
    expect(k.s).toBeGreaterThan(doma * 3);
    expect(k.s).toBeLessThanOrEqual(doma * 4.5 + 1e-6);
    for (const b of hus) {
      const [x, y] = naPlose(b, k);
      expect(x).toBeGreaterThan(volno.w * 0.15);
      expect(x).toBeLessThan(volno.w * 0.85);
      expect(y).toBeGreaterThan(volno.h * 0.15);
      expect(y).toBeLessThan(volno.h * 0.85);
    }
    expect(pohledNaZivot([[100, 300], [700, 320]], podklad, volno, false)).toBeUndefined();
    expect(pohledNaZivot([[500, 300]], podklad, volno, false)).toBeUndefined();
  });

  it('kamera drží meze přiblížení a volná část nikdy nevyjede z podkladu s rezervou', () => {
    const doma = vychoziPohled(podklad, volno, false).s;
    expect(omezKameru({ x: 0, y: 0, s: 99 }, podklad, volno, false).s).toBeCloseTo(doma * MEZE_PRIBLIZENI.max, 6);
    expect(omezKameru({ x: 0, y: 0, s: 0.01 }, podklad, volno, false).s).toBeCloseTo(doma * MEZE_PRIBLIZENI.min, 6);
    for (const [x, y] of [[-9999, -9999], [9999, 9999]]) {
      const k = omezKameru({ x, y, s: doma * 2 }, podklad, volno, false);
      expect(k.x).toBeGreaterThanOrEqual(-550 - 1e-6);
      expect(k.x + volno.w / k.s).toBeLessThanOrEqual(1550 + 1e-6);
      expect(k.y).toBeGreaterThanOrEqual(-665 - 1e-6);
      expect(k.y + volno.h / k.s).toBeLessThanOrEqual(1365 + 1e-6);
    }
  });

  it('bod mimo dohled se posune jen o kolik je třeba, viditelný bod mapou nehne', () => {
    const k: Kamera = { x: 0, y: 0, s: 1 };
    expect(dostanDoVolna(k, [700, 300], volno, [100, 80])).toEqual(k);
    expect(naPlose([1500, 300], dostanDoVolna(k, [1500, 300], volno, [100, 80]))).toEqual([1340, 300]);
  });
});

describe('štítky lidí mimo výřez', () => {
  it('leží uvnitř volné části, nepřekrývají se navzájem ani ovládání', () => {
    const prekazky: Obdelnik[] = [[0, 0, 370, 270], [1370, 10, 1440, 200]];
    const s = ['a', 'b', 'c', 'd'].map((id, i) => ({ id, x: 1700 + i, y: -200 + i * 5, w: 110, h: 34 }));
    const kde = [...rozmistiKraje([...s, { id: 'vlevo', x: -300, y: 100, w: 110, h: 34 }], volno, prekazky).values()];
    expect(kde).toHaveLength(5);
    kde.forEach(({ box }, i) => {
      expect(box[0]).toBeGreaterThanOrEqual(0);
      expect(box[2]).toBeLessThanOrEqual(volno.w);
      for (const p of prekazky) expect(prekryva(box, p)).toBe(false);
      for (const { box: b } of kde.slice(i + 1)) expect(prekryva(box, b)).toBe(false);
    });
  });
});

describe('rozvinutý lísteček', () => {
  it('otevře se tam, kde je místo; stejně dobrý směr je dolů a doprava', () => {
    expect(rozvinListek([600, 100], 300, volno, [])).toMatchObject({ doleva: false, nahoru: false, w: 300 });
    expect(rozvinListek([600, 640], 300, volno, [])).toMatchObject({ nahoru: true });
    expect(rozvinListek([1400, 100], 300, volno, [])).toMatchObject({ doleva: true, w: 300 });
  });

  it('výška končí u ovládání a zvolený směr se drží', () => {
    const lista: Obdelnik = [500, 300, 900, 360];
    expect(rozvinListek([600, 100], 300, volno, [lista], { doleva: false, nahoru: false }).h).toBe(191);
  });

  it('místo se posune tak, aby se lísteček vešel celý a nic nezakryl', () => {
    const prekazky: Obdelnik[] = [[0, 0, 370, 270], [1090, 0, 1440, 200], [920, 630, 1430, 680]];
    for (const bod of [[1200, 40], [40, 60], [1430, 670], [700, 340]] as [number, number][]) {
      const m = mistoKRozvinuti(bod, 300, 400, volno, prekazky);
      // Pár px se smí obětovat za menší posun mapy.
      expect(m.smer.h).toBeGreaterThanOrEqual(385);
      const [x, y] = m.bod;
      const box: Obdelnik = [m.smer.doleva ? x - 309 : x + 9, m.smer.nahoru ? y - 394 : y + 9, m.smer.doleva ? x - 9 : x + 309, m.smer.nahoru ? y - 9 : y + 394];
      for (const p of prekazky) expect(prekryva(box, p), `${bod}`).toBe(false);
    }
  });
});
