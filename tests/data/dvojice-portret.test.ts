// Společný portrét rovnocenné dvojice (celek 15, K2): pořadí, strana dopisu, dopisy osoby, místa, kde se potkali,
// kontrola frontmatteru a adresa s kotvou osoby.
import { describe, it, expect } from 'vitest';
import { poradiDvojice, stranaDopisu, dopisyOsoby, spolecnaMista, popisPobytu, chybyDvojice } from '../../src/lib/dvojice-portret';
import { adresaOsoby, bezKotvy } from '../../src/lib/adresa-osoby';
import { dvojiceDilny, mistaDilny } from '../../src/lib/dilna-dvojice';
import { Osobnost } from '../../src/lib/osobnost-schema';

const [abelard, heloisa] = dvojiceDilny;

describe('pořadí a strana', () => {
  it('dřív narozený je první bez ohledu na pořadí vstupu', () => {
    expect(poradiDvojice([heloisa, abelard]).map((o) => o.id)).toEqual(['abelard', 'heloisa']);
    expect(poradiDvojice([abelard, heloisa]).map((o) => o.id)).toEqual(['abelard', 'heloisa']);
  });
  it('strana pisatele je stálá: Abelárd vlevo, Héloïsa vpravo, ať píše komukoli', () => {
    expect(stranaDopisu(abelard, heloisa)).toBe('a');
    expect(stranaDopisu(heloisa, abelard)).toBe('b');
  });
  it('stejný rok narození rozhodne id, přes přelom letopočtu platí astronomické pořadí', () => {
    const x = { id: 'x', narozen: { rok: -1 }, zemrel: { rok: 40 } };
    const y = { id: 'y', narozen: { rok: 1 }, zemrel: { rok: 50 } };
    const z = { id: 'z', narozen: { rok: 1 }, zemrel: { rok: 60 } };
    expect(poradiDvojice([z, y, x]).map((o) => o.id)).toEqual(['x', 'y', 'z']);
  });
});

describe('dopisy a místa', () => {
  const kapitoly = [
    { cislo: '01', kotva: 'a', nazev: 'A', od: 'abelard', adresat: 'příteli' },
    { cislo: '02', kotva: 'b', nazev: 'B', od: 'heloisa', komu: 'abelard' },
    { cislo: '03', kotva: 'c', nazev: 'C', od: 'heloisa', komu: 'abelard' },
    { cislo: '04', kotva: 'd', nazev: 'D' },
  ];
  it('dopisy osoby v pořadí kapitol, kapitola bez pisatele nikomu', () => {
    expect(dopisyOsoby(kapitoly, 'heloisa').map((k) => k.cislo)).toEqual(['02', '03']);
    expect(dopisyOsoby(kapitoly, 'abelard').map((k) => k.cislo)).toEqual(['01']);
  });
  it('společná místa: Paříž, pak Paraclet, s rolí a časem obou', () => {
    const m = spolecnaMista(abelard, heloisa);
    expect(m.map((x) => x.misto)).toEqual(['pariz', 'paraclet']);
    expect(m[0].a).toEqual(['působení asi 1100–1117']);
    expect(m[0].b).toEqual(['studium asi 1115–1117']);
    expect(m[1].b).toEqual(['působení 1129–1164', 'místo smrti 1164']);
  });
  it('popis pobytu: rok, rozpětí, jen začátek, bez času; př. n. l. jen u záporných', () => {
    expect(popisPobytu({ misto: 'x', role: 'narozeni', rok: -384, zdroj: 'z' })).toBe('rodiště 384 př. n. l.');
    expect(popisPobytu({ misto: 'x', role: 'pobyt', od: 1140, zdroj: 'z' })).toBe('pobyt od 1140');
    expect(popisPobytu({ misto: 'x', role: 'studium', zdroj: 'z' })).toBe('studium');
  });
  it('bez společného místa prázdný seznam', () => {
    expect(spolecnaMista({ mista: [{ misto: 'a', role: 'pobyt', zdroj: 'z' }] }, { mista: [{ misto: 'b', role: 'pobyt', zdroj: 'z' }] })).toEqual([]);
  });
  it('ukázka dílny má všechna místa: v datech, nebo v ukázce', async () => {
    const { mistaPodleId } = await import('../../src/lib/data');
    const zname = new Set([...mistaPodleId.keys(), ...mistaDilny.map((m) => m.id)]);
    expect([abelard, heloisa].flatMap((o) => o.mista.map((m) => m.misto)).filter((id) => !zname.has(id))).toEqual([]);
  });
});

