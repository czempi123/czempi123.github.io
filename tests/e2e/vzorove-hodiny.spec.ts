// Vzorové hodiny (větev vzorove-hodiny): seznam, plán hodiny, prvky pro třídu, listy, převzetí do skladatele a promítání.
// Obsah a pravidla hlídá tests/data/vzorove-hodiny.test.ts.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SLUGY = ['kdy-mam-dobry-duvod-verit', 'mel-sokrates-utect', 'co-mam-ve-svych-rukou', 'smim-neposlechnout', 'proc-se-ptat', 'meni-se-vsechno-nebo-nic', 'je-to-co-vidim-cela-skutecnost', 'proc-delam-co-nechci',
  'kterou-vetu-skrtas', 'staci-vedet-co-je-spravne', 'muze-rozum-dokazat-boha', 'kam-mi-mizi-cas'];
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
      test.setTimeout(300_000);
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

test('žebřík: příčka za každé proč, konec až po druhé odpovědi a vydrží znovunačtení', async ({ page }) => {
  await page.goto(trida('proc-se-ptat'));
  await pripravit(page);
  const b = blok(page, 'ptat-zebrik');
  await expect(b.getByRole('button', { name: 'Dál už to nejde' })).toHaveCount(0);
  await b.getByRole('button', { name: 'A proč?' }).focus();
  await page.keyboard.press('Enter');
  await expect(b.getByRole('textbox', { name: 'Odpověď na 1. proč' })).toBeFocused();
  await page.keyboard.type('Slunce svítí na druhou stranu.');
  await b.getByRole('button', { name: 'A proč?' }).click();
  await b.getByRole('button', { name: 'Dál už to nejde' }).click();
  await expect(b).not.toContainText('Přesvědčila by');
  await b.getByRole('button', { name: 'Tohle jde změřit nebo dohledat.' }).click();
  await expect(b.getByText('Přesvědčila by')).toBeVisible();
  if (process.env.VZ_SNIMKY) await b.screenshot({ path: `${process.env.VZ_SNIMKY}/zebrik.png` });
  await b.getByRole('button', { name: 'Kamarádům nelžu.' }).click();
  await expect(b.getByRole('textbox')).toHaveCount(0);
  await page.reload();
  await pripravit(page);
  await expect(b.getByRole('textbox', { name: 'Odpověď na 1. proč' })).toHaveValue('Slunce svítí na druhou stranu.');
});

test('čára: řady zůstávají pod sebou a druhé kolo se porovná u stejné karty', async ({ page }) => {
  await page.goto(trida('meni-se-vsechno-nebo-nic'));
  await pripravit(page);
  const zapis = async (id: string, pocty: number[]) => {
    const pole = blok(page, id).getByRole('list', { name: 'Kolik lidí kde stojí' }).getByRole('textbox');
    for (const [i, n] of pocty.entries()) {
      await pole.nth(i).fill(String(n));
      await pole.nth(i).press('Tab');
    }
  };
  const b = blok(page, 'zmena-cara');
  await expect(b).not.toContainText('Ty za pět let');
  for (const pocty of [[21, 5, 2, 0, 0], [6, 4, 5, 4, 9], [18, 4, 3, 2, 1]]) {
    await zapis('zmena-cara', pocty);
    await b.getByRole('button', { name: 'Další karta' }).click();
  }
  await zapis('zmena-cara', [5, 9, 7, 4, 3]);
  await expect(b.getByRole('list', { name: 'Předchozí karty' }).getByRole('listitem')).toHaveCount(3);
  await expect(b.getByRole('button', { name: 'Další karta' })).toHaveCount(0);
  if (process.env.VZ_SNIMKY) await b.screenshot({ path: `${process.env.VZ_SNIMKY}/cara.png` });
  await page.reload();
  await pripravit(page);
  await expect(b.getByRole('list', { name: 'Předchozí karty' }).getByRole('listitem')).toHaveCount(3);
  const po = blok(page, 'zmena-cara-podruhe');
  await zapis('zmena-cara-podruhe', [9, 10, 5, 3, 1]);
  await po.getByRole('button', { name: 'Ukázat první kolo' }).click();
  await expect(po.getByRole('img', { name: /Poprvé stálo.*Uprostřed 7/ })).toBeVisible();
  if (process.env.VZ_SNIMKY) await po.screenshot({ path: `${process.env.VZ_SNIMKY}/cara-podruhe.png` });
});

