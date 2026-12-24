// Přehrát období: vyprávění v src/data/prehravani.yaml sedí na data a scény jdou složit.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { data, osoby, mistaPodleId, citatyPodleId, pramenyPodleId } from '../../src/lib/data';
import { zivot } from '../../src/lib/casy';
import { Pribehy, chybyPribehu, slozPribeh, dobaSceny, jakNavazuje, type DataPribehu } from '../../src/lib/prehravani';

const d: DataPribehu = { osoby, mista: mistaPodleId, vztahy: data.vztahy, udalosti: data.udalosti, citaty: citatyPodleId, prameny: pramenyPodleId, obdobi: data.obdobi };
const pribehy = Pribehy.parse(parse(readFileSync(join(import.meta.dirname, '../../src/data/prehravani.yaml'), 'utf8')));
const slozene = pribehy.map((p) => slozPribeh(p, d, (id) => `/osobnost/${id}/`, zivot));

describe('přehrát období', () => {
  it('vyprávění sedí na data (místa, roky, citáty, vztahy, prameny, hlavní postavy)', () => {
    expect(chybyPribehu(pribehy, d)).toEqual([]);
  });
  it('má ho každé období, které má v atlasu hlavní postavy', () => {
    const maji = [...new Set(data.lide.filter((o) => o.hlavni).map((o) => o.obdobi))].sort();
    expect(pribehy.map((p) => p.obdobi)).toEqual(maji);
  });
  it('kontroly chybu poznají', () => {
    const p = structuredClone(pribehy[0]);
    p.sceny[0].misto = 'athenes';
    p.sceny[1].navazuje = 'seneca';
    p.sceny[3].citat = 'rukojet-5';
    p.sceny = p.sceny.filter((s) => s.id !== 'platon');
    const chyby = chybyPribehu([p], d).join('\n');
    expect(chyby).toContain('thales v roce -585 v místě „miletos“, ne „athenes“');
    expect(chyby).toContain('vztah k „seneca“');
    expect(chyby).toContain('patří jiné osobě');
    expect(chyby).toContain('hlavní postava „platon“');
  });
  it('scény začínají úvodem, končí závěrem a kotvy světa jsou v jedné z nich nejvýš jednou', () => {
    for (const p of slozene) {
      expect(p.sceny[0].druh).toBe('uvod');
      expect(p.sceny.at(-1)!.druh).toBe('zaver');
      const kotvy = p.sceny.flatMap((s) => s.mezitim.map((m) => m.nazev));
      expect(new Set(kotvy).size).toBe(kotvy.length);
      expect(kotvy.length).toBeGreaterThan(0);
    }
  });
  it('vztah skládá větu z dat a čára vede odtud, kde student člověka potkal', () => {
    const [recko] = slozene;
    const platon = recko.sceny.find((s) => s.id === 'platon')!;
    expect(`${platon.navazuje!.jak} ${platon.navazuje!.jmeno}`).toBe('Učil se u Sókrata');
    const aristoteles = recko.sceny.find((s) => s.id === 'aristoteles')!;
    expect(aristoteles.navazuje!.misto).toBe('athenes');
    expect(aristoteles.misto).toBe('lesbos');
    expect(jakNavazuje('polemika', true)).toBe('Přela se s');
  });
  it('celé období se přehraje za dvě až pět minut a na žádnou scénu není míň než šest vteřin', () => {
    for (const p of slozene) {
      const doby = p.sceny.map(dobaSceny);
      expect(Math.min(...doby)).toBeGreaterThan(6_000);
      const celkem = doby.reduce((a, b) => a + b, 0) / 60_000;
      expect(celkem).toBeGreaterThan(2);
      expect(celkem).toBeLessThan(5);
    }
  });
});