describe('kontrola frontmatteru', () => {
  const zaklad = { osoba: 'abelard', dalsi: ['heloisa'], rovnocenni: true as const };
  it('správný portrét projde', () => {
    expect(chybyDvojice({ ...zaklad, kapitoly: [{ cislo: '01', kotva: 'a', nazev: 'A', od: 'abelard', adresat: 'příteli' }, { cislo: '02', kotva: 'b', nazev: 'B', od: 'heloisa', komu: 'abelard' }] })).toEqual([]);
  });
  it('hlídá počet osob, pisatele, adresáta a dopis mimo společný portrét', () => {
    const k = (x: object) => [{ cislo: '01', kotva: 'a', nazev: 'A', ...x }];
    expect(chybyDvojice({ ...zaklad, dalsi: ['heloisa', 'fulbert'], kapitoly: [] })).toHaveLength(1);
    expect(chybyDvojice({ ...zaklad, kapitoly: k({ komu: 'abelard' }) })[0]).toMatch(/pisatele/);
    expect(chybyDvojice({ ...zaklad, kapitoly: k({ od: 'abelard' }) })[0]).toMatch(/buď komu/);
    expect(chybyDvojice({ ...zaklad, kapitoly: k({ od: 'abelard', komu: 'abelard' }) })[0]).toMatch(/táž osoba/);
    expect(chybyDvojice({ ...zaklad, kapitoly: k({ od: 'abelard', komu: 'fulbert' }) })[0]).toMatch(/není osoba stránky/);
    expect(chybyDvojice({ osoba: 'krates', dalsi: ['hipparchia'], kapitoly: k({ od: 'krates', komu: 'hipparchia' }) })[0]).toMatch(/jen do společného portrétu/);
  });
  it('schéma bere rovnocenni, obrazek a od, komu, adresat u kapitoly', () => {
    const r = Osobnost.safeParse({ ...zaklad, obrazek: 'roman-o-ruzi', nadtitulek: 'x', titulek: 'Abelárd a Héloïsa', pointa: 'x', kapitoly: [{ cislo: '01', kotva: 'a', nazev: 'A', stav: 'osnova', od: 'abelard', adresat: 'příteli' }] });
    expect(r.success).toBe(true);
    expect(Osobnost.safeParse({ ...zaklad, rovnocenni: false, nadtitulek: 'x', titulek: 'x', pointa: 'x', kapitoly: [] }).success).toBe(false);
  });
});

describe('adresa rovnocenné dvojice', () => {
  const adresa = adresaOsoby([
    { id: 'abelard-a-heloisa', data: { osoba: 'abelard', dalsi: ['heloisa'], rovnocenni: true } },
    { id: 'krates-a-hipparchia', data: { osoba: 'krates', dalsi: ['hipparchia'] } },
  ]);
  it('každá osoba vede na společnou stránku se svou kotvou; společný profil bez kotvy jako dosud', () => {
    expect(adresa('abelard')).toBe('/osobnost/abelard-a-heloisa/#abelard');
    expect(adresa('heloisa')).toBe('/osobnost/abelard-a-heloisa/#heloisa');
    expect(adresa('hipparchia')).toBe('/osobnost/krates-a-hipparchia/');
  });
  it('bezKotvy vrátí adresu stránky', () => {
    expect(bezKotvy('/osobnost/abelard-a-heloisa/#heloisa')).toBe('/osobnost/abelard-a-heloisa/');
    expect(bezKotvy('/osobnost/sokrates/')).toBe('/osobnost/sokrates/');
  });
});
