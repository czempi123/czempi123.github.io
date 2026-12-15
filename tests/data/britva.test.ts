// Břitva (celek 13, K2): pravidla řezu, počítadlo, texty pod kresbou a hlasy z pramene (src/lib/britva.ts).
// Průchod v prohlížeči hlídá tests/e2e/britva.spec.ts.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import {
  HLASY, OBA_SPORNE, PRIPADY, hlasBritvy, jeHotovo, lezi, pocitadlo, popisBritvy, predpokladu, pripad, urizni, visi, vrat,
} from '../../src/lib/britva';

const zdroje = parse(readFileSync(new URL('../../src/data/zdroje.yaml', import.meta.url), 'utf8')) as { prameny: { id: string }[] };
const slova = (s: string) => s.trim().split(/\s+/).length;
const vety = (s: string) => s.split(/(?<=[.?!])\s+/).filter(Boolean);
const telefon = pripad('telefon');
const zakony = pripad('zakony');

/** Odřízne postupně všechna id; vrátí, co zbylo. */
function rezej(p: ReturnType<typeof pripad>, ids: string[]) {
  let u: string[] = [];
  for (const id of ids) u = urizni(p, u, id).uriznute;
  return u;
}

describe('tři případy', () => {
  it('telefon, strom a zákony; v každém dva nutné předpoklady (v zákonech jeden a dvojice, která si odporuje) a tři navíc', () => {
    expect(PRIPADY.map((p) => p.id)).toEqual(['telefon', 'strom', 'zakony']);
    for (const p of PRIPADY) {
      expect(p.predpoklady).toHaveLength(5);
      expect(p.predpoklady.filter((q) => q.druh === 'navic')).toHaveLength(p.id === 'zakony' ? 2 : 3);
      expect(new Set(p.predpoklady.map((q) => q.id)).size).toBe(5);
    }
    expect(zakony.predpoklady.filter((q) => q.druh === 'sporny').map((q) => q.id)).toEqual(['buh', 'proste']);
  });
  it('visačky jsou krátké (do 45 znaků) a texty pod kresbou mají věty do 25 slov', () => {
    for (const p of PRIPADY) {
      for (const q of p.predpoklady) {
        expect(q.text.length, q.text).toBeLessThanOrEqual(45);
        for (const v of vety(q.proc)) expect(slova(v), v).toBeLessThanOrEqual(25);
      }
      for (const v of [...vety(p.jev), ...vety(p.hotovo)]) expect(slova(v), v).toBeLessThanOrEqual(25);
    }
    for (const v of vety(OBA_SPORNE)) expect(slova(v)).toBeLessThanOrEqual(25);
  });
  it('nikde netvrdí, že břitva dokazuje, že Bůh není, a Ockham stojí jako věřící', () => {
    const vse = PRIPADY.flatMap((p) => [p.jev, p.hotovo, ...p.predpoklady.flatMap((q) => [q.text, q.proc])]).join(' ');
    expect(vse).not.toMatch(/Bůh není|Boha není|dokázal[a]?, že/);
    expect(HLASY.ockham.kdo).toMatch(/v Boha věřil/);
  });
});

describe('řez', () => {
  it('předpoklad navíc spadne, nutný zůstane viset', () => {
    const a = urizni(telefon, [], 'zlodej');
    expect(a.uriznute).toEqual(['zlodej']);
    expect(a.tah).toEqual({ id: 'zlodej', vysledek: 'uriznuto' });
    const b = urizni(telefon, a.uriznute, 'polstare');
    expect(b.uriznute).toEqual(['zlodej']);
    expect(b.tah.vysledek).toBe('drzi');
  });
  it('neznámé a už odříznuté id nic nezmění', () => {
    expect(urizni(telefon, ['zlodej'], 'zlodej').uriznute).toEqual(['zlodej']);
    expect(urizni(telefon, [], 'neni').uriznute).toEqual([]);
  });
  it('z dvojice, která si odporuje, jde uříznout kterýkoli, ale ne oba: břitva řeže oběma směry', () => {
    expect(urizni(zakony, [], 'buh').uriznute).toEqual(['buh']);
    expect(urizni(zakony, [], 'proste').uriznute).toEqual(['proste']);
    const oba = urizni(zakony, ['buh'], 'proste');
    expect(oba.uriznute).toEqual(['buh']);
    expect(oba.tah.vysledek).toBe('drzi');
    expect(popisBritvy(zakony, ['buh'], oba.tah)).toContain(OBA_SPORNE);
  });
  it('vrátit dá kus zpátky na provázek v původním pořadí', () => {
    const u = rezej(telefon, ['sestra', 'zlodej']);
    expect(lezi(telefon, u).map((q) => q.id)).toEqual(['sestra', 'zlodej']);
    const v = vrat(u, 'sestra');
    expect(v.uriznute).toEqual(['zlodej']);
    expect(v.tah.vysledek).toBe('vraceno');
    expect(visi(telefon, v.uriznute).map((q) => q.id)).toEqual(['gauc', 'polstare', 'nic-jineho', 'sestra']);
  });
});

