// Kresba „Kolo Štěstěny“ (cesta 12, ukázka v dílně): kolo se točí a jde zastavit, posuvník po čtvrtinách poloměru
// zmenšuje výkyv, zastavená kresba a omezený pohyb ukážou tři postavičky na paprsku se šipkami výkyvu.
// Obě šířky ve světlém i tmavém režimu s axe a snímky; klávesnice; popisky se nepřekrývají. Logiku hlídá
// tests/data/kolo-stesteny.test.ts.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { KROKY, MISTA, POLOMER, POPISY_KOLA, POSUVNIK, TLACITKO_POHYBU, stavPosuvniku, vzdalenost } from '../../src/lib/kolo-stesteny';

const ADRESA = '/dilna/bloky/';
const ID = 'kolo-stesteny';
const LISTY = 'header.hlavicka, nav.lista, .cesta-lista, .cesta-hlavicka, .obsah-lista, .preskocit { visibility: hidden !important; }';

async function priprav(page: Page) {
  await page.goto(ADRESA);
  await page.evaluate(() => document.fonts.ready);
  const kresba = page.locator(`#${ID}`);
  await kresba.scrollIntoViewIfNeeded();
  await page.waitForFunction((id) => {
    const ostrov = document.getElementById(id)?.closest('astro-island');
    return !!ostrov && !ostrov.hasAttribute('ssr');
  }, ID);
  return kresba;
}

/** Viditelné popisky (bez display: none) se nepřekrývají a leží celé v plátně. */
async function popiskyVolne(kresba: Locator) {
  const chyby = await kresba.locator('svg.kresba__platno').evaluate((svg) => {
    const platno = svg.getBoundingClientRect();
    const r = [...svg.querySelectorAll('text')].filter((t) => t.textContent && t.getBoundingClientRect().width > 0).map((t) => ({ t: t.textContent, b: t.getBoundingClientRect() }));
    const ven: string[] = [];
    r.forEach((a, i) => {
      if (a.b.left < platno.left || a.b.right > platno.right || a.b.top < platno.top || a.b.bottom > platno.bottom) ven.push(`mimo plátno: ${a.t}`);
      for (const b of r.slice(i + 1)) if (a.b.left < b.b.right && b.b.left < a.b.right && a.b.top < b.b.bottom && b.b.top < a.b.bottom) ven.push(`${a.t} × ${b.t}`);
    });
    return ven;
  });
  expect(chyby).toEqual([]);
}

const viditelnePopisky = (kresba: Locator) => kresba.locator('svg.kresba__platno text').evaluateAll((t) => t.filter((x) => x.getBoundingClientRect().width > 0).map((x) => x.textContent));

/** Svislý rozsah šipky výkyvu u postavičky v jednotkách plátna (výška plátna 240). */
const delkySipek = (kresba: Locator) => kresba.locator('svg.kresba__platno').evaluate((svg) => {
  const k = 240 / svg.getBoundingClientRect().height;
  return [...svg.querySelectorAll('.staticke .sipka')].map((s) => Math.round(s.getBoundingClientRect().height * k));
});

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    const r = rezim === 'light' ? 'svetly' : 'tmavy';
    test(`kolo Štěstěny · omezený pohyb · ${sirka} px · ${r}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const kresba = await priprav(page);
      await page.addStyleTag({ content: LISTY });
      const posuvnik = kresba.getByRole('slider', { name: POSUVNIK });

      // Omezený pohyb: kolo stojí, tlačítko pohybu chybí, ukážou se tři postavičky na paprsku se šipkami.
      await expect(kresba).not.toHaveClass(/kresba--pohyb/);
      await expect(kresba.getByRole('button')).toHaveCount(0);
      expect((await posuvnik.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await expect(kresba.locator('.pohyblive').first()).toBeHidden();
      await expect(kresba.locator('.staticke .postava')).toHaveCount(3);
      await expect(kresba.locator('.staticke .postava.ja')).toHaveCount(1);
      // Šipka okraje je dvakrát delší než šipka v půli; ve středu šipka není.
      const [okraj, pul] = await delkySipek(kresba);
      expect(okraj).toBeGreaterThan(2 * POLOMER - 6);
      expect(okraj / pul).toBeCloseTo(2, 0);
      await expect(kresba.locator('.staticke .sipka')).toHaveCount(2);
      expect(await viditelnePopisky(kresba)).toEqual(['okraj', 'půl', 'střed']);
      await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_KOLA[0]);
      await popiskyVolne(kresba);
      await kresba.screenshot({ path: `test-results/snimky/kolo-0-${sirka}-${r}.png` });

      // Čtvrtina od středu: přibude čtvrtá postavička, barevná, se šipkou čtvrtinové délky.
      await posuvnik.fill('3');
      await expect(posuvnik).toHaveAttribute('aria-valuetext', MISTA[3]);
      await expect(kresba.locator('.k-posuvnik output')).toHaveText(stavPosuvniku(3));
      await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_KOLA[3]);
      await expect(kresba.locator('.staticke .postava')).toHaveCount(4);
      expect((await delkySipek(kresba))[2]).toBeCloseTo(2 * vzdalenost(3), -1);
      await popiskyVolne(kresba);
      await kresba.screenshot({ path: `test-results/snimky/kolo-3-${sirka}-${r}.png` });

      // Ve středu: otázka po středu.
      await posuvnik.fill(String(KROKY));
      await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_KOLA[KROKY]);
      await expect(kresba.locator('.staticke .postava')).toHaveCount(3);
      await popiskyVolne(kresba);

      const axe = await new AxeBuilder({ page }).include(`#${ID}`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    });
  }
}

