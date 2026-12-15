// Břitva (celek 13, K2) a Slož argument s ostrovem v dílně (/dilna/bloky/): obě šířky ve světlém i tmavém režimu
// s axe a snímky, řez, odskok, návrat, dvojice, která si odporuje, hlasy, klávesnice (šipky mezi visačkami), houpání
// a jeho zastavení, omezený pohyb; u ostrova zvýrazněná vyměněná slova.
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STRANKA = '/dilna/bloky/';
const SIRKY = [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }];
const REZIMY = ['light', 'dark'] as const;
const jmeno = (rezim: string) => (rezim === 'light' ? 'svetly' : 'tmavy');

async function priprav(page: Page, id: string, ostrov: string): Promise<Locator> {
  await page.goto(STRANKA);
  await page.evaluate(() => document.fonts.ready);
  const prvek = page.locator(`[id="${id}"]`);
  await prvek.scrollIntoViewIfNeeded();
  await expect(page.locator(`astro-island[component-url*="${ostrov}"]`).filter({ has: prvek })).not.toHaveAttribute('ssr', /.*/);
  return prvek;
}

async function bezNalezu(page: Page, id: string) {
  const axe = await new AxeBuilder({ page }).include(`[id="${id}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
}

const visacka = (k: Locator, text: string) => k.locator('.britva__visi').getByRole('button', { name: `Odříznout ${text}` });
const odrezek = (k: Locator, text: string) => k.locator('.britva__lezi').getByRole('button', { name: `Vrátit na provázek ${text}` });
const popis = (k: Locator) => k.locator('.kresba__popis');
const pocet = (k: Locator) => k.locator('[data-cast="pocet"]');

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    test(`břitva ${sirka} ${rezim}: řez, odskok, návrat a dvojice, která si odporuje`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const k = await priprav(page, 'britva', 'Britva');
      const r = jmeno(rezim);

      // Plátno z HTML je skupina s visačkami; při omezeném pohybu nic neběží a tlačítko pohybu chybí.
      await expect(k.getByRole('group', { name: 'Telefon' })).toBeVisible();
      await expect(k).not.toHaveClass(/kresba--pohyb/);
      await expect(k.getByRole('button', { name: /pohyb/ })).toHaveCount(0);
      await expect(pocet(k)).toHaveText('Visí 5 z 5');
      await expect(k.locator('.britva__hlas')).toHaveCount(0);
      for (const v of await k.locator('.britva__visacka').evaluateAll((s) => s.map((x) => x.getBoundingClientRect().height))) expect(v).toBeGreaterThanOrEqual(44);
      await bezNalezu(page, 'britva');
      await k.screenshot({ path: `test-results/snimky/britva-zacatek-${sirka}-${r}.png` });

      // Navíc spadne, nutný zůstane viset a text řekne proč.
      await visacka(k, 'V noci se do bytu vloupal zloděj.').click();
      await expect(pocet(k)).toHaveText('Visí 4 z 5');
      await expect(odrezek(k, 'V noci se do bytu vloupal zloděj.')).toBeVisible();
      await expect(popis(k)).toContainText('Polštáře to vysvětlí taky');
      await expect(k.locator('.britva__hlas')).toHaveAttribute('data-hlas', 'ockham');
      await expect(k.locator('.britva__hlas')).toContainText('Summa logiky I, 12');
      await visacka(k, 'Telefon sklouzl mezi polštáře.').click();
      await expect(pocet(k)).toHaveText('Visí 4 z 5');
      await expect(popis(k)).toHaveText(/^Břitva neprořízla\. Tohle je samo vysvětlení\./);
      await visacka(k, 'Zloděj nic jiného nevzal.').click();
      await visacka(k, 'Sestra si ho půjčila a vrátila jinam.').click();
      await expect(pocet(k)).toHaveText('Visí 2 z 5');
      await expect(popis(k)).toHaveText(/^Zbyly dva předpoklady a\stelefon je vysvětlený\./);
      await bezNalezu(page, 'britva');
      await k.screenshot({ path: `test-results/snimky/britva-telefon-hotovo-${sirka}-${r}.png` });

      // Návrat na provázek a Od začátku.
      await odrezek(k, 'Zloděj nic jiného nevzal.').click();
      await expect(pocet(k)).toHaveText('Visí 3 z 5');
      await expect(popis(k)).toHaveText(/^Visí zase\./);
      await k.getByRole('button', { name: 'Od začátku' }).click();
      await expect(pocet(k)).toHaveText('Visí 5 z 5');
      await expect(k.getByRole('button', { name: 'Od začátku' })).toHaveCount(0);

      // Zákony: kterýkoli z dvojice jde uříznout, oba ne. Po Bohu mluví Tomáš.
      await k.getByRole('radio', { name: 'Zákony' }).check({ force: true });
      await expect(pocet(k)).toHaveText('Visí 5 z 5');
      await visacka(k, 'Zákony drží Bůh, který svět řídí.').click();
      await expect(k.locator('.britva__hlas')).toHaveAttribute('data-hlas', 'tomas');
      await expect(popis(k)).toContainText('proměnlivý svět potřebuje něco nutného');
      await visacka(k, 'Zákony prostě jsou a víc za nimi není.').click();
      await expect(pocet(k)).toHaveText('Visí 4 z 5');
      await expect(popis(k)).toContainText('Který, to břitva nerozhodne');
      await bezNalezu(page, 'britva');
      await k.screenshot({ path: `test-results/snimky/britva-zakony-${sirka}-${r}.png` });
      await odrezek(k, 'Zákony drží Bůh, který svět řídí.').click();
      await visacka(k, 'Zákony prostě jsou a víc za nimi není.').click();
      await expect(k.locator('.britva__hlas')).toHaveAttribute('data-hlas', 'ockham');
      await expect(popis(k)).toContainText('břitva řeže oběma směry');

      // Každý pohled má vlastní stav.
      await k.getByRole('radio', { name: 'Telefon' }).check({ force: true });
      await expect(pocet(k)).toHaveText('Visí 5 z 5');
    });
  }
}

test('břitva jen klávesnicí: jedna zastávka na visačky, šipky, řez a návrat drží fokus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const k = await priprav(page, 'britva', 'Britva');
  const prvni = k.locator('.britva__visacka').first();
  await prvni.focus();
  await expect(k.locator('.britva__visacka[tabindex="0"]')).toHaveCount(1);
  await page.keyboard.press('ArrowRight');
  await expect(visacka(k, 'V noci se do bytu vloupal zloděj.')).toBeFocused();
  await page.keyboard.press('End');
  await expect(visacka(k, 'Sestra si ho půjčila a vrátila jinam.')).toBeFocused();
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowRight');
  // Enter odřízne; fokus přejde na visačku, která se posunula na uvolněné místo.
  await page.keyboard.press('Enter');
  await expect(pocet(k)).toHaveText('Visí 4 z 5');
  await expect(visacka(k, 'Telefon sklouzl mezi polštáře.')).toBeFocused();
  // Nutná visačka zůstane a fokus taky.
  await page.keyboard.press('Space');
  await expect(visacka(k, 'Telefon sklouzl mezi polštáře.')).toBeFocused();
  await expect(popis(k)).toHaveText(/^Břitva neprořízla\./);
  // Tab vede k odříznutým kusům; Enter vrátí a fokus skočí zpátky na vrácenou visačku.
  await page.keyboard.press('Tab');
  await expect(odrezek(k, 'V noci se do bytu vloupal zloděj.')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(visacka(k, 'V noci se do bytu vloupal zloděj.')).toBeFocused();
  await expect(pocet(k)).toHaveText('Visí 5 z 5');
});

test('břitva: houpání běží, jde zastavit a zastavené visí rovně', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const k = await priprav(page, 'britva', 'Britva');
  const v = k.locator('.britva__visacka').first();
  const animace = () => v.evaluate((e) => getComputedStyle(e).animationName);
  await expect(k).toHaveClass(/kresba--pohyb/);
  expect(await animace()).toMatch(/houpani$/);
  await k.getByRole('button', { name: 'Zastavit pohyb' }).click();
  // Zastavená kresba kreslí obsah, ne okamžik smyčky: visačky visí rovně.
  await expect.poll(animace).toBe('none');
  await expect.poll(() => v.evaluate((e) => getComputedStyle(e).rotate)).toMatch(/^(none|0deg)$/);
  await k.getByRole('button', { name: 'Pustit pohyb' }).click();
  await expect.poll(animace).toMatch(/houpani$/);
  // Řez při pohybu funguje stejně (houpající se visačka nikdy nestojí, proto force).
  await visacka(k, 'V noci se do bytu vloupal zloděj.').click({ force: true });
  await expect(pocet(k)).toHaveText('Visí 4 z 5');
});

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    test(`ostrov ${sirka} ${rezim}: stejné karty, vyměněná slova zvýrazněná`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const blok = await priprav(page, 'cesta9-ostrov', 'SlozArgument');
      await expect(blok).toContainText('Vyměněná slova jsou zvýrazněná.');
      await expect(blok.locator('[data-karta="definice"] mark.vymena')).toHaveText(['Ztracený ostrov', 'ostrov, nad který', 'lepšího']);
      await expect(blok.locator('[data-karta="vic"] mark')).toHaveCount(0);
      // Zvýraznění má obsah v barvě inkoustu: kontrast hlídá axe.
      await bezNalezu(page, 'cesta9-ostrov');
      await blok.screenshot({ path: `test-results/snimky/ostrov-${sirka}-${jmeno(rezim)}.png` });
      // Anselmův důkaz zvýraznění nemá.
      await expect(page.locator('[id="cesta9-buh"] mark.vymena')).toHaveCount(0);
    });
  }
}
