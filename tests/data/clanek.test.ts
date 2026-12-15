// Článek (celek 13, K1): schéma, stav bloku, fáze, pořadí částí podle Summy a dva články z podkladů
// (docs/podklady/celek-13-tomas-ockham.md › c). Průchod v prohlížeči hlídá tests/e2e/clanek.spec.ts.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BlokClanek } from '../../src/lib/bloky-schema';
import {
  PRAZDNY_STAV, VLASTNI, castiClanku, dalsiFaze, hlavniNamitka, kNamitce, konecClanku, lzePotvrdit, platnyStavClanku,
  zapisClanku, zpetnaClanku, type StavClanku,
} from '../../src/lib/clanek';

const nacti = (id: string) => parse(readFileSync(new URL(`../../src/content/bloky/${id}.yaml`, import.meta.url), 'utf8'));
const a1 = BlokClanek.parse(nacti('cesta9-clanek'));
const a3 = BlokClanek.parse(nacti('tomas-clanek'));
const slova = (s: string) => s.trim().split(/\s+/).length;
const vety = (s: string) => s.split(/\n\s*\n|(?<=[.?!])\s+/).filter(Boolean);

describe('dva Tomášovy články', () => {
  it('a. 1 má hlavní námitku 2 s Anselmovou formulí, a. 3 hlavní námitku 2 o méně principech a zlo na rozbalení', () => {
    expect(hlavniNamitka(a1)).toBe(1);
    expect(a1.namitky[1].text).toMatch(/nad co nelze označit nic většího/);
    expect(a1.dilo).toBe('Tomáš Akvinský, Summa theologiae I, q. 2, a. 1');
    expect(a1.namitky).toHaveLength(3);
    expect(hlavniNamitka(a3)).toBe(1);
    expect(a3.namitky[1].text).toMatch(/menším počtem principů/);
    expect(a3.namitky[0].nazev).toMatch(/zlo/);
    expect(a3.dilo).toBe('Tomáš Akvinský, Summa theologiae I, q. 2, a. 3');
  });
  it('každá odpověď na hlavní námitku má zpětnou vazbu s důvodem, ne známku', () => {
    for (const b of [a1, a3]) {
      expect(konecClanku(b)).toBe('odpoved');
      for (const t of [...b.moznosti.map((m) => m.zpetna), b.vlastni!.zpetna]) {
        expect(t.length).toBeGreaterThan(60);
        expect(t).not.toMatch(/\b(správně|špatně|chyba|mýlíš)\b/i);
      }
    }
  });
  it('studentské texty (scéna, otázka, možnosti, zpětné vazby) mají věty do 25 slov', () => {
    for (const b of [a1, a3]) {
      const texty = [b.scena ?? '', b.otazka, ...b.moznosti.flatMap((m) => [m.text, m.zpetna]), b.vlastni!.zpetna];
      for (const t of texty) for (const v of vety(t)) expect(slova(v), v).toBeLessThanOrEqual(25);
    }
  });
  it('převod je vlastní a pramen je zapsaný', () => {
    for (const b of [a1, a3]) {
      expect(b.preklad).toMatch(/vlastní převod/);
      expect(b.zdroje).toEqual(['tomas-summa-i-2']);
    }
  });
});

describe('schéma článku', () => {
  const zaklad = { ...nacti('cesta9-clanek') };
  it('chce právě jednu hlavní námitku', () => {
    const bez = { ...zaklad, namitky: zaklad.namitky.map((n: object) => ({ ...n, hlavni: false })) };
    expect(BlokClanek.safeParse(bez).success).toBe(false);
    const dve = { ...zaklad, namitky: zaklad.namitky.map((n: object) => ({ ...n, hlavni: true })) };
    expect(BlokClanek.safeParse(dve).success).toBe(false);
  });
  it('chce pramen a odpovědi k námitkám jen s Odpovídám', () => {
    expect(BlokClanek.safeParse({ ...zaklad, zdroje: [] }).success).toBe(false);
    const { odpovidam: _o, ...bezOdpovidam } = zaklad;
    expect(BlokClanek.safeParse(bezOdpovidam).success).toBe(false);
  });
  it('tvar Ano a ne: bez Odpovídám a bez odpovědí k námitkám skončí po Naproti tomu', () => {
    const { odpovidam: _o, ...z } = zaklad;
    const b = BlokClanek.parse({ ...z, nazvy: { naprotiTomu: 'Ne' }, namitky: zaklad.namitky.map(({ odpoved: _p, ...n }: { odpoved?: string }) => n) });
    expect(konecClanku(b)).toBe('telo');
    expect(castiClanku(b, 'telo').map((c) => c.druh)).toEqual(['namitka', 'namitka', 'namitka', 'naprotiTomu']);
    expect(dalsiFaze('telo', b)).toBe('telo');
  });
});

