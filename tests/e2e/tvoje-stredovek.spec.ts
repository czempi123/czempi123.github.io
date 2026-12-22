// Tvoje středověk (celek 15, K3): deník na konci období 3, táž šablona jako Tvoje antika (tvoje-antika.spec.ts).
// Tady to, co má středověk navíc: různé formy závěru, bloky, které nic neukládají, otázka jen se stopou z období
// a vstupy pro studenta, který má jen antiku nebo jen středověk. Deník všech pěti cest: denik-stredovek.json.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import type { Denik } from '../../src/lib/denik';

const PET: Denik = JSON.parse(readFileSync(new URL('./denik-stredovek.json', import.meta.url), 'utf8'));
const T = '2026-12-20T10:00:00.000Z';
const PRAZDNY: Denik = { verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: {}, aktivita: [], cesty: {} };

/** Z deníku pěti cest jen to, co patří k cestám s danými čísly a slugy (zápisy, bloky, postup). */
function jen(cesty: Record<number, string>, co: Partial<Denik> = {}): Denik {
  const patri = (id: string) => Object.keys(cesty).some((n) => id.startsWith(`cesta${n}-`));
  return {
    ...PRAZDNY,
    zapisy: PET.zapisy.filter((z) => patri(z.id)),
    bloky: Object.fromEntries(Object.entries(PET.bloky ?? {}).filter(([id]) => patri(id))),
    cesty: Object.fromEntries(Object.entries(PET.cesty ?? {}).filter(([s]) => Object.values(cesty).includes(s))),
    ...co,
  };
}
const SVEDOMI = 'smim-neposlechnout-kdyz-mi-to-zakazuje-svedomi';
const VIRA = 'co-kdyz-si-vira-a-rozum-odporuji';
const ANTIKA: Partial<Denik> = {
  zapisy: [{ id: 'cesta6-moje-pravidlo', otazka: 'Kolik je dost?', odpoved: 'Dost je, když mi nic nechybí.', odkaz: '/cesta/kolik-je-dost/7/#cesta6-moje-pravidlo', kdy: T }],
  cesty: { 'kolik-je-dost': { nazev: 'Kolik je dost?', pocet: 7, krok: 7, navstivene: [1, 2, 3, 4, 5, 6, 7], kdy: T, dokonceno: T } },
};

async function otevri(page: Page, obsah: Denik | null, adresa = '/denik/stredovek/', ostrov = 'TvojeObdobi') {
  await page.goto(adresa);
  await page.evaluate((t) => (t === null ? localStorage.removeItem('atlas-denik') : localStorage.setItem('atlas-denik', t)), obsah && JSON.stringify(obsah));
  await page.reload();
  await page.waitForSelector(`astro-island[component-url*="${ostrov}"]:not([ssr])`, { state: 'attached' });
}
const otazky = (page: Page) => page.locator('section.otazka');
const otazka = (page: Page, name: string) => page.getByRole('region', { name });
const kviz = (page: Page) => page.locator('#co-ti-zustalo');

