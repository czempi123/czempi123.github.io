// Stránky osobností (celek 11, P9): frontmatter podle schématu, ústřední myšlenka a místo, rok a nálada
// kapitol pro Mapu při čtení a náladu stránky (K3).
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';
import { osoby, mistaPodleId } from '../../src/lib/data';
import { Osobnost } from '../../src/lib/osobnost-schema';
import { chybyDvojice } from '../../src/lib/dvojice-portret';

const C = 'src/content/osobnosti';
const stranky = readdirSync(C)
  .filter((f) => /\.mdx?$/.test(f) && !f.startsWith('_'))
  .map((f) => {
    const t = readFileSync(`${C}/${f}`, 'utf8');
    const [, fm, ...zbytek] = t.split(/^---$/m);
    return { soubor: f, data: parse(fm), body: zbytek.join('---') };
  });

describe('stránky osobností', () => {
  it('každý soubor odpovídá schématu', () => {
    const chyby = stranky.flatMap((s) => {
      const r = Osobnost.safeParse(s.data);
      return r.success ? [] : [`${s.soubor}: ${r.error.message}`];
    });
    expect(chyby).toEqual([]);
  });

  it('společný portrét: rovnocenná dvojice má dvě osoby a dopisy píše jedna z nich (celek 15, K2)', () => {
    expect(stranky.flatMap((s) => chybyDvojice(s.data).map((c) => `${s.soubor}: ${c}`))).toEqual([]);
  });

  it('schéma hlídá nálado 0 až 1, rok bez nuly a místo jako id', () => {
    const zaklad = { osoba: 'x', nadtitulek: 'n', titulek: 't', pointa: 'p' };
    const kap = { cislo: '01', kotva: 'a', nazev: 'A', stav: 'hotovo' };
    expect(Osobnost.safeParse({ ...zaklad, kapitoly: [{ ...kap, nalada: 1.2 }] }).success).toBe(false);
    expect(Osobnost.safeParse({ ...zaklad, kapitoly: [{ ...kap, rok: 0 }] }).success).toBe(false);
    expect(Osobnost.safeParse({ ...zaklad, kapitoly: [{ ...kap, misto: 'Milán' }] }).success).toBe(false);
    expect(Osobnost.safeParse({ ...zaklad, myslenka: ' ', kapitoly: [kap] }).success).toBe(false);
    expect(Osobnost.safeParse({ ...zaklad, myslenka: 'Věta.', kapitoly: [{ ...kap, misto: 'milan', rok: 386, nalada: 0.5 }] }).success).toBe(true);
  });

  it('místo kapitoly je v mista.yaml i mezi místy osoby a rok kapitoly leží v jejím životě', () => {
    const chyby: string[] = [];
    for (const s of stranky) {
      const osoba = osoby.get(s.data.osoba);
      for (const k of s.data.kapitoly ?? []) {
        if (k.misto) {
          if (!mistaPodleId.has(k.misto)) chyby.push(`${s.soubor} ${k.cislo}: místo ${k.misto} není v mista.yaml`);
          else if (!osoba?.mista?.some((m: { misto: string }) => m.misto === k.misto)) chyby.push(`${s.soubor} ${k.cislo}: ${k.misto} není mezi místy osoby`);
        }
        if (k.rok !== undefined && osoba) {
          const od = osoba.narozen?.rok, kon = osoba.zemrel?.rok;
          if ((od !== undefined && k.rok < od) || (kon !== undefined && k.rok > kon)) chyby.push(`${s.soubor} ${k.cislo}: rok ${k.rok} mimo život`);
        }
      }
    }
    expect(chyby).toEqual([]);
  });

  it('kapitola s místem má i rok, a kdo má náladu u jedné kapitoly, má ji u všech', () => {
    const chyby: string[] = [];
    for (const s of stranky) {
      const kap = s.data.kapitoly ?? [];
      for (const k of kap) if (k.misto && k.rok === undefined) chyby.push(`${s.soubor} ${k.cislo}: místo bez roku`);
      for (const k of kap) if (k.priblizne && k.rok === undefined) chyby.push(`${s.soubor} ${k.cislo}: přibližný rok bez roku`);
      const sNaladou = kap.filter((k: { nalada?: number }) => k.nalada !== undefined).length;
      if (sNaladou && sNaladou !== kap.length) chyby.push(`${s.soubor}: nálada jen u ${sNaladou} z ${kap.length} kapitol`);
    }
    expect(chyby).toEqual([]);
  });

  it('kotvy kapitol ve frontmatteru jsou i v textu stránky', () => {
    const chyby = stranky.flatMap((s) =>
      (s.data.kapitoly ?? [])
        .filter((k: { stav: string; kotva: string }) => k.stav === 'hotovo' && !s.body.includes(`kotva="${k.kotva}"`))
        .map((k: { kotva: string }) => `${s.soubor}: ${k.kotva}`),
    );
    expect(chyby).toEqual([]);
  });

  it('Augustin: ústřední myšlenka, místo, rok a nálada u každé kapitoly; zahrada zůstává kotvou pro cestu 10', () => {
    const a = stranky.find((s) => s.data.osoba === 'augustin')!;
    expect(a.data.myslenka).toMatch(/chtěl/);
    expect(a.data.kapitoly.every((k: { misto?: string; rok?: number; nalada?: number }) => k.misto && k.rok && k.nalada !== undefined)).toBe(true);
    expect(a.data.kapitoly.map((k: { kotva: string }) => k.kotva)).toContain('zahrada');
    const ostia = a.data.kapitoly.find((k: { kotva: string }) => k.kotva === 'ostia');
    expect(Math.min(...a.data.kapitoly.map((k: { nalada: number }) => k.nalada))).toBe(ostia.nalada);
  });
  it('Boëthius a Hildegarda (celek 12, P7): místo a rok u každé kapitoly, otázky Filozofie; nálada jen u Augustina', () => {
    const kap = (id: string) => stranky.find((s) => s.data.osoba === id)!.data.kapitoly as { nazev: string; misto: string; rok: number }[];
    expect(kap('boethius').map((k) => k.misto)).toEqual(['rim', 'rim', 'ravenna', 'pavia']);
    expect(kap('hildegarda').map((k) => k.misto)).toEqual(['bermersheim', 'disibodenberg', 'rupertsberg', 'rupertsberg']);
    expect([...kap('boethius'), ...kap('hildegarda')].every((k) => k.rok)).toBe(true);
    // Kapitoly profilu Boëthia vedou otázky Filozofie (forma rozhovor).
    expect(kap('boethius').every((k) => k.nazev.endsWith('?'))).toBe(true);
    // Tmavnutí papíru nese jen Augustinův příběh (autor 8. 12. 2026, docs/rozhodnuti.md).
    const sNaladou = stranky.filter((s) => (s.data.kapitoly as { nalada?: number }[]).some((k) => k.nalada !== undefined)).map((s) => s.data.osoba);
    expect(sNaladou).toEqual(['augustin']);
  });
  it('Anselm a Ockham (celek 13, P7a): místo a rok u každé kapitoly, bez nálady stránky', () => {
    const kap = (id: string) => stranky.find((s) => s.data.osoba === id)!.data.kapitoly as { misto: string; rok: number; nalada?: number }[];
    expect(kap('anselm').map((k) => k.misto)).toEqual(['aosta', 'bec', 'bec', 'canterbury']);
    expect(kap('ockham').map((k) => k.misto)).toEqual(['oxford', 'avignon', 'mnichov']);
    expect([...kap('anselm'), ...kap('ockham')].every((k) => k.rok && k.nalada === undefined)).toBe(true);
  });
  it('Tomáš Akvinský (celek 13, P7b): pět kapitol od Roccasekky po Fossanovu, místo a rok u každé, bez nálady', () => {
    const t = stranky.find((s) => s.data.osoba === 'tomas-akvinsky')!;
    const kap = t.data.kapitoly as { misto: string; rok: number; nalada?: number }[];
    expect(kap.map((k) => k.misto)).toEqual(['roccasecca', 'kolin', 'rim', 'neapol', 'fossanova']);
    expect(kap.map((k) => k.rok)).toEqual([1244, 1248, 1266, 1273, 1274]);
    expect(kap.every((k) => k.nalada === undefined)).toBe(true);
    expect(t.data.citat).toBe('tomas-soud');
  });
});
