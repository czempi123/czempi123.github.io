// Domů: otázka, osa dob a jeden jasný začátek. Ohyb na notebooku i telefonu, změna doby, hlavní tlačítko s údajem z dat,
// stav tlačítka u vracejícího se studenta bez probliknutí a Pokračuj jako tichý řádek.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const CESTA = '/cesta/kdy-mam-dobry-duvod-verit/';
const CESTA_RECKA = '/cesta/staci-vedet-co-je-spravne/';
const denik = (cast: Record<string, unknown>) => JSON.stringify({ verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: {}, aktivita: [], cesty: {}, ...cast });
const SOKRATES = [{ odkaz: '/osobnost/sokrates/', nazev: 'Sókratés', kdy: '2026-10-02T09:00:00Z' }];
const ROZPRACOVANA = { 'kdy-mam-dobry-duvod-verit': { nazev: 'Kdy mám dobrý důvod věřit?', pocet: 7, krok: 4, navstivene: [1, 2, 3, 4], kdy: '2026-10-03T08:00:00Z' } };
const HOTOVA = { 'kdy-mam-dobry-duvod-verit': { nazev: 'Kdy mám dobrý důvod věřit?', pocet: 7, krok: 7, navstivene: [1, 2, 3, 4, 5, 6, 7], kdy: '2026-10-03T08:00:00Z' } };

/** Svislé hrany prvků a viditelné části okna (pod hlavičkou, nad spodní lištou telefonu). */
async function hrany(page: Page) {
  return page.evaluate(() => {
    const r = (s: string) => {
      const b = document.querySelector(s)!.getBoundingClientRect();
      return { nahore: Math.round(b.top), dole: Math.round(b.bottom) };
    };
    const lista = document.querySelector('nav.lista')!;
    return {
      okno: { nahore: r('.hlavicka').dole, dole: getComputedStyle(lista).display === 'none' ? innerHeight : Math.round(lista.getBoundingClientRect().top) },
      nadpis: r('main h1'),
      hlas: r('.hlas-doby:not([hidden])'),
      tlacitko: r('[data-zacatek-tlacitko]'),
      udaj: r('[data-zacatek-udaj]'),
      osa: r('.osa'),
      obdobi: r('#osm-obdobi'),
      posun: scrollY,
    };
  });
}

for (const { sirka, vyska } of [{ sirka: 1280, vyska: 720 }, { sirka: 390, vyska: 844 }]) {
  test(`Domů · ohyb ${sirka} × ${vyska}: otázka, hlas, hlavní tlačítko a osa dob jsou celé vidět bez posouvání`, async ({ page }) => {
    await page.setViewportSize({ width: sirka, height: vyska });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    // Platí pro každou dobu: citáty a údaje jsou různě dlouhé.
    for (const doba of ['1', '2', '3']) {
      await page.locator(`.osa input[value="${doba}"]`).check({ force: true });
      const m = await hrany(page);
      expect(m.posun).toBe(0);
      expect(m.nadpis.nahore).toBeGreaterThanOrEqual(m.okno.nahore);
      for (const [co, prvek] of Object.entries({ nadpis: m.nadpis, hlas: m.hlas, tlacitko: m.tlacitko, udaj: m.udaj, osa: m.osa })) {
        expect(prvek.dole, `doba ${doba}: ${co} končí nad ohybem`).toBeLessThanOrEqual(m.okno.dole);
      }
    }
    await page.screenshot({ path: `test-results/snimky/domu-ohyb-${sirka}x${vyska}.png` });
  });
}

