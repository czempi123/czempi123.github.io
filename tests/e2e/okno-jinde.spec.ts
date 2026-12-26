// Okno Mezitím jinde a kresba Rozeber vůz (jinde-asie, K1) v dílně: obě šířky ve světlém i tmavém režimu s axe a snímky,
// popisky mapky, karty ve dvou velikostech, průchod kresbou klepnutím i klávesnicí a omezený pohyb. Stránky období:
// dokud období nemá soubor v src/content/okna, platí dál dvě věty z pole `jinde`.
import { existsSync } from 'node:fs';
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const DILNA = '/dilna/okno-jinde/';
const SIRKY = [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }];
const REZIMY = ['light', 'dark'] as const;
const jmeno = (rezim: string) => (rezim === 'light' ? 'svetly' : 'tmavy');

async function kresba(page: Page, id = 'rozeber-vuz-okno'): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const k = page.locator(`[id="${id}"]`);
  await k.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[component-url*="RozeberVuz"]').filter({ has: k })).not.toHaveAttribute('ssr', /.*/);
  return k;
}
async function bezNalezu(page: Page, vyber: string) {
  const axe = await new AxeBuilder({ page }).include(vyber).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
}
const odeber = (k: Locator, co: string) => k.getByRole('button', { name: co, exact: true });
const popis = (k: Locator) => k.locator('.kresba__popis');

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    test(`okna ${sirka} ${rezim}: mapka s místy scény, popisky se nekryjí`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      await page.evaluate(() => document.fonts.ready);
      for (const [kotva, mista, spojnic] of [['okno-1', ['Athény', 'Sárnáth', 'Lu'], 0], ['okno-2', ['Athény', 'Ságala', 'Pátaliputra'], 1], ['okno-3', ['Řím', 'Kaladi', 'Bódhgaja', 'Luo-jang'], 1]] as const) {
        const okno = page.locator(`#${kotva}`);
        await okno.scrollIntoViewIfNeeded();
        // Mapka je v kódu dvakrát, vidět je jedna.
        const mapa = okno.locator('.minimapa--okno svg:visible');
        await expect(mapa).toHaveCount(1);
        await expect(mapa.locator('.bod')).toHaveCount(mista.length);
        await expect(mapa.locator('.trasa')).toHaveCount(spojnic);
        for (const m of mista) {
          await expect(mapa.locator('.nazev', { hasText: m }).first()).toBeVisible();
          await expect(okno.locator('.okno__mista')).toContainText(m);
        }
        const nalezy = await mapa.evaluate((svg) => {
          const ramec = svg.getBoundingClientRect();
          const texty = [...svg.querySelectorAll<SVGTextElement>('.popisek .nazev, .krajina')].map((t) => ({ t: t.textContent!.trim(), r: t.getBoundingClientRect() }));
          const out: string[] = [];
          for (const [i, a] of texty.entries()) {
            if (a.r.left < ramec.left || a.r.right > ramec.right || a.r.top < ramec.top || a.r.bottom > ramec.bottom) out.push(`${a.t}: mimo mapku`);
            for (const b of texty.slice(i + 1)) if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 2 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 4) out.push(`${a.t} × ${b.t}`);
          }
          // Razítko místa stojí u svého popisku, ne někde jinde na mapce.
          for (const b of svg.querySelectorAll('.bod')) {
            const r = b.getBoundingClientRect();
            const [x, y] = b.getAttribute('transform')!.match(/-?[\d.]+/g)!.map(Number);
            const m = ramec.width / (svg as SVGSVGElement).viewBox.baseVal.width;
            if (Math.hypot(r.left + r.width / 2 - ramec.left - x * m, r.top + r.height / 2 - ramec.top - y * m) > 4) out.push(`bod ${x} ${y} je jinde`);
          }
          return out;
        });
        expect(nalezy, kotva).toEqual([]);
        await okno.screenshot({ path: `test-results/snimky/${kotva}-${sirka}-${jmeno(rezim)}.png` });
      }
      await bezNalezu(page, '.dilna');
    });

    test(`rozeber vůz ${sirka} ${rezim}: kus, odpověď, další kus až do konce`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      await page.goto(DILNA);
      const k = await kresba(page);
      await expect(k.getByRole('button', { name: /pohyb/ })).toHaveCount(0);
      for (const h of await k.locator('.rozeber button').evaluateAll((b) => b.map((x) => x.getBoundingClientRect().height))) expect(h).toBeGreaterThanOrEqual(44);
      await odeber(k, 'Kola').click();
      await expect(k.locator('g.kus.venku')).toHaveCount(2);
      await expect(popis(k)).toContainText('Je to pořád vůz?');
      // Dokud student neodpoví, další kus odebrat nejde.
      await expect(odeber(k, 'Oj')).toHaveCount(0);
      await bezNalezu(page, '#rozeber-vuz-okno');
      await k.screenshot({ path: `test-results/snimky/rozeber-kola-${sirka}-${jmeno(rezim)}.png` });
      await k.getByRole('button', { name: 'Ano, pořád' }).click();
      await expect(popis(k)).toHaveText(/^Takže\spořád\svůz,\si\sbez\skol\./);
      for (const co of ['Oj', 'Korbu', 'Nápravu']) {
        await expect(k.locator('.rozhovor')).toHaveCount(0);
        await odeber(k, co).click();
        await k.getByRole('button', { name: 'Ne, už ne' }).click();
      }
      await expect(popis(k)).toContainText('„vůz“ je jméno');
      await expect(k.locator('.rozhovor')).toContainText('Milindovy otázky II, 1, 1');
      await expect(k.locator('[data-cast="jmeno"]')).toBeVisible();
      await bezNalezu(page, '#rozeber-vuz-okno');
      await k.screenshot({ path: `test-results/snimky/rozeber-konec-${sirka}-${jmeno(rezim)}.png` });

      await k.getByRole('button', { name: 'Zkusit totéž se sebou' }).click();
      await expect(k.getByRole('radio', { name: 'Ty' })).toBeChecked();
      await k.screenshot({ path: `test-results/snimky/rozeber-ty-${sirka}-${jmeno(rezim)}.png` });
      for (const co of ['Jméno', 'Vzpomínky', 'Povahu', 'Tělo']) {
        await odeber(k, co).click();
        await k.getByRole('button', { name: 'Ano, pořád' }).click();
      }
      await expect(popis(k)).toContainText('Šankara by nesouhlasil');
      await k.screenshot({ path: `test-results/snimky/rozeber-ty-konec-${sirka}-${jmeno(rezim)}.png` });
      await k.getByRole('button', { name: 'Od začátku' }).click();
      await expect(k.locator('g.kus.venku')).toHaveCount(0);
      // Každý pohled má vlastní stav.
      await k.getByRole('radio', { name: 'Vůz' }).check({ force: true });
      await expect(k.locator('.rozhovor')).toBeVisible();
    });
  }
}

