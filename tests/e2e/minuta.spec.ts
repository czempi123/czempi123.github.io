// Minuta ve vzduchu (celek 14, K2) v dílně: hodiny stránky řídí Playwright (page.clock), takže minuta doběhne hned.
// Na 390 a 1440 px ve světlém i tmavém režimu jen klávesnicí: start, zastavení, pokračování, konec s otázkou,
// Začít znovu; axe (WCAG 2 AA) v každé fázi, bez vodorovného posunu, snímky. Pohyb: člověk se vznáší jen při běžící
// minutě, zastavená minuta stojí jako při omezeném pohybu, při omezeném pohybu není oblouk a nic se nehýbe.
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STRANKA = '/dilna/bloky/';
const ID = 'minuta-ve-vzduchu';
const SIRKY = [
  { sirka: 390, vyska: 844 },
  { sirka: 1440, vyska: 900 },
];
const REZIMY = ['light', 'dark'] as const;

async function priprav(page: Page): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const k = page.locator(`[id="${ID}"]`);
  await k.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('astro-island[component-url*="Minuta"]').filter({ has: k })).not.toHaveAttribute('ssr', /.*/);
  return k;
}

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include(`[id="${ID}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => n.target.join(' ')).join('\n  ')}`);
  expect(popis, popis.join('\n')).toEqual([]);
}

async function snimek(page: Page, k: Locator, nazev: string) {
  await page.addStyleTag({ content: 'header.hlavicka, nav.lista, .preskocit { visibility: hidden !important; }' });
  await k.screenshot({ path: `test-results/snimky/${nazev}.png`, animations: 'disabled' });
}

/** Animace delší než 1 ms, které právě běží (omezený pohyb dává přechodům 0,01 ms). */
const bezici = (k: Locator) =>
  k.evaluate((e) => e.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' && Number(a.effect?.getTiming().duration) > 1).length);

const cas = (k: Locator) => k.getByRole('timer');
const popis = (k: Locator) => k.locator('.kresba__popis');
const faze = (k: Locator) => k.locator('.scena');

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    test(`Minuta ${sirka} px ${rezim}: klávesnice, zastavení, konec s otázkou, Začít znovu, axe`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: sirka, height: vyska }, colorScheme: rezim, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.clock.install();
      await page.goto(STRANKA);
      const k = await priprav(page);

      await expect(cas(k)).toHaveText('1:00');
      await expect(popis(k)).toContainText('zavři oči');
      await expect(popis(k)).toHaveAttribute('aria-live', 'polite');
      await expect(k.getByRole('button', { name: 'Zastavit pohyb' })).toHaveCount(0);
      await expect(k.getByRole('button', { name: 'Začít znovu' })).toHaveCount(0);
      await axe(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await snimek(page, k, `minuta-pripraveno-${sirka}-${rezim}`);

      // Jen klávesnicí: tabulátorem na tlačítko, mezerník spustí.
      await k.getByRole('button', { name: 'Začít minutu' }).focus();
      await page.keyboard.press('Space');
      await expect(faze(k)).toHaveAttribute('data-faze', 'bezi');
      await expect(popis(k)).toHaveText('Minuta běží. Zavři oči a nehýbej se.');
      await page.clock.runFor(18_000);
      await expect(cas(k)).toHaveText('0:42');
      // Text pod kresbou (to, co slyší čtečka) se s každou sekundou nemění.
      await expect(popis(k)).toHaveText('Minuta běží. Zavři oči a nehýbej se.');
      // Omezený pohyb: oblouk není a nic se nehýbe, i když minuta běží.
      await expect(k.locator('.oblouk')).toBeHidden();
      expect(await bezici(k)).toBe(0);

      // Fokus zůstal na tlačítku, které teď minutu zastaví.
      await expect(k.getByRole('button', { name: 'Zastavit' })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(faze(k)).toHaveAttribute('data-faze', 'zastaveno');
      await expect(popis(k)).toContainText('Minuta stojí, zbývá 42');
      await page.clock.runFor(30_000);
      await expect(cas(k)).toHaveText('0:42');
      await axe(page);
      await snimek(page, k, `minuta-zastaveno-${sirka}-${rezim}`);

      await expect(k.getByRole('button', { name: 'Pokračovat' })).toBeFocused();
      await page.keyboard.press('Enter');
      await page.clock.runFor(42_500);
      await expect(faze(k)).toHaveAttribute('data-faze', 'konec');
      await expect(cas(k)).toHaveText('0:00');
      await expect(popis(k)).toContainText('Co jsi celou tu dobu věděl jistě');
      // Hlavní tlačítko zmizelo, fokus přešel na Začít znovu.
      await expect(k.getByRole('button', { name: 'Začít znovu' })).toBeFocused();
      await expect(k.locator('.paska-pres-oci')).toHaveCSS('opacity', '0');
      await axe(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      await snimek(page, k, `minuta-konec-${sirka}-${rezim}`);

      await page.keyboard.press('Enter');
      await expect(faze(k)).toHaveAttribute('data-faze', 'pripraveno');
      await expect(cas(k)).toHaveText('1:00');
      await expect(k.getByRole('button', { name: 'Začít minutu' })).toBeFocused();
      await ctx.close();
    });
  }
}

