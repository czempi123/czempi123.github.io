// Orientace na mini mapách: města doby, řeky a krajiny kolem míst života (src/lib/orientace.ts, src/lib/vodstvo.ts).
import { describe, expect, it } from 'vitest';
import vodstvo from '../../src/data/podklad/reky.json';
import { data } from '../../src/lib/data';
import { projekce, vyrezMiniMapy } from '../../src/lib/mapa';
import { orientaceMapy } from '../../src/lib/orientace';
import { MESTA } from '../../src/lib/orientace-mista';
import { mistaMiniMapy } from '../../src/lib/podklad-sdileny';
import { stupenRek, tokyRek, vodstvoVyrezu } from '../../src/lib/vodstvo';

const mapa = (id: string, rok: number) => {
  const o = data.lide.find((x) => x.id === id)!;
  const m = [...mistaMiniMapy([o]).values()];
  const vyrez = vyrezMiniMapy(m);
  const p = projekce(vyrez, 1e6);
  const mista = m.map((x) => ({ nazev: x.nazev, xy: p(x.souradnice) as [number, number] }));
  return { vyrez, mista, o: orientaceMapy({ vyrez, rok, mista, zabrane: [], toky: tokyRek(vyrez), krajiny: data.krajiny.filter((k) => k.obdobi.includes(o.obdobi)) }) };
};

describe('orientace na mini mapě', () => {
  it('Hus: ve vnitrozemí jsou řeky, města i krajina, i když moře není vidět', () => {
    const { vyrez, o } = mapa('hus', 1415);
    const v = vodstvoVyrezu(vyrez);
    expect(v.reky[0]).not.toBe('');
    expect(v.reky[1]).not.toBe('');
    expect(o.mesta.length).toBeGreaterThanOrEqual(3);
    expect(o.reky.map((r) => r.nazev)).toContain('Dunaj');
    expect(o.krajiny.length).toBeGreaterThan(0);
  });

  it('město se neopakuje s místem života a nestojí na mapě dřív, než vzniklo', () => {
    const { o } = mapa('hus', 1415);
    expect(o.mesta.map((m) => m.nazev)).not.toContain('Praha');
    const stare = mapa('hus', 1000).o.mesta.map((m) => m.nazev);
    for (const n of ['Mnichov', 'Brno', 'Norimberk', 'Vídeň']) expect(stare).not.toContain(n);
  });

  it('místo se dvěma jmény má na jednom roce jen jedno', () => {
    for (const rok of [-400, -100, 100, 400, 600, 1000, 1415]) {
      const platna = MESTA.filter((m) => (m.od ?? -Infinity) <= rok && rok <= (m.do ?? Infinity));
      for (const a of platna) for (const b of platna) {
        if (a !== b) expect(Math.hypot(a.xy[0] - b.xy[0], a.xy[1] - b.xy[1]), `${rok}: ${a.nazev} a ${b.nazev}`).toBeGreaterThan(0.1);
      }
    }
  });

  it('obsazené místo popisek nepřekryje', () => {
    const { vyrez, mista } = mapa('hus', 1415);
    const o = orientaceMapy({ vyrez, rok: 1415, mista, zabrane: [[0, 0, vyrez.sirka, vyrez.vyska]], toky: tokyRek(vyrez), krajiny: [] });
    expect(o).toEqual({ mesta: [], reky: [], krajiny: [] });
  });
});

describe('vodstvo', () => {
  it('menší řeky jen na podrobných výřezech', () => {
    expect([810, 1939, 6300].map((meritko) => stupenRek({ meritko }))).toEqual([1, 2, 3]);
  });
  it('každá řeka má české jméno jednou a souřadnice ve stupních', () => {
    expect(new Set(vodstvo.reky.map((r) => r.nazev)).size).toBe(vodstvo.reky.length);
    for (const r of vodstvo.reky) for (const c of r.cary) for (const [x, y] of c) {
      expect(Math.abs(x)).toBeLessThanOrEqual(125);
      expect(y).toBeGreaterThan(10);
      expect(y).toBeLessThan(66);
    }
  });
});
