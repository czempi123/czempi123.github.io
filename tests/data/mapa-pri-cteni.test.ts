// Mapa při čtení a nálada stránky (celek 11, K3): src/lib/mapa-pri-cteni.ts.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import {
  aktivniKrok,
  krokyCteni,
  mistaCteni,
  naladaVPoloze,
  popisKroku,
  stavMista,
  stavTrasy,
  trasyCteni,
  type KapitolaCteni,
} from '../../src/lib/mapa-pri-cteni';
import { obloukyCteni } from '../../src/lib/trasy-mapy';

const k = (cislo: string, misto?: string, rok?: number, stav: 'hotovo' | 'osnova' = 'hotovo'): KapitolaCteni => ({
  cislo, kotva: `k${cislo}`, nazev: `Kapitola ${cislo}`, stav, misto, rok,
});
// Augustinův portrét (P9): Milán ve dvou kapitolách za sebou.
const augustin = [k('01', 'thagaste', 370), k('02', 'kartago', 373), k('03', 'milan', 384), k('04', 'milan', 386), k('05', 'ostia', 387), k('06', 'hippo', 410)];

describe('kroky a trasy', () => {
  it('bere jen napsané kapitoly s místem i rokem', () => {
    expect(krokyCteni([k('01', 'atheny', -399), k('02'), k('03', 'atheny'), k('04', 'delfy', -400, 'osnova')]).map((x) => x.cislo)).toEqual(['01']);
    expect(krokyCteni([])).toEqual([]);
  });
  it('dvě kapitoly na stejném místě trasu nemají', () => {
    const t = trasyCteni(krokyCteni(augustin));
    expect(t.map((x) => `${x.od}>${x.kam}@${x.krok}`)).toEqual(['thagaste>kartago@1', 'kartago>milan@2', 'milan>ostia@4', 'ostia>hippo@5']);
  });
  it('jedna kapitola: žádná trasa; místa každé jednou', () => {
    expect(trasyCteni(krokyCteni([k('01', 'atheny', -399)]))).toEqual([]);
    expect(mistaCteni(krokyCteni(augustin))).toEqual(['thagaste', 'kartago', 'milan', 'ostia', 'hippo']);
  });
  it('oblouk jen mezi body, které jsou na mapě a dost daleko od sebe', () => {
    const xy = new Map<string, [number, number]>([['a', [10, 10]], ['b', [200, 10]], ['c', [205, 15]]]);
    const o = obloukyCteni([{ od: 'a', kam: 'b', krok: 1 }, { od: 'b', kam: 'c', krok: 2 }, { od: 'c', kam: 'x', krok: 3 }], xy);
    expect(o.map((x) => x.krok)).toEqual([1]);
    expect(o[0].d).toMatch(/^M[\d.]+ [\d.]+Q/);
  });
  it('popisek kroku: letopočet jen před naším letopočtem, s nezlomitelnými mezerami', () => {
    expect(popisKroku('Milán', 386)).toBe('Milán, 386');
    expect(popisKroku('Athény', -399)).toBe('Athény, 399 př. n. l.');
    expect(popisKroku('Řím', -1)).toBe('Řím, 1 př. n. l.');
    expect(popisKroku('Řím', 1)).toBe('Řím, 1');
    expect(popisKroku('Lesbos', -345, true)).toBe(popisKroku('Lesbos', -345).replace(', ', ', asi\u00a0'));
  });
});

