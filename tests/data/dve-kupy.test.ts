// Dvě kupy sena (medailonky-stredovek, K): tahy osla, texty pod kresbou, rozuzlení a pole `kresba` v datech.
// Průchod v prohlížeči hlídá tests/e2e/dve-kupy.spec.ts.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { MISTO_KUPY, POPISY_KUP, ROZUZLENI, STRED, jeHladovy, novyStav, pockej, popisKup, vyber, zjisti } from '../../src/lib/dve-kupy';

const lide = parse(readFileSync(new URL('../../src/data/lide.yaml', import.meta.url), 'utf8')) as { id: string; medailonek?: boolean; kresba?: string }[];
const slova = (s: string) => s.trim().split(/\s+/).length;
const vety = (s: string) => s.split(/(?<=[.?!])\s+/).filter(Boolean);

describe('tahy', () => {
  it('levá i pravá nakrmí osla hned a kupy zůstanou stejné', () => {
    for (const k of ['leva', 'prava'] as const) {
      const s = vyber(novyStav(), k);
      expect(s).toEqual({ faze: 'konec', kupa: k, rozlisene: false });
      expect(popisKup(s)).toBe(POPISY_KUP[k]);
      expect(jeHladovy(s)).toBe(false);
    }
  });
  it('počkat a nic nezjišťovat nechá osla o hladu', () => {
    const s = zjisti(pockej(novyStav()), 'nic');
    expect(jeHladovy(s)).toBe(true);
    expect(popisKup(s)).toBe(POPISY_KUP.hlad);
  });
  it('kdo zjišťuje, která je čerstvější, vybírá znovu a má důvod', () => {
    const s = zjisti(pockej(novyStav()), 'cerstvejsi');
    expect(s).toEqual({ faze: 'duvod', kupa: null, rozlisene: true });
    expect(popisKup(vyber(s, 'prava'))).toBe(POPISY_KUP.cerstve);
    expect(popisKup(vyber(s, 'leva'))).toBe(POPISY_KUP.lonske);
  });
  it('tah, který do fáze nepatří, nic nezmění', () => {
    const konec = vyber(novyStav(), 'leva');
    expect(vyber(konec, 'prava')).toBe(konec);
    expect(pockej(konec)).toBe(konec);
    const start = novyStav();
    expect(zjisti(start, 'nic')).toBe(start);
    const ceka = pockej(start);
    expect(vyber(ceka, 'leva')).toBe(ceka);
  });
  it('kupy leží stejně daleko od osla', () => expect(STRED - MISTO_KUPY.leva).toBe(MISTO_KUPY.prava - STRED));
});

describe('texty', () => {
  const vse = [...Object.values(POPISY_KUP), ...ROZUZLENI.odstavce, ROZUZLENI.otazka];
  it('věty mají do 25 slov', () => {
    for (const v of vse.flatMap(vety)) expect(slova(v), v).toBeLessThanOrEqual(25);
  });
  it('al-Ghazálího datle mají odpověď: Averroes', () => {
    expect(ROZUZLENI.odstavce[1]).toContain('al-Ghazálí');
    expect(ROZUZLENI.odstavce[2]).toMatch(/^Averroes mu odporoval\./);
  });
  it('osla Buridanovi nepřipisují a legendy ani Avignon v nich nejsou', () => {
    expect(ROZUZLENI.odstavce[0]).toContain('V Buridanových knihách ale žádný osel není');
    expect(vse.join(' ')).not.toMatch(/Avignon|Sein|papež|královn/);
  });
});

describe('pole kresba v datech', () => {
  it('má ho Buridan a nikdo bez medailonku (profil píše kresbu do MDX)', () => {
    const s = lide.filter((o) => o.kresba);
    expect(s.map((o) => o.id)).toContain('buridan');
    for (const o of s) expect(o.medailonek, o.id).toBe(true);
  });
});
