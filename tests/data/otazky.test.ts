// Velké otázky: adresa, pořadí hlasů a kontrola hlasů proti datům; obsah otázek v src/content/otazky.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';
import { adresaOtazky, maStranku, seradHlasy, chybyHlasu, chybyJenHlasy, chybyMoznosti, prvniOdstavec, klicOtazky } from '../../src/lib/otazky';
import { osoby, citatyPodleId, pramenyPodleId } from '../../src/lib/data';

describe('adresa otázky', () => {
  it('otázka s hlasy má vlastní stránku, bez hlasů kotvu v přehledu', () => {
    expect(adresaOtazky('jak-zit', { hlasy: [] })).toBe('/otazky/#jak-zit');
    expect(adresaOtazky('jak-zit', {})).toBe('/otazky/#jak-zit');
    expect(adresaOtazky('jak-poznam-pravdu', { hlasy: [{ osoba: 'sokrates', odpoved: 'x' }] })).toBe('/otazka/jak-poznam-pravdu/');
    expect(maStranku({ hlasy: [] })).toBe(false);
  });
  it('klíče deníku jsou odvozené ze slugu', () => {
    expect(klicOtazky('jak-poznam-pravdu')).toEqual({
      prvni: 'otazka-jak-poznam-pravdu-prvni',
      ted: 'otazka-jak-poznam-pravdu-ted',
      stav: 'otazka-jak-poznam-pravdu',
      osa: 'otazka-jak-poznam-pravdu-osa',
    });
  });
});

describe('pořadí hlasů', () => {
  it('řadí podle narození, přes přelom letopočtu, a neznámé dává na konec', () => {
    const m = new Map([
      ['a', { narozen: { rok: -384 }, zemrel: { rok: -322 } }],
      ['b', { narozen: { rok: -469 }, zemrel: { rok: -399 } }],
      ['c', { narozen: { rok: 55 }, zemrel: { rok: 135 } }],
      ['d', { aktivni: { od: -4, do: 30 } }],
    ]) as never;
    const h = ['c', 'x', 'a', 'd', 'b'].map((osoba) => ({ osoba, odpoved: '…' }));
    expect(seradHlasy(h, m).map((x) => x.osoba)).toEqual(['b', 'a', 'd', 'c', 'x']);
  });
  it('prázdný seznam zůstane prázdný', () => {
    expect(seradHlasy([], new Map())).toEqual([]);
  });
});

describe('kontrola hlasů', () => {
  it('najde neznámou osobu, cizí citát, neznámý pramen a dvojí hlas', () => {
    const chyby = chybyHlasu(
      'test',
      [
        { osoba: 'nikdo', odpoved: '…' },
        { osoba: 'sokrates', odpoved: '…', citat: 'theaitetos-152a' },
        { osoba: 'sokrates', odpoved: '…', zdroje: ['neexistuje'] },
        { osoba: 'protagoras', odpoved: '…', citat: 'neni' },
      ],
      osoby,
      citatyPodleId,
      pramenyPodleId,
    );
    expect(chyby).toHaveLength(5);
    expect(chyby.join('\n')).toMatch(/„nikdo“ není v lide.yaml/);
    expect(chyby.join('\n')).toMatch(/patří osobě „protagoras“/);
    expect(chyby.join('\n')).toMatch(/má dva hlasy/);
    expect(chyby.join('\n')).toMatch(/pramen „neexistuje“/);
    expect(chyby.join('\n')).toMatch(/citát „neni“ není/);
  });

  it('hlasy všech otázek v atlasu odpovídají datům', () => {
    const slozka = 'src/content/otazky';
    for (const soubor of readdirSync(slozka).filter((f) => /^[^_].*\.mdx?$/.test(f))) {
      const fm = parse(readFileSync(`${slozka}/${soubor}`, 'utf8').split('---')[1]);
      expect(chybyHlasu(soubor, fm.hlasy ?? [], osoby, citatyPodleId, pramenyPodleId), soubor).toEqual([]);
    }
  });
});

describe('stránka jen s hlasy a možnosti úvodního případu (celek-12, K2)', () => {
  const hlasy = [{ osoba: 'platon' }, { osoba: 'aristoteles' }];
  const moznosti = [
    { text: 'Protože je krásná.', zastanci: ['platon'] },
    { text: 'Protože se u ní vypláču.', zastanci: ['aristoteles'] },
  ];
  const sStrankou = (id: string) => id !== 'hildegarda';

  it('každá možnost má zastánce s hlasem a každý hlas drží možnost', () => {
    expect(chybyMoznosti('q', moznosti, hlasy)).toEqual([]);
    expect(chybyMoznosti('q', [...moznosti, { text: 'Nevím.', zastanci: ['augustin'] }], hlasy)).toEqual([
      'Otázka „q“: zastánce „augustin“ možnosti 3 nemá na stránce hlas.',
    ]);
    expect(chybyMoznosti('q', [...moznosti, { text: 'Nevím.', zastanci: [] }], hlasy)).toHaveLength(1);
    expect(chybyMoznosti('q', moznosti.slice(0, 1), hlasy)).toEqual(['Otázka „q“: hlas „aristoteles“ nedrží žádnou možnost úvodního případu.']);
  });

  it('úvod otevírá otázkou, ne „Představ si…“', () => {
    const otazkou = 'Proč se ti u jedné písně sevře hrdlo? Stejně to umí film.';
    expect(chybyJenHlasy('q', { hlasy, moznosti }, otazkou, sStrankou)).toEqual([]);
    expect(chybyJenHlasy('q', { hlasy, moznosti }, 'Představ si, že posloucháš píseň. Proč pláčeš?', sStrankou)).toHaveLength(2);
    expect(chybyJenHlasy('q', { hlasy, moznosti }, 'Posloucháš píseň. Proč pláčeš?', sStrankou)).toEqual(['Otázka „q“: první věta úvodu stránky jen s hlasy je otázka.']);
    expect(prvniOdstavec('{/* poznámka */}\n\n**Proč** nás to dojímá?\n\nDruhý odstavec.')).toBe('Proč nás to dojímá?');
  });

  it('hlas jen pro lidi s vlastní stránkou a stránka bez možností neprojde', () => {
    const s = chybyJenHlasy('q', { hlasy: [...hlasy, { osoba: 'hildegarda' }], moznosti: [...moznosti, { text: 'Vzpomínka.', zastanci: ['hildegarda'] }] }, 'Proč?', sStrankou);
    expect(s).toEqual(['Otázka „q“: „hildegarda“ nemá vlastní stránku, na stránce jen s hlasy hlas mít nesmí.']);
    expect(chybyJenHlasy('q', { hlasy }, 'Proč?', sStrankou)).toEqual(['Otázka „q“: stránka jen s hlasy potřebuje možnosti úvodního případu.']);
  });

  it('otázky z obsahu: stránka jen s hlasy má možnosti, zastánci mají hlas a hlasy lidé se stránkou', () => {
    const slozka = 'src/content/otazky';
    for (const f of readdirSync(slozka).filter((x) => /\.mdx?$/.test(x))) {
      const [, hlava, ...telo] = readFileSync(`${slozka}/${f}`, 'utf8').split('---');
      const fm = parse(hlava);
      if (fm.moznosti) expect(chybyMoznosti(f, fm.moznosti, fm.hlasy ?? []), f).toEqual([]);
      if (!fm.jenHlasy) continue;
      // Kdo má stránku, hlídá sestavení (adresaStranekOsob); tady stačí, že je v datech.
      expect(chybyJenHlasy(f, fm, telo.join('---'), (id) => osoby.has(id)), f).toEqual([]);
    }
  });
});