test('prázdný deník: žádná otázka, pozvánka do první cesty středověku a místo kvízu taky', async ({ page }) => {
  await otevri(page, null);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tvoje středověk.');
  await expect(page.getByText(/Zatím tu nic není\./)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Začít cestou Může rozum dokázat Boha?' })).toHaveAttribute('href', '/cesta/muze-rozum-dokazat-boha/');
  await expect(otazky(page)).toHaveCount(0);
  await expect(kviz(page).locator('.zustalo__pozvanka')).toContainText('středověku');
  await expect(kviz(page).locator('.zustalo__moznost')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('antik');
});

test('několik cest: závěr se jmenuje podle své formy a bloky, které nic neukládají, tu nic nechtějí', async ({ page }) => {
  const d = jen({ 11: SVEDOMI, 36: VIRA });
  // I kdyby v deníku stav bloku „Jen pro tebe“ nebo soupisky byl, přehled ho nečte.
  d.bloky = { ...d.bloky, 'cesta11-soupiska': { zaklad: 'nenapisu' }, 'cesta36-ty': { vyber: 0, proc: '', potvrzeno: true } };
  await otevri(page, d);
  await expect(otazky(page).locator('h2')).toHaveText(['Co je správné a co dlužím druhým?', 'Jak poznám, co je pravda?']);
  const o2 = otazka(page, 'Co je správné a co dlužím druhým?');
  await expect(o2.getByRole('heading', { name: 'Tvoje prohlášení z cesty' })).toBeVisible();
  await expect(o2.locator('.blizci .jmeno')).toHaveText(['Jan Hus', 'Petr Abelárd', 'Héloïsa']);
  const o7 = otazka(page, 'Jak poznám, co je pravda?');
  await expect(o7.getByRole('heading', { name: 'Tvůj dopis z cesty' })).toBeVisible();
  await expect(o7).toContainText('Babi, přečti si nejdřív třetí stránku');
  await expect(o7.getByRole('link', { name: 'Co když si víra a rozum odporují?' }).first()).toHaveAttribute('href', `/cesta/${VIRA}/8/#cesta36-muj-dopis`);
  await expect(page.locator('main')).not.toContainText(/pravidl|Jen pro tebe|chybí ti|skóre|%/);
  await expect(page.locator('main a[href*="cesta11-soupiska"], main a[href*="cesta36-ty"]')).toHaveCount(0);
});

test('všech pět cest: pět otázek podle čísla, pět forem závěru a lidé, kteří to viděli podobně', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await otevri(page, PET);
  await expect(otazky(page).locator('h2')).toHaveText(['Co je správné a co dlužím druhým?', 'Má život smysl?', 'Jsem svobodný?', 'Jak poznám, co je pravda?', 'Je Bůh?']);
  await expect(page.locator('section.otazka > h3:has(+ .pravidla)')).toHaveText(['Tvoje prohlášení z cesty', 'Tvoje odpověď z cesty', 'Tvoje věta z cesty', 'Tvůj dopis z cesty', 'Tvoje otázka z cesty']);
  const prvniBlizky: [string, string][] = [['Má život smysl?', 'Boëthius'], ['Jsem svobodný?', 'Augustin'], ['Jak poznám, co je pravda?', 'Maimonides'], ['Je Bůh?', 'Tomáš Akvinský']];
  for (const [o, kdo] of prvniBlizky) await expect(otazka(page, o).locator('.blizci .jmeno').first()).toHaveText(kdo);
  // Postoj ze Sporu má před sebou otázku Sporu, odpověď z Volby ne (celek 15, R, nález 3).
  await expect(otazka(page, 'Má život smysl?').locator('.stopy li').first()).toContainText('Může být šťastný ten, kdo přišel o všechno? tvoje odpověď Co jde vzít, nebylo štěstí.');
  await expect(otazka(page, 'Co je správné a co dlužím druhým?').locator('.stopy em')).toHaveCount(0);
  // Na začátku × Teď funguje stejně jako v antice.
  const o2 = otazka(page, 'Co je správné a co dlužím druhým?');
  await expect(o2.getByRole('heading', { name: 'Na začátku' })).toBeVisible();
  await expect(o2).toContainText('Nelhat a nenechat v tom druhé.');
  // Kvíz má plné kolo.
  await expect(kviz(page).locator('.zustalo__postup')).toHaveText(/^Otázka 1 z\s8$/);
});

test('kvíz: odpověď klávesnicí, stav pod vlastním klíčem, antický kvíz zůstane nedotčený', async ({ page }) => {
  await otevri(page, PET, '/denik/stredovek/', 'CoTiZustalo');
  await kviz(page).locator('.zustalo__moznost').first().focus();
  await page.keyboard.press('Enter');
  await expect(kviz(page).locator('.blok__vazba')).toBeFocused();
  await expect(kviz(page).locator('.zustalo__zpet a')).toHaveAttribute('href', /^\/(cesta|otazka|pojem)\//);
  const klice = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('atlas-denik')!).bloky).filter((k) => k.startsWith('co-ti-zustalo/')));
  expect(klice).toEqual(['co-ti-zustalo/stredovek']);
});

