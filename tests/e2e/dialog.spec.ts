// Celek 12, K1 v dílně: blok Dialog. Obě šířky v obou režimech s axe a snímky; průchod studenta (volba → odpověď
// a návrat → další uzel), doplňující otázka, Odpovědět jinak, Začít znovu, klávesnice a fokus na novou repliku;
// deník: zapíše se jen označený uzel, z neoznačených nic, závěr připomene uloženou odpověď.
// Logiku hlídá tests/data/dialog.test.ts.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const DILNA = '/dilna/bloky/';
const LISTY = 'header.hlavicka, nav.lista, .cesta-lista, .cesta-hlavicka, .obsah-lista, .preskocit { visibility: hidden !important; }';
const DIALOG = 'dilna-dialog';
const ZAVER = 'dilna-dialog-zaver';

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
const volba = (blok: Locator, text: string) => blok.locator('.dialog__volba', { hasText: text });

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    const r = rezim === 'light' ? 'svetly' : 'tmavy';
    test(`dialog · ${sirka} px · ${r}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      await page.evaluate(() => document.fonts.ready);
      const blok = await priprav(page, DIALOG);
      await page.addStyleTag({ content: LISTY });
      const log = blok.getByRole('log', { name: 'Rozhovor' });
      await expect(log).toHaveAttribute('aria-live', 'polite');
      // Na začátku jen první uzel: replika s mluvčím jménem a čtyři volby ve skupině; žádné pole na psaní.
      await expect(blok.locator('.dialog__uzel')).toHaveCount(1);
      await expect(blok.locator('.replika--mluvci').first()).toContainText('Filozofie');
      await expect(blok.locator('.replika--mluvci').first()).toContainText('(Útěcha filozofií I, 2)');
      await expect(blok.getByRole('group', { name: 'Tvoje odpověď' }).getByRole('button')).toHaveCount(4);
      await expect(blok.locator('textarea, input[type="text"]')).toHaveCount(0);
      await axe(page, DIALOG);
      expect(await bezPosunu(page)).toBe(true);
      await blok.screenshot({ path: `test-results/snimky/dialog-zacatek-${sirka}-${r}.png` });

      await volba(blok, 'Nevím, kdo jsi.').click();
      // Odpověď s proč, návrat a další uzel; přepis první výměny zůstává.
      const prvni = blok.locator('[data-uzel="0"]');
      await expect(prvni.locator('.replika--ty')).toContainText('Nevím, kdo jsi.');
      await expect(prvni.locator('.replika__proc')).toContainText('Proč:');
      await expect(prvni).toContainText('Je čas na lék, ne na nářek.');
      await expect(blok.locator('.dialog__uzel')).toHaveCount(2);
      await expect(prvni.locator('.dialog__volba')).toHaveCount(0);
      await volba(blok, 'Nějaký řád.').click();
      await volba(blok, 'Rozumný a smrtelný živočich.').click();
      await expect(blok.getByRole('group', { name: 'Tvoje odpověď na doplňující otázku' })).toBeVisible();
      await volba(blok, 'Nic.').click();
      await expect(blok.locator('[data-uzel="2"]')).toContainText('Tvá nemoc má jméno.');
      await expect(blok.locator('.blok__ulozeno')).toHaveText('Tvoje odpověď je uložená v deníku.');
      await axe(page, DIALOG);
      expect(await bezPosunu(page)).toBe(true);
      await blok.screenshot({ path: `test-results/snimky/dialog-hotovo-${sirka}-${r}.png` });

      const zaver = await priprav(page, ZAVER);
      await expect(zaver.locator('.replika--mluvci').first()).toContainText('Odpověděl jsi: „Rozumný a smrtelný živočich.“');
      await volba(zaver, 'Nevím.').click();
      await expect(zaver.locator('.blok__ulozeno')).toHaveText('Tenhle rozhovor se nikam neukládá.');
      await axe(page, ZAVER);
      await zaver.screenshot({ path: `test-results/snimky/dialog-zaver-${sirka}-${r}.png` });
    });
  }
}

test('dialog: do deníku jde jen označený uzel, Odpovědět jinak a Začít znovu ho smažou', async ({ page }) => {
  await page.goto(DILNA);
  const blok = await priprav(page, DIALOG);
  await volba(blok, 'Přišla jsi pozdě.').click();
  await volba(blok, 'Náhoda.').click();
  // Dva neoznačené uzly: v deníku nic, ani stav bloku, ani aktivita.
  let d = await denik(page);
  expect(d.zapisy ?? []).toEqual([]);
  expect(Object.keys(d.bloky ?? {})).toEqual([]);
  expect((d.aktivita ?? []).map((a: { id: string }) => a.id)).not.toContain(DIALOG);

  await volba(blok, 'Někdo, koho mají druzí rádi.').click();
  d = await denik(page);
  expect(d.zapisy).toEqual([
    expect.objectContaining({ id: DIALOG, druh: 'dialog', otazka: 'Filozofie: Řekneš mi tedy, co je člověk?', odpoved: 'Někdo, koho mají druzí rádi.' }),
  ]);
  expect(Object.keys(d.bloky ?? {})).toEqual([]);

  // Odpovědět jinak u neoznačeného uzlu zápis nechá; u označeného ho smaže a nová volba ho zapíše znovu.
  await blok.locator('[data-uzel="0"]').getByRole('button', { name: 'Odpovědět jinak' }).click();
  await expect(blok.locator('[data-uzel="0"] .dialog__volba')).toHaveCount(4);
  await expect(blok.locator('.dialog__uzel')).toHaveCount(3);
  await expect(blok.locator('[data-uzel="1"] .replika--ty')).toContainText('Náhoda.');
  expect((await denik(page)).zapisy).toHaveLength(1);
  await blok.locator('[data-uzel="2"]').getByRole('button', { name: 'Odpovědět jinak' }).click();
  expect((await denik(page)).zapisy).toEqual([]);
  await volba(blok, 'Nevím.').click();
  expect((await denik(page)).zapisy[0].odpoved).toBe('Nevím.');

  // Začít znovu: rozhovor od začátku a zápis pryč.
  await blok.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(blok.locator('.dialog__uzel')).toHaveCount(1);
  await expect(blok.locator('.replika--ty')).toHaveCount(0);
  expect((await denik(page)).zapisy).toEqual([]);

  // Závěr bez uložené odpovědi řekne jen otázku.
  const zaver = await priprav(page, ZAVER);
  await page.reload();
  await priprav(page, ZAVER);
  await expect(zaver.locator('.replika--mluvci').first()).toHaveText(/^Filozofie\s*Na začátku jsem se tě ptala, co je člověk\.\s*$/);
});

test('dialog jde jen klávesnicí a fokus skočí na novou repliku', async ({ page }) => {
  await page.goto(DILNA);
  const blok = await priprav(page, DIALOG);
  const prvniVolba = blok.locator('.dialog__volba').first();
  await prvniVolba.focus();
  await page.keyboard.press('Tab');
  await expect(blok.locator('.dialog__volba').nth(1)).toBeFocused();
  await page.keyboard.press('Enter');
  // Fokus na odpověď Filozofie (řádek za řádkem studenta), ne na tlačítko.
  const odpoved = blok.locator('[data-uzel="0"] .replika').nth(3);
  await expect(odpoved).toBeFocused();
  await expect(odpoved).toContainText('Neodejdu.');
  // Tab vede dál na Odpovědět jinak a do volby dalšího uzlu.
  await page.keyboard.press('Tab');
  await expect(blok.locator('[data-uzel="0"]').getByRole('button', { name: 'Odpovědět jinak' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(blok.locator('[data-uzel="1"] .dialog__volba').first()).toBeFocused();
  await page.keyboard.press(' ');
  await expect(blok.locator('[data-uzel="1"] .replika').nth(3)).toBeFocused();
  // Odpovědět jinak z klávesnice vrátí fokus na první volbu uzlu.
  await blok.locator('[data-uzel="0"]').getByRole('button', { name: 'Odpovědět jinak' }).focus();
  await page.keyboard.press('Enter');
  await expect(blok.locator('[data-uzel="0"] .dialog__volba').first()).toBeFocused();
});

test('dialog při omezeném pohybu nic nehýbe a mlčení stojí jako popis děje', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const blok = await priprav(page, DIALOG);
  await volba(blok, 'Mlčet').click();
  await expect(blok.locator('[data-uzel="0"] .replika--scena').nth(1)).toHaveText('Mlčíš.');
  await expect(blok.locator('[data-uzel="0"] .replika--ty')).toHaveCount(0);
  const animace = await blok.evaluate((e) => e.getAnimations({ subtree: true }).filter((a) => Number(a.effect?.getTiming().duration) > 1).length);
  expect(animace).toBe(0);
});
