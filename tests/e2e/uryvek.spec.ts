// Celek 11, K1 v dílně: blok Úryvek s otázkou, Volba bez ukládání a kresba Řetěz. Obě šířky v obou režimech
// s axe a snímky, průchod studenta (věta → důvod → zpětná vazba → další věta → odkrytí), klávesnice, deník
// (Úryvek zapíše jen první potvrzenou větu, Volba s ukladat: false nezapíše nic), obnovení stránky a Začít znovu.
// Řetěz: posuvník klávesnicí, kůl drží až nutnost, pohyb běží, jde zastavit a při omezeném pohybu stojí.
// Logiku hlídají tests/data/uryvek.test.ts a tests/data/retez.test.ts.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { POPISY_RETEZU } from '../../src/lib/retez';

const DILNA = '/dilna/bloky/';
const LISTY = 'header.hlavicka, nav.lista, .cesta-lista, .cesta-hlavicka, .obsah-lista, .preskocit { visibility: hidden !important; }';
const URYVEK = 'augustin-uryvek-oprava';
const VOLBA = 'dilna-volba-bez-ukladani';

async function priprav(page: Page, id: string): Promise<Locator> {
  const prvek = page.locator(`#${id}`);
  await prvek.scrollIntoViewIfNeeded();
  await page.waitForFunction((i) => {
    const ostrov = document.getElementById(i)?.closest('astro-island');
    return !!ostrov && !ostrov.hasAttribute('ssr');
  }, id);
  return prvek;
}

const denik = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{"zapisy":[],"bloky":{},"aktivita":[]}'));

async function axe(page: Page, id: string) {
  const v = await new AxeBuilder({ page }).include(`#${id}`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(v.violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
}

const bezPosunu = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    const r = rezim === 'light' ? 'svetly' : 'tmavy';
    test(`úryvek s otázkou · ${sirka} px · ${r}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      await page.evaluate(() => document.fonts.ready);
      const blok = await priprav(page, URYVEK);
      await page.addStyleTag({ content: LISTY });
      const vety = blok.locator('.veta');
      await expect(vety).toHaveCount(8);
      await expect(blok.locator('.uryvek-list__uvod')).toContainText('Mluví k Bohu');
      // Latina se studentovi neukazuje, výpustky ano, a nedají se označit.
      await expect(blok).not.toContainText('furtum');
      await expect(blok.locator('.vypustka')).toHaveCount(3);
      // Dokud student nic neoznačí, nic se neodkrývá: žádné místo, zvýraznění ani lístek.
      await expect(blok.locator('.misto')).toHaveCount(0);
      await expect(blok.locator('.blok__vazba')).toHaveCount(0);
      await expect(blok.getByRole('button', { name: 'Tohle je moje věta' })).toBeDisabled();
      await axe(page, URYVEK);
      await blok.screenshot({ path: `test-results/snimky/uryvek-cteni-${sirka}-${r}.png` });

      await vety.nth(2).click();
      await expect(vety.nth(2)).toHaveAttribute('aria-pressed', 'true');
      await blok.getByRole('button', { name: 'Tohle je moje věta' }).click();
      await blok.getByText('Mění, co tvrdil předtím.').click();
      await blok.getByRole('button', { name: 'Pokračovat' }).click();
      await expect(blok.locator('.blok__vazba')).toContainText('Slovo „tedy“ je oprava');
      await expect(blok.locator('.blok__vazba')).toContainText('Mění, co tvrdil předtím.');
      await vety.nth(0).click();
      await expect(blok.locator('.blok__vazba')).toContainText('za dvě věty sám opraví');
      await axe(page, URYVEK);
      await blok.screenshot({ path: `test-results/snimky/uryvek-zkouseni-${sirka}-${r}.png` });

      await blok.getByRole('button', { name: 'Ukázat odpovídající věty' }).click();
      await expect(blok.locator('.veta--odpovida')).toHaveCount(3);
      await expect(blok.locator('.misto')).toHaveText([/II, 8, 16/, /II, 9, 17/]);
      await expect(blok.locator('.blok__vazba')).toContainText('Co z toho plyne');
      await axe(page, URYVEK);
      expect(await bezPosunu(page)).toBe(true);
      await blok.screenshot({ path: `test-results/snimky/uryvek-odkryto-${sirka}-${r}.png` });
    });

    test(`řetěz a volba bez ukládání · ${sirka} px · ${r}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      await page.evaluate(() => document.fonts.ready);
      const kresba = await priprav(page, 'retez');
      await page.addStyleTag({ content: LISTY });
      await expect(kresba.getByRole('button')).toHaveCount(0);
      await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_RETEZU[1]);
      await kresba.locator('input[type="range"]').fill('4');
      await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_RETEZU[4]);
      await popiskyVolne(kresba);
      await axe(page, 'retez');
      await kresba.screenshot({ path: `test-results/snimky/retez-${sirka}-${r}.png` });

      const volba = await priprav(page, VOLBA);
      await volba.locator('label.karta').nth(2).click();
      await volba.getByRole('button', { name: 'Tohle je můj tah' }).click();
      await expect(volba).toContainText('Tahle odpověď se nikam neukládá.');
      await axe(page, VOLBA);
      expect(await bezPosunu(page)).toBe(true);
      await volba.screenshot({ path: `test-results/snimky/volba-bez-ukladani-${sirka}-${r}.png` });
    });
  }
}

