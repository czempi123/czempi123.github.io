// Celek 15, K1 v dílně: blok Porota (Kostnice a Sókratův soud z jiného YAML). Obě šířky v obou režimech s axe,
// průchod studenta (hlas předem → svědectví po jednom → hlas po každém → rozhodnutí), stopa se změnou hlasu,
// zápis prvního a posledního hlasu do deníku, obnovení stránky, Začít znovu, klávesnice a oznámení pro čtečku.
// Logiku hlídá tests/data/porota.test.ts.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const DILNA = '/dilna/bloky/';
const LISTY = 'header.hlavicka, nav.lista, .cesta-lista, .cesta-hlavicka, .obsah-lista, .preskocit { visibility: hidden !important; } .blok > .blok__pata { position: static !important; }';
const KOSTNICE = 'kostnice';
const SOKRATES = 'dilna-porota-sokrates';

async function priprav(page: Page, id: string): Promise<Locator> {
  const prvek = page.locator(`#${id}`);
  await prvek.scrollIntoViewIfNeeded();
  await page.waitForFunction((i) => {
    const ostrov = document.getElementById(i)?.closest('astro-island');
    return !!ostrov && !ostrov.hasAttribute('ssr');
  }, id);
  return prvek;
}

const denik = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{"zapisy":[],"bloky":{},"aktivita":[]}'));

