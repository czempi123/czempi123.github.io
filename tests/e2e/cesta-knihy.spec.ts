// Cesta knihy (celek 14, K1) v dílně: na 390 a 1440 px ve světlém i tmavém režimu jen klávesnicí, axe (WCAG 2 AA),
// popisky bez překryvu, snímky, obnovení stránky a Začít znovu; tažení myší, dotyk přes CDP (stránka se neposouvá),
// let knihy, který jde zastavit, a omezený pohyb bez tlačítka pohybu.
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STRANKA = '/dilna/bloky/';
const ID = 'cesta-knihy';
const POCET = 10;
const SIRKY = [
  { sirka: 390, vyska: 844 },
  { sirka: 1440, vyska: 900 },
];
const REZIMY = ['light', 'dark'] as const;

async function priprav(page: Page): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const blok = page.locator(`[id="${ID}"]`);
  await blok.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('astro-island[component-url*="CestaKnihy"]').filter({ has: blok })).not.toHaveAttribute('ssr', /.*/);
  return blok;
}

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include(`[id="${ID}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => n.target.join(' ')).join('\n  ')}`);
  expect(popis, popis.join('\n')).toEqual([]);
}

async function snimek(page: Page, blok: Locator, nazev: string) {
  await page.addStyleTag({ content: 'header.hlavicka, nav.lista, .preskocit { visibility: hidden !important; }' });
  const r = await blok.evaluate((e) => {
    const b = e.getBoundingClientRect();
    return { x: b.x + scrollX, y: b.y + scrollY, width: b.width, height: b.height };
  });
  await page.screenshot({ path: `test-results/snimky/${nazev}.png`, fullPage: true, clip: r, animations: 'disabled' });
}

const poradi = (blok: Locator) => blok.locator('.zastavka__poradi');
const poloha = (blok: Locator) => blok.locator('.kniha-obal').getAttribute('transform');

/** Popisky běžící a příští zastávky se nepřekrývají (obdélníky z prohlížeče). */
async function popiskyBezPrekryvu(blok: Locator) {
  const r = await blok.locator('svg text.popisek').evaluateAll((t) => t.map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }));
  if (r.length < 2) return;
  const [a, b] = r;
  const prekryv = a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  expect(prekryv, JSON.stringify(r)).toBe(false);
}

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    test(`Cesta knihy ${sirka} px ${rezim}: klávesnice, axe, popisky, obnovení, Začít znovu`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: sirka, height: vyska }, colorScheme: rezim, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(STRANKA);
      const blok = await priprav(page);
      await expect(poradi(blok)).toHaveText(`Zastávka 1 z ${POCET}`);
      await expect(blok.locator('.zastavka__misto')).toContainText('Athény');
      await expect(blok.locator('.cil')).toHaveAttribute('data-cil', 'Alexandrie');
      // Omezený pohyb: tlačítko pohybu není.
      await expect(blok.getByRole('button', { name: 'Zastavit pohyb' })).toHaveCount(0);
      await axe(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await popiskyBezPrekryvu(blok);
      await snimek(page, blok, `cesta-knihy-start-${sirka}-${rezim}`);

      // Jen klávesnicí: mapa má fokus, šipka vpravo a Enter dál, šipka vlevo zpět.
      await blok.locator('.cesta').focus();
      await page.keyboard.press('ArrowRight');
      await expect(poradi(blok)).toHaveText(`Zastávka 2 z ${POCET}`);
      await expect(blok.locator('[aria-live="polite"]').last()).toContainText('Alexandrie');
      await page.keyboard.press('Enter');
      await expect(blok.locator('.zastavka__misto')).toContainText('Bagdád');
      await page.keyboard.press('ArrowLeft');
      await expect(blok.locator('.zastavka__misto')).toContainText('Alexandrie');
      await expect(blok.locator('.cesta')).toHaveAttribute('aria-label', /Aristotelova kniha v Alexandrii, zastávka 2 z 10/);

      // Tlačítkem až na odbočku do Fustátu: popisky, snímek.
      const dalsi = blok.getByRole('button', { name: /^Další zastávka/ });
      for (let i = 2; i < 7; i++) {
        await dalsi.click();
        await popiskyBezPrekryvu(blok);
      }
      await expect(poradi(blok)).toHaveText(`Odbočka 7 z ${POCET}`);
      await expect(blok.locator('.zastavka__misto')).toContainText('Fustát');
      await expect(blok.locator('.trasa--odbocka')).toHaveCount(1);
      await snimek(page, blok, `cesta-knihy-fustat-${sirka}-${rezim}`);

      // Na konec: Další zastávka zmizí, lístek Konec cesty, axe.
      for (let i = 7; i < POCET; i++) await dalsi.click();
      await expect(poradi(blok)).toHaveText(`Zastávka ${POCET} z ${POCET}`);
      await expect(dalsi).toHaveCount(0);
      await expect(blok.getByRole('region', { name: 'Konec cesty' })).toContainText('Kterému z nich rozumíš nejvíc?');
      // Tlačítko zmizelo, fokus nespadl na začátek stránky, ale je na Konci cesty (P8 celku 14).
      await expect(blok.getByRole('region', { name: 'Konec cesty' })).toBeFocused();
      await axe(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await snimek(page, blok, `cesta-knihy-konec-${sirka}-${rezim}`);

      // Obnovení stránky zachová, kam student došel; Začít znovu vrátí knihu do Athén a mapa dostane fokus.
      await page.reload();
      const znovu = await priprav(page);
      await expect(poradi(znovu)).toHaveText(`Zastávka ${POCET} z ${POCET}`);
      await znovu.getByRole('button', { name: 'Začít znovu' }).click();
      await expect(poradi(znovu)).toHaveText(`Zastávka 1 z ${POCET}`);
      await expect(znovu.locator('.cesta')).toBeFocused();
      expect(await page.evaluate((id) => JSON.parse(localStorage.getItem('atlas-denik') ?? '{}').bloky?.[id], ID)).toBeUndefined();
      await ctx.close();
    });
  }
}

