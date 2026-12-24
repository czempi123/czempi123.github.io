// Průvodce atlasem (/pruvodce/): nabídka na Domů jen pro nového, představení a průchod ukázkou, zápis do deníku, návrat
// na zastavení po Zpět, klávesnice, axe a přetečení na 390 a 1440 px ve světlém i tmavém režimu.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function kontrola(page: Page, kde: string) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${kde}: do strany`).toBe(true);
  const v = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(v.violations.map((x) => `${kde}: ${x.id}: ${x.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}
const otevri = async (page: Page, kotva = '') => {
  await page.goto(`/pruvodce/${kotva}`);
  await expect(page.locator('astro-island[component-url*="PruvodceAtlasem"]')).not.toHaveAttribute('ssr', /.*/);
};
const h1 = (page: Page) => page.locator('h1');
const html = (page: Page) => page.locator('html');

for (const [sirka, vyska] of [[390, 844], [1440, 900]] as const) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`průchod na ${sirka} px, ${rezim}: každé zastavení má svou barvu, nic nepřetéká, axe`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto('/');
      await page.getByRole('link', { name: 'Jsem tu poprvé' }).click();
      await expect(h1(page)).toHaveText('Vítej v Agoře.');
      await otevri(page);
      await expect(html(page)).toHaveAttribute('data-svet', '0');
      await kontrola(page, 'představení');
      await page.locator('.akce').getByRole('button', { name: 'Co tu najdeš' }).click();
      await expect(h1(page)).toHaveText('Co tu najdeš.');
      await expect(page.locator('.casti b')).toHaveText(['Velké otázky', 'Lidé', 'Cesty', 'Mapa a čas', 'Můj deník']);
      await kontrola(page, 'co tu najdeš');
      await page.getByRole('button', { name: 'Ukázat na příkladu' }).click();
      await expect(h1(page)).toHaveText('Utečeš?');
      await expect(html(page)).toHaveAttribute('data-svet', '1');
      // Sókratova odpověď a pravidlo přijdou až po volbě.
      await expect(page.getByText('Křivda se podle něj')).toHaveCount(0);
      await expect(page.getByText('Nejdřív ty, potom filozof.')).toHaveCount(0);
      await page.getByRole('button', { name: 'Zůstanu.' }).click();
      await expect(page.getByText('Nejdřív ty, potom filozof.')).toBeVisible();
      await kontrola(page, 'otázka');

      await page.getByRole('button', { name: 'Co udělali jiní' }).click();
      await expect(h1(page)).toHaveText('Odešel.');
      await expect(h1(page)).toBeFocused();
      for (const [jmeno, titul, svet] of [['Epiktétos', 'Začal jinde.', '2'], ['Jan Hus', 'Neodvolal.', '3'], ['Aristotelés', 'Odešel.', '1']]) {
        await page.getByRole('radio', { name: jmeno }).check({ force: true });
        await expect(h1(page)).toHaveText(titul);
        await expect(html(page)).toHaveAttribute('data-svet', svet);
        await kontrola(page, jmeno);
      }

      await page.getByRole('button', { name: 'Kdo žil kdy' }).click();
      const seznam = page.locator('.zijici');
      await expect(seznam.getByRole('link', { name: 'Sókratés' })).toBeVisible();
      await page.getByRole('slider', { name: 'Rok' }).fill('1400');
      await expect(html(page)).toHaveAttribute('data-svet', '3');
      await expect(seznam.getByRole('link', { name: 'Jan Hus' })).toBeVisible();
      await expect(seznam.getByRole('link', { name: 'Sókratés' })).toHaveCount(0);
      await kontrola(page, 'mapa a čas');

      await page.getByRole('button', { name: 'Kam se ukládá, co napíšu' }).click();
      await expect(html(page)).toHaveAttribute('data-svet', 'tvuj');
      await expect(page.locator('.zapis')).toHaveText('Zůstanu.');
      await page.getByRole('textbox', { name: 'Proč?' }).fill('Slib je slib.');
      await expect(page.getByText('Uloženo v deníku')).toBeVisible();
      await kontrola(page, 'deník');

      await page.locator('.akce').getByRole('button', { name: 'Kudy dál' }).click();
      await expect(html(page)).toHaveAttribute('data-svet', '0');
      await expect(page.getByRole('link', { name: 'Vydat se na první cestu' })).toHaveAttribute('href', '/cesta/kdy-mam-dobry-duvod-verit/1/');
      await kontrola(page, 'kudy dál');

      // Odpověď opravdu leží v deníku a Domů průvodce podruhé nenabízí.
      await page.goto('/denik/');
      await expect(page.getByText('Slib je slib.').first()).toBeAttached();
      await page.goto('/');
      await expect(page.getByRole('link', { name: 'Jsem tu poprvé' })).toBeHidden();
    });
  }
}

test('nabídka na Domů: kdo už má něco v deníku, ji nevidí; odkaz v patě zůstává', async ({ page }) => {
  await page.goto('/denik/');
  await page.evaluate(() => localStorage.setItem('atlas-denik', JSON.stringify({ verze: 1, zapisy: [], vyzvy: [], navstivene: [{ odkaz: '/osobnost/sokrates/', nazev: 'Sókratés', kdy: '2026-10-02T09:00:00Z' }], bloky: {}, aktivita: [], cesty: {} })));
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Jsem tu poprvé' })).toBeHidden();
  await expect(page.locator('footer').getByRole('link', { name: 'Jak to tu chodí' })).toHaveAttribute('href', '/pruvodce/');
});

test('po Zpět od filozofa je student na zastavení, ze kterého odešel, a jeho volba drží', async ({ page }) => {
  await otevri(page, '#3');
  await page.getByRole('button', { name: 'Uteču.' }).click();
  await page.getByRole('button', { name: 'Co udělali jiní' }).click();
  await page.getByRole('link', { name: /Celý příběh/ }).click();
  await expect(page).toHaveURL(/\/osobnost\/aristoteles\/$/);
  await page.goBack();
  await expect(h1(page)).toHaveText('Odešel.');
  await page.getByRole('button', { name: 'Otázka', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Uteču.' })).toHaveAttribute('aria-pressed', 'true');
});

test('klávesnice: od otázky přes lidi a rok; přeskočit vede rovnou na Kudy dál; deník bez odpovědi vrátí k otázce', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await otevri(page, '#3');
  await page.getByRole('button', { name: 'Uteču.' }).focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Přeskočit průvodce' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(h1(page)).toHaveText('Kudy dál?');
  await page.getByRole('button', { name: 'Můj deník', exact: true }).press('Enter');
  await page.getByRole('button', { name: 'Odpovědět na první otázku' }).press('Enter');
  await expect(h1(page)).toHaveText('Utečeš?');
  await page.getByRole('button', { name: 'Lidé a doby' }).press('Enter');
  await page.getByRole('radio', { name: 'Aristotelés' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(h1(page)).toHaveText('Začal jinde.');
  await page.getByRole('button', { name: 'Mapa a čas' }).press('Enter');
  await page.getByRole('slider', { name: 'Rok' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(h1(page)).toHaveText(/^398/);
});

test('dílky Co tu najdeš vedou do svých částí a po Zpět je student zase u mozaiky', async ({ page }) => {
  await otevri(page, '#2');
  const dilky = page.locator('.casti a');
  for (const adresa of await dilky.evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href))) expect((await page.request.get(adresa)).status(), adresa).toBe(200);
  await dilky.filter({ hasText: 'Lidé' }).click();
  await expect(page).toHaveURL(/\/lide\/$/);
  await page.goBack();
  await expect(h1(page)).toHaveText('Co tu najdeš.');
});

for (const [sirka, vyska] of [[1204, 630], [1280, 600], [1440, 780], [1920, 960]] as const) {
  test(`okno ${sirka} × ${vyska}: každé zastavení se vejde celé a po kliknutí neposkočí`, async ({ page }) => {
    await page.setViewportSize({ width: sirka, height: vyska });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await otevri(page);
    const vejdeSe = async (kde: string) => expect.poll(() => page.locator('.zastaveni').evaluate((e) => Math.round(e.getBoundingClientRect().bottom + scrollY - innerHeight)), kde).toBeLessThanOrEqual(0);
    const tlacitko = (n: string) => page.locator('.scena').getByRole('button', { name: n });
    // Písmo, které se teprve načítá, posune řádky samo; měří se až s ním.
    const nahore = () => h1(page).evaluate(async (e) => { await document.fonts.ready; return Math.round(e.getBoundingClientRect().top + scrollY); });
    await vejdeSe('představení');
    await tlacitko('Co tu najdeš').click(); await vejdeSe('co tu najdeš');
    await tlacitko('Ukázat na příkladu').click(); await vejdeSe('otázka');
    const pred = await nahore();
    for (const v of ['Uteču.', 'Zůstanu.']) { await tlacitko(v).click(); await vejdeSe(v); expect(await nahore(), v).toBe(pred); }
    await tlacitko('Co udělali jiní').click();
    const lide = await nahore();
    for (const j of ['Epiktétos', 'Jan Hus', 'Aristotelés']) { await page.getByRole('radio', { name: j }).check({ force: true }); await vejdeSe(j); expect(await nahore(), j).toBe(lide); }
    await tlacitko('Kdo žil kdy').click();
    for (const r of ['-400', '150', '1270']) { await page.getByRole('slider').fill(r); await vejdeSe(`rok ${r}`); }
    await tlacitko('Kam se ukládá').click(); await vejdeSe('deník');
    await tlacitko('Kudy dál').click(); await vejdeSe('kudy dál');
  });
}
