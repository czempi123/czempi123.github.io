// Velká mapa (světy dob, část 3): mapa pod celou plochou, posun a přiblížení myší, prstem i klávesnicí, hledání člověka
// a místa, tichá místa po přiblížení, trasa života vybraného a rozvinuté lístečky, které nelezou pod ovládání.
import { test, expect, type Page } from '@playwright/test';

async function otevri(page: Page, adresa: string, sirka = 1440, vyska = 900) {
  await page.setViewportSize({ width: sirka, height: vyska });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(adresa);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('.mapa svg.podklad .pevnina', { state: 'attached' });
  await page.waitForTimeout(400);
}
const pohled = async (page: Page) => (await page.locator('.mapa svg.podklad').getAttribute('viewBox'))!.split(' ').map(Number);

test('mapa zabírá celou plochu pod pásem období, na telefonu i na notebooku', async ({ page }) => {
  for (const [w, h, podil] of [[1440, 900, 0.7], [390, 844, 0.6]]) {
    await otevri(page, '/mapa/?rok=-360', w, h);
    const mapa = (await page.locator('.mapa').boundingBox())!;
    const osa = (await page.locator('.mac__posuvnik').boundingBox())!;
    expect(mapa.width).toBe(w);
    expect((osa.y - mapa.y) / h, `${w} px`).toBeGreaterThan(podil);
  }
});

test('přiblížení tlačítky, kolečkem i klávesami, celé období vrátí výchozí pohled', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-360');
  const doma = await pohled(page);
  await page.getByRole('button', { name: 'Přiblížit mapu' }).click();
  await expect.poll(async () => (await pohled(page))[2]).toBeCloseTo(doma[2] / 1.6, 0);
  await page.getByRole('button', { name: 'Ukázat celé období' }).click();
  await expect.poll(() => pohled(page)).toEqual(doma);

  // Kolečko přiblíží kolem ukazatele: bod pod myší zůstane na místě.
  await page.mouse.move(700, 500);
  const mapa = (await page.locator('.mapa').boundingBox())!;
  const podMysi = async () => { const [x, y, w] = await pohled(page); return [x + ((700 - mapa.x) * w) / mapa.width, y + ((500 - mapa.y) * w) / mapa.width]; };
  const pred = await podMysi();
  await page.mouse.wheel(0, -240);
  await expect.poll(async () => (await pohled(page))[2]).toBeLessThan(doma[2] * 0.9);
  const po = await podMysi();
  expect(Math.hypot(po[0] - pred[0], po[1] - pred[1])).toBeLessThan(2);

  // Klávesnice: mapa má fokus, 0 celé období, + přiblíží, šipka posune.
  await page.getByRole('application', { name: /^Mapa/ }).focus();
  await page.keyboard.press('0');
  await expect.poll(() => pohled(page)).toEqual(doma);
  await page.keyboard.press('+');
  await expect.poll(async () => (await pohled(page))[2]).toBeLessThan(doma[2]);
  const blizko = await pohled(page);
  await page.keyboard.press('ArrowRight');
  await expect.poll(async () => (await pohled(page))[0]).toBeGreaterThan(blizko[0]);
});

test('mapa se táhne myší, lístečky jedou s ní a tažení nic neotevře', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-360');
  await page.getByRole('button', { name: 'Přiblížit mapu' }).click();
  await page.waitForTimeout(200);
  const athenes = page.locator('[data-listek="athenes"]');
  const pred = (await athenes.boundingBox())!;
  await page.mouse.move(500, 640);
  await page.mouse.down();
  await page.mouse.move(560, 600, { steps: 6 });
  await page.mouse.up();
  await page.waitForTimeout(200);
  const po = (await athenes.boundingBox())!;
  expect(Math.abs(po.x - pred.x)).toBeGreaterThan(20);
  await expect(page.locator('.listek--otevren')).toHaveCount(0);
});