test('Cesta knihy: tažení myší na příští zastávku se zachytí, vedle se kniha vrátí; klepnutí na kroužek', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(STRANKA);
  const blok = await priprav(page);
  await blok.locator('.cesta').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const start = await poloha(blok);
  const kniha = (await blok.locator('.kniha .kniha__desky').boundingBox())!;
  const cil = (await blok.locator('.cil .cil__kruh').boundingBox())!;

  // Vedle: kniha se vrátí do Athén.
  await page.mouse.move(kniha.x + kniha.width / 2, kniha.y + kniha.height / 2);
  await page.mouse.down();
  await page.mouse.move(kniha.x - 150, kniha.y - 150, { steps: 6 });
  await expect(blok.locator('.cesta--tazeni')).toHaveCount(1);
  await page.mouse.up();
  await expect(poradi(blok)).toHaveText(`Zastávka 1 z ${POCET}`);
  await expect.poll(() => poloha(blok)).toBe(start);

  // Na kroužek Alexandrie: zachytí se.
  await page.mouse.move(kniha.x + kniha.width / 2, kniha.y + kniha.height / 2);
  await page.mouse.down();
  await page.mouse.move(cil.x + cil.width / 2, cil.y + cil.height / 2, { steps: 10 });
  await page.mouse.up();
  await expect(poradi(blok)).toHaveText(`Zastávka 2 z ${POCET}`);
  await expect(blok.locator('.zastavka__misto')).toContainText('Alexandrie');

  // Klepnutí na zakroužkované město pošle knihu taky.
  await blok.locator('.cil .cil__kruh').click({ force: true });
  await expect(blok.locator('.zastavka__misto')).toContainText('Bagdád');
  await ctx.close();
});

test('Cesta knihy: tažení prstem přes CDP na telefonu neposouvá stránku', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(STRANKA);
  const blok = await priprav(page);
  await blok.locator('.cesta').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  expect(await blok.locator('.kniha').evaluate((e) => getComputedStyle(e).touchAction)).toBe('none');
  const cdp = await ctx.newCDPSession(page);
  const bod = (x: number, y: number) => [{ x: Math.round(x), y: Math.round(y), id: 1 }];
  const a = (await blok.locator('.kniha .kniha__desky').boundingBox())!;
  const c = (await blok.locator('.cil .cil__kruh').boundingBox())!;
  const [ax, ay, cx, cy] = [a.x + a.width / 2, a.y + a.height / 2, c.x + c.width / 2, c.y + c.height / 2];
  const posun = await page.evaluate(() => scrollY);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: bod(ax, ay) });
  for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: bod(ax + ((cx - ax) * i) / 8, ay + ((cy - ay) * i) / 8) });
  expect(await page.evaluate(() => scrollY)).toBe(posun);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(poradi(blok)).toHaveText(`Zastávka 2 z ${POCET}`);
  // Tlačítka mají aspoň 44 px na výšku.
  for (const t of await blok.locator('.cesta__akce button').all()) expect((await t.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await ctx.close();
});

test('Cesta knihy: kniha letí, let jde zastavit a zastavená kniha skočí rovnou', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  await page.goto(STRANKA);
  const blok = await priprav(page);
  const start = await poloha(blok);
  const zastav = blok.getByRole('button', { name: 'Zastavit pohyb' });
  await expect(zastav).toBeVisible();

  // Let: poloha se mění postupně a skončí v Alexandrii.
  await blok.getByRole('button', { name: /^Další zastávka/ }).click();
  const polohy = new Set<string | null>();
  for (let i = 0; i < 12; i++) {
    polohy.add(await poloha(blok));
    await page.waitForTimeout(60);
  }
  expect(polohy.size).toBeGreaterThan(2);
  await expect.poll(() => poloha(blok), { timeout: 4000 }).not.toBe(start);
  const alexandrie = await (async () => { await page.waitForTimeout(1500); return poloha(blok); })();

  // Zastavit pohyb: další přesun je okamžitý (poloha se hned ustálí).
  await zastav.click();
  await expect(blok.getByRole('button', { name: 'Pustit pohyb' })).toHaveAttribute('aria-pressed', 'true');
  await blok.getByRole('button', { name: /^Další zastávka/ }).click();
  const hned = await poloha(blok);
  expect(hned).not.toBe(alexandrie);
  await page.waitForTimeout(300);
  expect(await poloha(blok)).toBe(hned);
  await ctx.close();
});