describe('která kapitola se čte', () => {
  const hrany = [{ nahore: 100, dole: 500 }, { nahore: 600, dole: 900 }, { nahore: 900, dole: 1300 }];
  it('před první a za poslední nic', () => {
    expect(aktivniKrok(hrany, 99)).toBeNull();
    expect(aktivniKrok(hrany, 1300)).toBeNull();
    expect(aktivniKrok([], 10)).toBeNull();
  });
  it('uvnitř kapitoly ona, v mezeře mezi kapitolami ta nad ní, na hraně ta další', () => {
    expect(aktivniKrok(hrany, 100)).toBe(0);
    expect(aktivniKrok(hrany, 550)).toBe(0);
    expect(aktivniKrok(hrany, 600)).toBe(1);
    expect(aktivniKrok(hrany, 900)).toBe(2);
    expect(aktivniKrok(hrany, 1299)).toBe(2);
  });
  it('stav tras a míst podle čtené kapitoly', () => {
    const kroky = krokyCteni(augustin);
    expect(stavTrasy({ krok: 2 }, 2)).toBe('ted');
    expect(stavTrasy({ krok: 1 }, 2)).toBe('drive');
    expect(stavTrasy({ krok: 4 }, 2)).toBe('pozdeji');
    expect(stavTrasy({ krok: 1 }, null)).toBe('pozdeji');
    expect(stavMista('milan', kroky, 3)).toBe('ted');
    expect(stavMista('kartago', kroky, 3)).toBe('drive');
    expect(stavMista('ostia', kroky, 3)).toBe('pozdeji');
    expect(stavMista('thagaste', kroky, null)).toBe('pozdeji');
  });
});

describe('nálada v poloze čtení', () => {
  const kap = [
    { nahore: 1000, dole: 2000, nalada: 0.4 },
    { nahore: 2100, dole: 3000, nalada: 0.8 },
    { nahore: 3000, dole: 4000, nalada: 0.1 },
  ];
  it('daleko od hranic hodnota kapitoly, před a za kapitolami obyčejný papír', () => {
    expect(naladaVPoloze(kap, 0, 200)).toBe(0);
    expect(naladaVPoloze(kap, 1500, 200)).toBe(0.4);
    expect(naladaVPoloze(kap, 2550, 200)).toBe(0.8);
    expect(naladaVPoloze(kap, 3500, 200)).toBe(0.1);
    expect(naladaVPoloze(kap, 5000, 200)).toBe(0);
    expect(naladaVPoloze([], 10, 200)).toBe(0);
  });
  it('na hranici napůl, kolem ní plynule a spojitě', () => {
    expect(naladaVPoloze(kap, 2050, 200)).toBeCloseTo(0.6, 3);
    expect(naladaVPoloze(kap, 1000, 200)).toBeCloseTo(0.2, 3);
    let pred = naladaVPoloze(kap, 1700, 200);
    for (let y = 1705; y <= 2400; y += 5) {
      const v = naladaVPoloze(kap, y, 200);
      expect(v).toBeGreaterThanOrEqual(pred - 1e-9);
      expect(v - pred).toBeLessThan(0.02);
      pred = v;
    }
  });
  it('krátké kapitoly: pás se překrývá a hodnota zůstává v mezích', () => {
    const kratke = [{ nahore: 0, dole: 50, nalada: 1 }, { nahore: 50, dole: 100, nalada: 0 }, { nahore: 100, dole: 150, nalada: 1 }];
    for (let y = -300; y <= 450; y += 10) {
      const v = naladaVPoloze(kratke, y, 200);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }
  });
  it('omezený pohyb: skokem na hranicích', () => {
    expect(naladaVPoloze(kap, 2049, 0)).toBe(0.4);
    expect(naladaVPoloze(kap, 2050, 0)).toBe(0.8);
    expect(naladaVPoloze(kap, 999, 0)).toBe(0);
    expect(naladaVPoloze(kap, 4000, 0)).toBe(0);
  });
});

describe('osobnosti v kolekci', () => {
  it('Augustin má Mapu při čtení se šesti kapitolami a čtyřmi trasami', () => {
    const [, fm] = readFileSync('src/content/osobnosti/augustin.mdx', 'utf8').split(/^---$/m);
    const kroky = krokyCteni(parse(fm).kapitoly);
    expect(kroky).toHaveLength(6);
    expect(trasyCteni(kroky)).toHaveLength(4);
  });
});
