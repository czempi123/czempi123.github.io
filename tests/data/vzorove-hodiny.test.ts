// Vzorové hodiny (větev vzorove-hodiny): schéma a pravidla obsahu, převzetí do skladatele a odkaz bez pokynů pro učitele.
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { hodinaZAdresy, hodinaZeSouboru } from '../../src/lib/hodiny';
import { bodyVykladu, chybyHodin, kPrevzeti, odkazProStudenty, proTridu, rozpis, VzorovaHodina, zastaveniHodiny, type ZaznamHodiny } from '../../src/lib/vzorove-hodiny';

const slozka = new URL('../../src/content/hodiny/', import.meta.url);
const hodiny: ZaznamHodiny[] = readdirSync(slozka).filter((f) => f.endsWith('.yaml'))
  .map((f) => ({ id: f.replace('.yaml', ''), data: VzorovaHodina.parse(parse(readFileSync(new URL(f, slozka), 'utf8'))) }));

describe('vzorové hodiny', () => {
  it('obsah nemá chyby (45 minut, prvky v krocích, krátké věty a body výkladu)', () => expect(chybyHodin(hodiny)).toEqual([]));

  it('každá hodina má místo pro výklad, společný úkol a psaní na konec (lístek nebo dopis)', () => {
    for (const { id, data } of hodiny) {
      const druhy = data.prvky.map((p) => p.druh);
      expect(druhy, id).toContain('vyklad');
      expect(druhy.some((d) => ['listek', 'dopis'].includes(d)), id).toBe(true);
      expect(druhy.some((d) => !['vyklad', 'listek', 'dopis'].includes(d)), id).toBe(true);
    }
  });

  it('chyby se poznají: špatný součet, prvek mimo kroky, porovnání s hlasem, který není', () => {
    const h = structuredClone(hodiny.find((x) => x.id === 'mel-sokrates-utect')!);
    h.data.kroky[0].minut += 1;
    h.data.kroky[0].zastaveni = [];
    h.data.prvky = h.data.prvky.map((p) => (p.druh === 'hlasovani' && p.predtim ? { ...p, predtim: 'nic' } : p));
    const c = chybyHodin([h]).join('\n');
    expect(c).toContain('46 minut');
    expect(c).toContain('není v žádném kroku');
    expect(c).toContain('který před ním není');
  });

  it('seznam jde podle školního roku: podle čísla vyjdou ročníky a období za sebou', () => {
    const poradi = [...hodiny].sort((a, b) => a.data.cislo - b.data.cislo).map((h) => h.data.stitek);
    expect(poradi).toEqual([...poradi].sort((a, b) => a.localeCompare(b, 'cs')));
    expect(poradi[0]).toContain('3. ročník');
  });

  it('rozpis minut navazuje', () => expect(rozpis([{ minut: 4 }, { minut: 9 }, { minut: 32 }])).toEqual(['0–4', '4–13', '13–45']));

  it('převzatá hodina projde formátem skladatele, nese minuty, pokyny i text k výkladu', () => {
    for (const { data } of hodiny) {
      const k = kPrevzeti(data);
      const ulozena = hodinaZeSouboru(JSON.stringify({ verze: 1, id: 'x', zmeneno: '', ...k }))!;
      expect(ulozena.zastaveni).toEqual(k.zastaveni);
      expect(ulozena.poznamka).toContain(data.cil);
      const vyklad = data.prvky.find((p) => p.druh === 'vyklad')!;
      const body = bodyVykladu(data, `b:${vyklad.id}`)[0];
      expect(k.zastaveni.find((z) => z.id === `b:${vyklad.id}`)!.poznamka).toContain(body);
    }
  });

  it('odkaz pro studenty ani prvek pro třídu nenese pokyny učitele', () => {
    for (const { data } of hodiny) {
      const h = hodinaZAdresy(odkazProStudenty(data))!;
      expect(h.zastaveni).toEqual(zastaveniHodiny(data).map((z) => z.id));
      const v = proTridu(data.prvky.find((p) => p.druh === 'vyklad')!);
      expect(JSON.stringify(v)).not.toContain('ucitel');
    }
  });
});
