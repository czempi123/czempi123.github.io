// Úryvek s otázkou (celek 11, K1): stav bloku, fáze, zápis do deníku a tři Augustinovy úryvky z podkladů
// (docs/podklady/celek-11.md › d). Průchod v prohlížeči hlídá tests/e2e/uryvek.spec.ts.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BlokUryvek, BlokVolba } from '../../src/lib/bloky-schema';
import {
  PRAZDNY_STAV, fazeUryvku, nalezenoVse, odpovidajici, odstavceUryvku, platnyStavUryvku, potvrd, ukazatMisto, zacatekVety,
  zapisUryvku, zkus,
} from '../../src/lib/uryvek';

const nacti = (id: string) => parse(readFileSync(new URL(`../../src/content/bloky/${id}.yaml`, import.meta.url), 'utf8'));
const ID = ['augustin-uryvek-oprava', 'augustin-uryvek-retez', 'augustin-uryvek-ruka'];
const bloky = Object.fromEntries(ID.map((id) => [id, BlokUryvek.parse(nacti(id))]));
const slova = (s: string) => s.trim().split(/\s+/).length;

describe('tři úryvky z Vyznání', () => {
  it('odpovídají věty z podkladů: 3, 5 a 8; 1 a 2; 6', () => {
    expect(odpovidajici(bloky['augustin-uryvek-oprava']).map((i) => i + 1)).toEqual([3, 5, 8]);
    expect(odpovidajici(bloky['augustin-uryvek-retez']).map((i) => i + 1)).toEqual([1, 2]);
    expect(odpovidajici(bloky['augustin-uryvek-ruka']).map((i) => i + 1)).toEqual([6]);
  });
  it('každá věta má zpětnou vazbu s důvodem, žádné holé „správně“ ani „špatně“', () => {
    for (const b of Object.values(bloky)) {
      for (const v of b.vety) {
        expect(v.zpetna.length).toBeGreaterThan(40);
        expect(v.zpetna).not.toMatch(/^(správně|špatně|chyba)\b/i);
        expect(v.zpetna).not.toMatch(/\bšpatně\b/i);
      }
    }
  });
  it('nad úryvkem stojí kdo, kdy a komu; tři důvody; Co z toho plyne; pramen; latina jen jako original', () => {
    for (const b of Object.values(bloky)) {
      expect(b.uvod).toMatch(/Augustin/);
      expect(b.uvod).toMatch(/k Bohu/);
      expect(b.duvody).toHaveLength(3);
      expect(b.coPlyne.length).toBeGreaterThan(40);
      expect(b.zdroje.length).toBeGreaterThan(0);
      expect(b.obdobi).toBe(3);
      for (const v of b.vety) {
        expect(v.original).toBeTruthy();
        expect(v.text).not.toMatch(/\b(quod|quia|et non|animus)\b/);
      }
    }
  });
  it('úryvek je souvislý text: věty z jednoho místa po sobě, výpustka nikdy na konci', () => {
    for (const b of Object.values(bloky)) {
      expect(b.vety.at(-1)!.vypustka).toBe(false);
      expect(b.vety.length).toBeGreaterThanOrEqual(7);
    }
  });
  it('zpětná vazba, důvody a Co z toho plyne mají věty do 25 slov', () => {
    for (const b of Object.values(bloky)) {
      const texty = [...b.vety.map((v) => v.zpetna), ...(b.duvody ?? []), b.coPlyne];
      for (const t of texty) for (const veta of t.split(/(?<=[.?!])\s+/)) expect(slova(veta), veta).toBeLessThanOrEqual(25);
    }
  });
});

describe('schéma', () => {
  const zaklad = nacti('augustin-uryvek-oprava');
  it('odmítne úryvek bez odpovídající věty i se čtyřmi', () => {
    expect(BlokUryvek.safeParse({ ...zaklad, vety: zaklad.vety.map((v: object) => ({ ...v, odpovida: false })) }).success).toBe(false);
    expect(BlokUryvek.safeParse({ ...zaklad, vety: zaklad.vety.map((v: object, i: number) => ({ ...v, odpovida: i < 4 })) }).success).toBe(false);
  });
  it('odmítne výpustku na konci a úryvek bez pramene', () => {
    const vety = zaklad.vety.map((v: object, i: number, a: unknown[]) => (i === a.length - 1 ? { ...v, vypustka: true } : v));
    expect(BlokUryvek.safeParse({ ...zaklad, vety }).success).toBe(false);
    expect(BlokUryvek.safeParse({ ...zaklad, zdroje: [] }).success).toBe(false);
  });
  it('Volba se ukládá, dokud autor nenapíše ukladat: false', () => {
    const v = nacti('dilna-volba-bez-ukladani');
    expect(BlokVolba.parse(v).ukladat).toBe(false);
    expect(BlokVolba.parse({ ...v, ukladat: undefined }).ukladat).toBe(true);
    expect(BlokVolba.parse(nacti('cesta1-jak-zjistit')).ukladat).toBe(true);
  });
});