describe('pořadí částí a fáze', () => {
  it('části drží pořadí Summy v každé fázi', () => {
    expect(castiClanku(a1, 'pokus').map((c) => c.druh)).toEqual(['namitka', 'namitka', 'namitka']);
    expect(castiClanku(a1, 'telo').map((c) => c.druh)).toEqual(['namitka', 'namitka', 'namitka', 'naprotiTomu', 'odpovidam']);
    const vse = castiClanku(a1, 'odpoved');
    expect(vse.map((c) => c.druh)).toEqual(['namitka', 'namitka', 'namitka', 'naprotiTomu', 'odpovidam', 'odpoved', 'odpoved', 'odpoved']);
    expect(vse.filter((c) => c.druh === 'odpoved').map((c) => ('i' in c ? c.i : -1))).toEqual([0, 1, 2]);
    expect(vse.filter((c) => 'hlavni' in c && c.hlavni).map((c) => c.druh)).toEqual(['namitka', 'odpoved']);
  });
  it('odpověď k námitce bez odpovědi se vynechá, pořadí ostatních zůstane', () => {
    expect(castiClanku(a3, 'odpoved').filter((c) => c.druh === 'odpoved').map((c) => ('i' in c ? c.i : -1))).toEqual([0, 1]);
  });
  it('fáze jdou pokus → tělo → odpověď a dál ne', () => {
    expect(dalsiFaze('pokus', a1)).toBe('telo');
    expect(dalsiFaze('telo', a1)).toBe('odpoved');
    expect(dalsiFaze('odpoved', a1)).toBe('odpoved');
  });
  it('nadpisy odpovědí jako v Summě', () => {
    expect([0, 1, 2, 3].map(kNamitce)).toEqual(['K prvnímu', 'K druhému', 'K třetímu', 'K čtvrtému']);
  });
});

describe('stav bloku', () => {
  it('potvrdit jde až po volbě, vlastní odpověď jen s textem', () => {
    expect(lzePotvrdit(PRAZDNY_STAV)).toBe(false);
    expect(lzePotvrdit({ ...PRAZDNY_STAV, volba: 0 })).toBe(true);
    expect(lzePotvrdit({ ...PRAZDNY_STAV, volba: VLASTNI, vlastni: '  ' })).toBe(false);
    expect(lzePotvrdit({ ...PRAZDNY_STAV, volba: VLASTNI, vlastni: 'Slovo není věc.' })).toBe(true);
  });
  it('zápis do deníku a zpětná vazba podle volby', () => {
    const s: StavClanku = { volba: 1, vlastni: '', faze: 'telo' };
    expect(zapisClanku(s, a1)).toBe(a1.moznosti[1].text);
    expect(zpetnaClanku(s, a1)).toBe(a1.moznosti[1].zpetna);
    const v: StavClanku = { volba: VLASTNI, vlastni: ' Slovo není věc. ', faze: 'odpoved' };
    expect(zapisClanku(v, a1)).toBe('Slovo není věc.');
    expect(zpetnaClanku(v, a1)).toBe(a1.vlastni!.zpetna);
  });
  it('uložený stav: platný projde, rozbitý se zahodí, odkrytí bez odpovědi neprojde', () => {
    expect(platnyStavClanku({ volba: 2, vlastni: '', faze: 'odpoved' }, a1)).toEqual({ volba: 2, vlastni: '', faze: 'odpoved' });
    expect(platnyStavClanku({ volba: VLASTNI, vlastni: 'Moje', faze: 'telo' }, a1)).toEqual({ volba: VLASTNI, vlastni: 'Moje', faze: 'telo' });
    expect(platnyStavClanku(null, a1)).toBeNull();
    expect(platnyStavClanku({ volba: 9, faze: 'pokus' }, a1)).toBeNull();
    expect(platnyStavClanku({ volba: null, faze: 'telo' }, a1)).toBeNull();
    expect(platnyStavClanku({ volba: VLASTNI, vlastni: '', faze: 'telo' }, a1)).toBeNull();
    expect(platnyStavClanku({ volba: 0, faze: 'nesmysl' }, a1)).toEqual({ volba: 0, vlastni: '', faze: 'pokus' });
    const { vlastni: _v, ...bezVlastni } = a1;
    expect(platnyStavClanku({ volba: VLASTNI, vlastni: 'x', faze: 'telo' }, bezVlastni)).toBeNull();
  });
});
