// Dvě kupy sena na medailonku Jana Buridana: všechny konce, rozuzlení až po rozhodnutí, klávesnice, klepnutí na kupu,
// omezený pohyb, stránka bez JavaScriptu; obě šířky ve světlém i tmavém režimu s axe a snímky.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STRANKA = '/osobnost/buridan/';

async function priprav(page: Page) {
  await page.goto(STRANKA);
  await page.evaluate(() => document.fonts.ready);
  const hra = page.locator('.dve-kupy');
  await hra.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[component-url*="DveKupySena"]')).not.toHaveAttribute('ssr', /.*/);
  return hra;
}
async function bezNalezu(page: Page) {
  const axe = await new AxeBuilder({ page }).include('.dve-kupy').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
}

for (const [sirka, vyska] of [[390, 844], [1440, 900]]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`dvě kupy ${sirka} ${rezim}: všechny konce a rozuzlení`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const hra = await priprav(page);
      const popis = hra.locator('.kresba__popis');
      const konec = hra.locator('.dve-kupy__konec');
      const tl = (name: string) => hra.getByRole('button', { name, exact: true });
      const snimek = (n: string) => hra.screenshot({ path: `test-results/snimky/dve-kupy-${n}-${sirka}-${rezim}.png` });

      await expect(popis).toHaveText(/^Osel má\shlad\./);
      await expect(konec).toBeHidden();
      for (const b of await hra.getByRole('button').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await bezNalezu(page);
      await snimek('zacatek');

      await tl('Levá kupa').click();
      await expect(popis).toHaveText(/^Osel žere zleva/);
      await expect(konec).toBeVisible();
      await expect(konec).toContainText('žádný osel není');
      await expect(konec.getByRole('link', { name: 'Kdo byl al-Ghazálí' })).toHaveAttribute('href', '/osobnost/al-ghazali/');
      await bezNalezu(page);
      await snimek('leva');

      await tl('Od začátku').click();
      await expect(konec).toBeHidden();
      await tl('Počkat').click();
      await expect(hra.getByRole('group', { name: 'Co ještě zjišťuješ?' })).toBeVisible();
      await expect(konec).toBeHidden();
      await tl('Nic, jsou stejné').click();
      await expect(popis).toHaveText(/^Setmělo se\./);
      await expect(konec).toBeVisible();
      await bezNalezu(page);
      await snimek('hlad');

      await tl('Od začátku').click();
      await tl('Počkat').click();
      await tl('Která je čerstvější').click();
      await expect(popis).toHaveText(/^Osel přičichl/);
      await expect(konec).toBeHidden();
      await expect(tl('Počkat')).toHaveCount(0);
      await bezNalezu(page);
      await snimek('rozdil');
      await tl('Pravá kupa').click();
      await expect(popis).toHaveText(/^Osel žere čerstvé seno/);
      await snimek('cerstve');
    });
  }
}

test('dvě kupy jen klávesnicí: fokus jde s hrou a z rozuzlení vede odkaz', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hra = await priprav(page);
  await hra.getByRole('button', { name: 'Levá kupa' }).focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(hra.getByRole('button', { name: 'Počkat' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(hra.getByRole('button', { name: 'Nic, jsou stejné' })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(hra.getByRole('button', { name: 'Od začátku' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(hra.getByRole('link', { name: 'Kdo byl al-Ghazálí' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(hra.getByRole('button', { name: 'Levá kupa' })).toBeFocused();
});

test('klepnutí na kupu v kresbě vybere stejně jako tlačítko, jen když je co vybírat', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const hra = await priprav(page);
  await hra.getByRole('button', { name: 'Počkat' }).click();
  await hra.locator('[data-kupa="leva"]').click();
  await expect(hra).toHaveAttribute('data-faze', 'zjistuj');
  await hra.getByRole('button', { name: 'Která je čerstvější' }).click();
  await hra.locator('[data-kupa="leva"]').click();
  await expect(hra.locator('.kresba__popis')).toHaveText(/loňské seno/);
});

test('omezený pohyb: osel stojí rovnou na místě', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hra = await priprav(page);
  await hra.getByRole('button', { name: 'Pravá kupa' }).click();
  expect(await hra.locator('.osel').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
});

test('bez JavaScriptu: kresba, úvodní věta a rozuzlení, žádná mrtvá tlačítka', async ({ browser }) => {
  const kontext = await browser.newContext({ javaScriptEnabled: false });
  const page = await kontext.newPage();
  await page.goto(STRANKA);
  const hra = page.locator('.dve-kupy');
  await expect(hra.getByRole('img', { name: 'Dvě kupy sena' })).toBeVisible();
  await expect(hra.locator('.kresba__popis')).toBeVisible();
  await expect(hra.locator('.dve-kupy__konec')).toBeVisible();
  await expect(hra.getByRole('button')).toHaveCount(0);
  await kontext.close();
});

test('kresba stojí místo malé hry z dat, vedle karty, a jde vybrat do hodiny', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(STRANKA);
  await expect(page.locator('.hra-osoby')).toHaveCount(0);
  const karta = (await page.locator('.medailonek__hlavicka').boundingBox())!;
  const hra = (await page.locator('.dve-kupy').boundingBox())!;
  expect(hra.x).toBeGreaterThanOrEqual(karta.x + karta.width);
  expect(await (await page.request.get('/hodina/katalog.json')).text()).toContain('/osobnost/buridan/#dve-kupy-sena');
});

test('medailonek bez pole kresba kresbu nemá', async ({ page }) => {
  await page.goto('/osobnost/ockham/');
  await expect(page.locator('figure.kresba')).toHaveCount(0);
});