test('kolo Štěstěny: točí se a jde zastavit, posuvník klávesnicí zmenší výkyv, kresba není blok', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const kresba = await priprav(page);
  await page.addStyleTag({ content: LISTY });

  // Točí se kolo, postavičky proti němu a tečka měřáku; zastavená kresba se nezobrazuje.
  await expect(kresba).toHaveClass(/kresba--bezi/);
  await expect(kresba.locator('.staticke')).toBeHidden();
  const bezi = await kresba.locator('svg.kresba__platno *').evaluateAll((p) => p.filter((e) => getComputedStyle(e).animationName !== 'none').map((e) => e.getAttribute('class')?.split(' ')[0]));
  expect(new Set(bezi)).toEqual(new Set(['kolo', 'protitoc', 'merak__bod']));
  // Postavička studenta po čase změní výšku: kolo ji veze.
  const vyska = () => kresba.locator('.pohyblive .ja').evaluate((e) => new Promise<number>((ok) => requestAnimationFrame(() => ok(e.getBoundingClientRect().top))));
  const prvni = await vyska();
  await expect.poll(vyska, { timeout: 4000 }).not.toBeCloseTo(prvni, 0);
  // Popisky se nepřekrývají ani za běhu (měřák).
  expect(await viditelnePopisky(kresba)).toEqual(['výkyv']);
  await popiskyVolne(kresba);

  // Posuvník jde šipkami po čtvrtinách; měřák se zkrátí na polovinu, End dá postavičku do středu.
  const posuvnik = kresba.getByRole('slider', { name: POSUVNIK });
  await posuvnik.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(posuvnik).toHaveValue('2');
  await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_KOLA[2]);
  const merak = () => kresba.locator('.merak__cara').evaluate((e) => {
    const svg = e.closest('svg')!;
    return (e.getBoundingClientRect().height * 240) / svg.getBoundingClientRect().height;
  });
  await expect.poll(merak).toBeCloseTo(POLOMER, -1);
  await page.keyboard.press('End');
  await expect(posuvnik).toHaveValue(String(KROKY));
  await expect.poll(merak).toBeLessThan(3);

  // Zastavit kolo: pohyb stojí a ukáže se zastavená kresba (tři postavičky), ne okamžik smyčky.
  const tl = kresba.getByRole('button', { name: TLACITKO_POHYBU.zastavit });
  expect((await tl.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await tl.click();
  await expect(kresba.getByRole('button', { name: TLACITKO_POHYBU.pustit })).toBeVisible();
  await expect(kresba.locator('.staticke')).toBeVisible();
  await expect(kresba.locator('.pohyblive').first()).toBeHidden();
  await expect(kresba.locator('.staticke .postava')).toHaveCount(3);
  expect(await viditelnePopisky(kresba)).toEqual(['okraj', 'půl', 'střed']);
  await kresba.getByRole('button', { name: TLACITKO_POHYBU.pustit }).click();
  await expect(kresba.locator('.staticke')).toBeHidden();

  // Kresba není blok: nic neukládá a nenabízí Kam dál.
  await expect(kresba).not.toHaveClass(/\bblok\b/);
  await expect(kresba.getByRole('navigation')).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{"zapisy":[]}').zapisy.length)).toBe(0);
});

test('kolo Štěstěny: hned po načtení zastavené ukáže totéž co omezený pohyb', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const kresba = await priprav(page);
  await kresba.getByRole('button', { name: TLACITKO_POHYBU.zastavit }).click();
  await expect(kresba.locator('.staticke .postava')).toHaveCount(3);
  await expect(kresba.locator('.kresba__popis')).toHaveText(POPISY_KOLA[0]);
});