test('popiš, neukazuj: předloha je na plátně až na požádání a na papíře', async ({ page }) => {
  await page.goto(trida('je-to-co-vidim-cela-skutecnost'));
  await pripravit(page);
  const b = blok(page, 'skutecnost-popis');
  await expect(b.getByRole('timer')).toHaveText('4:00');
  await expect(b.getByRole('img', { name: /Kulatý stůl/ })).toHaveCount(0);
  await b.getByRole('button', { name: 'Jedno slovo' }).click();
  await expect(b.getByRole('timer')).toHaveText('1:00');
  await b.getByRole('button', { name: 'Ukázat předlohu' }).click();
  await expect(b.getByRole('img', { name: /Kulatý stůl/ })).toBeVisible();
  if (process.env.VZ_SNIMKY) await b.screenshot({ path: `${process.env.VZ_SNIMKY}/popis.png` });
  await page.goto('/hodina/vzory/je-to-co-vidim-cela-skutecnost/list/');
  await expect(page.getByRole('img', { name: /Kulatý stůl/ })).toHaveCount(2);
});

test('promítání: kresba uvnitř Příběhu má celou šířku plátna', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/hodina/vzory/je-to-co-vidim-cela-skutecnost/');
  await pripravit(page);
  await page.getByRole('button', { name: 'Promítat' }).click();
  await expect(page).toHaveURL(/#skutecnost-popis/);
  await pripravit(page);
  await page.keyboard.press('ArrowRight');
  await expect(blok(page, 'skutecnost-vyklad')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/#jeskyne-pohledy/);
  const kresba = blok(page, 'jeskyne-pohledy').locator('[data-cast="platno"]');
  await expect(kresba).toBeVisible();
  expect((await kresba.boundingBox())!.width).toBeGreaterThan(500);
});

test('dopis: začátky vět na plátně a celý list k tisku', async ({ page }) => {
  await page.goto(trida('proc-delam-co-nechci'));
  await pripravit(page);
  await expect(blok(page, 'nechci-dopis')).toContainText('Ahoj, tady já před měsícem.');
  await page.goto('/hodina/vzory/proc-delam-co-nechci/list/');
  await expect(page.getByRole('region', { name: 'Dopis sám sobě' })).toContainText('Otevřu ho za měsíc.');
});

test('dražba: co skupiny koupily, se odkrývá po jednom až po posledním prodeji a vydrží znovunačtení', async ({ page }) => {
  await page.goto(trida('kterou-vetu-skrtas'));
  await pripravit(page);
  const b = blok(page, 'klamy-drazba');
  for (const [i, cena] of [32, 18, 5, 9, 27, 21].entries()) {
    const pole = b.getByRole('textbox', { name: `Počet: Cena důvodu ${i + 1}` });
    await pole.fill(String(cena));
    await pole.press('Tab');
    await expect(b).not.toContainText('Důraz na autoritu');
    await b.getByRole('button', { name: i === 5 ? 'Konec dražby' : 'Další důvod' }).click();
  }
  await b.getByRole('button', { name: 'Co jste koupili' }).focus();
  await page.keyboard.press('Enter');
  await expect(b).toContainText('Důraz na autoritu');
  await expect(b).not.toContainText('Útok na osobu');
  if (process.env.VZ_SNIMKY) await b.screenshot({ path: `${process.env.VZ_SNIMKY}/drazba.png` });
  await page.reload();
  await pripravit(page);
  await expect(b).toContainText('Důraz na autoritu');
  for (let i = 0; i < 5; i++) await b.getByRole('button', { name: 'Odkrýt další' }).click();
  await expect(b.getByRole('status')).toContainText('Přesvědčil by');
  await b.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(b.getByRole('list')).toHaveCount(0);
});

test('proužek: trhá se po krocích, zbytek zůstane a na listech je osm proužků', async ({ page }) => {
  await page.goto(trida('kam-mi-mizi-cas'));
  await pripravit(page);
  const b = blok(page, 'cas-prouzek');
  for (const co of ['Spánek', 'Škola a rodina', 'Někdo, něco', 'Protekla']) await b.getByRole('button', { name: `Odtrhnout: ${co}` }).click();
  await expect(b.getByRole('img', { name: /V ruce zůstává 3 hodiny/ })).toBeVisible();
  await expect(b.getByRole('status')).toContainText('rozdal podle sebe');
  if (process.env.VZ_SNIMKY) { await page.waitForTimeout(500); await b.screenshot({ path: `${process.env.VZ_SNIMKY}/prouzek.png` }); }
  await page.goto('/hodina/vzory/kam-mi-mizi-cas/list/');
  await expect(page.getByRole('region', { name: 'Proužky dne' }).locator('.prouzek')).toHaveCount(8);
});

test('karty argumentu na papíře: čtyři věty z bloku a prázdná karta, chybějící věta v nich není', async ({ page }) => {
  await page.goto('/hodina/vzory/muze-rozum-dokazat-boha/list/');
  const karty = page.getByRole('region', { name: 'Karty argumentu' });
  await expect(karty.locator('.karta-tisk')).toHaveCount(5);
  await expect(karty).toContainText('Bůh je i ve skutečnosti.');
  await expect(karty).not.toContainText('dalo by se myslet něco většího');
});

test('dražba a proužek se na projektor 1280 × 720 vejdou i na konci', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const promitat = async (s: string, dal: number) => {
    await page.goto(`/hodina/vzory/${s}/`);
    await pripravit(page);
    await page.getByRole('button', { name: 'Promítat' }).click();
    for (let i = 0; i < dal; i++) {
      const pred = page.url();
      await expect(page.locator('html.promitani-pripraveno')).toHaveCount(1);
      await page.getByRole('button', { name: 'Další', exact: true }).or(page.getByRole('link', { name: 'Další', exact: true })).first().click();
      await page.waitForURL((u) => u.href !== pred);
    }
    await pripravit(page);
  };
  await promitat('kterou-vetu-skrtas', 0);
  const d = blok(page, 'klamy-drazba');
  for (let i = 0; i < 5; i++) await d.getByRole('button', { name: 'Další důvod' }).click();
  await d.getByRole('button', { name: 'Konec dražby' }).click();
  await d.getByRole('button', { name: 'Co jste koupili' }).click();
  for (let i = 0; i < 5; i++) await d.getByRole('button', { name: 'Odkrýt další' }).click();
  await expect(d.getByRole('listitem').first()).toBeInViewport({ ratio: 1 });
  await expect(d.getByRole('listitem').last()).toBeInViewport({ ratio: 1 });
  await expect(d.getByRole('status')).toBeInViewport({ ratio: 1 });
  if (process.env.VZ_SNIMKY) await page.screenshot({ path: `${process.env.VZ_SNIMKY}/platno-drazba-konec.png` });
  await promitat('kam-mi-mizi-cas', 2);
  const b = blok(page, 'cas-prouzek');
  for (let i = 0; i < 4; i++) await b.getByRole('button', { name: /^Odtrhnout/ }).click();
  await expect(b.getByRole('status')).toBeInViewport({ ratio: 1 });
  if (process.env.VZ_SNIMKY) { await page.waitForTimeout(500); await page.screenshot({ path: `${process.env.VZ_SNIMKY}/platno-prouzek-konec.png` }); }
});

