// Slož argument podruhé (celek 13, K2): Gaunilův ostrov má stejnou stavbu jako Anselmův důkaz a vyměněná slova
// zvýrazněná (pole vymena, radekSVymenou v src/lib/argument.ts). Průchod v prohlížeči: tests/e2e/britva.spec.ts.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BlokArgument } from '../../src/lib/bloky-schema';
import { chybejiciVymena, radekSVymenou } from '../../src/lib/argument';

const nacti = (id: string) => BlokArgument.parse(parse(readFileSync(new URL(`../../src/content/bloky/${id}.yaml`, import.meta.url), 'utf8')));
const buh = nacti('cesta9-buh');
const ostrov = nacti('cesta9-ostrov');
const vety = (s: string) => s.split(/\n\s*\n|(?<=[.?!“])\s+/).filter(Boolean);
const slova = (s: string) => s.trim().split(/\s+/).length;

describe('zvýraznění vyměněných slov', () => {
  it('obalí slova do mark, nejdelší napřed a bez vnoření', () => {
    const h = radekSVymenou('Ztracený ostrov je ostrov, nad který nelze myslet nic lepšího.', ['ostrov', 'Ztracený ostrov', 'lepšího']);
    expect(h).toBe('<mark class="vymena">Ztracený ostrov</mark> je <mark class="vymena">ostrov</mark>, nad který nelze myslet nic <mark class="vymena">lepšího</mark>.');
    expect(h).not.toMatch(/<mark[^>]*>[^<]*<mark/);
  });
  it('najde slovo i s nezlomitelnou mezerou po předložce a bez vymena vrátí obyčejný řádek', () => {
    expect(radekSVymenou('Je v oceánu.', ['v oceánu'])).toBe('Je <mark class="vymena">v oceánu</mark>.');
    expect(radekSVymenou('Bůh je i ve skutečnosti.', undefined)).toBe('Bůh je i\u00a0ve skutečnosti.');
  });
  it('znaky regulárních výrazů ve slovech nevadí', () => {
    expect(radekSVymenou('Co (asi) je?', ['(asi)'])).toBe('Co <mark class="vymena">(asi)</mark> je?');
  });
});

describe('Anselm a ostrov', () => {
  it('mají stejné karty na stejných místech a stejnou větu, kterou ostrov nemění', () => {
    expect(ostrov.karty.map((k) => [k.id, k.misto]).sort()).toEqual(buh.karty.map((k) => [k.id, k.misto]).sort());
    expect(ostrov.karty.find((k) => k.id === 'vic')!.text).toBe(buh.karty.find((k) => k.id === 'vic')!.text);
    expect(ostrov.karty.find((k) => k.id === 'vic')!.vymena).toBeUndefined();
    expect(buh.karty.every((k) => !k.vymena)).toBe(true);
  });
  it('každé vyměněné slovo v textu opravdu stojí', () => {
    for (const k of ostrov.karty) expect(chybejiciVymena(k.text, k.vymena), k.id).toEqual([]);
    expect(chybejiciVymena(ostrov.skryty.text, ostrov.skryty.vymena)).toEqual([]);
  });
  it('zpětná vazba u ostrova řekne obojí: stavba drží a Gaunilo sám napsal „lepší než všechny země“', () => {
    expect(ostrov.zpetna).toMatch(/Drží stejně/);
    expect(ostrov.zpetna).toMatch(/lepší než všechny země/);
    expect(ostrov.napadnout.proc).toMatch(/části, začátek a konec/);
  });
  it('premisy mají zpětnou vazbu k napadení a věty do 25 slov', () => {
    for (const b of [buh, ostrov]) {
      for (const k of b.karty.filter((x) => x.misto !== 'zaver')) expect(k.kdyzNapadnes, k.id).toBeTruthy();
      const texty = [b.scena ?? '', b.otazka, b.zpetna, b.zadnou, b.napadnout.proc, b.skryty.zpetna, b.skryty.kdyzNapadnes, ...b.karty.flatMap((k) => [k.text, k.kdyzNapadnes ?? ''])];
      for (const t of texty) for (const v of vety(t)) expect(slova(v), v).toBeLessThanOrEqual(25);
    }
  });
});
