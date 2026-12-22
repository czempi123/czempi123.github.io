// Profil Thaléta: kresba Stín pyramidy (měření krok za krokem, tažení slunce, klávesnice, šířka) a pořadí odpovědí na stránce.
import { test, expect, type Page } from '@playwright/test';

const kresba = (page: Page) => page.locator('#stin-pyramidy');
async function otevri(page: Page, sirka = 1440, vyska = 1000) {
  await page.setViewportSize({ width: sirka, height: vyska });
  await page.goto('/osobnost/thales/');
  const k = kresba(page);
  await k.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island:has(#stin-pyramidy)')).not.toHaveAttribute('ssr', /.*/);
  return k;
}

test('měření: špatná chvíle, správná chvíle, špatné místo, výška', async ({ page }) => {
  const k = await otevri(page);
  const popis = k.locator('.kresba__popis');
  await k.getByRole('button', { name: 'Změřit teď' }).click();
  await expect(popis).toContainText('tvůj stín měl při měření 294');
  await expect(k).not.toContainText('146');

  await k.getByRole('slider').fill('45');
  await k.getByRole('button', { name: 'Změřit teď' }).click();
  await expect(k.getByRole('slider')).toBeDisabled();
  await expect(k.getByRole('button', { name: 'Od úpatí na straně stínu' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(popis).toContainText('31');
  await expect(k).not.toContainText('146');

  await k.getByRole('button', { name: 'Od místa pod vrcholem' }).click();
  await expect(popis).toContainText('146');
  await expect(k.getByRole('slider')).toBeFocused();

  // Slunce je zase volné: stíny se mění, poměr ne.
  const pomer = k.locator('.stin__pomer dd');
  await expect(pomer).toHaveText(['1,7\u00a0m', '146 m', '86krát']);
  await k.getByRole('slider').fill('30');
  await expect(pomer).toHaveText(['2,9\u00a0m', '253 m', '86krát']);

  await k.getByRole('button', { name: 'Od začátku' }).click();
  await expect(k.getByRole('button', { name: 'Změřit teď' })).toBeVisible();
  await expect(k).not.toContainText('146');
});

test('vlastní výška změní stín i poměr, nesmysl se nepočítá', async ({ page }) => {
  const k = await otevri(page);
  const pole = k.getByRole('textbox');
  await pole.fill('150');
  await expect(k.getByRole('slider')).toHaveAttribute('aria-valuetext', '30 stupňů nad obzorem, tvůj stín 260 cm');
  await pole.fill('999');
  await pole.blur();
  await expect(pole).toHaveValue('150');
});

for (const [sirka, scena] of [[1440, 'siroka'], [390, 'uzka']] as const) {
  test(`slunce se dá táhnout a kresba se vejde: ${sirka} px`, async ({ page }) => {
    const k = await otevri(page, sirka, 1000);
    await expect(k.locator('svg.stin__scena:visible')).toHaveCount(1);
    const slunce = k.locator(`.stin__scena--${scena} .slunce__dotyk`);
    const r = (await slunce.boundingBox())!;
    expect(r.width).toBeGreaterThanOrEqual(44);
    await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
    await page.mouse.down();
    await page.mouse.move(r.x + r.width * 1.5, r.y - 30, { steps: 5 });
    await page.mouse.up();
    expect(Number(await k.getByRole('slider').inputValue())).toBeGreaterThan(35);
    // Až dojede příchod na stránku: natočené pásky v záhlaví při něm na okamžik přečnívají o pixel.
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(sirka);
    const s = (await k.boundingBox())!;
    if (sirka === 1440) expect(s.width).toBeGreaterThan(900);
  });
}

test('odpověď Thaléta stojí na stránce až za pokusem studenta', async ({ page }) => {
  await otevri(page);
  const za = await page.evaluate(() => {
    const po = (a: Element, b: Element) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const citat = (t: string) => [...document.querySelectorAll('figure.citat')].find((c) => c.textContent?.includes(t))!;
    return [po(document.getElementById('stin-pyramidy')!, citat('Počkal si na chvíli')), po(document.getElementById('thales-co-zije')!, citat('magnet má duši'))];
  });
  expect(za).toEqual([true, true]);
});
