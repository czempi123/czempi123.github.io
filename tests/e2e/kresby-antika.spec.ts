// Čtyři kresby dluhu antiky v dílně (/dilna/bloky/): Závod s želvou, Zastav šíp, Stejná písmena a Váhy. Obě šířky ve
// světlém i tmavém režimu s axe a snímky, klávesnice, pohyb a omezený pohyb.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const KRESBY = { 'zavod-s-zelvou': 'ZavodSZelvou', 'zastav-sip': 'ZastavSip', 'stejna-pismena': 'StejnaPismena', vahy: 'Vahy' } as const;
type Id = keyof typeof KRESBY;

async function priprav(page: Page, id: Id): Promise<Locator> {
  await page.goto('/dilna/bloky/');
  await page.evaluate(() => document.fonts.ready);
  const k = page.locator(`[id="${id}"]`);
  await k.scrollIntoViewIfNeeded();
  await expect(page.locator(`astro-island[component-url*="${KRESBY[id]}"]`)).not.toHaveAttribute('ssr', /.*/);
  return k;
}
async function bezNalezu(page: Page, id: Id) {
  const axe = await new AxeBuilder({ page }).include(`[id="${id}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  for (const b of await page.locator(`[id="${id}"]`).getByRole('button').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
}
const tl = (k: Locator, name: string) => k.getByRole('button', { name, exact: true });
const popis = (k: Locator) => k.locator('.kresba__popis');
const pismeno = (k: Locator, p: string) => k.locator(`[data-pismeno="${p}"]`);

for (const [sirka, vyska] of [[390, 844], [1440, 900]]) {
  for (const rezim of ['light', 'dark'] as const) {
    test.describe(`${sirka} ${rezim}`, () => {
      test.use({ viewport: { width: sirka, height: vyska }, colorScheme: rezim, contextOptions: { reducedMotion: 'reduce' } });
      const snimek = (k: Locator, n: string) => k.screenshot({ path: `test-results/snimky/${n}-${sirka}-${rezim}.png` });

      test('závod: náskok po doběhu nezmizí, čas se pustí až od třetího', async ({ page }) => {
        const k = await priprav(page, 'zavod-s-zelvou');
        await bezNalezu(page, 'zavod-s-zelvou');
        await expect(tl(k, 'Pustit čas')).toHaveCount(0);
        for (const n of ['9 m', '90 cm', '9 cm']) {
          await tl(k, 'Doběhnout k želvě').click();
          await expect(k.locator('.zavod__naskok')).toHaveText(n);
        }
        await snimek(k, 'zavod-dobehy');
        await tl(k, 'Pustit čas').click();
        await expect(k.locator('.zavod__cisla dd')).toHaveText(['12,0 s', '120 m', '102 m']);
        await k.getByRole('slider').fill('10');
        await expect(popis(k)).toContainText('přesně vedle sebe');
        await bezNalezu(page, 'zavod-s-zelvou');
        await snimek(k, 'zavod-cas');
      });

      test('šíp: tři okamžiky a porovnání', async ({ page }) => {
        const k = await priprav(page, 'zastav-sip');
        await bezNalezu(page, 'zastav-sip');
        for (const o of ['Ano, hýbe', 'Ne, stojí', 'Ne, stojí']) {
          await tl(k, 'Ukázat okamžik').click();
          await expect(k.getByRole('group', { name: 'Hýbe se teď?' })).toBeVisible();
          await tl(k, o).click();
        }
        await expect(k.locator('.prouzek--je')).toHaveCount(3);
        await expect(k).not.toContainText('Aristotel');
        await tl(k, 'Porovnat okamžiky').click();
        await expect(popis(k)).toContainText('Aristotela');
        await bezNalezu(page, 'zastav-sip');
        await snimek(k, 'sip-hotovo');
      });

      test('písmena: tři slova, potom rozdíly', async ({ page }) => {
        const k = await priprav(page, 'stejna-pismena');
        await bezNalezu(page, 'stejna-pismena');
        for (const [a, b] of ['KT', 'TO', 'SK', 'OK', 'TO', 'KS', 'SK', 'OK']) {
          await pismeno(k, a).click();
          await pismeno(k, b).click();
        }
        await expect(k.locator('.slovo--mam strong')).toHaveText(['kost', 'skot', 'stok']);
        await expect(popis(k)).toContainText('Podle Démokrita');
        await snimek(k, 'pismena-slova');
        await tl(k, 'Čím se atomy liší').click();
        await expect(tl(k, 'Otočit písmeno')).toBeFocused();
        await tl(k, 'Otočit písmeno').click();
        await expect(popis(k)).toContainText('tragédie i komedie');
        await bezNalezu(page, 'stejna-pismena');
        await snimek(k, 'pismena-rozdily');
      });

      test('váhy: první situace se srovná, druhá ne', async ({ page }) => {
        const k = await priprav(page, 'vahy');
        await bezNalezu(page, 'vahy');
        const uhel = () => k.locator('.rameno').evaluate((e) => Number(e.getAttribute('transform')!.match(/rotate\((-?[\d.]+)/)![1]));
        for (const d of ['Tu zprávu měla v telefonu.', 'S autorkou zprávy se nedávno pohádala.']) await tl(k, d).click();
        expect(await uhel()).toBeLessThan(-3);
        await expect(tl(k, 'Zatím nevím')).toHaveCount(0);
        for (const d of ['V telefonu ji měli ještě dva další.', 'Druhý den se zase usmířily.']) await tl(k, d).click();
        await expect.poll(uhel).toBeCloseTo(0);
        await expect(tl(k, 'Zvážit něco jiného')).toHaveCount(0);
        await tl(k, 'Zatím nevím').click();
        await expect(k).toContainText('Pyrrhónovi pokračovatelé');
        await bezNalezu(page, 'vahy');
        await snimek(k, 'vahy-snimek');

        await tl(k, 'Zvážit něco jiného').click();
        for (const d of ['Prosil je, ať toho nechají.', 'Je na ně sám.', 'Neznám celý příběh.', 'Možná to myslí jako legraci.']) await tl(k, d).click();
        await expect(k.locator('.den--byl')).toHaveCount(4);
        await expect(popis(k)).toContainText('přesto nesrovnaly');
        expect(await uhel()).toBeLessThan(-3);
        await tl(k, 'Zatím nevím').click();
        await expect(k).toContainText('mlčení pomáhá těm, kdo jsou silnější');
        await bezNalezu(page, 'vahy');
        await snimek(k, 'vahy-batoh');
      });
    });
  }
}

test.describe('jen klávesnicí', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('závod a šíp: fokus jde s hrou', async ({ page }) => {
    const z = await priprav(page, 'zavod-s-zelvou');
    await tl(z, 'Doběhnout k želvě').focus();
    for (let i = 0; i < 3; i++) await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(tl(z, 'Pustit znovu')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('ArrowLeft');
    await expect(z.getByRole('slider')).toHaveAttribute('aria-valuetext', /^11,9\ss, Achilleus na 119\. metru/);

    const s = await priprav(page, 'zastav-sip');
    await tl(s, 'Ukázat okamžik').focus();
    await page.keyboard.press('Enter');
    await expect(tl(s, 'Ano, hýbe')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(tl(s, 'Ukázat okamžik')).toBeFocused();
  });

  test('písmena: šipky posouvají písmeno a fokus zůstane na něm', async ({ page }) => {
    const k = await priprav(page, 'stejna-pismena');
    await pismeno(k, 'S').focus();
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowLeft');
    await expect(popis(k)).toHaveText(/^Stok\./);
    await expect(pismeno(k, 'S')).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(popis(k)).toHaveText(/^Stok\./);
  });

  test('váhy: důvod se položí i sundá, den zůstane', async ({ page }) => {
    const k = await priprav(page, 'vahy');
    const d = tl(k, 'Tu zprávu měla v telefonu.');
    await d.focus();
    await page.keyboard.press('Space');
    await expect(d).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Space');
    await expect(d).toHaveAttribute('aria-pressed', 'false');
    await expect(popis(k)).toHaveText(/^Představ si/);
  });
});

test.describe('s pohybem', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('šíp letí po výstřelu, jde zastavit a bez zastavení doletí do terče', async ({ page }) => {
    const k = await priprav(page, 'zastav-sip');
    const x = () => k.locator('svg > .sip').first().evaluate((e) => Number(e.getAttribute('transform')!.match(/translate\(([\d.]+)/)![1]));
    const zacatek = await x();
    await tl(k, 'Vystřelit').click();
    await expect.poll(x).toBeGreaterThan(zacatek + 20);
    await tl(k, 'Zastavit šíp').click();
    const stoji = await x();
    await page.waitForTimeout(200);
    expect(await x()).toBe(stoji);
    await tl(k, 'Ne, stojí').click();
    await tl(k, 'Vystřelit znovu').click();
    await expect(popis(k)).toContainText('Šíp je v terči');
    await expect(k.locator('.prouzek--je')).toHaveCount(1);
  });

  test('závod: rychlé klepání doběhy nepřeskočí a čas jde zastavit', async ({ page }) => {
    const k = await priprav(page, 'zavod-s-zelvou');
    for (let i = 0; i < 3; i++) await tl(k, 'Doběhnout k želvě').click();
    await expect(k.locator('.zavod__naskok')).toHaveText('9 cm');
    await tl(k, 'Pustit čas').click();
    const cas = k.locator('.zavod__cisla dd').first();
    await expect(cas).toHaveText(/^1,\d\ss/);
    await tl(k, 'Zastavit čas').click();
    const stoji = await cas.textContent();
    await page.waitForTimeout(250);
    expect(await cas.textContent()).toBe(stoji);
    await expect(k.locator('.bezec--bezi')).toHaveCount(0);
  });
});
