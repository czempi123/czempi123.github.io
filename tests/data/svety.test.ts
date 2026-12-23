// Světy dob (src/styles/svety.css): kontrast písma na poli a na listu, barva lišty prohlížeče, předměty a citáty z dat;
// a menší verze obrázků, které telefon čeká (npm run obrazky).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { kontrast } from './_kontrast';
import { POLE, SVETY, prvniVety, VYSTRIZKY, VYSTRIZKY_OSOB } from '../../src/lib/svety';
import { SIRKY, srcsetObrazku, variantaObrazku } from '../../src/lib/obrazky.js';

const koren = join(import.meta.dirname, '../..');
const css = readFileSync(join(koren, 'src/styles/svety.css'), 'utf8');
const tokens = readFileSync(join(koren, 'src/styles/tokens.css'), 'utf8');
const barvy = (text: string): Record<string, string> => Object.fromEntries([...text.matchAll(/--([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
const blok = (text: string, vzor: string) => {
  const od = text.indexOf(vzor);
  expect(od, vzor).toBeGreaterThanOrEqual(0);
  return text.slice(od, text.indexOf('}', od));
};
const svet = (n: number | 'tvuj') => barvy(blok(css, `[data-svet='${n}'], .svet-${n} {`));

describe.each([1, 2, 3, 'tvuj'] as const)('svět %s', (n) => {
  const s = svet(n);
  it('písmo na poli, na tlačítku a na pásu splňuje AA', () => {
    for (const [a, b] of [['na', 'pole'], ['na2', 'pole'], ['nakus', 'kus'], ['napas', 'pas']]) {
      expect(kontrast(s[a], s[b]), `${a} na ${b}`).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('tlačítko je na poli vidět (3 : 1) a lišta prohlížeče má barvu pole', () => {
    expect(kontrast(s.kus, s.pole)).toBeGreaterThanOrEqual(3);
    expect(POLE[n].toLowerCase()).toBe(s.pole.toLowerCase());
  });
});

describe.each([
  ['den', barvy(blok(css, ':root[data-svet] {')), barvy(blok(css, ':root {')), barvy(blok(tokens, ':root {'))],
  ['noc', barvy(blok(css, ":root[data-theme='dark'][data-svet] {")), barvy(blok(css, ":root[data-theme='dark'] {")), barvy(blok(tokens, ":root[data-theme='dark'] {"))],
])('neutrální list · %s', (_, list, tecky, t) => {
  const PLOCHY = ['papir', 'list', 'plocha', 'plocha-m', 'listek', 'vlozka'];
  it.each(PLOCHY)('inkousty a barvy období na ploše %s splňují AA, tužka 3 : 1', (p) => {
    for (const i of ['ink', 'ink-2', 'ink-3', 'ruka']) expect(kontrast(list[i], list[p]), i).toBeGreaterThanOrEqual(4.5);
    for (let n = 1; n <= 8; n++) expect(kontrast(t[`p-${n}`], list[p]), `p-${n}`).toBeGreaterThanOrEqual(4.5);
    expect(kontrast(list.tuzka, list[p])).toBeGreaterThanOrEqual(3);
  });
  it('tečky hlasů jsou na listu vidět (3 : 1)', () => {
    for (const n of [1, 2, 3]) expect(kontrast(tecky[`t-${n}`], list.papir)).toBeGreaterThanOrEqual(3);
  });
});

it('pole v inkoustu má v noci dost kontrastu (obě zápisy noci stejné)', () => {
  const noc = [...css.matchAll(/\[data-svet='tvuj'\] \{ --pole: (#[0-9A-F]{6}); \}/g)].map((m) => m[1]);
  expect(noc).toHaveLength(2);
  expect(noc[0]).toBe(noc[1]);
  for (const p of ['na', 'na2']) expect(kontrast(svet('tvuj')[p], noc[0]), p).toBeGreaterThanOrEqual(4.5);
});

it('noc podle systému a noc zvolená ručně mají na listu stejné barvy', () => {
  expect(barvy(blok(css, ":root[data-svet]:not([data-theme='light']) {"))).toEqual(barvy(blok(css, ":root[data-theme='dark'][data-svet] {")));
});

it('každý svět má předmět v public/vystrizky/ a citát se zkrátí po celých větách', () => {
  for (const s of SVETY) expect(existsSync(join(koren, 'public', s.predmet.soubor)), s.predmet.soubor).toBe(true);
  for (const v of [...Object.values(VYSTRIZKY), ...Object.values(VYSTRIZKY_OSOB)]) expect(existsSync(join(koren, 'public', v.soubor)), v.soubor).toBe(true);
  expect(prvniVety('Jedna věta. Druhá? Třetí!', 2)).toBe('Jedna věta. Druhá?');
  expect(prvniVety('Bez tečky', 1)).toBe('Bez tečky');
});

it('každý obrázek má menší verze pro telefon; chybějící vyrobí npm run obrazky', () => {
  const chybi = readdirSync(join(koren, 'public/obrazky'))
    .filter((f) => /\.jpe?g$/.test(f))
    .flatMap((f) => SIRKY.map((s) => variantaObrazku(`obrazky/${f}`, s)))
    .filter((f) => !existsSync(join(koren, 'public', f)));
  expect(chybi, 'spusť npm run obrazky').toEqual([]);
  expect(srcsetObrazku('video/nahled.jpg')).toBeUndefined();
});