for (const s of SLUGY.slice(-4)) {
  test(`promítání na projektoru 1280 × 720: ${s}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(`/hodina/vzory/${s}/`);
    await pripravit(page);
    const celkem = await page.locator('.platno li').count();
    await page.getByRole('button', { name: 'Promítat' }).click();
    for (let i = 1; i <= celkem; i++) {
      await expect(page.locator('html.promitani-pripraveno')).toHaveCount(1);
      await expect(page.locator('[data-promitane] astro-island[ssr], astro-island[ssr]:has([data-promitane])')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), page.url()).toBeLessThanOrEqual(0);
      if (process.env.VZ_SNIMKY) { await page.waitForTimeout(900); await page.screenshot({ path: `${process.env.VZ_SNIMKY}/p-${s}-${i}.png` }); }
      if (i === celkem) break;
      // Lišta hodiny poslouchá šipky až po načtení skriptu, proto se stisk opakuje, dokud se plátno nepohne.
      const pred = page.url();
      await expect(async () => {
        if (page.url() === pred) await page.keyboard.press('ArrowRight');
        await page.waitForURL((u) => u.href !== pred, { timeout: 1500 });
      }).toPass({ timeout: 20_000 });
    }
  });
}

test('stránka pro třídu neprozradí pokyny učitele', async ({ page }) => {
  const r = await page.goto(trida('mel-sokrates-utect'));
  const html = await r!.text();
  expect(html).not.toContain('Sókratovi je sedmdesát');
  expect(html).not.toContain('Choď mezi lavicemi');
});
