// Telefonní výřez období 3 (celek 14, K2; bod 6 plánu období): na 390 px mají být vidět Bagdád, Hamadán, Isfahán,
// Tús a Buchara, a přitom zůstat i západ (Córdoba, Paříž, Canterbury). Místa, která ještě nejsou v datech, nesou
// souřadnice z podkladů (docs/podklady/celek-14-data.md › i); až je P7a přidá, test je vezme z mista.yaml.
import { describe, expect, it } from 'vitest';
import { data } from '../../src/lib/data';
import { projekce, vyrezObdobi } from '../../src/lib/mapa';

const PODKLADY: Record<string, [number, number]> = {
  bagdad: [44.366, 33.315],
  hamadan: [48.517, 34.8],
  isfahan: [51.675, 32.653],
  tus: [59.51, 36.48],
  buchara: [64.429, 39.775],
  cordoba: [-4.78, 37.89],
  pariz: [2.352, 48.857],
  marrakes: [-7.981, 31.629],
  canterbury: [1.08, 51.28],
};
const souradnice = (id: string) => data.mista.find((m) => m.id === id)?.souradnice ?? PODKLADY[id];

describe('výřez období 3 pro telefon', () => {
  const o = data.obdobi.find((x) => x.id === 3)!;
  const v = vyrezObdobi(o, 'telefon');
  const p = projekce(v);
  // Rezerva: lísteček s názvem stojí vedle bodu, mapa na telefonu je o kus užší než 390 px.
  const uvnitr = (id: string, okraj = 24) => {
    const [x, y] = p(souradnice(id))!;
    return x >= okraj && x <= v.sirka - okraj && y >= okraj && y <= v.vyska - okraj;
  };

  it('má vlastní telefonní výřez, ne odvozený z notebooku', () => {
    expect(o.mapa.telefon).toBeDefined();
    expect(v).toMatchObject({ sirka: 390, vyska: 330, stred: o.mapa.telefon!.stred, meritko: o.mapa.telefon!.meritko });
  });

  it.each(['bagdad', 'hamadan', 'isfahan', 'tus', 'buchara'])('východ je vidět: %s', (id) => {
    expect(uvnitr(id), id).toBe(true);
  });

  it.each(['cordoba', 'pariz', 'marrakes', 'canterbury'])('západ zůstal: %s', (id) => {
    expect(uvnitr(id), id).toBe(true);
  });

  it('všechna místa lidí a kotev období 3 leží ve výřezu', () => {
    const ids = new Set<string>();
    for (const u of data.udalosti) if (u.od >= o.okno.od && u.od <= o.okno.do && u.misto) ids.add(u.misto);
    for (const id of ids) expect(uvnitr(id, 0), id).toBe(true);
  });

  it('notebook a ostatní období se nemění', () => {
    expect(vyrezObdobi(o, 'notebook')).toMatchObject({ stred: [16, 40], meritko: 720 });
    const o2 = data.obdobi.find((x) => x.id === 2)!;
    expect(vyrezObdobi(o2, 'telefon').meritko).toBe(Math.round((900 * 2350) / 3050));
  });
});
