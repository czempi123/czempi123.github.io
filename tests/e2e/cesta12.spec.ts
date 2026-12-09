// Cesta 12 „Kde je štěstí, když o všechno přijdu?“ (celek 12, P8). Přehled má sedm kroků a Boëthia; každý krok se
// otevře bez chyb a bez nálezů axe na 390 a 1440 px ve světlém i tmavém režimu. Dialog ve třetím kroku uloží jen uzel
// „Co je člověk?“ a závěr ho vrátí vedle odpovědi podruhé; citlivá Volba v šestém kroku nemá pole na psaní, nic
// neuloží a pod ní stojí řádek pomoci. Kolo Štěstěny ve čtvrtém kroku, Spor v pátém, zastánci v sedmém. Vstupy do
// cesty z profilů Boëthia a Hildegardy. Hlavní průchod hlídá tests/e2e/pruchod.spec.ts, Návrat navrat.spec.ts.
import { test, expect, type Page } from '@playwright/test';
import { bezNalezuAxe, pripravitKrok, sDenikem } from './strany';

const CESTA = '/cesta/kde-je-stesti-kdyz-o-vsechno-prijdu/';
const NAZVY_KROKU = ['Žena v roztrženém rouchu', 'Ukaž ránu', 'Co je člověk?', 'Kolo, které nestojí', 'Priamův osud', 'Poslední zápas', 'Co ti zůstalo'];

const denik = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{"zapisy":[],"bloky":{}}'));
const bezPosunu = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test('přehled cesty 12: sedm kroků, Boëthius, odkaz na otázku 3', async ({ page }) => {
  await page.goto(CESTA);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kde je štěstí, když o všechno přijdu?');
  for (const nazev of NAZVY_KROKU) await expect(page.getByText(nazev, { exact: true }).first()).toBeVisible();
  await expect(page.locator('main')).toContainText('Boëthius');
  await expect(page.locator('main')).not.toContainText(/V této cestě|Projdeme si|Nejdřív/);
});

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`kroky cesty 12 · ${sirka} px · ${rezim === 'light' ? 'světlý' : 'tmavý'}`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const chyby: string[] = [];
      page.on('pageerror', (e) => chyby.push(e.message));
      for (const [i, nazev] of NAZVY_KROKU.entries()) {
        await page.goto(`${CESTA}${i + 1}/`);
        await pripravitKrok(page);
        await expect(page.locator('h1')).toContainText(nazev);
        await bezNalezuAxe(page);
        expect(await bezPosunu(page), `krok ${i + 1}`).toBe(true);
      }
      expect(chyby).toEqual([]);
    });
  }
}

test('Dialog ve třetím kroku uloží jen odpověď na „Co je člověk?“ a závěr ji vrátí', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${CESTA}3/`);
  await pripravitKrok(page);
  const blok = page.locator('#cesta12-clovek');
  await blok.locator('.dialog__volba', { hasText: 'Nějaký řád.' }).click();
  await blok.locator('.dialog__volba', { hasText: 'Rozumný a smrtelný živočich.' }).click();
  // Doplňující otázka „A nic jiného?“ s místem v Útěše.
  await expect(blok).toContainText('A nic jiného?');
  await blok.locator('.dialog__volba').first().click();
  await expect(blok.locator('.blok__ulozeno')).toHaveText('Tvoje odpověď je uložená v deníku.');
  const d = await denik(page);
  const zapisy = d.zapisy.filter((z: { id: string }) => z.id.startsWith('cesta12-clovek'));
  expect(zapisy).toHaveLength(1);
  expect(zapisy[0].odpoved).toContain('Rozumný a smrtelný živočich.');

  // Sedmý krok: Filozofie připomene uloženou odpověď a závěr ji ukáže v panelu Na začátku a teď.
  await page.goto(`${CESTA}7/`);
  await pripravitKrok(page);
  await expect(page.locator('#cesta12-znovu .replika--mluvci').first()).toContainText('Rozumný a smrtelný živočich.');
  const panel = page.getByRole('region', { name: 'Na začátku a teď' });
  await expect(panel.locator('.zacatek')).toContainText('Krok 3 · Co je člověk?');
  await expect(panel.locator('.zacatek')).toContainText('Rozumný a smrtelný živočich.');
  await expect(panel.getByRole('textbox', { name: /Odpověz Filozofii podruhé/ })).toBeVisible();
  await expect(panel).not.toContainText('pravidlo');
});

test('šestý krok: citlivá Volba bez pole na psaní, nic neuloží, pod ní řádek pomoci', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await sDenikem(page, {});
  await page.goto(`${CESTA}6/`);
  await pripravitKrok(page);
  const ty = page.locator('#cesta12-ty');
  await expect(ty).toContainText('Přišel jsi někdy o něco, na čem jsi stavěl?');
  await expect(ty.getByRole('textbox')).toHaveCount(0);
  await ty.locator('.karta', { hasText: 'Teď to řešit nechci.' }).click();
  await ty.getByRole('button', { name: 'Tohle je můj tah' }).click();
  await expect(ty).toContainText('Tahle otázka počká');
  await expect(page.locator('.radek-pomoci')).toContainText('Linka bezpečí 116');
  const d = await denik(page);
  expect(d.zapisy).toEqual([]);
  expect(d.bloky['cesta12-ty']).toBeUndefined();
  // Vymyšlený případ útočnice a citát vězně z Útěchy.
  await expect(page.locator('.krok__obsah')).toContainText('Představ si útočnici');
  await expect(page.locator('.krok__obsah .citat').first()).toContainText('Útěcha');
});

test('čtvrtý a pátý krok: Kolo Štěstěny a Spor Boëthius × Aristotelés', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${CESTA}4/`);
  await pripravitKrok(page);
  await expect(page.locator('#cesta12-kolo')).toBeVisible();
  await expect(page.locator('#kolo')).toHaveCount(1);
  await expect(page.locator('#cesta12-stestena')).toBeVisible();
  await expect(page.locator('#cesta12-v-sobe')).toBeVisible();
  await page.goto(`${CESTA}5/`);
  await pripravitKrok(page);
  const spor = page.locator('#cesta12-spor');
  await expect(spor).toContainText('Aristotelés');
  await expect(spor).toContainText('Boëthius');
  await expect(page.getByRole('button', { name: 'Tady stojím' })).toBeVisible();
});

test('vstupy do cesty 12 z profilů Boëthia a Hildegardy', async ({ page }) => {
  await page.goto('/osobnost/boethius/');
  await expect(page.locator(`main a[href="${CESTA}"]`).first()).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator(`a[href="${CESTA}"]`)).toHaveCount(1);
  await page.goto('/osobnost/hildegarda/');
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator(`a[href="${CESTA}"]`)).toHaveCount(1);
});