async function axe(page: Page, id: string) {
  const v = await new AxeBuilder({ page }).include(`#${id}`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(v.violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
}

const bezPosunu = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

/** Odevzdá hlas: i = 0 první možnost, 1 druhá. */
async function hlasuj(blok: Locator, i: number) {
  await blok.locator('.hlas__moznost').nth(i).click();
  await blok.locator('.blok__pata .blok__tl--hlavni').click();
}

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    const r = rezim === 'light' ? 'svetly' : 'tmavy';
    test(`porota Kostnice · ${sirka} px · ${r}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      await page.evaluate(() => document.fonts.ready);
      const blok = await priprav(page, KOSTNICE);
      await page.addStyleTag({ content: LISTY });

      // Před prvním hlasem žádné svědectví, žádná stopa, nic se neodkrývá.
      await expect(blok.locator('.svedectvi__karta')).toHaveCount(0);
      await expect(blok.locator('.stopa')).toHaveCount(0);
      await expect(blok.locator('.blok__vazba')).toHaveCount(0);
      await expect(blok.getByRole('group', { name: 'Jak bys hlasoval, než cokoli uslyšíš?' })).toBeVisible();
      await expect(blok.getByRole('button', { name: 'Hlasuju' })).toBeDisabled();
      await axe(page, KOSTNICE);
      await blok.screenshot({ path: `test-results/snimky/porota-zacatek-${sirka}-${r}.png` });

      // Hlas předem, pak po každém svědectví; po druhém (Hus) se hlas změní.
      await hlasuj(blok, 0);
      await expect(blok.locator('.svedectvi__karta')).toHaveCount(1);
      await expect(blok.locator('#kostnice-svedectvi-1')).toBeFocused();
      await expect(blok.locator('.svedectvi__karta').first()).toContainText('Žaloba');
      // Předchozí hlas je předvybraný: ponechat ho je jedno klepnutí.
      await expect(blok.getByRole('radio', { name: 'Odvolat', exact: true })).toBeChecked();
      await expect(blok.getByRole('group', { name: 'Jak hlasuješ po svědectví 1?' })).toBeVisible();
      await blok.locator('.blok__pata .blok__tl--hlavni').click();
      await hlasuj(blok, 1);
      await expect(blok.locator('[aria-live="polite"].vizualne-skryte')).toHaveText('Po svědectví 2 hlasuješ: Neodvolat. Hlas se změnil.');
      await expect(blok.locator('.stopa__bod')).toHaveCount(3);
      await expect(blok.locator('.stopa__bod--zmena')).toHaveCount(1);
      // Pramen svědectví v rozbalení.
      const pramen = blok.locator('#kostnice-svedectvi-2 details');
      await pramen.locator('summary').click();
      await expect(pramen).toContainText('1. 7. 1415');
      expect(await bezPosunu(page)).toBe(true);
      await axe(page, KOSTNICE);
      await blok.screenshot({ path: `test-results/snimky/porota-prubeh-${sirka}-${r}.png` });

      for (let k = 3; k <= 7; k++) await blok.locator('.blok__pata .blok__tl--hlavni').click();
      await expect(blok.locator('.svedectvi__karta')).toHaveCount(8);
      await expect(blok.getByRole('button', { name: 'Vynést rozhodnutí' })).toBeVisible();
      await blok.getByRole('button', { name: 'Vynést rozhodnutí' }).click();

      const vazba = blok.getByRole('region', { name: 'Rozhodnutí' });
      await expect(vazba).toBeFocused();
      await expect(vazba).toContainText('Tvoje stopa: začal jsi u „Odvolat“ a skončil u „Neodvolat“.');
      await expect(vazba).toContainText('Hus neodvolal.');
      await expect(vazba.locator('.zmeny li')).toHaveCount(1);
      await expect(blok.locator('fieldset.hlas')).toHaveCount(0);
      await expect(blok.locator('.stopa__bod')).toHaveCount(9);
      expect(await bezPosunu(page)).toBe(true);
      await axe(page, KOSTNICE);
      await blok.screenshot({ path: `test-results/snimky/porota-konec-${sirka}-${r}.png` });

      const d = await denik(page);
      const zapis = d.zapisy.find((z: { id: string }) => z.id === KOSTNICE);
      expect(zapis.druh).toBe('porota');
      expect(zapis.odpoved).toBe('Než jsem cokoli slyšel: Odvolat. Po všech svědectvích: Neodvolat. Hlas jsem změnil jednou (po svědectví 2).');
    });
  }
}

test('porota: obnovení stránky drží rozpracované hlasy, Začít znovu je smaže', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  let blok = await priprav(page, KOSTNICE);
  await hlasuj(blok, 1);
  await hlasuj(blok, 0);
  await page.reload();
  blok = await priprav(page, KOSTNICE);
  await expect(blok.locator('.svedectvi__karta')).toHaveCount(2);
  await expect(blok.locator('.stopa__bod')).toHaveCount(2);
  await expect(blok.getByRole('radio', { name: 'Odvolat', exact: true })).toBeChecked();
  await blok.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(blok.locator('.svedectvi__karta')).toHaveCount(0);
  await expect(blok.getByRole('radio', { name: 'Odvolat', exact: true })).not.toBeChecked();
  const d = await denik(page);
  expect(d.bloky?.[KOSTNICE]).toBeUndefined();
});

test('porota: celé ovládání klávesnicí', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const blok = await priprav(page, KOSTNICE);
  // Fokus na první možnost, šipkou na druhou, Tab na Hlasuju, Enter.
  await blok.getByRole('radio', { name: 'Odvolat', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(blok.getByRole('radio', { name: 'Neodvolat' })).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(blok.getByRole('button', { name: 'Hlasuju' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(blok.locator('#kostnice-svedectvi-1')).toBeFocused();
  // Z hlasování Tabem přes Začít znovu (pata: vlevo) na hlavní tlačítko.
  for (let k = 1; k <= 8; k++) {
    await blok.getByRole('radio', { name: 'Neodvolat' }).focus();
    await page.keyboard.press('Tab');
    await expect(blok.getByRole('button', { name: 'Začít znovu' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(blok.locator('.blok__pata .blok__tl--hlavni')).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(blok.getByRole('region', { name: 'Rozhodnutí' })).toBeFocused();
  await expect(blok.getByRole('region', { name: 'Rozhodnutí' })).toContainText('Tvoje stopa: celou dobu „Neodvolat“.');
});

test('porota: druhý soud z jiného YAML se zastáncem z dat', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const blok = await priprav(page, SOKRATES);
  await hlasuj(blok, 0);
  for (let k = 0; k < 3; k++) await hlasuj(blok, 1);
  const vazba = blok.getByRole('region', { name: 'Rozhodnutí' });
  await expect(vazba).toContainText('Sókratés nic takového neslíbil.');
  await expect(vazba.locator('.blok__filozof')).toContainText('Jako ty by hlasoval Epiktétos');
  // Kdo skončí u druhé možnosti, vidí téhož zastánce jako „Jinak“.
  await blok.getByRole('button', { name: 'Začít znovu' }).click();
  for (let k = 0; k < 4; k++) await hlasuj(blok, 0);
  await expect(blok.getByRole('region', { name: 'Rozhodnutí' }).locator('.blok__filozof')).toContainText('Jinak by hlasoval Epiktétos');
});