test('Minuta s pohybem: člověk se vznáší jen při běžící minutě, zastavená stojí jako při omezeném pohybu', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  await page.clock.install();
  await page.goto(STRANKA);
  const k = await priprav(page);
  // Před startem: klid, oblouk schovaný, tlačítko pohybu rámu není (pohyb zastavuje odpočet).
  expect(await bezici(k)).toBe(0);
  await expect(k.getByRole('button', { name: 'Zastavit pohyb' })).toHaveCount(0);
  await expect(k.locator('.oblouk')).toHaveCSS('opacity', '0');

  await k.getByRole('button', { name: 'Začít minutu' }).click();
  await page.clock.runFor(15_000);
  await expect.poll(() => bezici(k)).toBeGreaterThan(0);
  await expect(k.locator('.oblouk')).toHaveCSS('opacity', '1');
  const pul = await k.locator('.oblouk').getAttribute('stroke-dasharray');
  expect(Number(pul?.split(' ')[0])).toBeCloseTo(75, 0);

  // Zastavená hned po startu: stojí v klidové poloze jako při omezeném pohybu.
  await k.getByRole('button', { name: 'Zastavit' }).click();
  await expect.poll(() => bezici(k)).toBe(0);
  await expect(k.locator('.clovek')).toHaveCSS('animation-name', 'none');
  await expect(k.locator('.clovek')).toHaveCSS('transform', 'none');
  await ctx.close();
});

test('Minuta v pozadí: čas se počítá z konce, ne z tiků (záložka bez tiků doběhne správně)', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.clock.install();
  await page.goto(STRANKA);
  const k = await priprav(page);
  await k.getByRole('button', { name: 'Začít minutu' }).click();
  // Skok hodin o 70 s najednou (jako po návratu do uspané záložky): jeden tik minutu ukončí.
  await page.clock.fastForward(70_000);
  await page.clock.runFor(300);
  await expect(faze(k)).toHaveAttribute('data-faze', 'konec');
  await ctx.close();
});

test('Minuta na konci zahraje tichý tón (student má zavřené oči); zastavená ani načtená stránka nezvoní', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  // Počítadlo tónů: obal kolem AudioContext, který zaznamená každý spuštěný oscilátor.
  await page.addInitScript(() => {
    const w = window as unknown as { tony: number; AudioContext: typeof AudioContext };
    w.tony = 0;
    const Puvodni = w.AudioContext;
    w.AudioContext = class extends Puvodni {
      createOscillator() {
        const o = super.createOscillator();
        const start = o.start.bind(o);
        o.start = (kdy?: number) => { w.tony += 1; start(kdy); };
        return o;
      }
    } as typeof AudioContext;
  });
  await page.clock.install();
  await page.goto(STRANKA);
  const k = await priprav(page);
  const tony = () => page.evaluate(() => (window as unknown as { tony: number }).tony);
  await expect(popis(k)).toContainText('Až uslyšíš tichý tón, otevři oči.');
  await k.getByRole('button', { name: 'Začít minutu' }).click();
  await page.clock.runFor(10_000);
  await k.getByRole('button', { name: 'Zastavit' }).click();
  expect(await tony()).toBe(0);
  await k.getByRole('button', { name: 'Pokračovat' }).click();
  await page.clock.runFor(51_000);
  await expect(faze(k)).toHaveAttribute('data-faze', 'konec');
  // Dva údery, každý o dvou tónech.
  expect(await tony()).toBe(4);
  await ctx.close();
});
