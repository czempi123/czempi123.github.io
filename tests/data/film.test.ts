import { describe, expect, it } from 'vitest';
import {
  celkovaDelka, zacatekZaberu, zaberVCase, odemcenych, jeOdemceny, konecPrehravani, dalsiZaber, predchoziZaber,
  OD_ZACATKU, zaberZastaveni, cekaNaVolbu, posunCasu, delkaSlovy, ukazatelZaberu, platnyStavFilmu,
} from '../../src/lib/film';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BlokFilm, TITULEK_NEJVYS } from '../../src/lib/bloky-schema';
import { kontrolaFilmu } from '../../src/lib/kontroly';

// Scénář hrušek (docs/plany/film-0.md › 2. Scénář): osm záběrů, zastavení za sedmým.
const hrusky = [6, 7, 6, 8, 7, 7, 6, 8].map((delka) => ({ delka }));
const zast = { po: 7 };

describe('film: délka a čas', () => {
  it('celková délka sečte všechny záběry', () => {
    expect(celkovaDelka(hrusky)).toBe(55);
    expect(celkovaDelka([])).toBe(0);
  });
  it('začátek záběru', () => {
    expect(zacatekZaberu(hrusky, 0)).toBe(0);
    expect(zacatekZaberu(hrusky, 1)).toBe(6);
    expect(zacatekZaberu(hrusky, 7)).toBe(47);
    expect(zacatekZaberu(hrusky, 8)).toBe(55);
    expect(zacatekZaberu(hrusky, 20)).toBe(55);
  });
  it('záběr podle uplynulého času', () => {
    expect(zaberVCase(hrusky, 0)).toBe(0);
    expect(zaberVCase(hrusky, 5.99)).toBe(0);
    expect(zaberVCase(hrusky, 6)).toBe(1);
    expect(zaberVCase(hrusky, 46.9)).toBe(6);
    expect(zaberVCase(hrusky, 47)).toBe(7);
    expect(zaberVCase(hrusky, 99)).toBe(7);
    expect(zaberVCase(hrusky, -3)).toBe(0);
    expect(zaberVCase([], 3)).toBe(0);
  });
});

describe('film: zastavení s volbou', () => {
  it('před volbou je odemčeno jen po zastavení, po volbě všechno', () => {
    expect(odemcenych(8, zast, false)).toBe(7);
    expect(odemcenych(8, zast, true)).toBe(8);
    expect(odemcenych(8, undefined, false)).toBe(8);
    expect(odemcenych(2, { po: 1 }, false)).toBe(1);
    expect(odemcenych(2, { po: 5 }, false)).toBe(2);
    expect(jeOdemceny(7, 8, zast, false)).toBe(false);
    expect(jeOdemceny(7, 8, zast, true)).toBe(true);
    expect(jeOdemceny(-1, 8, zast, true)).toBe(false);
  });
  it('záběr zastavení a čekání na volbu', () => {
    expect(zaberZastaveni(8, zast)).toBe(6);
    expect(zaberZastaveni(8, undefined)).toBeNull();
    expect(cekaNaVolbu(6, 8, zast, false)).toBe(true);
    expect(cekaNaVolbu(6, 8, zast, true)).toBe(false);
    expect(cekaNaVolbu(5, 8, zast, false)).toBe(false);
    expect(cekaNaVolbu(0, 2, undefined, false)).toBe(false);
  });
  it('přehrávání končí na zastavení, po volbě na konci filmu', () => {
    expect(konecPrehravani(hrusky, zast, false)).toBe(47);
    expect(konecPrehravani(hrusky, zast, true)).toBe(55);
    expect(konecPrehravani(hrusky, undefined, false)).toBe(55);
  });
});

describe('film: listování', () => {
  it('další záběr nepřejde přes zastavení ani za konec', () => {
    expect(dalsiZaber(0, 8, zast, false)).toBe(1);
    expect(dalsiZaber(5, 8, zast, false)).toBe(6);
    expect(dalsiZaber(6, 8, zast, false)).toBeNull();
    expect(dalsiZaber(6, 8, zast, true)).toBe(7);
    expect(dalsiZaber(7, 8, zast, true)).toBeNull();
  });
  it('předchozí a od začátku', () => {
    expect(predchoziZaber(0)).toBeNull();
    expect(predchoziZaber(3)).toBe(2);
    expect(OD_ZACATKU).toEqual({ zaber: 0, t: 0 });
  });
});

