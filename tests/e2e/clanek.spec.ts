// Celek 13, K1; od P8 v kroku 4 cesty 9 (a. 1) a od P7b v portrétu Tomáše (a. 3): blok Článek (námitka a odpověď). Obě šířky v obou režimech s axe a snímky, průchod studenta
// (volba → Naproti tomu a Odpovídám → odpověď na jeho námitku a zpětná vazba), pořadí částí podle Summy, nic se
// neodkryje dřív než po volbě, klávesnice, vlastní odpověď, deník, obnovení stránky a Začít znovu.
// Logiku hlídá tests/data/clanek.test.ts.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Článek a. 1 stojí od P8 v kroku 4 cesty Může rozum dokázat Boha? (dřív v dílně). */
const KROK4 = '/cesta/muze-rozum-dokazat-boha/4/';
const LISTY = 'header.hlavicka, nav.lista, .cesta-lista, .cesta-hlavicka, .obsah-lista, .preskocit { visibility: hidden !important; }';
const A1 = 'cesta9-clanek';
const A3 = 'tomas-clanek';
/** Druhý článek (Summa I, q. 2, a. 3) stojí od P7b v portrétu Tomáše, kapitola Summa. */
const TOMAS = '/osobnost/tomas-akvinsky/';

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

/** Nadpisy odkrytých částí v pořadí, jak stojí na stránce. */
const nadpisyCasti = (blok: Locator) => blok.locator('.clanek-list--dal').locator('.cast__nadpis, .cast > summary').allInnerTexts();

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    const r = rezim === 'light' ? 'svetly' : 'tmavy';
    test(`článek · ${sirka} px · ${r}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(KROK4);
      await page.evaluate(() => document.fonts.ready);
      const blok = await priprav(page, A1);
      await page.addStyleTag({ content: LISTY });
      // Otázka článku a místo v díle jsou vidět hned; hlavní námitka otevřená, ostatní zavřené.
      await expect(blok.getByRole('heading', { name: 'Je samo sebou známé, že Bůh je?' })).toBeVisible();
      await expect(blok.locator('.clanek-list__dilo')).toHaveText('Tomáš Akvinský, Summa theologiae I, q. 2, a. 1');
      await expect(blok.locator('.namitka--hlavni')).toContainText('nad co nelze označit nic většího');
      await expect(blok.locator('.namitka details')).toHaveCount(2);
      await expect(blok.locator('.namitka details[open]')).toHaveCount(0);
      // Student první: Naproti tomu, Odpovídám ani odpovědi tu ještě nejsou, ani pro čtečku.
      await expect(blok).not.toContainText('Naproti tomu');
      await expect(blok).not.toContainText('Odpovídám');
      await expect(blok.locator('.blok__vazba')).toHaveCount(0);
      await expect(blok.getByRole('button', { name: 'Tohle je moje odpověď' })).toBeDisabled();
      await axe(page, A1);
      expect(await bezPosunu(page)).toBe(true);
      await blok.screenshot({ path: `test-results/snimky/clanek-pokus-${sirka}-${r}.png` });

      await blok.locator('label.karta').nth(1).click();
      await blok.getByRole('button', { name: 'Tohle je moje odpověď' }).click();
      await expect(blok.locator('label.karta:not(.karta--skryta)')).toHaveCount(1);
      expect(await nadpisyCasti(blok)).toEqual(['Naproti tomu', 'Odpovídám']);
      await expect(blok.locator('.blok__vazba')).toHaveCount(0);
      await axe(page, A1);
      await blok.screenshot({ path: `test-results/snimky/clanek-telo-${sirka}-${r}.png` });

      await blok.getByRole('button', { name: 'Ukázat odpověď na námitku 2' }).click();
      // Pořadí Summy: Naproti tomu, Odpovídám, K prvnímu, K druhému, K třetímu; jen odpověď na hlavní je otevřená.
      expect((await nadpisyCasti(blok)).map((t) => t.split(/[:\n]/)[0].trim())).toEqual(['Naproti tomu', 'Odpovídám', 'K prvnímu', 'K druhému', 'K třetímu']);
      await expect(blok.locator('.cast--hlavni .namitka__tvoje')).toHaveText('Na tvou námitku');
      await expect(blok.locator('.cast--hlavni')).toContainText('někteří přece věřili, že Bůh je tělo', { ignoreCase: true });
      await expect(blok.locator('details.cast[open]')).toHaveCount(0);
      await expect(blok.locator('.blok__vazba')).toContainText('Z pojmu vede cesta jen k pojmu');
      await expect(blok.locator('.clanek-list__preklad')).toContainText('vlastní převod z latiny');
      await axe(page, A1);
      expect(await bezPosunu(page)).toBe(true);
      await blok.screenshot({ path: `test-results/snimky/clanek-odpoved-${sirka}-${r}.png` });

      // Druhý článek (portrét Tomáše): vlastní odpověď místo volby.
      await page.goto(TOMAS);
      await page.evaluate(() => document.fonts.ready);
      const a3 = await priprav(page, A3);
      await page.addStyleTag({ content: LISTY });
      await a3.locator('label.karta').last().click();
      await expect(a3.getByRole('button', { name: 'Tohle je moje odpověď' })).toBeDisabled();
      await a3.locator('textarea').fill('Vysvětlit, jak věci fungují, ještě neznamená vysvětlit, proč jsou.');
      await a3.getByRole('button', { name: 'Tohle je moje odpověď' }).click();
      await a3.getByRole('button', { name: 'Ukázat odpověď na námitku 2' }).click();
      await expect(a3.locator('.blok__vazba')).toContainText('proč jsou');
      await expect(a3.locator('.blok__vazba')).toContainText('Porovnej svůj důvod s Tomášovým');
      await axe(page, A3);
      expect(await bezPosunu(page)).toBe(true);
      await a3.screenshot({ path: `test-results/snimky/clanek-portret-${sirka}-${r}.png` });
    });
  }
}

test('článek klávesnicí: rozbalení námitky, šipky ve volbě, fokus na odkryté části; deník, obnovení a Začít znovu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(KROK4);
  const blok = await priprav(page, A1);
  // Námitka 1 se rozbalí Enterem a zase zavře.
  const prvni = blok.locator('.namitka summary').first();
  await prvni.focus();
  await page.keyboard.press('Enter');
  await expect(blok.locator('.namitka details').first()).toHaveJSProperty('open', true);
  await expect(blok.locator('.namitka details').first()).toContainText('Jana z Damašku');
  await page.keyboard.press('Enter');
  await expect(blok.locator('.namitka details').first()).toHaveJSProperty('open', false);
  // Tab z poslední námitky vede do volby; šipky mění odpověď.
  await blok.locator('.namitka summary').last().focus();
  await page.keyboard.press('Tab');
  await expect(blok.getByRole('radio').first()).toBeFocused();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown');
  await expect(blok.getByRole('radio').nth(1)).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(blok.getByRole('radio').nth(2)).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(blok.getByRole('button', { name: 'Tohle je moje odpověď' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(blok.locator('.clanek-list--dal')).toBeFocused();
  await blok.getByRole('button', { name: 'Ukázat odpověď na námitku 2' }).focus();
  await page.keyboard.press('Enter');
  await expect(blok.locator('.blok__vazba')).toBeFocused();
  await expect(blok.locator('.blok__vazba')).toContainText('Tímhle Tomáš svou odpověď začíná');
  // Odpověď k první námitce se rozbalí klávesnicí.
  const k1 = blok.locator('details.cast').first();
  await k1.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(k1).toContainText('Petr');

  let d = await denik(page);
  expect(d.zapisy.filter((z: { id: string }) => z.id === A1)).toEqual([
    expect.objectContaining({ druh: 'clanek', odpoved: 'Ne každý pod slovem Bůh myslí totéž. Nemůže to tedy být známé všem.' }),
  ]);
  expect(d.aktivita.find((a: { id: string }) => a.id === A1)).toEqual(expect.objectContaining({ druh: 'clanek', hotovo: true }));

  await page.reload();
  const znovu = await priprav(page, A1);
  // Ostatní možnosti jsou po odpovědi skryté (display: none), proto vstup, ne role.
  await expect(znovu.locator('input[type="radio"]').nth(2)).toBeChecked();
  await expect(znovu.locator('.blok__vazba')).toContainText('Tímhle Tomáš svou odpověď začíná');
  await expect(znovu.locator('.cast--hlavni')).toBeVisible();
  await znovu.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(znovu.getByRole('radio').first()).toBeFocused();
  await expect(znovu.locator('.blok__vazba')).toHaveCount(0);
  await expect(znovu).not.toContainText('Odpovídám');
  d = await denik(page);
  expect(d.zapisy.some((z: { id: string }) => z.id === A1)).toBe(false);
  expect(d.bloky[A1]).toBeUndefined();
});

test('článek: rozpracovaná volba vydrží obnovení, ale nic neodkryje; po potvrzení a obnovení zůstane jen Naproti tomu a Odpovídám', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(TOMAS);
  let blok = await priprav(page, A3);
  await blok.locator('label.karta').first().click();
  await page.reload();
  blok = await priprav(page, A3);
  await expect(blok.getByRole('radio').first()).toBeChecked();
  await expect(blok).not.toContainText('Naproti tomu');
  await blok.getByRole('button', { name: 'Tohle je moje odpověď' }).click();
  await page.reload();
  blok = await priprav(page, A3);
  expect(await nadpisyCasti(blok)).toEqual(['Naproti tomu', 'Odpovídám']);
  await expect(blok.getByRole('button', { name: 'Ukázat odpověď na námitku 2' })).toBeVisible();
  await expect(blok.locator('.blok__vazba')).toHaveCount(0);
});
