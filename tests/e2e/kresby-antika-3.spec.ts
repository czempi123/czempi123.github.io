// Kresby třetí třetiny dluhu antiky v dílně (/dilna/bloky/): Socha (Plótínos) a Astroláb (Hypatia). Obě šířky ve světlém
// i tmavém režimu s axe a snímky, klávesnice, tažení, pohyb a stránka bez JavaScriptu.
import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PRVKY = { socha: 'Socha', astrolab: 'Astrolab' } as const;
type Id = keyof typeof PRVKY;
const LISTY = 'header.hlavicka, nav.lista, .obsah-lista, .preskocit { visibility: hidden !important; }';

async function priprav(page: Page, id: Id): Promise<Locator> {
  await page.goto('/dilna/bloky/');
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: LISTY });
  const k = page.locator(`[id="${id}"]`);
  await k.scrollIntoViewIfNeeded();
  await expect(page.locator(`astro-island[component-url*="${PRVKY[id]}"]`)).not.toHaveAttribute('ssr', /.*/);
  return k;
}
async function bezNalezu(page: Page, id: Id) {
  const axe = await new AxeBuilder({ page }).include(`[id="${id}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  for (const b of await page.locator(`[id="${id}"]`).getByRole('button').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
}
const tl = (k: Locator, name: string) => k.getByRole('button', { name, exact: true });
const popis = (k: Locator) => k.locator('.kresba__popis');
const kus = (k: Locator, id: string) => k.locator(`[data-kus="${id}"]`);
const doStredu = (k: Locator) => k.evaluate((e) => e.querySelector('svg')!.scrollIntoView({ block: 'center', behavior: 'instant' }));

for (const [sirka, vyska] of [[390, 844], [1440, 900]]) {
  for (const rezim of ['light', 'dark'] as const) {
    test.describe(`${sirka} ${rezim}`, () => {
      test.use({ viewport: { width: sirka, height: vyska }, colorScheme: rezim, contextOptions: { reducedMotion: 'reduce' } });
      const snimek = (k: Locator, n: string) => k.screenshot({ path: `test-results/snimky/${n}-${sirka}-${rezim}.png` });

      test('socha: nános odpadne, smutek dláto zastaví, konec je bez tváře', async ({ page }) => {
        const k = await priprav(page, 'socha');
        await bezNalezu(page, 'socha');
        await expect(popis(k)).not.toContainText('zlat');
        await snimek(k, 'socha-1-zacatek');
        await tl(k, 'Odseknout').click();
        await expect(kus(k, 'zavist')).toHaveAttribute('data-stav', 'odseknuto');
        await expect(popis(k)).toContainText('pod ní svítí zlato');
        await snimek(k, 'socha-2-zavist');
        await tl(k, 'Další cedulka').click();
        await tl(k, 'Odseknout').click();
        await expect(kus(k, 'ticho')).toHaveAttribute('data-stav', 'narazilo');
        await expect(popis(k)).toContainText('Tohle není nános.');
        await expect(tl(k, 'Přece jen odseknout')).toHaveCount(0);
        await snimek(k, 'socha-3-ticho');
        await tl(k, 'Další cedulka').click();
        await tl(k, 'Nechat být').click();
        await expect(popis(k)).toContainText('Výmluva zůstává na soše.');
        await bezNalezu(page, 'socha');
        await tl(k, 'Přece jen odseknout').click();
        await expect(kus(k, 'bracha')).toHaveAttribute('data-stav', 'odseknuto');
        await tl(k, 'Další cedulka').click();
        await tl(k, 'Nechat být').click();
        await tl(k, 'Další cedulka').click();
        await tl(k, 'Odseknout').click();
        await expect(popis(k)).toContainText('řekni o něm někomu, komu věříš');
        await snimek(k, 'socha-4-smutek');
        await tl(k, 'Další cedulka').click();
        await tl(k, 'Nechat být').click();
        await tl(k, 'Podívat se na sochu').click();
        await expect(popis(k)).toContainText('Na zemi leží závist a výmluva.');
        await expect(k).toContainText('zlato, na kterém je hlína');
        await expect(k).not.toContainText('Plótínos odpovídá');
        await tl(k, 'Lidé, kteří mě znají').click();
        await expect(k).toContainText('Plótínos odpovídá ctností');
        await bezNalezu(page, 'socha');
        await snimek(k, 'socha-5-konec');
        await tl(k, 'Od začátku').click();
        await expect(k.locator('[data-stav="visi"]')).toHaveCount(6);
        await expect(tl(k, 'Odseknout')).toBeFocused();
      });

      test('astroláb: viset, zaměřit, zapsat, počkat a poznat, že stoupá', async ({ page }) => {
        const k = await priprav(page, 'astrolab');
        await bezNalezu(page, 'astrolab');
        await expect(k.getByRole('slider')).toHaveCount(0);
        await snimek(k, 'astrolab-1-zacatek');
        await tl(k, 'Nechat ho volně viset').click();
        await expect(k.locator('.kotouc')).toHaveAttribute('data-naklon', '0');
        const p = k.getByRole('slider', { name: 'Natoč pravítko' });
        await expect(p).toBeFocused();
        await expect(p).toHaveAttribute('aria-valuetext', '12 stupňů, hvězda je výš');
        await expect(tl(k, 'Zapsat výšku')).toBeDisabled();
        await p.fill('34');
        await snimek(k, 'astrolab-2-vedle');
        await p.fill('38');
        await expect(popis(k)).toContainText('svítí oběma dírkami');
        await bezNalezu(page, 'astrolab');
        await snimek(k, 'astrolab-3-zamereno');
        await tl(k, 'Zapsat výšku').click();
        await expect(popis(k)).toContainText('Máš zapsáno 38 stupňů');
        await tl(k, 'Počkat půl hodiny a zaměřit znovu').click();
        await expect(tl(k, 'Zapsat výšku')).toBeDisabled();
        await snimek(k, 'astrolab-4-podruhe');
        await p.fill('44');
        await tl(k, 'Zapsat výšku').click();
        await expect(k.locator('.mereni > div')).toHaveCount(2);
        await tl(k, 'Klesá').click();
        await expect(k).toContainText('blíž k nule, nebo dál od ní?');
        await expect(k).not.toContainText('po Hypatii');
        await tl(k, 'Stoupá').click();
        await expect(k).toContainText('asi sto let po Hypatii');
        await bezNalezu(page, 'astrolab');
        await snimek(k, 'astrolab-5-konec');
        await tl(k, 'Od začátku').click();
        await expect(tl(k, 'Nechat ho volně viset')).toBeFocused();
      });
    });
  }
}

test.describe('klávesnice', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('socha projde celá Enterem a tabulátorem', async ({ page }) => {
    const k = await priprav(page, 'socha');
    await tl(k, 'Odseknout').focus();
    for (let i = 0; i < 6; i++) {
      if (i % 2) await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await expect(tl(k, i < 5 ? 'Další cedulka' : 'Podívat se na sochu')).toBeFocused();
      await page.keyboard.press('Enter');
    }
    await expect(tl(k, 'Jedině já')).toBeFocused();
  });

  test('astroláb: šipka otočí pravítko o stupeň', async ({ page }) => {
    const k = await priprav(page, 'astrolab');
    await tl(k, 'Nechat ho volně viset').focus();
    await page.keyboard.press('Enter');
    const p = k.getByRole('slider');
    await expect(p).toBeFocused();
    for (let i = 0; i < 26; i++) await page.keyboard.press('ArrowRight');
    await expect(p).toHaveValue('38');
    await expect(p).toHaveAttribute('aria-valuetext', '38 stupňů, Arktúros je v obou dírkách');
    await page.keyboard.press('ArrowLeft');
    await expect(k.locator('.pravitko')).toHaveAttribute('data-uhel', '37');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(tl(k, 'Počkat půl hodiny a zaměřit znovu')).toBeFocused();
  });
});

test.describe('tažení a pohyb', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('socha: dláto se dá přitáhnout ke kusu, puštěné dřív se vrátí', async ({ page }) => {
    const k = await priprav(page, 'socha');
    await doStredu(k);
    const d = (await k.locator('.dlato__drevo').boundingBox())!;
    const z = (await kus(k, 'zavist').boundingBox())!;
    const m = (await k.locator('svg').boundingBox())!.width / 400;
    const [x, y] = [d.x + d.width / 2, d.y + d.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 30, y - 10, { steps: 4 });
    await page.mouse.up();
    await expect.poll(() => k.locator('.dlato').getAttribute('transform')).toContain('translate(318 208)');
    await expect(kus(k, 'zavist')).toHaveAttribute('data-stav', 'visi');
    await page.mouse.move(x, y);
    await page.mouse.down();
    // Hrot je od rukojeti doleva nahoru: posun o tolik, kolik chybí hrotu ke kusu.
    const svg = (await k.locator('svg').boundingBox())!;
    await page.mouse.move(x + (z.x + z.width / 2 - (svg.x + 318 * m)), y + (z.y + z.height / 2 - (svg.y + 208 * m)), { steps: 12 });
    await page.mouse.up();
    await expect(kus(k, 'zavist')).toHaveAttribute('data-stav', 'odseknuto');
    await expect(tl(k, 'Další cedulka')).toBeVisible();
    await expect.poll(() => k.locator('.dlato').getAttribute('transform')).toContain('translate(318 208)');
    // Další kus jde odseknout i klepnutím přímo na sochu.
    await tl(k, 'Další cedulka').click();
    await doStredu(k);
    await kus(k, 'ticho').locator('.kus__svetlo').click();
    await expect(kus(k, 'ticho')).toHaveAttribute('data-stav', 'narazilo');
  });

  test('astroláb: kotouč se dohoupe a pravítko jde natočit tažením', async ({ page }) => {
    const k = await priprav(page, 'astrolab');
    await tl(k, 'Nechat ho volně viset').click();
    await expect(k.locator('.kotouc')).toHaveAttribute('data-naklon', '0');
    await doStredu(k);
    const svg = (await k.locator('svg').boundingBox())!;
    const m = svg.width / 400;
    const bod = (u: number, d: number) => [svg.x + (148 + d * Math.cos((u * Math.PI) / 180)) * m, svg.y + (180 - d * Math.sin((u * Math.PI) / 180)) * m] as const;
    await page.mouse.move(...bod(12, 75));
    await page.mouse.down();
    for (let u = 14; u <= 38; u += 4) await page.mouse.move(...bod(u, 75));
    await page.mouse.up();
    await expect(k.locator('.pravitko')).toHaveAttribute('data-uhel', '38');
    await tl(k, 'Zapsat výšku').click();
    await tl(k, 'Počkat půl hodiny a zaměřit znovu').click();
    await expect.poll(() => k.locator('[data-hvezda]').getAttribute('data-hvezda')).toBe('44');
    await expect(k.locator('.pravitko')).toHaveAttribute('data-uhel', '38');
  });
});

test.describe('bez JavaScriptu', () => {
  test.use({ javaScriptEnabled: false });
  test('místo ovládání stojí totéž slovy', async ({ page }) => {
    await page.goto('/dilna/bloky/');
    for (const id of ['socha', 'astrolab']) {
      await expect(page.locator(`[id="${id}"] svg`)).toBeVisible();
      await expect(page.locator(`[id="${id}"] .kresba__ovladani`)).toBeHidden();
    }
    // getByText obsah <noscript> přeskakuje, proto přes odstavce.
    const nahrada = page.locator('noscript p');
    await expect(nahrada.first()).toBeVisible();
    const text = (await nahrada.allTextContents()).join(' ');
    expect(text).toContain('by se dláto zastavilo');
    expect(text).toContain('Stupňů přibylo, takže stoupá.');
  });
});