test('Domů: jedna výzva k začátku s údajem z dat cesty a pod ní první cesta', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const hlavni = page.locator('main .tlacitko--hlavni');
  await expect(hlavni).toHaveCount(1);
  await expect(hlavni).toHaveText('Začít cestu');
  await expect(hlavni).toHaveAttribute('href', `${CESTA_RECKA}1/`);
  await expect(page.locator('[data-zacatek-udaj]')).toHaveText('Stačí vědět, co je správné? asi 30 minut · 8 kroků');
  await expect(page.locator('.uvod').getByRole('link', { name: 'Aristotelés' })).toHaveAttribute('href', '/osobnost/aristoteles/');
  // Cesta doby je na hlavním tlačítku, vedlejší odkaz na ni nový student nevidí.
  await expect(page.locator('.hlas-doby__cesta:visible')).toHaveCount(0);
  // Mapa zůstává v hlavičce a ve třech vstupech, ne v úvodu; druhé tlačítko tu není. První cesta je týž lístek
  // jako všude (karta cesty, K6), jen velký a vede rovnou na krok 1.
  await expect(page.locator('.uvod a[href="/mapa/"]')).toHaveCount(0);
  await expect(page.locator('.rozcestnik a[href="/mapa/"]')).toHaveCount(1);
  await expect(page.locator('.cesta-karta')).toHaveCount(1);
  await expect(page.getByText('Vydat se na cestu')).toHaveCount(1);
  // Panel první cesty říká, o čem cesta je, a vede na tentýž krok.
  const panel = page.locator('.prvni-cesta');
  await expect(panel).toHaveAttribute('href', `${CESTA}1/`);
  await expect(panel).toContainText('První cesta · Kdy mám dobrý důvod věřit?');
  await expect(panel).toContainText('Nikdo není moudřejší.');
  // Nový student žádné Pokračuj nevidí.
  await expect(page.locator('astro-island[component-url*="Pokracuj"]:not([ssr])')).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: 'Pokračuj, kde jsi skončil' })).toHaveCount(0);
  await panel.click();
  await expect(page).toHaveURL(`${CESTA}1/`);
  await expect(page.locator('h1')).toHaveText('Odpověď z Delf');
});

test('Domů: vracející se student má tlačítko podle deníku hned, bez čekání na skripty stránky', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // Moduly stránky (ostrovy) se nenačtou: stav tlačítka musí stát jen na skriptu, který běží před vykreslením.
  await page.route(/\/_astro\/.*\.js(\?.*)?$/, (r) => r.abort());
  const otevri = async (cast: Record<string, unknown>) => {
    await page.goto('/denik/');
    await page.evaluate((d) => localStorage.setItem('atlas-denik', d), denik(cast));
    await page.goto('/');
  };
  const hlavni = page.locator('[data-zacatek-tlacitko]');
  const udaj = page.locator('[data-zacatek-udaj]');

  await otevri({ cesty: ROZPRACOVANA });
  await expect(hlavni).toHaveText('Pokračovat v cestě');
  await expect(hlavni).toHaveAttribute('href', `${CESTA}4/`);
  await expect(udaj).toHaveText('Kdy mám dobrý důvod věřit? · krok 4 z 7');
  // Ohyb drží i s delším údajem.
  const m = await hrany(page);
  expect(m.udaj.dole).toBeLessThanOrEqual(m.okno.dole);

  await otevri({ cesty: HOTOVA });
  await expect(hlavni).toHaveText('Vybrat další cestu');
  await expect(hlavni).toHaveAttribute('href', '/otazky/');
  await expect(udaj).toHaveText('První cesta je hotová · zbývá 14 cest');

  // Cizí nebo rozbitý záznam začátek nerozbije.
  await page.evaluate(() => localStorage.setItem('atlas-denik', '{"verze":1,"cesty":"nesmysl"'));
  await page.goto('/');
  await expect(hlavni).toHaveText('Začít cestu');
  await expect(hlavni).toHaveAttribute('href', `${CESTA_RECKA}1/`);
});

