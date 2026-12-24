// Obhaj opak (antika-dluh, K2): výběr důvodů, stav a zápis ze src/lib/obhajoba.ts, schéma a obsah pro Cicerona.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { BlokObhajoba } from '../../src/lib/bloky-schema';
import { opak, platnyStavObhajoby, prepniDuvod, stavVyberu, zapisObhajoby, type StavObhajoby } from '../../src/lib/obhajoba';

const surovy = parse(readFileSync(new URL('../../src/content/bloky/cicero-telefony.yaml', import.meta.url), 'utf8'));
const blok = BlokObhajoba.parse(surovy);
const stav: StavObhajoby = { strana: 0, prijato: true, duvody: [0, 3], hotovo: true, pohyb: null };

describe('obhaj opak: výběr', () => {
  it('student dostane vždy druhou stranu', () => expect([opak(0), opak(1)]).toEqual([1, 0]));
  it('vybrat jdou dva důvody, třetí až po puštění jednoho', () => {
    expect(prepniDuvod([], 2)).toEqual([2]);
    expect(prepniDuvod([2, 4], 1)).toEqual([2, 4]);
    expect(prepniDuvod([2, 4], 2)).toEqual([4]);
    expect(stavVyberu(1)).toBe('Vybráno 1 ze 2.');
  });
});

describe('obhaj opak: stav a deník', () => {
  it('zápis nese názor, dva důvody opačné strany a pohyb', () => {
    expect(zapisObhajoby(blok, stav)).toBe('Můj názor: Zakázat. Opak hájily důvody „Přestávka je jediný čas, který je ve škole můj.“ a „Zákaz potrestá i ty, kdo nikomu nevadí.“');
    expect(zapisObhajoby(blok, { ...stav, pohyb: 'trochu' })).toMatch(/Po obhajobě se můj názor trochu pohnul\.$/);
  });
  it('platný stav projde, rozbitý ne a hotovo bez dvou důvodů neplatí', () => {
    expect(platnyStavObhajoby(stav, blok)).toEqual(stav);
    expect(platnyStavObhajoby({ ...stav, duvody: [0] }, blok)?.hotovo).toBe(false);
    expect(platnyStavObhajoby({ ...stav, duvody: [0, 9] }, blok)).toBeNull();
    expect(platnyStavObhajoby({ ...stav, duvody: [1, 1] }, blok)).toBeNull();
    expect(platnyStavObhajoby({ strana: 2 }, blok)).toBeNull();
  });
});

describe('obhaj opak: schéma a obsah', () => {
  it('obě strany mají pět důvodů, každý něco umí a má slabinu', () => {
    for (const s of blok.strany) {
      expect(s.duvody).toHaveLength(5);
      for (const d of s.duvody) expect(d.umi && d.slabina).toBeTruthy();
    }
    expect(BlokObhajoba.safeParse({ ...surovy, strany: [surovy.strany[0], { ...surovy.strany[1], duvody: surovy.strany[1].duvody.slice(1) }] }).success).toBe(false);
  });
});
