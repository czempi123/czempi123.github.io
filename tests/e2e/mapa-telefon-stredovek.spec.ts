// Telefonní výřez období 3 (celek 14, K2): sestavený podklad /mapa/podklad/3-telefon.json má východ (Bagdád,
// Buchara) i západ (Córdoba, Paříž) uvnitř 390 px a Mapa a čas otevřená ze stránky období ho na telefonu načte.
// Geometrii všech pěti východních míst hlídá tests/data/vyrez-obdobi.test.ts.
import { test, expect } from '@playwright/test';

test('podklad období 3 pro telefon má Bagdád, Bucharu, Córdobu i Paříž uvnitř výřezu', async ({ request }) => {
  const p = await (await request.get('/mapa/podklad/3-telefon.json')).json();
  expect(p.sirka).toBe(390);
  for (const id of ['bagdad', 'buchara', 'cordoba', 'pariz']) {
    const [x, y] = p.mista[id];
    expect(x > 0 && x < p.sirka && y > 0 && y < p.vyska, `${id} ${x},${y}`).toBe(true);
  }
});

test('Mapa a čas ze stránky období Středověk načte na telefonu vlastní výřez', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/obdobi/stredovek/');
  const odkaz = page.locator('a[href^="/mapa/?rok="]').first();
  const href = await odkaz.getAttribute('href');
  const podklad = page.waitForResponse((r) => r.url().endsWith('/mapa/podklad/3-telefon.json'));
  await page.goto(href!);
  expect((await podklad).ok()).toBe(true);
  await expect(page.locator('.mapa svg, svg.mapa').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