test('Domů: Pokračuj je tichý řádek, neopakuje hlavní tlačítko a po načtení neposune obsah', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/denik/');
  await page.evaluate((d) => localStorage.setItem('atlas-denik', d), denik({ cesty: ROZPRACOVANA, navstivene: SOKRATES }));
  // Poloha obsahu pod úvodem, dokud ostrov Pokračuj není načtený…
  await page.route(/\/_astro\/.*\.js(\?.*)?$/, (r) => r.abort());
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const pred = (await hrany(page)).obdobi.nahore;
  await page.unroute(/\/_astro\/.*\.js(\?.*)?$/);
  // …a po jeho načtení.
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const pokracuj = page.getByRole('navigation', { name: 'Pokračuj, kde jsi skončil' });
  await expect(pokracuj).toBeVisible();
  expect((await hrany(page)).obdobi.nahore).toBe(pred);
  // Cestu nabízí hlavní tlačítko; v řádku zůstane jen naposledy čtená stránka.
  await expect(page.locator('[data-zacatek-tlacitko]')).toHaveAttribute('href', `${CESTA}4/`);
  await expect(pokracuj.getByRole('link')).toHaveCount(1);
  await expect(pokracuj.getByRole('link', { name: 'Sókratés' })).toHaveAttribute('href', '/osobnost/sokrates/');
  // Nevypadá jako druhé hlavní tlačítko: je to visačka z kartonu (redesign-v4), hlavní tlačítko je na stránce jediné.
  await expect(pokracuj.getByRole('link')).toHaveClass(/(^|\s)cin(\s|$)/);
  await expect(page.locator('main .tlacitko--hlavni')).toHaveCount(1);
  // Dotykový cíl odkazu aspoň 44 px.
  expect((await pokracuj.getByRole('link').boundingBox())!.height).toBeGreaterThanOrEqual(44);
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
});

test('Domů: osa dob se ovládá klávesnicí a změní barvu, předmět, hlas i cestu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-svet', '1');
  await page.getByRole('link', { name: 'Aristotelés' }).first().focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-zacatek-tlacitko]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Jsem tu poprvé' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('radio', { name: 'Počátky a klasické Řecko' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Helenismus a Řím' })).toBeChecked();
  await expect(html).toHaveAttribute('data-svet', '2');
  await expect(page.locator('.predmet--2')).toBeVisible();
  await expect(page.locator('.predmet--1')).toBeHidden();
  await expect(page.locator('.hlas-doby:visible')).toContainText('Epikúros');
  await expect(page.locator('[data-zacatek-tlacitko]')).toHaveAttribute('href', '/cesta/kolik-je-dost/1/');
  await expect(page.locator('[data-zacatek-udaj]')).toContainText('Kolik je dost?');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#1D5541');
  // Doby bez obsahu jsou vypnuté a šipka je přeskočí zpátky na první.
  await expect(page.locator('.osa input:disabled')).toHaveCount(5);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(html).toHaveAttribute('data-svet', '1');
  await expect(page.locator('.rozliv')).toHaveCount(0);
  for (const doba of ['1', '2', '3']) {
    await page.locator(`.osa input[value="${doba}"]`).check({ force: true });
    await page.waitForTimeout(1300);
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(axe.violations.map((v) => `doba ${doba}: ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  }
});

test('Domů: rozpracovanou cestu změna doby nepřepíše, cesta doby je vedlejší odkaz; po Zpět zůstane zvolená doba', async ({ page }) => {
  await page.goto('/denik/');
  await page.evaluate((d) => localStorage.setItem('atlas-denik', d), denik({ cesty: ROZPRACOVANA }));
  await page.goto('/');
  await page.locator('.osa input[value="3"]').check({ force: true });
  await expect(page.locator('[data-zacatek-tlacitko]')).toHaveAttribute('href', `${CESTA}4/`);
  const cestaDoby = page.locator('.hlas-doby__cesta:visible');
  await expect(cestaDoby).toHaveCount(1);
  await expect(cestaDoby).toHaveAttribute('href', '/cesta/kde-je-stesti-kdyz-o-vsechno-prijdu/1/');
  await cestaDoby.click();
  await expect(page).toHaveURL(/kde-je-stesti/);
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('data-svet', '3');
  await expect(page.locator('.hlas-doby:visible')).toContainText('Boëthius');
});

test('Domů: bez skriptů platí první doba a stránky dob jsou dostupné z odkazů', async ({ browser }) => {
  const kontext = await browser.newContext({ javaScriptEnabled: false });
  const page = await kontext.newPage();
  await page.goto('/');
  await expect(page.locator('.hlas-doby:visible')).toContainText('Aristotelés');
  await expect(page.locator('[data-zacatek-tlacitko]')).toHaveAttribute('href', `${CESTA_RECKA}1/`);
  await expect(page.getByRole('navigation', { name: 'Období' }).getByRole('link')).toHaveCount(3);
  await kontext.close();
});
