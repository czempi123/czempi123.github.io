// Vzorové hodiny (větev vzorove-hodiny): seznam, plán hodiny, prvky pro třídu, listy, převzetí do skladatele a promítání.
// Obsah a pravidla hlídá tests/data/vzorove-hodiny.test.ts.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SLUGY = ['kdy-mam-dobry-duvod-verit', 'mel-sokrates-utect', 'co-mam-ve-svych-rukou', 'smim-neposlechnout'];
const trida = (s: string) => `/hodina/vzory/${s}/trida/`;

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(v.violations.map((x) => `${x.id}: ${x.nodes.slice(0, 4).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
}
/** Ostrovy převzaly stránku: do té doby by klepnutí nic neudělalo. */
async function pripravit(page: Page) {
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
}
const blok = (page: Page, id: string) => page.locator(`#${id}`);

for (const sirka of [390, 1440]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`stránky hodin: ${sirka} px, ${rezim}`, async ({ page }) => {
      test.setTimeout(150_000);
      await page.setViewportSize({ width: sirka, height: 900 });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      for (const cesta of ['/hodina/vzory/', ...SLUGY.flatMap((s) => [`/hodina/vzory/${s}/`, trida(s), `/hodina/vzory/${s}/list/`])]) {
        await page.goto(cesta);
        await pripravit(page);
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), cesta).toBeLessThanOrEqual(0);
        await axe(page);
        if (process.env.VZ_SNIMKY) await page.screenshot({ path: `${process.env.VZ_SNIMKY}/${cesta.replaceAll('/', '_')}${sirka}-${rezim}.png`, fullPage: true });
      }
    });
  }
}

test('převzetí: vlastní kopie ve skladateli s poznámkami, vzor zůstane', async ({ page }) => {
  await page.goto('/hodina/vzory/mel-sokrates-utect/');
  await pripravit(page);
  await page.getByRole('button', { name: 'Převzít hodinu' }).click();
  await expect(page).toHaveURL(/\/hodina\/nova\/\?hodina=/);
  await expect(page.locator('input').filter({ visible: true }).first()).toBeVisible();
  const h = await page.evaluate(() => JSON.parse(localStorage.getItem('atlas-hodiny')!).hodiny);
  expect(h).toHaveLength(1);
  expect(h[0].nazev).toBe('Měl Sókratés utéct?');
  expect(h[0].poznamka).toContain('0–4 min: První hlas');
  await expect(page.locator('main')).not.toContainText('Tohle místo už v atlasu není');
  await expect(page.locator('main')).toContainText('Opora výkladu');
});

test('promítání: plátno ukáže jen první prvek a šipkou jde na výklad', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/hodina/vzory/mel-sokrates-utect/');
  await pripravit(page);
  await page.getByRole('button', { name: 'Promítat' }).click();
  await expect(page).toHaveURL(/trida\/#utect-hlas-pred/);
  await pripravit(page);
  await expect(blok(page, 'utect-hlas-pred')).toBeVisible();
  await expect(blok(page, 'utect-role')).toBeHidden();
  if (process.env.VZ_SNIMKY) { await page.waitForTimeout(1500); await page.screenshot({ path: `${process.env.VZ_SNIMKY}/platno-hlas.png` }); }
  await page.locator('body').click({ position: { x: 5, y: 890 } });
  await page.keyboard.press('ArrowRight');
  await expect(blok(page, 'utect-vyklad-soud')).toBeVisible();
  await expect(blok(page, 'utect-vyklad-soud').getByRole('listitem')).toHaveCount(1);
  await expect(blok(page, 'utect-hlas-pred')).toBeHidden();
  await blok(page, 'utect-vyklad-soud').getByRole('button', { name: 'Další bod' }).click();
  await expect(blok(page, 'utect-vyklad-soud').getByRole('listitem')).toHaveCount(2);
  if (process.env.VZ_SNIMKY) await page.screenshot({ path: `${process.env.VZ_SNIMKY}/platno-vyklad.png` });
});

test('hlasování: druhý hlas ukáže první až na požádání a vydrží znovunačtení', async ({ page }) => {
  await page.goto(trida('mel-sokrates-utect'));
  await pripravit(page);
  const pred = blok(page, 'utect-hlas-pred');
  await pred.getByRole('textbox', { name: 'Počet: Uteču' }).fill('18');
  await pred.getByRole('textbox', { name: 'Počet: Uteču' }).press('Tab');
  await pred.getByRole('button', { name: 'Přidat: Zůstanu' }).click();
  await expect(pred.getByRole('status')).toHaveText('Dohromady 19 hlasů.');
  await page.reload();
  await pripravit(page);
  await expect(pred.getByRole('textbox', { name: 'Počet: Uteču' })).toHaveValue('18');
  const po = blok(page, 'utect-hlas-po');
  await expect(po.getByText('Poprvé')).toHaveCount(0);
  await po.getByRole('button', { name: 'Přidat: Měl utéct' }).click();
  await po.getByRole('button', { name: 'Ukázat první hlas' }).click();
  await expect(po.getByText('Poprvé 18 hlasů, teď 1.')).toBeVisible();
});