test('hledání najde člověka i místo bez diakritiky a mapa k nim zaletí', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-360');
  await page.getByRole('button', { name: /^Najít člověka/ }).click();
  const pole = page.getByRole('searchbox', { name: 'Najdi člověka nebo místo' });
  await expect(pole).toBeFocused();
  await pole.fill('syrak');
  const doma = await pohled(page);
  await page.locator('.mac__karta').getByRole('button', { name: /Syrákúsy/ }).click();
  await expect.poll(async () => (await pohled(page))[2]).toBeLessThan(doma[2] * 0.7);
  await expect(page.locator('[data-listek="syrakusy"].listek--otevren')).toContainText('Platón');
  await pole.fill('zenon');
  await page.locator('.mac__karta').getByRole('button', { name: /Zénón z Kitia/ }).click();
  await expect(page.locator('#karta-jmeno')).toHaveText('Zénón z Kitia');
  await expect(page).toHaveURL(/osoba=zenon/);
});

test('po přiblížení se ukážou tichá místa a řeknou, kdo tu kdy byl', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-360');
  await expect(page.locator('.tiche')).toHaveCount(0);
  for (let i = 0; i < 2; i++) {
    await page.getByRole('button', { name: 'Přiblížit mapu' }).click();
    await page.waitForTimeout(150);
  }
  const delfy = page.getByRole('button', { name: 'Delfy: kdo tu kdy byl' });
  await delfy.click();
  const listek = page.locator('.listek--tichy');
  await expect(listek).toContainText('Kdo tu kdy byl');
  await listek.locator('.listek__clovek').first().click();
  await expect(page.locator('#karta-jmeno')).toBeVisible();
});

test('vybraný člověk má na mapě trasu života a je ve volné části vedle karty', async ({ page }) => {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await otevri(page, '/mapa/?rok=-360&osoba=platon', w, h);
    expect(await page.locator('.trasa__usek').count(), `${w} px`).toBeGreaterThan(0);
    const l = (await page.locator('.listek--vybrany, .jen-spendlik--vybrany').boundingBox())!;
    const karta = (await page.locator('.mac__karta').boundingBox())!;
    const osa = (await page.locator('.mac__posuvnik').boundingBox())!;
    if (w > 900) expect(l.x + l.width).toBeLessThanOrEqual(karta.x);
    expect(l.y + l.height).toBeLessThanOrEqual(osa.y + 1);
  }
});

test('rozvinutý lísteček se vejde vedle výpravy, tlačítek a uší osy', async ({ page }) => {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await otevri(page, '/mapa/?rok=-360', w, h);
    await page.locator('[data-listek="athenes"] .listek__hlava').click();
    await page.waitForTimeout(300);
    const l = (await page.locator('.listek--otevren').boundingBox())!;
    expect(l.height).toBeGreaterThan(200);
    for (const p of await page.locator('[data-prekazka]').all()) {
      const b = await p.boundingBox();
      if (!b) continue;
      expect(l.x < b.x + b.width && b.x < l.x + l.width && l.y < b.y + b.height && b.y < l.y + l.height, `${w} px: ${await p.getAttribute('class')}`).toBe(false);
    }
  }
});

test('telefon: list zespodu má člověka a řeku, druhé klepnutí na záložku ho zavře', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-360', 390, 844);
  const [clovek, reka] = [page.getByRole('tab', { name: 'Najít člověka' }), page.getByRole('tab', { name: 'Řeka životů' })];
  await expect(page.getByRole('tabpanel')).toHaveCount(0);
  await clovek.click();
  await expect(page.locator('#panel-karta')).toBeVisible();
  await reka.click();
  await expect(page.locator('#panel-karta')).toHaveCount(0);
  await expect(page.locator('#panel-reka')).toBeVisible();
  await reka.click();
  await expect(page.getByRole('tabpanel')).toHaveCount(0);
  expect(await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight])).toEqual([0, 0]);
});
