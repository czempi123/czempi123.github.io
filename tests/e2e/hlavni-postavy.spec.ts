// Hlavní postavy období (příznak hlavni v lide.yaml): první a na poli doby v Lidech a směrech i na stránce období,
// tučně v řece životů a na mapě se dají ukázat samotné.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const data = { lide: parse(readFileSync('src/data/lide.yaml', 'utf8')) as { id: string; obdobi: number; hlavni?: true }[] };

const hlavni = (obdobi: number) => data.lide.filter((l) => l.obdobi === obdobi && l.hlavni).map((l) => l.id).sort();

for (const sirka of [390, 1440]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`Lidé a směry ${sirka} px ${rezim}: hlavní postavy první, nic nepřetéká, axe`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: 900 });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto('/lide/');
      for (const o of [1, 2, 3]) {
        const sekce = page.locator(`#obdobi-${o}`);
        const vPoli = await sekce.locator('.hlavni li').evaluateAll((e) => e.map((x) => x.id));
        expect([...vPoli].sort()).toEqual(hlavni(o));
        const vse = await sekce.locator('li[id]').evaluateAll((e) => e.map((x) => x.id));
        expect(vse.slice(0, vPoli.length)).toEqual(vPoli);
        // Nikdo nezmizel a nikdo tu není dvakrát.
        expect([...vse].sort()).toEqual(data.lide.filter((l) => l.obdobi === o).map((l) => l.id).sort());
        await expect(sekce.getByRole('heading', { name: 'Další lidé té doby' })).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      expect((await new AxeBuilder({ page }).include('main').analyze()).violations).toEqual([]);
    });
  }
}

test('stránka období: hlavní postavy na poli, ostatní s příběhem pod nimi', async ({ page }) => {
  for (const [o, slug] of [[1, 'pocatky-a-klasicke-recko'], [2, 'helenismus-a-rim'], [3, 'stredovek']] as const) {
    await page.goto(`/obdobi/${slug}/`);
    await expect(page.locator('.hlavni .karta')).toHaveCount(hlavni(o).length);
    const jmena = await page.locator('.hlavni .karta__jmeno').allTextContents();
    for (const j of await page.locator('.lide .clovek__jmeno').allTextContents()) expect(jmena).not.toContain(j);
  }
});

test('mapa: jen hlavní postavy v řece i na mapě, vybraný člověk zůstane', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/mapa/?rok=-380&osoba=gorgias');
  await page.getByRole('button', { name: 'Řeka životů' }).click();
  const radky = page.locator('.reka .radek');
  await expect(page.locator('.radek--hlavni', { hasText: 'Platón' })).toHaveCount(1);
  await expect(radky.filter({ hasText: 'Archytás' })).toHaveCount(1);
  const vsech = await radky.count();
  await page.getByRole('button', { name: 'Co na mapě ukázat' }).click();
  const prepinac = page.getByLabel('Ukázat jen hlavní postavy');
  await prepinac.focus();
  await page.keyboard.press('Space');
  await expect(radky.filter({ hasText: 'Archytás' })).toHaveCount(0);
  await expect(page.locator('.radek:not(.radek--hlavni)')).toHaveCount(1);
  await expect(radky.filter({ hasText: 'Gorgiás' })).toHaveCount(1);
  await page.keyboard.press('Space');
  await expect(radky).toHaveCount(vsech);
});