/** Popisky v kresbě se nepřekrývají a leží celé v plátně (jen viditelné články). */
async function popiskyVolne(kresba: Locator) {
  const chyby = await kresba.locator('svg.kresba__platno').evaluate((svg) => {
    const platno = svg.getBoundingClientRect();
    const r = [...svg.querySelectorAll('text')].filter((t) => Number(getComputedStyle(t.closest('g') ?? t).opacity) > 0.5).map((t) => ({ t: t.textContent, b: t.getBoundingClientRect() }));
    const ven: string[] = [];
    r.forEach((a, i) => {
      if (a.b.left < platno.left || a.b.right > platno.right || a.b.top < platno.top || a.b.bottom > platno.bottom) ven.push(`mimo plátno: ${a.t}`);
      for (const b of r.slice(i + 1)) if (a.b.left < b.b.right && b.b.left < a.b.right && a.b.top < b.b.bottom && b.b.top < a.b.bottom) ven.push(`${a.t} × ${b.t}`);
    });
    return ven;
  });
  expect(chyby).toEqual([]);
}

test('úryvek klávesnicí: Tab po větách, Enter označí; do deníku jen první věta; obnovení zachová; Začít znovu smaže', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const blok = await priprav(page, URYVEK);
  const vety = blok.locator('.veta');
  await vety.nth(0).focus();
  await page.keyboard.press('Tab');
  await expect(vety.nth(1)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(vety.nth(2)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(vety.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  // Enter na další větě změní výběr; potvrzená je až ta, se kterou student stiskne Tohle je moje věta.
  await expect(vety.nth(3)).toHaveAttribute('aria-pressed', 'true');
  await expect(vety.nth(2)).toHaveAttribute('aria-pressed', 'false');
  await vety.nth(4).focus();
  await page.keyboard.press('Enter');
  await blok.getByRole('button', { name: 'Tohle je moje věta' }).focus();
  await page.keyboard.press('Enter');
  // Fokus přejde na důvody; věty se do odpovědi na důvod nedají označit.
  await expect(blok.getByRole('radio').first()).toBeFocused();
  await expect(vety.first()).toHaveAttribute('aria-disabled', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(blok.getByRole('radio').nth(1)).toBeChecked();
  await blok.getByRole('button', { name: 'Pokračovat' }).focus();
  await page.keyboard.press('Enter');
  await expect(blok.locator('.blok__vazba')).toBeFocused();
  await expect(blok.locator('.blok__vazba')).toContainText('radost nebyla v hruškách');
  // Další věta: jiná zpětná vazba, zápis v deníku se nezmění.
  await vety.nth(7).focus();
  await page.keyboard.press('Enter');
  await expect(blok.locator('.blok__vazba')).toContainText('Smích tedy vysvětlením není');
  let d = await denik(page);
  expect(d.zapisy.filter((z: { id: string }) => z.id === URYVEK)).toEqual([
    expect.objectContaining({ druh: 'uryvek', odpoved: expect.stringMatching(/^„Radost ale nebyla v hruškách.*“ \(II, 8, 16\)$/) }),
  ]);
  expect(d.aktivita.find((a: { id: string }) => a.id === URYVEK)).toEqual(expect.objectContaining({ druh: 'uryvek', hotovo: true }));

  await page.reload();
  const znovu = await priprav(page, URYVEK);
  await expect(znovu.locator('.veta').nth(4)).toHaveClass(/veta--vybrana/);
  await expect(znovu.locator('.veta').nth(7)).toHaveAttribute('aria-pressed', 'true');
  await expect(znovu.locator('.blok__vazba')).toContainText('Smích tedy vysvětlením není');
  await znovu.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(znovu.locator('.veta').first()).toBeFocused();
  await expect(znovu.locator('.blok__vazba')).toHaveCount(0);
  d = await denik(page);
  expect(d.zapisy.some((z: { id: string }) => z.id === URYVEK)).toBe(false);
  expect(d.bloky[URYVEK]).toBeUndefined();
});

test('úryvek bez důvodu: když student důvod přeskočí, zpětná vazba přijde stejně a důvod se neukáže', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(DILNA);
  const blok = await priprav(page, 'augustin-uryvek-retez');
  await blok.locator('.veta').nth(5).click();
  await blok.getByRole('button', { name: 'Tohle je moje věta' }).click();
  await blok.getByRole('button', { name: 'Pokračovat' }).click();
  await expect(blok.locator('.blok__vazba')).toContainText('Popisuje ho ale, nevysvětluje');
  await expect(blok.locator('.tvuj-duvod')).toHaveCount(0);
});

test('volba s ukladat: false nezapíše nic do deníku a po obnovení začne znovu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(DILNA);
  const volba = await priprav(page, VOLBA);
  await expect(volba.locator('textarea')).toHaveCount(0);
  await volba.locator('label.karta').nth(3).click();
  await volba.getByRole('button', { name: 'Tohle je můj tah' }).click();
  await expect(volba.locator('.blok__vazba')).toContainText('Co by z té věci zbylo');
  const d = await denik(page);
  expect(d.zapisy ?? []).toEqual([]);
  expect((d.bloky ?? {})[VOLBA]).toBeUndefined();
  expect((d.aktivita ?? []).some((a: { id: string }) => a.id === VOLBA)).toBe(false);
  await volba.getByRole('button', { name: 'Začít znovu' }).click();
  await expect(volba.getByRole('button', { name: 'Tohle je můj tah' })).toBeDisabled();
  await volba.locator('label.karta').nth(0).click();
  await volba.getByRole('button', { name: 'Tohle je můj tah' }).click();
  await page.reload();
  const znovu = await priprav(page, VOLBA);
  await expect(znovu.getByRole('button', { name: 'Tohle je můj tah' })).toBeDisabled();
  await expect(znovu.locator('.blok__vazba')).toHaveCount(0);
});

test('řetěz: posuvník klávesnicí, kůl drží až nutnost, pohyb běží a jde zastavit; zastavený stojí jako při omezeném pohybu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(DILNA);
  const kresba = await priprav(page, 'retez');
  const posuvnik = kresba.getByRole('slider', { name: 'Přidávej články' });
  await expect(posuvnik).toHaveAttribute('aria-valuetext', '1 ze 4: chtění');
  await expect(kresba.locator('.clanek--skryty')).toHaveCount(3);
  await posuvnik.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(posuvnik).toHaveAttribute('aria-valuetext', '3 ze 4: zvyk');
  await expect(kresba.locator('.clanek--drzi')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await expect(kresba.locator('.clanek--drzi')).toHaveCount(1);
  await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_RETEZU[4]);

  // Sám se hýbe jen člověk.
  await expect(kresba).toHaveClass(/kresba--pohyb/);
  const animovane = await kresba.locator('svg.kresba__platno *').evaluateAll((p) => p.filter((e) => getComputedStyle(e).animationName !== 'none').map((e) => e.getAttribute('class')));
  expect(animovane).toHaveLength(1);
  expect(animovane[0]).toContain('postava');
  const stav = () => kresba.locator('.postava').evaluate((e) => getComputedStyle(e).animationPlayState);
  expect(await stav()).toBe('running');
  await kresba.getByRole('button', { name: 'Zastavit pohyb' }).click();
  await expect(kresba.getByRole('button', { name: 'Pustit pohyb' })).toBeVisible();
  // Zastavená kresba stojí v klidové poloze, stejně jako při omezeném pohybu.
  expect(await kresba.locator('.postava').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  const klid = await kresba.locator('.postava').evaluate((e) => getComputedStyle(e).transform);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const stoji = await priprav(page, 'retez');
  await expect(stoji).not.toHaveClass(/kresba--pohyb/);
  expect(await stoji.locator('.postava').evaluate((e) => getComputedStyle(e).transform)).toBe(klid);
  // Kresba není blok: nic neukládá.
  await expect(stoji).not.toHaveClass(/\bblok\b/);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{"zapisy":[]}').zapisy.length)).toBe(0);
});
