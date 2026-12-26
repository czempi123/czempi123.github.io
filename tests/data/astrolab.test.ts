// Kresba Astroláb (antika-dluh, K3): měření, texty a geometrie ze src/lib/astrolab.ts.
import { describe, expect, it } from 'vitest';
import {
  BEZ_SKRIPTU, HVEZDA, NAKRIVO, ODPOVEDI, PLATNO_ASTROLABU, PRESNOST, VYSKY, ZACATEK_PRAVITKA, ZAVER, houpani, pohled, popisFaze, poTazeni, rysky, smer,
  stupne, uhelBodu, vidi, type Faze,
} from '../../src/lib/astrolab';

const FAZE: Faze[] = ['drzi', 'prvni', 'cekani', 'druhe', 'porovnani'];
const texty = [...FAZE.flatMap((f) => [popisFaze(f, false, [38, 44]), popisFaze(f, true, [38, 44])]), ...ZAVER, ...ODPOVEDI.map((o) => o.vazba), ...BEZ_SKRIPTU].join(' ');

describe('astroláb: měření', () => {
  it('Arktúros v Alexandrii opravdu za půl hodiny vystoupá z první výšky na druhou', () => {
    const rad = Math.PI / 180;
    const [sirka, deklinace] = [31.2 * rad, 27.5 * rad];
    const vyska = (h: number) => Math.asin(Math.sin(sirka) * Math.sin(deklinace) + Math.cos(sirka) * Math.cos(deklinace) * Math.cos(h * rad)) / rad;
    const hodinovy = Math.acos((Math.sin(VYSKY[0] * rad) - Math.sin(sirka) * Math.sin(deklinace)) / (Math.cos(sirka) * Math.cos(deklinace))) / rad;
    expect(Math.round(vyska(hodinovy - 7.52))).toBe(VYSKY[1]);
  });
  it('i při nejhorší přesnosti přibude stupňů a stará poloha pravítka hvězdu neukáže', () => {
    expect(VYSKY[1] - PRESNOST).toBeGreaterThan(VYSKY[0] + PRESNOST);
    expect(vidi(VYSKY[0] + PRESNOST, VYSKY[1])).toBe(false);
    expect(vidi(ZACATEK_PRAVITKA, VYSKY[0])).toBe(false);
  });
  it('řekne, kam pravítko natočit, a stupně skloňuje', () => {
    expect(pohled(12, 38)).toBe('hvězda je výš');
    expect(pohled(60, 38)).toBe('hvězda je níž');
    expect(pohled(39, 38)).toContain(HVEZDA);
    expect([1, 3, 5, 44].map(stupne)).toEqual(['1 stupeň', '3 stupně', '5 stupňů', '44 stupňů']);
  });
  it('tažení otočí pravítko o tolik co prst, za oba konce, a nepustí ho pod obzor', () => {
    expect(poTazeni(12, 12, 38)).toBe(38);
    expect(poTazeni(12, -168, -142)).toBe(38);
    expect(poTazeni(12, 175, -175)).toBe(22);
    expect(poTazeni(12, 12, -40)).toBe(0);
    expect(poTazeni(80, 80, 130)).toBe(90);
  });
});

describe('astroláb: texty', () => {
  it('měření Hypatii nepřipisuje a říká, kdo a kdy ho popsal', () => {
    expect(ZAVER[0]).toContain('učenec z Alexandrie asi sto let po Hypatii');
    expect(texty).not.toMatch(/měřila|Hypatiin|její astroláb|Polárk/);
  });
  it('dřív než student změří podruhé, neprozradí směr', () => {
    for (const f of ['cekani', 'druhe'] as const) expect(popisFaze(f, false, [38])).not.toMatch(/výš|níž|přibylo|ubylo/);
  });
});

describe('astroláb: kresba', () => {
  it('nula míří k obzoru, devadesátka nad hlavu', () => {
    const { cx, cy } = PLATNO_ASTROLABU;
    expect(smer(0, 90)).toEqual({ x: cx + 90, y: cy });
    expect(smer(90, 90)).toEqual({ x: cx, y: cy - 90 });
    expect(uhelBodu(cx + 50, cy - 50)).toBeCloseTo(45);
    expect(rysky(1).match(/M/g)).toHaveLength(91);
    expect(rysky(5).match(/M/g)).toHaveLength(19);
  });
  it('hvězda je v obou polohách na plátně', () => {
    for (const v of VYSKY) {
      const b = smer(v, PLATNO_ASTROLABU.hvezda);
      expect(b.y).toBeGreaterThan(10);
      expect(b.x).toBeLessThan(PLATNO_ASTROLABU.sirka - 70);
    }
  });
  it('puštěný kotouč se dohoupe rovně', () => {
    expect(houpani(0)).toBe(NAKRIVO);
    expect(houpani(0.2)).toBeLessThan(0);
    expect(houpani(1)).toBe(0);
  });
});
