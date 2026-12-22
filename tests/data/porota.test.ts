import { describe, expect, it } from 'vitest';
import { BlokPorota } from '../../src/lib/bloky-schema';
import {
  bodyStopy, hotovaPorota, kolikrat, odkrytoSvedectvi, oznameniHlasu, platnyStavPoroty, stopaSlovy, titulekPoroty,
  vychoziVyber, zapisPoroty, zmenyHlasu, zmenyPoroty,
} from '../../src/lib/porota';

const s = (strana: 'zaloba' | 'obhajoba', kdo: string, text: string) => ({ strana, kdo, text, pramen: 'Pramen' });
const blok = BlokPorota.parse({
  druh: 'porota',
  obdobi: 3,
  otazka: 'Má Hus odvolat?',
  moznosti: [{ id: 'odvolat', text: 'Odvolat' }, { id: 'neodvolat', text: 'Neodvolat' }],
  svedectvi: [
    s('zaloba', 'Kardinál', 'Koncil je jediná cesta. Kdo ho nepřijme, rozkládá církev dál.'),
    s('obhajoba', 'Hus', 'Polovinu článků jsem nikdy neučil.'),
    s('zaloba', 'Teolog', 'Kdo rozhodne spor?'),
  ],
  vysledek: 'Hus neodvolal.',
  proc: 'Každý bral vážně něco jiného.',
});

describe('Porota: schéma', () => {
  it('výchozí hodnoty: ukládá a nemá zastánce', () => {
    expect(blok.ukladat).toBe(true);
    expect(blok.zastanci).toEqual([]);
  });
  it('právě dvě různé možnosti, obě strany, zastánce u existující možnosti', () => {
    const zaklad = { ...blok };
    expect(BlokPorota.safeParse({ ...zaklad, moznosti: [blok.moznosti[0]] }).success).toBe(false);
    expect(BlokPorota.safeParse({ ...zaklad, moznosti: [blok.moznosti[0], blok.moznosti[0]] }).success).toBe(false);
    expect(BlokPorota.safeParse({ ...zaklad, svedectvi: [blok.svedectvi[0], blok.svedectvi[2]] }).success).toBe(false);
    expect(BlokPorota.safeParse({ ...zaklad, zastanci: [{ moznost: 'utect', osoba: 'sokrates', text: 'x' }] }).success).toBe(false);
    expect(BlokPorota.safeParse({ ...zaklad, zastanci: [{ moznost: 'neodvolat', osoba: 'sokrates', text: 'x' }] }).success).toBe(true);
  });
});

describe('Porota: průběh hlasování', () => {
  it('svědectví se odkrývají po hlasech a hlasování končí po posledním', () => {
    expect(odkrytoSvedectvi([], 3)).toBe(0);
    expect(odkrytoSvedectvi([0], 3)).toBe(1);
    expect(odkrytoSvedectvi([0, 0, 1, 1], 3)).toBe(3);
    expect(hotovaPorota([0, 0, 1], 3)).toBe(false);
    expect(hotovaPorota([0, 0, 1, 1], 3)).toBe(true);
  });
  it('výchozí volba je předchozí hlas', () => {
    expect(vychoziVyber([])).toBeNull();
    expect(vychoziVyber([0, 1])).toBe(1);
  });
  it('změny hlasu a jejich počet slovem', () => {
    expect(zmenyHlasu([0])).toEqual([]);
    expect(zmenyHlasu([0, 0, 1, 0])).toEqual([2, 3]);
    expect([1, 2, 3, 5, 12].map(kolikrat)).toEqual(['jednou', 'dvakrát', 'třikrát', 'pětkrát', '12krát']);
  });
  it('uložený stav: jen platné hlasy a nejvýš o jeden víc než svědectví', () => {
    expect(platnyStavPoroty({ hlasy: [0, 1], vyber: 1 }, 3)).toEqual({ hlasy: [0, 1], vyber: 1 });
    expect(platnyStavPoroty({ hlasy: [], vyber: 0 }, 3)).toEqual({ hlasy: [], vyber: 0 });
    expect(platnyStavPoroty({ hlasy: [0, 1, 1, 0, 0], vyber: null }, 3)).toBeNull();
    expect(platnyStavPoroty({ hlasy: [2], vyber: null }, 3)).toBeNull();
    expect(platnyStavPoroty({ hlasy: [], vyber: null }, 3)).toBeNull();
    expect(platnyStavPoroty(undefined, 3)).toBeNull();
  });
});

describe('Porota: věty', () => {
  it('zápis do deníku nese první a poslední hlas', () => {
    expect(zapisPoroty(blok, [0, 0, 0, 0])).toBe('Než jsem cokoli slyšel: Odvolat. Po všech svědectvích: Odvolat. Hlas jsem nezměnil.');
    expect(zapisPoroty(blok, [0, 1, 1, 1])).toBe('Než jsem cokoli slyšel: Odvolat. Po všech svědectvích: Neodvolat. Hlas jsem změnil jednou (po svědectví 1).');
    expect(zapisPoroty(blok, [0, 1, 0, 1])).toContain('změnil třikrát (po svědectví 1, 2 a 3)');
  });
  it('oznámení pro čtečku po každém hlasu', () => {
    expect(oznameniHlasu(blok, [1])).toBe('Před svědectvími hlasuješ: Neodvolat.');
    expect(oznameniHlasu(blok, [1, 0])).toBe('Po svědectví 1 hlasuješ: Odvolat. Hlas se změnil.');
    expect(oznameniHlasu(blok, [1, 1])).toBe('Po svědectví 1 hlasuješ: Neodvolat. Hlas zůstal.');
  });
  it('titulek: beze změny, s návratem, s posunem', () => {
    expect(titulekPoroty(blok, [1, 1, 1, 1])).toBe('Tvoje stopa: celou dobu „Neodvolat“.');
    expect(titulekPoroty(blok, [0, 1, 0, 0])).toBe('Tvoje stopa: začal jsi u „Odvolat“, cestou ses přiklonil k „Neodvolat“ a vrátil ses.');
    expect(titulekPoroty(blok, [0, 0, 1, 1])).toBe('Tvoje stopa: začal jsi u „Odvolat“ a skončil u „Neodvolat“.');
  });
  it('změny jmenují svědectví a jeho úryvek', () => {
    const [z] = zmenyPoroty(blok, [0, 0, 1, 1]);
    expect(z).toMatchObject({ k: 2, strana: 'Obhajoba', kdo: 'Hus', na: 'Neodvolat' });
    expect(z.uryvek).toBe('Polovinu článků jsem nikdy neučil.');
    expect(stopaSlovy(blok, [0, 1])).toBe('Před svědectvími: Odvolat. Po svědectví 1: Neodvolat (změna).');
  });
  it('body stopy: sloupec na každý hlas, dva pruhy', () => {
    expect(bodyStopy([0, 1], 3)).toEqual([{ x: 12.5, y: 25 }, { x: 37.5, y: 75 }]);
  });
});
