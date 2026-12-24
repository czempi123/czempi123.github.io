// Příběh v obrazech (antika-dluh, K2): listování a stav ze src/lib/obrazy.ts, schéma a obsah pro Zénóna z Kitia.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { BlokObrazy } from '../../src/lib/bloky-schema';
import { krokTahu, mista, nejdal, platnyStavObrazu, popisListu, posunList } from '../../src/lib/obrazy';

const surovy = parse(readFileSync(new URL('../../src/content/bloky/zenon-ztroskotani.yaml', import.meta.url), 'utf8'));
const blok = BlokObrazy.parse(surovy);

describe('příběh v obrazech: listování', () => {
  it('otázka stojí před čtvrtým obrazem', () => {
    expect(mista(blok).map((m) => (m.druh === 'otazka' ? '?' : m.i + 1))).toEqual([1, 2, 3, '?', 4, 5]);
    expect(popisListu(blok, 3)).toBe('Otázka pro tebe');
    expect(popisListu(blok, 4, 0)).toBe('Obraz 4 z 5: Kratés jde kolem');
    expect(popisListu(blok, 4, null)).toBe('Obraz 4 z 5, až po tvojí odpovědi');
  });
  it('bez odpovědi se dál než k otázce nedá, s odpovědí až na konec', () => {
    expect(nejdal(blok, null)).toBe(3);
    expect(posunList(blok, 3, 1, null)).toBe(3);
    expect(posunList(blok, 3, 1, 0)).toBe(4);
    expect(posunList(blok, 5, 1, 0)).toBe(5);
    expect(posunList(blok, 0, -1, 0)).toBe(0);
  });
  it('tah doleva jde dál, krátký tah nic', () => {
    expect([krokTahu(-80), krokTahu(80), krokTahu(-20)]).toEqual([1, -1, 0]);
  });
  it('uložený stav platí, jen když sedí na blok', () => {
    expect(platnyStavObrazu({ kde: 4, volba: 1, dosel: false }, blok)).toEqual({ kde: 4, volba: 1, dosel: false });
    expect(platnyStavObrazu({ kde: 4, volba: null }, blok)).toBeNull();
    expect(platnyStavObrazu({ kde: 1, volba: 7 }, blok)).toBeNull();
    expect(platnyStavObrazu('nesmysl', blok)).toBeNull();
  });
});

describe('příběh v obrazech: schéma a obsah', () => {
  it('odmítne otázku za posledním obrazem a scénu, kterou nikdo nekreslí', () => {
    expect(BlokObrazy.safeParse({ ...surovy, pred: 6 }).success).toBe(false);
    expect(BlokObrazy.safeParse({ ...surovy, obrazy: [{ ...surovy.obrazy[0], scena: 'drak' }, ...surovy.obrazy.slice(1)] }).success).toBe(false);
  });
  it('nahlas čte knihkupec a polévka je jen v odkazu', () => {
    expect(blok.obrazy[2].text).toContain('Ten zrovna četl nahlas');
    expect(blok.obrazy.map((o) => o.text).join(' ')).not.toMatch(/polév/);
    expect(blok.obrazy[3].odkaz?.href).toBe('/osobnost/krates-a-hipparchia/');
  });
});