describe('stav a fáze', () => {
  const b = bloky['augustin-uryvek-oprava'];
  it('čtení → důvod → zkoušení → odkryto', () => {
    let s = { ...PRAZDNY_STAV };
    expect(fazeUryvku(s, true)).toBe('cteni');
    s = zkus(s, 0);
    s = zkus(s, 2);
    expect(s.vyber).toBe(2);
    expect(s.oznacene).toEqual([]);
    s = potvrd(s);
    expect(s.oznacene).toEqual([2]);
    expect(fazeUryvku(s, true)).toBe('duvod');
    expect(fazeUryvku(s, false)).toBe('zkouseni');
    s = { ...s, duvodHotovo: true };
    s = zkus(s, 4);
    s = zkus(s, 2);
    expect(s.oznacene).toEqual([2, 4]);
    expect(s.posledni).toBe(2);
    expect(nalezenoVse(b, s)).toBe(false);
    s = zkus(s, 7);
    expect(nalezenoVse(b, s)).toBe(true);
    expect(fazeUryvku({ ...s, odkryto: true }, true)).toBe('odkryto');
  });
  it('potvrdit bez vybrané věty nejde a potvrzení se neopakuje', () => {
    expect(potvrd(PRAZDNY_STAV)).toBe(PRAZDNY_STAV);
    const s = potvrd(zkus(PRAZDNY_STAV, 1));
    expect(potvrd(zkus(s, 3)).oznacene).toEqual([1, 3]);
  });
  it('uložený stav, který k bloku nesedí, zahodí', () => {
    expect(platnyStavUryvku(null, 8, 3)).toBeNull();
    expect(platnyStavUryvku({ vyber: 9, potvrzeno: true, oznacene: [9] }, 8, 3)).toEqual({ ...PRAZDNY_STAV, vyber: null });
    expect(platnyStavUryvku({ vyber: 2, potvrzeno: true, oznacene: [4, 2] }, 8, 3)).toBeNull();
    const s = platnyStavUryvku({ vyber: 2, potvrzeno: true, duvod: 5, duvodHotovo: true, oznacene: [2, 4, 4, 11], posledni: 4, odkryto: true }, 8, 3);
    expect(s).toEqual({ vyber: 2, potvrzeno: true, duvod: null, duvodHotovo: true, oznacene: [2, 4], posledni: 4, odkryto: true });
    expect(platnyStavUryvku({ vyber: 1, potvrzeno: false, odkryto: true }, 8, 3)!.odkryto).toBe(false);
  });
});

describe('texty bloku', () => {
  it('zápis do deníku: první věta v uvozovkách a její místo', () => {
    expect(zapisUryvku(bloky['augustin-uryvek-oprava'].vety[2])).toBe('„Miloval jsem tedy i společnost těch, s nimiž jsem to udělal.“ (II, 8, 16)');
  });
  it('titulek zpětné vazby je začátek věty', () => {
    expect(zacatekVety('Na té krádeži jsem miloval krádež samu, nic jiného.')).toBe('„Na té krádeži jsem miloval…“');
    expect(zacatekVety('Nechce však celá, a proto celá nerozkazuje.')).toBe('„Nechce však celá, a proto…“');
    expect(zacatekVety('Odkud ta podivnost?')).toBe('„Odkud ta podivnost?“');
    expect(zacatekVety('Jenže to první, druhé a třetí.', 2)).toBe('„Jenže to…“');
    expect(zacatekVety('A přece sám, bych to', 3)).toBe('„A přece sám…“');
  });
  it('místo se píše jen u první věty každého místa; odstavce podle příznaku', () => {
    const v = bloky['augustin-uryvek-oprava'].vety;
    expect(v.map((_, i) => ukazatMisto(v, i))).toEqual([true, false, false, false, false, true, false, false]);
    expect(odstavceUryvku(v)).toEqual([[0, 1, 2, 3, 4], [5, 6, 7]]);
  });
});