test('stopy: otevřít jdou jen tři a význam přijde až po poslední', async ({ page }) => {
  await page.goto(trida('kdy-mam-dobry-duvod-verit'));
  await pripravit(page);
  const b = blok(page, 'koncert-stopy');
  for (const [i, s] of ['Kolik lidí', 'Kdo ji napsal', 'Co ví o koncertu'].entries()) {
    await expect(b.getByText('Je to jeden hlas')).toHaveCount(0);
    await b.getByRole('button', { name: s }).focus();
    await page.keyboard.press('Enter');
    await expect(b.locator('.stopa--otevrena')).toHaveCount(i + 1);
  }
  await expect(b.getByText('Je to jeden hlas')).toBeVisible();
  await expect(b.getByRole('button', { name: 'Co má dnes v programu kapela' })).toBeDisabled();
  if (process.env.VZ_SNIMKY) await b.screenshot({ path: `${process.env.VZ_SNIMKY}/stopy.png` });
  await b.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(b.locator('.stopa--otevrena')).toHaveCount(0);
});

test('prsty: druhé kolo se porovná s prvním u stejné karty', async ({ page }) => {
  await page.goto(trida('co-mam-ve-svych-rukou'));
  await pripravit(page);
  const zapis = async (id: string, pocty: number[]) => {
    for (const [i, n] of pocty.entries()) {
      const v = blok(page, id).getByRole('textbox', { name: `Počet: ${i} prstů` });
      await v.fill(String(n));
      await v.press('Tab');
    }
  };
  await zapis('rukou-prsty', [1, 2, 6, 9, 7, 3]);
  if (process.env.VZ_SNIMKY) await blok(page, 'rukou-prsty').screenshot({ path: `${process.env.VZ_SNIMKY}/prsty.png` });
  await page.reload();
  await pripravit(page);
  await zapis('rukou-prsty-podruhe', [0, 1, 4, 14, 8, 1]);
  await blok(page, 'rukou-prsty-podruhe').getByRole('button', { name: 'Ukázat první kolo' }).click();
  await expect(blok(page, 'rukou-prsty-podruhe').getByText('poprvé 9')).toBeVisible();
});

test('kdo ještě stojí: věty po jedné, počet se přenáší a poslední věta předem není vidět', async ({ page }) => {
  await page.goto(trida('smim-neposlechnout'));
  await pripravit(page);
  const b = blok(page, 'neposlechnout-stoj');
  await b.getByRole('textbox', { name: 'Počet: Na začátku stojí' }).fill('28');
  await b.getByRole('textbox', { name: 'Počet: Na začátku stojí' }).press('Tab');
  await b.getByRole('button', { name: 'První věta' }).click();
  await expect(b.getByRole('textbox', { name: 'Počet: Stojí po větě 1' })).toHaveValue('28');
  await b.getByRole('button', { name: 'Ubrat: Stojí po větě 1' }).click();
  await expect(b).not.toContainText('zkažené');
  for (let i = 0; i < 5; i++) await b.getByRole('button', { name: 'Další věta' }).click();
  await expect(b.getByRole('textbox', { name: 'Počet: Stojí po větě 6' })).toHaveValue('27');
  await expect(b).toContainText('Poslední věta nebyla hrozba');
  if (process.env.VZ_SNIMKY) await b.screenshot({ path: `${process.env.VZ_SNIMKY}/stoj.png` });
});

test('role: fáze s časomírou, která doběhne', async ({ page }) => {
  await page.clock.install();
  await page.goto(trida('mel-sokrates-utect'));
  await pripravit(page);
  const b = blok(page, 'utect-role');
  await expect(b.getByText('Kdo je vychová?')).toHaveCount(0);
  await b.getByRole('button', { name: 'Ukázat karty rolí' }).click();
  await expect(b.getByText('Kdo je vychová?')).toBeVisible();
  await expect(b.getByRole('timer')).toHaveText('2:00');
  await b.getByRole('button', { name: 'První rozmluva' }).click();
  await expect(b.getByRole('timer')).toHaveText('4:00');
  await b.getByRole('button', { name: 'Spustit čas' }).click();
  await page.clock.runFor(61_000);
  await expect(b.getByRole('timer')).toHaveText('2:59');
  await page.clock.runFor(180_000);
  await expect(b.getByText('Čas vypršel.')).toBeVisible();
});

test('stránka pro třídu neprozradí pokyny učitele', async ({ page }) => {
  const r = await page.goto(trida('mel-sokrates-utect'));
  const html = await r!.text();
  expect(html).not.toContain('Sókratovi je sedmdesát');
  expect(html).not.toContain('Choď mezi lavicemi');
});
