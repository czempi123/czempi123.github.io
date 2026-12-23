// Otázky: rozbalovací řádky s tečkami hlasů podle doby. Klávesnice, adresa s kotvou, odkazy, přístupnost, stránka bez skriptu.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const rezim of ['light', 'dark'] as const) {
  for (const sirka of [1440, 390]) {
    test(`Otázky · ${sirka} px, ${rezim}: zavřené i otevřené řádky projdou axe a nic nepřetéká`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: 900 });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto('/otazky/');
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      for (const b of await page.locator('.hlasy').all()) await b.click();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
}

test('Otázky: řádek se otevře a zavře klávesnicí a počet teček odpovídá počtu lidí', async ({ page }) => {
  await page.goto('/otazky/');
  const radek = page.locator('.otazka').first();
  const tlacitko = radek.locator('.hlasy');
  await expect(tlacitko).toHaveAttribute('aria-expanded', 'false');
  await expect(radek.locator('.telo')).toBeHidden();
  await tlacitko.focus();
  await page.keyboard.press('Enter');
  await expect(tlacitko).toHaveAttribute('aria-expanded', 'true');
  await expect(radek.locator('.telo')).toBeVisible();
  const lide = await radek.locator('.doba li').count();
  expect(lide).toBeGreaterThan(0);
  await expect(radek.locator('.osa .tecka')).toHaveCount(lide);
  await expect(tlacitko).toContainText(String(lide));
  await page.keyboard.press('Space');
  await expect(radek.locator('.telo')).toBeHidden();
});

test('Otázky: adresa s kotvou otevře svou otázku a ostatní nechá zavřené', async ({ page }) => {
  await page.goto('/otazky/');
  const id = await page.locator('.otazka').nth(3).getAttribute('id');
  await page.goto('about:blank');
  await page.goto(`/otazky/#${id}`);
  await expect(page.locator(`#${id} .telo`)).toBeVisible();
  await expect(page.locator('.telo:visible')).toHaveCount(1);
});

test('Otázky: název vede na stránku otázky, jméno na stránku člověka', async ({ page }) => {
  await page.goto('/otazky/');
  const radek = page.locator('.otazka').first();
  await expect(radek.locator('a.otazka__nazev')).toHaveAttribute('href', `/otazka/${await radek.getAttribute('id')}/`);
  await radek.locator('.hlasy').click();
  await radek.locator('.doba a').first().click();
  await expect(page).toHaveURL(/\/osobnost\//);
});

test.describe('bez JavaScriptu', () => {
  test.use({ javaScriptEnabled: false });
  test('Otázky: všechny odpovědi jsou rozbalené a tlačítko, které by nic nedělalo, chybí', async ({ page }) => {
    await page.goto('/otazky/');
    await expect(page.locator('.telo:visible')).toHaveCount(await page.locator('.telo').count());
    await expect(page.locator('.hlasy:visible')).toHaveCount(0);
  });
});
