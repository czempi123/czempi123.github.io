// Společný portrét rovnocenné dvojice (celek 15, K2) v dílně s ukázkovými daty Abelárda a Héloïsy:
// dvě stejné karty s kotvami, kapitoly jako dopisy se stálou stranou pisatele, Dva životy jedné dvojice bez nabídky,
// Kde se potkali, přístupnost, klávesnice a žádné vodorovné posouvání na 390 i 1440 px ve dne i v noci.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const DILNA = '/dilna/spolecny-portret/';

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`šablona dvojice · ${sirka} px · ${rezim === 'light' ? 'světlý' : 'tmavý'}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toHaveText(/^Abelárd a Héloïsa\./);

      // Dvě karty v časovém pořadí, s kotvou osoby, stejně velké a se stejně velkým jménem.
      const karty = page.locator('.dvojice__karta');
      await expect(karty).toHaveCount(2);
      await expect(karty.nth(0)).toHaveAttribute('id', 'abelard');
      await expect(karty.nth(1)).toHaveAttribute('id', 'heloisa');
      const [a, b] = await Promise.all([karty.nth(0).boundingBox(), karty.nth(1).boundingBox()]);
      expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
      if (sirka >= 700) expect(Math.abs(a!.y - b!.y)).toBeLessThan(12);
      const pisma = await page.locator('.dvojice__jmeno').evaluateAll((h) => h.map((x) => getComputedStyle(x).fontSize));
      expect(new Set(pisma).size).toBe(1);
      await expect(karty.nth(0).locator('.dvojice__dopis')).toHaveText([/01\s*Příběh mých útrap/, /04\s*Poznej sám sebe/]);
      await expect(karty.nth(1).locator('.dvojice__dopis')).toHaveText([/02\s*Láska nad manželství/, /03\s*Chválí mě jako cudnou/]);

      // Dopisy: hlavička Od · Komu, strana podle pisatele (Abelárd a, Héloïsa b), jména vedou na karty.
      const dopisy = page.locator('.kapitola--dopis');
      await expect(dopisy).toHaveCount(4);
      await expect(dopisy.nth(0)).toHaveClass(/kapitola--strana-a/);
      await expect(dopisy.nth(1)).toHaveClass(/kapitola--strana-b/);
      await expect(dopisy.nth(2)).toHaveClass(/kapitola--strana-b/);
      await expect(dopisy.nth(3)).toHaveClass(/kapitola--strana-a/);
      await expect(dopisy.nth(0).locator('.dopis')).toContainText(/Od\s*Petr Abelárd\s*Komu\s*příteli/);
      await expect(dopisy.nth(1).locator('.dopis a').first()).toHaveAttribute('href', '#heloisa');
      await expect(dopisy.nth(1).locator('.dopis a').nth(1)).toHaveAttribute('href', '#abelard');

      // Dva životy právě téhle dvojice, bez nabídky; Kde se potkali: Paříž a Paraclet s oběma.
      const dva = page.locator('#dva-zivoty');
      await expect(dva.locator('[data-kdo="a"] strong')).toHaveText('Petr Abelárd');
      await expect(dva.locator('[data-kdo="b"] strong')).toHaveText('Héloïsa');
      await expect(dva.locator('select')).toHaveCount(0);
      await expect(dva.locator('figcaption')).toContainText('Žili současně');
      await expect(page.locator('.potkali__nazev')).toHaveText(['Paříž', 'Paraclet']);
      await expect(page.locator('.potkali__misto').first()).toContainText(/Petr Abelárd.*Héloïsa/s);

      // Bez vodorovného posouvání.
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

      const v = await new AxeBuilder({ page }).include('article').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => n.target.join(' ')).join('\n  ')}`);
      expect(popis, popis.join('\n')).toEqual([]);
    });
  }
}

test('odkaz s kotvou osoby přistane na její kartě a nezajede pod lištu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${DILNA}#heloisa`);
  const karta = page.locator('#heloisa');
  await expect(karta).toBeInViewport();
  expect(await karta.evaluate((k) => k.matches(':target'))).toBe(true);
  // Spodní okraj pevných a lepkavých pruhů nahoře (lišta atlasu).
  const horni = await page.evaluate(() => Math.max(0, ...[...document.querySelectorAll('body *')]
    .filter((e) => ['fixed', 'sticky'].includes(getComputedStyle(e).position) && e.getBoundingClientRect().top <= 1 && e.getBoundingClientRect().height < 200)
    .map((e) => e.getBoundingClientRect().bottom)));
  expect((await karta.boundingBox())!.y).toBeGreaterThanOrEqual(horni - 1);
});

test('klávesnicí: štítek dopisu na kartě vede na dopis, jméno v hlavičce dopisu zpět na kartu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const stitek = page.locator('#heloisa .dvojice__dopis').first();
  await stitek.focus();
  await expect(stitek).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#laska$/);
  await expect(page.locator('#laska')).toBeInViewport();
  // Další Tab z místa dopisu dojde na jméno pisatele v hlavičce dopisu.
  await page.locator('#laska .dopis a').first().focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#heloisa$/);
  await expect(page.locator('#heloisa')).toBeInViewport();
});
