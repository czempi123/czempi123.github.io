// Prvky druhé třetiny dluhu antiky v dílně (/dilna/bloky/): kresba Válec, Příběh v obrazech (Zénón z Kitia) a Obhaj
// opak (Cicero). Obě šířky ve světlém i tmavém režimu s axe a snímky, klávesnice, tažení, obnovení stránky a pohyb.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PRVKY = { valec: 'Valec', 'zenon-ztroskotani': 'PribehVObrazech', 'cicero-telefony': 'ObhajOpak' } as const;
type Id = keyof typeof PRVKY;

const LISTY = 'header.hlavicka, nav.lista, .obsah-lista, .preskocit { visibility: hidden !important; } .blok > .blok__pata { position: static !important; }';

async function hydratace(page: Page, id: Id): Promise<Locator> {
  const k = page.locator(`[id="${id}"]`);
  await k.scrollIntoViewIfNeeded();
  await expect(page.locator(`astro-island[component-url*="${PRVKY[id]}"]`)).not.toHaveAttribute('ssr', /.*/);
  return k;
}
async function priprav(page: Page, id: Id): Promise<Locator> {
  await page.goto('/dilna/bloky/');
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: LISTY });
  return hydratace(page, id);
}
async function bezNalezu(page: Page, id: Id) {
  const axe = await new AxeBuilder({ page }).include(`[id="${id}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  for (const b of await page.locator(`[id="${id}"]`).getByRole('button').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
}
const tl = (k: Locator, name: string) => k.getByRole('button', { name, exact: true });
const popis = (k: Locator) => k.locator('.kresba__popis');
const denik = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{"zapisy":[],"bloky":{}}'));

for (const [sirka, vyska] of [[390, 844], [1440, 900]]) {
  for (const rezim of ['light', 'dark'] as const) {
    test.describe(`${sirka} ${rezim}`, () => {
      test.use({ viewport: { width: sirka, height: vyska }, colorScheme: rezim, contextOptions: { reducedMotion: 'reduce' } });
      const snimek = (k: Locator, n: string) => k.screenshot({ path: `test-results/snimky/${n}-${sirka}-${rezim}.png` });

      test('válec: tři tipy, tři pohyby, věta a námitka', async ({ page }) => {
        const k = await priprav(page, 'valec');
        await bezNalezu(page, 'valec');
        await expect(tl(k, 'Strčit')).toHaveCount(0);
        await expect(k.locator('.pokusy')).toHaveCount(0);
        await snimek(k, 'valec-zacatek');
        await tl(k, 'Pojede rovně').click();
        await expect(popis(k)).toContainText('potáhni ruku');
        await tl(k, 'Strčit').click();
        await expect(popis(k)).toContainText('Tvůj tip vyšel.');
        await tl(k, 'Zkusit kužel').click();
        await expect(popis(k)).not.toContainText('oblouk');
        await tl(k, 'Pojede rovně').click();
        await snimek(k, 'valec-kuzel-tip');
        await tl(k, 'Strčit').click();
        await expect(popis(k)).toContainText('Tvůj tip byl jiný');
        await bezNalezu(page, 'valec');
        await snimek(k, 'valec-kuzel');
        await tl(k, 'Zkusit krychli').click();
        await tl(k, 'Hned se zastaví').click();
        await tl(k, 'Strčit').click();
        await expect(popis(k)).toContainText('Třikrát totéž strčení');
        await expect(k.locator('.pokusy > div')).toHaveCount(3);
        await snimek(k, 'valec-krychle');
        await tl(k, 'Zkusit totéž s větou').click();
        await snimek(k, 'valec-veta');
        await tl(k, '„Hele, kdy hrajeme příště?“').click();
        await expect(k.locator('.kus')).toHaveAttribute('data-teleso', 'kuzel');
        await bezNalezu(page, 'valec');
        await tl(k, 'Co na to Chrýsippos').click();
        await expect(k).toContainText('Když ti někdo ublíží, není to tvoje chyba.');
        await tl(k, 'Dá se obrousit').click();
        await expect(k).toContainText('Válec se sám neobrousí');
        await bezNalezu(page, 'valec');
        await snimek(k, 'valec-namitka');
        await tl(k, 'Od začátku').click();
        await expect(k.locator('.pokusy')).toHaveCount(0);
        await expect(tl(k, 'Pojede rovně')).toBeFocused();
      });

      test('obrazy: listování, otázka před čtvrtým obrazem a deník', async ({ page }) => {
        const k = await priprav(page, 'zenon-ztroskotani');
        await bezNalezu(page, 'zenon-ztroskotani');
        await expect(tl(k, 'Zpět')).toBeDisabled();
        await expect(tl(k, 'Obraz 4 z 5, až po tvojí odpovědi')).toBeDisabled();
        for (let i = 1; i <= 3; i++) {
          await expect(k.locator('.scena')).toHaveCount(1);
          await snimek(k, `obrazy-${i}`);
          await tl(k, 'Dál').click();
        }
        await expect(k.locator('.scena')).toHaveCount(0);
        await expect(tl(k, 'Dál')).toBeDisabled();
        await expect(k).not.toContainText('filozof s holí');
        await k.getByText('Seženu peníze na novou loď').click();
        await expect(k).toContainText('Vracíš se k tomu, co umíš');
        await bezNalezu(page, 'zenon-ztroskotani');
        await snimek(k, 'obrazy-otazka');
        await tl(k, 'Dál').click();
        await expect(k.getByRole('link', { name: /hrncem polévky/ })).toHaveAttribute('href', /\/osobnost\/krates-a-hipparchia\/$/);
        await snimek(k, 'obrazy-4');
        await expect(k.locator('.blok__vazba')).toHaveCount(0);
        await tl(k, 'Dál').click();
        await expect(k.locator('.blok__vazba')).toContainText('Seženu peníze na novou loď');
        await bezNalezu(page, 'zenon-ztroskotani');
        await snimek(k, 'obrazy-5');
        expect((await denik(page)).zapisy[0].odpoved).toContain('Seženu peníze');

        await page.reload();
        const z = await hydratace(page, 'zenon-ztroskotani');
        await expect(z).toContainText('Malované sloupoví');
        await tl(z, 'Začít znovu').click();
        await expect(z).toContainText('Náklad purpuru');
        await expect(tl(z, 'Obraz 4 z 5, až po tvojí odpovědi')).toBeDisabled();
        expect((await denik(page)).zapisy).toHaveLength(0);
      });

      test('obhaj opak: opačná strana, dva důvody, pohnul se názor?', async ({ page }) => {
        const k = await priprav(page, 'cicero-telefony');
        await bezNalezu(page, 'cicero-telefony');
        await expect(tl(k, 'Tohle si myslím')).toBeDisabled();
        await k.getByText('Ano, o přestávce').click();
        await snimek(k, 'obhajoba-nazor');
        await tl(k, 'Tohle si myslím').click();
        await expect(k.locator('.ukol__strana')).toContainText('Nechat');
        await expect(k.locator('.ukol')).toBeFocused();
        await expect(k).not.toContainText('Kde má slabinu');
        await expect(tl(k, 'Postavit obhajobu')).toBeDisabled();
        await k.locator('.duvod').nth(0).click();
        await k.locator('.duvod').nth(3).click();
        await expect(k.locator('.duvod').nth(1)).toBeDisabled();
        await bezNalezu(page, 'cicero-telefony');
        await snimek(k, 'obhajoba-duvody');
        await tl(k, 'Postavit obhajobu').click();
        await expect(k.locator('.blok__vazba .rozbor:visible')).toHaveCount(2);
        await k.getByText('A co umí zbylé tři?').click();
        await expect(k.locator('.blok__vazba .rozbor:visible')).toHaveCount(5);
        await k.getByText('A co umí zbylé tři?').click();
        await k.locator('.pohyb .moznost').nth(1).click();
        await expect(k.locator('.pohyb__vazba')).toContainText('Který důvod to udělal?');
        await bezNalezu(page, 'cicero-telefony');
        await snimek(k, 'obhajoba-hotovo');
        expect((await denik(page)).zapisy[0].odpoved).toMatch(/^Můj názor: Zakázat\..*trochu pohnul\.$/);

        await page.reload();
        const z = await hydratace(page, 'cicero-telefony');
        await expect(z.locator('.pohyb__vazba')).toBeVisible();
        await tl(z, 'Začít znovu').click();
        await expect(tl(z, 'Tohle si myslím')).toBeDisabled();
        expect((await denik(page)).zapisy).toHaveLength(0);
      });
    });
  }
}

test.describe('klávesnice', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('válec projde celý Enterem a fokus jde s hrou', async ({ page }) => {
    const k = await priprav(page, 'valec');
    await tl(k, 'Zatočí').focus();
    await page.keyboard.press('Enter');
    await tl(k, 'Strčit').focus();
    await page.keyboard.press('Enter');
    await expect(tl(k, 'Zkusit kužel')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(popis(k)).toContainText('leží kužel');
  });

  test('obrazy: šipky listují, otázka je zastaví a šipky v ní vybírají odpověď', async ({ page }) => {
    const k = await priprav(page, 'zenon-ztroskotani');
    const listy = k.locator('.listy');
    await listy.focus();
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
    await expect(listy).toHaveAttribute('aria-label', 'Otázka pro tebe');
    await k.getByRole('radio').first().focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowDown');
    await expect(k.getByRole('radio').nth(1)).toBeChecked();
    await page.keyboard.press('ArrowRight');
    await expect(k.getByRole('radio').nth(2)).toBeChecked();
    await listy.focus();
    await page.keyboard.press('ArrowRight');
    await expect(k).toContainText('Kratés, filozof');
    await page.keyboard.press('ArrowLeft');
    await expect(listy).toHaveAttribute('aria-label', 'Otázka pro tebe');
  });

  test('obhaj opak: důvod se vybere i pustí', async ({ page }) => {
    const k = await priprav(page, 'cicero-telefony');
    await k.getByRole('radio').first().focus();
    await page.keyboard.press('Space');
    await tl(k, 'Tohle si myslím').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(k.locator('.duvod').first()).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Space');
    await expect(k.locator('.duvod').first()).toHaveAttribute('aria-pressed', 'false');
  });
});

test.describe('tažení a pohyb', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('válec: ruka se dá dotáhnout k tělesu a to odjede, puštěná dřív se vrátí', async ({ page }) => {
    const k = await priprav(page, 'valec');
    await k.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    // Tip jde dát i klepnutím na šipku v kresbě.
    await k.locator('[data-draha="rovne"] .sipka__cil').dispatchEvent('click');
    await expect(tl(k, 'Pojede rovně')).toHaveAttribute('aria-pressed', 'true');
    await k.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const b = (await k.locator('.ruka__cil').boundingBox())!;
    const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 12, y, { steps: 3 });
    await page.mouse.up();
    await expect(tl(k, 'Strčit')).toBeEnabled();
    await expect.poll(async () => (await k.locator('.ruka').getAttribute('transform'))!).toContain('translate(46.0');
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 160, y, { steps: 10 });
    await page.mouse.up();
    await expect.poll(async () => Number(await k.locator('.kus').getAttribute('data-cas'))).toBeGreaterThan(0.1);
    await expect(tl(k, 'Zkusit kužel')).toBeVisible();
    await expect(k.locator('.kus')).toHaveAttribute('data-cas', '1.00');
  });

  test('obrazy: tažením doleva další obraz, krátké potáhnutí nic', async ({ page }) => {
    const k = await priprav(page, 'zenon-ztroskotani');
    const listy = k.locator('.listy');
    await listy.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const b = (await listy.boundingBox())!;
    const tah = async (dx: number) => {
      const [x, y] = [b.x + b.width / 2, b.y + 60];
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + dx, y, { steps: 8 });
      await page.mouse.up();
    };
    await tah(-20);
    await expect(listy).toHaveAttribute('aria-label', /^Obraz 1/);
    await tah(-140);
    await expect(listy).toHaveAttribute('aria-label', /^Obraz 2/);
    await tah(140);
    await expect(listy).toHaveAttribute('aria-label', /^Obraz 1/);
  });
});
