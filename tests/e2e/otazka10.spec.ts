// Stránka otázky 10 „Proč nás něco dojímá?“ (celek-12, K2): stránka jen s hlasy. Úvod otevírá otázkou, Tvůj první
// názor nabízí možnosti úvodního případu (vlastní slova nepovinně), u odpovědí myslitelů stojí, kterou možnost drží.
// P8: pět hlasů (Platón, Aristotelés, Augustin, Boëthius, Hildegarda) a pět možností, každá se zastáncem.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { denikPodleData, zapisyDeniku } from './denik';

test.beforeEach(({ page }) => denikPodleData(page));

const ADRESA = '/otazka/proc-nas-neco-dojima/';
const PO = '#proc-nas-neco-dojima-po';
const fm = parse(readFileSync('src/content/otazky/proc-nas-neco-dojima.md', 'utf8').split('---')[1]) as { moznosti: { text: string; zastanci: string[] }[]; hlasy: { osoba: string }[] };

async function hydratovano(page: Page, jmeno: string) {
  await page.waitForSelector(`astro-island[component-url*="${jmeno}"]:not([ssr])`, { state: 'attached' });
}

test('otázka 10: úvod otázkou, volba možnosti klávesnicí, zastánci u odpovědí, deník a obnovení', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(ADRESA);
  await hydratovano(page, 'PrvniNazor');
  await expect(page.locator('h1')).toHaveText('Proč nás něco dojímá?');
  await expect(page.locator('.uvod p').first()).toHaveText(/^[^.?!]*\?/);
  await expect(page.locator('.uvod')).not.toContainText('Představ si');
  await expect(page.locator(PO)).toBeHidden();
  expect(fm.hlasy.map((h) => h.osoba)).toEqual(['platon', 'aristoteles', 'augustin', 'boethius', 'hildegarda']);
  expect(fm.moznosti).toHaveLength(5);

  // Možnosti úvodního případu jako skupina voleb; uložit jde i bez vlastních slov.
  const skupina = page.getByRole('radiogroup', { name: 'Co si o tom myslíš ty?' });
  await expect(skupina.getByRole('radio')).toHaveCount(fm.moznosti.length);
  const uloz = page.getByRole('button', { name: 'Uložit a ukázat filozofy' });
  await expect(uloz).toBeDisabled();
  for (const k of await skupina.locator('label').all()) expect((await k.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await skupina.getByRole('radio').first().focus();
  await page.keyboard.press('ArrowDown');
  await expect(skupina.getByRole('radio').nth(1)).toBeChecked();
  await expect(uloz).toBeEnabled();
  await page.getByLabel('Proč? Vlastními slovy').fill('U jedné písničky od táty.');
  await uloz.click();

  // Filozofové: tolik odpovědí, kolik je hlasů; každá karta říká, kterou možnost drží.
  await expect(page.locator(PO)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Proč se ti u písně sevře hrdlo?' })).toBeFocused();
  await expect(page.locator('.odpoved')).toHaveCount(fm.hlasy.length);
  for (const h of fm.hlasy) {
    const drzi = fm.moznosti.filter((m) => m.zastanci.includes(h.osoba));
    expect(drzi.length, h.osoba).toBeGreaterThan(0);
    for (const m of drzi) await expect(page.locator(`.odpoved:has(a[href="#hlas-${h.osoba}"]) .odpoved__drzi`)).toContainText(m.text);
  }
  // Každá možnost má zastánce na stránce.
  for (const m of fm.moznosti) await expect(page.locator('.odpoved__drzi', { hasText: m.text }).first()).toBeVisible();

  // Po obnovení stránky je volba zase vybraná a stránka otevřená.
  await page.reload();
  await hydratovano(page, 'PrvniNazor');
  await expect(page.locator(PO)).toBeVisible();
  await expect(skupina.getByRole('radio').nth(1)).toBeChecked();
  await expect(skupina.getByRole('radio').nth(1)).toBeDisabled();
  await expect(page.getByLabel('Proč? Vlastními slovy')).toHaveValue('U jedné písničky od táty.');

  // Deník: možnost i vlastní slova.
  await page.goto('/denik/');
  await expect(zapisyDeniku(page)).toContainText(`„${fm.moznosti[1].text}“ U jedné písničky od táty.`);
});

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`otázka 10 · ${sirka} px · ${rezim === 'light' ? 'světlý' : 'tmavý'}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(ADRESA);
      await hydratovano(page, 'PrvniNazor');
      await page.getByRole('radiogroup').getByRole('radio').first().check({ force: true });
      await page.getByRole('button', { name: 'Uložit a ukázat filozofy' }).click();
      await expect(page.locator(PO)).toBeVisible();
      const v = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(v.violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    });
  }
}