describe('počítadlo a text pod kresbou', () => {
  it('počítá, kolik visí', () => {
    expect(pocitadlo(telefon, [])).toBe('Visí 5 z 5');
    expect(pocitadlo(telefon, ['zlodej', 'sestra'])).toBe('Visí 3 z 5');
  });
  it('tvary podle čísla', () => {
    expect(predpokladu(1)).toBe('1 předpoklad');
    expect(predpokladu(3)).toBe('3 předpoklady');
    expect(predpokladu(5)).toBe('5 předpokladů');
  });
  it('na začátku řekne, co se stalo a co dělat; po řezu důvod a kolik zbylo; nakonec hotovo', () => {
    expect(popisBritvy(telefon, [], null)).toMatch(/^Večer jsi položil telefon.*Odřízni, co nepotřebuje\. Na provázcích visí 5 předpokladů\.$/);
    const a = urizni(telefon, [], 'zlodej');
    expect(popisBritvy(telefon, a.uriznute, a.tah)).toMatch(/^Zloděj by vysvětlil.*visí 4 předpoklady\.$/);
    const u = rezej(telefon, ['zlodej', 'nic-jineho', 'sestra']);
    expect(jeHotovo(telefon, u)).toBe(true);
    expect(popisBritvy(telefon, u, { id: 'sestra', vysledek: 'uriznuto' })).toBe(telefon.hotovo);
    expect(popisBritvy(telefon, u, { id: 'gauc', vysledek: 'drzi' })).toMatch(/^Břitva neprořízla\. Tohle víš z vlastních očí/);
  });
  it('v zákonech je hotovo po dvou kusech navíc, ale břitva ještě nabízí dvojici', () => {
    const u = rezej(zakony, ['duch', 'vedci']);
    expect(jeHotovo(zakony, u)).toBe(true);
    expect(popisBritvy(zakony, u, { id: 'vedci', vysledek: 'uriznuto' })).toBe(zakony.hotovo);
    const s = urizni(zakony, u, 'proste');
    expect(popisBritvy(zakony, s.uriznute, s.tah)).toMatch(/oběma směry/);
  });
});

describe('hlasy z pramene', () => {
  it('Ockham po prvním řezu, Tomáš, když student odřízne Boha', () => {
    expect(hlasBritvy(telefon, [])).toBeNull();
    expect(hlasBritvy(telefon, ['zlodej'])?.id).toBe('ockham');
    expect(hlasBritvy(zakony, ['proste'])?.id).toBe('ockham');
    expect(hlasBritvy(zakony, ['buh'])?.id).toBe('tomas');
  });
  it('citáty mají místo v díle a pramen v zdroje.yaml', () => {
    const ids = new Set(zdroje.prameny.map((z) => z.id));
    expect(HLASY.ockham.misto).toBe('Summa logiky I, 12');
    expect(HLASY.tomas.misto).toBe('Summa theologiae I, q. 2, a. 3, námitka 2');
    for (const h of Object.values(HLASY)) {
      expect(ids.has(h.zdroj), h.zdroj).toBe(true);
      expect(h.citat).not.toMatch(/Entia non sunt/);
    }
  });
});