describe('film: krok přehrávání', () => {
  it('čas běží a mění záběr', () => {
    expect(posunCasu(hrusky, 5.5, 1, zast, false)).toEqual({ t: 6.5, zaber: 1, dobehl: false });
  });
  it('na zastavení se čas zarazí a film doběhne v záběru zastavení', () => {
    expect(posunCasu(hrusky, 46.5, 1, zast, false)).toEqual({ t: 47, zaber: 6, dobehl: true });
  });
  it('po volbě běží dál a doběhne na konci posledního záběru', () => {
    expect(posunCasu(hrusky, 46.5, 1, zast, true)).toEqual({ t: 47.5, zaber: 7, dobehl: false });
    expect(posunCasu(hrusky, 54.5, 2, zast, true)).toEqual({ t: 55, zaber: 7, dobehl: true });
  });
  it('záporný krok nejde pod nulu', () => {
    expect(posunCasu(hrusky, 0.2, -1, undefined, false).t).toBe(0);
  });
});

describe('film: texty a stav', () => {
  it('délka slovy', () => {
    expect(delkaSlovy(55)).toBe('asi minuta');
    expect(delkaSlovy(12)).toBe('12 sekund');
    expect(delkaSlovy(3)).toBe('3 sekundy');
    expect(delkaSlovy(1)).toBe('1 sekunda');
    expect(delkaSlovy(130)).toBe('asi 2 minuty');
    expect(delkaSlovy(320)).toBe('asi 5 minut');
  });
  it('ukazatel záběru', () => {
    expect(ukazatelZaberu(2, 8)).toBe('Záběr 3 z 8');
  });
  it('platný stav filmu', () => {
    expect(platnyStavFilmu({ volba: 1, veta: 'Jdu domů.', konec: true }, 4)).toEqual({ volba: 1, veta: 'Jdu domů.', konec: true });
    expect(platnyStavFilmu({ volba: null }, 4)).toEqual({ volba: null, veta: '', konec: false });
    expect(platnyStavFilmu({ volba: 4 }, 4)).toBeUndefined();
    expect(platnyStavFilmu({ volba: 1.5 }, 4)).toBeUndefined();
    expect(platnyStavFilmu('x', 4)).toBeUndefined();
    expect(platnyStavFilmu(undefined, 4)).toBeUndefined();
  });
});

// ─── Schéma bloku filmu a kontrola pramenů ─────────────────────────────────────

const filmHrusky = parse(readFileSync(new URL('../../src/content/bloky/augustin-hrusky.yaml', import.meta.url), 'utf8'));
const prameny = new Set((parse(readFileSync(new URL('../../src/data/zdroje.yaml', import.meta.url), 'utf8')) as { prameny: { id: string }[] }).prameny.map((p) => p.id));

describe('film: schéma bloku', () => {
  it('film Augustinovy hrušky projde schématem i kontrolou pramenů', () => {
    const f = BlokFilm.parse(filmHrusky);
    expect(f.zabery).toHaveLength(8);
    expect(f.zabery.reduce((s, z) => s + z.delka, 0)).toBe(55);
    expect(f.zastaveni?.po).toBe(7);
    expect(f.zastaveni?.moznosti).toHaveLength(4);
    expect(f.zabery.slice(0, 7).every((z) => !z.citat)).toBe(true);
    expect(kontrolaFilmu('augustin-hrusky', f, prameny)).toEqual([]);
  });
  it('titulek nejvýš 90 znaků', () => {
    const z = structuredClone(filmHrusky);
    z.zabery[0].titulek = 'x'.repeat(TITULEK_NEJVYS + 1);
    expect(BlokFilm.safeParse(z).success).toBe(false);
  });
  it('citát filmu je bez osoby, bez id a oCem', () => {
    for (const navic of [{ osoba: 'sokrates' }, { id: 'neco' }, { oCem: 'o čem' }]) {
      const z = structuredClone(filmHrusky);
      Object.assign(z.zabery[7].citat, navic);
      expect(BlokFilm.safeParse(z).success).toBe(false);
    }
    const bez = structuredClone(filmHrusky);
    delete bez.zabery[7].citat.bezOsoby;
    expect(BlokFilm.safeParse(bez).success).toBe(false);
  });
  it('zastavení stojí před posledním záběrem a film trvá do minuty', () => {
    const z = structuredClone(filmHrusky);
    z.zastaveni.po = 8;
    expect(BlokFilm.safeParse(z).success).toBe(false);
    const dlouhy = structuredClone(filmHrusky);
    dlouhy.zabery[0].delka = 12;
    expect(BlokFilm.safeParse(dlouhy).success).toBe(false);
  });
  it('pramen citátu patří i do zdroje filmu', () => {
    const z = structuredClone(filmHrusky);
    z.zdroje = ['sep-augustine'];
    expect(BlokFilm.safeParse(z).success).toBe(false);
  });
  it('kontrola odhalí neznámý pramen filmu i citátu', () => {
    const chyby = kontrolaFilmu('x', { zdroje: ['neni'], zabery: [{}, { citat: { zdroj: 'taky-neni' } }] }, prameny);
    expect(chyby).toHaveLength(2);
    expect(chyby[1]).toContain('záběr 2');
  });
});