test('rozeber vůz: na kus jde klepnout i v kresbě, dokud nečeká na odpověď', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const k = await kresba(page);
  await k.locator('g.kus[data-kus="korba"] path.k-pp').click();
  await expect(popis(k)).toHaveText(/^Korba\sleží\sna\szemi/);
  await k.locator('g.kus[data-kus="oj"]').dispatchEvent('click');
  await expect(k.locator('g.kus.venku')).toHaveCount(1);
});

test('rozeber vůz jen klávesnicí: fokus přechází mezi kusy a odpověďmi', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DILNA);
  const k = await kresba(page);
  await odeber(k, 'Kola').focus();
  await page.keyboard.press('Enter');
  await expect(k.getByRole('button', { name: 'Ano, pořád' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(odeber(k, 'Nápravu')).toBeFocused();
  await expect(popis(k)).toContainText('Samotná kola ale vůz nejsou');
  for (let i = 0; i < 3; i++) { await page.keyboard.press('Enter'); await page.keyboard.press('Enter'); }
  await expect(k.getByRole('button', { name: 'Zkusit totéž se sebou' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(k.getByRole('radio', { name: 'Ty' })).toBeChecked();
  await expect(odeber(k, 'Jméno')).toBeFocused();
});

test('rozeber vůz: při omezeném pohybu je kus dole hned, jinak dojede přechodem', async ({ page }) => {
  await page.goto(DILNA);
  const k = await kresba(page);
  const delka = () => k.locator('g.kus').first().evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await delka()).toBeLessThan(0.05);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  expect(await delka()).toBeGreaterThan(0.1);
});

test('lidé okna: s příznakem velká karta, bez něj menší pod nadpisem Další lidé', async ({ page }) => {
  await page.goto(DILNA);
  const okno = page.locator('#okno-1');
  await expect(okno.locator('.velka')).toContainText('Konfucius');
  await expect(okno.locator('.lide-okna__nadpis')).toHaveText('Další lidé');
  await expect(okno.locator('.mala')).toContainText('Pyrrhón');
  // Bez hlavních lidí nadpis chybí.
  await expect(page.locator('#okno-2 .lide-okna__nadpis')).toHaveCount(0);
  await expect(page.locator('#okno-2 .mala')).toHaveCount(1);
});

test('stránky období: dokud okno nemá text, zůstávají dvě věty z pole jinde', async ({ page }) => {
  for (const [slug, vet] of [['pocatky-a-klasicke-recko', 1], ['helenismus-a-rim', 0], ['stredovek', 1]] as const) {
    if (existsSync(`src/content/okna/${slug}.mdx`)) continue;
    await page.goto(`/obdobi/${slug}/`);
    await expect(page.locator('#mezitim-jinde')).toHaveCount(0);
    await expect(page.locator('.jinde')).toHaveCount(vet);
  }
});