test('jediná cesta: otázek na kvíz je málo, místo něj stojí pozvánka', async ({ page }) => {
  await otevri(page, jen({ 11: SVEDOMI }), '/denik/stredovek/', 'CoTiZustalo');
  await expect(kviz(page).locator('.zustalo__pozvanka')).toContainText('ze středověku');
  await expect(kviz(page).locator('.zustalo__moznost')).toHaveCount(0);
});

test('klávesnice na telefonu: z nadpisu otázky k poli, závěru i mysliteli', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await otevri(page, PET);
  const o = otazka(page, 'Je Bůh?');
  await o.getByRole('link', { name: 'Je Bůh?' }).focus();
  await page.keyboard.press('Tab');
  await expect(o.getByLabel('Jak bys odpověděl ty?')).toBeFocused();
  await page.keyboard.type('Zatím nevím.');
  const tomas = o.getByRole('link', { name: 'Tomáš Akvinský', exact: true });
  let dosel = false;
  for (let i = 0; i < 10 && !dosel; i++) {
    await page.keyboard.press('Tab');
    dosel = await tomas.evaluate((e) => e === document.activeElement);
  }
  expect(dosel).toBe(true);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik')!).zapisy.find((z: { id: string }) => z.id === 'otazka-je-buh-ted')?.odpoved)).toBe('Zatím nevím.');
});

for (const sirka of [390, 1440]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`axe a nic nepřetéká: ${sirka} px, ${rezim}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: 900 });
      await page.emulateMedia({ colorScheme: rezim });
      await otevri(page, PET);
      const v = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(v.violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(sirka);
    });
  }
}

test('Můj deník: každý vidí jen deníky období, ze kterých něco má', async ({ page }) => {
  const konce = page.locator('a.konec');
  await otevri(page, { ...PRAZDNY, ...ANTIKA }, '/denik/', 'Denik');
  await expect(konce).toHaveCount(1);
  await expect(konce).toHaveAttribute('href', '/denik/antika/');

  await otevri(page, jen({ 11: SVEDOMI }), '/denik/', 'Denik');
  await expect(konce).toHaveCount(1);
  await expect(konce).toHaveAttribute('href', '/denik/stredovek/');

  const obe = jen({ 11: SVEDOMI });
  await otevri(page, { ...obe, zapisy: [...ANTIKA.zapisy!, ...obe.zapisy], cesty: { ...ANTIKA.cesty, ...obe.cesty } }, '/denik/', 'Denik');
  await expect(konce).toHaveCount(2);
  expect(await konce.evaluateAll((e) => e.map((x) => x.getAttribute('href')))).toEqual(['/denik/antika/', '/denik/stredovek/']);

  await otevri(page, null, '/denik/', 'Denik');
  await expect(konce).toHaveCount(0);
});

test('kdo má jen antiku, uvidí středověk prázdný, i když odpověděl na stránce otázky', async ({ page }) => {
  const nazor = { id: 'otazka-co-je-spravne-prvni', otazka: 'Co je správné?', odpoved: 'Nevracet křivdu.', odkaz: '/otazka/co-je-spravne/#prvni', kdy: T };
  await otevri(page, { ...PRAZDNY, ...ANTIKA, zapisy: [...ANTIKA.zapisy!, nazor] });
  await expect(otazky(page)).toHaveCount(0);
  await expect(page.getByText(/Zatím tu nic není\./)).toBeVisible();
});

test('vstup ze stránky období 3', async ({ page }) => {
  await page.goto('/obdobi/stredovek/');
  await expect(page.locator('.kamdal').getByRole('link', { name: /Tvoje středověk/ })).toHaveAttribute('href', '/denik/stredovek/');
  await expect(page.locator('.kamdal').getByRole('link', { name: /Tvoje antika/ })).toHaveCount(0);
});
