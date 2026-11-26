// Film Augustinovy hrušky na rámu Film.svelte (film-0, K1 rám, K2 scéna) v dílně: 390 a 1440 px, světlý a tmavý režim, axe,
// jen klávesnicí (Projít film → zastavení → volba → další záběr → věta), deník a Začít znovu, stav po obnovení,
// cíle 44 px; žádné přehrání bez stisku, přehrávání, pauza, klávesy jen s fokusem ve filmu, zastavení při
// odrolování a skryté kartě, zastavení na volbě, omezený pohyb jako listování, citát nad titulkem na 390 px;
// všech osm záběrů s titulkem a obrazem, Zastavit hned po Pustit ukáže konec pohybu.
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STRANKA = '/dilna/bloky/';
const ID = 'augustin-hrusky';
const NAZEV = 'Augustinovy hrušky';
const SIRKY = [
  { sirka: 390, vyska: 844 },
  { sirka: 1440, vyska: 900 },
];
const REZIMY = ['light', 'dark'] as const;

async function priprav(page: Page): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const film = page.locator(`[id="${ID}"]`);
  await film.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('astro-island[component-url*="FilmHrusky"]')).not.toHaveAttribute('ssr', /.*/);
  return film;
}

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include(`[id="${ID}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} ${n.failureSummary?.split('\n')[1] ?? ''}`).join('\n  ')}`);
  expect(popis, popis.join('\n')).toEqual([]);
}

async function snimek(page: Page, film: Locator, nazev: string) {
  await page.addStyleTag({ content: 'header.hlavicka, nav.lista, .preskocit { visibility: hidden !important; }' });
  const r = await film.evaluate((e) => {
    const b = e.getBoundingClientRect();
    return { x: b.x + scrollX - 16, y: b.y + scrollY - 20, width: b.width + 32, height: b.height + 36 };
  });
  await page.screenshot({ path: `test-results/snimky/${nazev}.png`, fullPage: true, clip: r, animations: 'disabled' });
}

const denik = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{}'));
const zapisy = async (page: Page) => ((await denik(page)).zapisy ?? []) as { id: string; otazka: string; odpoved: string; druh?: string }[];
/** Běžící animace scény v plátně delší než 1 ms (bez přechodů tlačítek; přechody mají při omezeném pohybu 0,01 ms). */
const animace = (film: Locator) => film.locator('svg.film__platno').evaluate((e) => e.getAnimations({ subtree: true })
  .filter((a) => a instanceof CSSAnimation && Number(a.effect?.getTiming().duration) > 1 && a.playState === 'running').length);
const hlavni = (film: Locator) => film.locator('.film__hlavni');
const fokusVe = (film: Locator, sel: string) => film.evaluate((e, s) => !!document.activeElement?.matches(s) && e.contains(document.activeElement), sel);

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    const pr = `${sirka}-${rezim === 'light' ? 'svetly' : 'tmavy'}`;

    test(`film jen klávesnicí, deník a obnovení · ${pr}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const chyby: string[] = [];
      page.on('pageerror', (e) => chyby.push(e.message));
      await page.goto(STRANKA);
      const film = await priprav(page);

      // Po načtení: první záběr jako klidný obraz, nic se nehraje, otázka ani záběr 8 nejsou vidět.
      await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 1 z 8');
      await expect(hlavni(film)).toHaveText(/^Projít film/);
      await expect(film.getByRole('button', { name: 'Další záběr' })).toHaveCount(0);
      await expect(film.locator('svg.film__platno')).toHaveAttribute('aria-label', /^Noční ulice/);
      await expect(film.locator('.film__text--ted .film__titulek')).toContainText('Augustin vzpomíná');
      await expect(film.locator('.film__zastaveni')).toHaveCount(0);
      await expect(film.locator('.film__slovy li')).toHaveCount(7);
      await expect(film.locator('.film__slovy')).not.toContainText('biskup');
      expect(await animace(film)).toBe(0);
      await axe(page);

      // Projít film a šestkrát Další záběr: všech sedm záběrů před zastavením s titulkem a obrazem, pak otázka s fokusem.
      const videne: string[] = [];
      await hlavni(film).focus();
      for (let i = 0; i < 7; i++) {
        videne.push(`${await film.locator('svg.film__platno').getAttribute('aria-label')} | ${await film.locator('.film__text--ted .film__titulek').textContent()}`);
        await page.keyboard.press('Enter');
        if (i < 6) await expect(film.locator('.film__ukazatel')).toHaveText(`Záběr ${i + 2} z 8`);
      }
      expect(videne).toHaveLength(7);
      for (const [i, slovo] of ['Noční ulice', 'vinicí', 'mísa', 'třesou větvemi', 'náruče', 'ohrada', 'poslední hruška'].entries()) expect(videne[i]).toContain(slovo);
      expect(videne.every((v) => !/\| *$/.test(v))).toBe(true);
      await expect(film.locator('.film__zastaveni')).toBeVisible();
      await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 7 z 8');
      expect(await fokusVe(film, '.film__zastaveni')).toBe(true);
      await expect(film.locator('[aria-live]')).toContainText('Proč to udělali?');
      await expect(hlavni(film)).toBeDisabled();
      await expect(film.locator('.film__tecky li').nth(7)).toHaveClass(/zamcena/);

      // Volba jen klávesnicí: Tab do skupiny, mezerník, Tab na potvrzení.
      await page.keyboard.press('Tab');
      await page.keyboard.press('Space');
      await expect(film.getByRole('radio').first()).toBeChecked();
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe('Tohle si myslím');
      await page.keyboard.press('Enter');
      await expect(film.locator('.film__vazba')).toContainText('žaludek');
      expect(await fokusVe(film, '.film__vazba')).toBe(true);
      let z = await zapisy(page);
      expect(z.find((x) => x.id === ID)).toMatchObject({ otazka: `${NAZEV}: Proč to udělali?`, odpoved: 'Měli hlad.', druh: 'film' });
      await expect(film.locator('.film__slovy li')).toHaveCount(8);

      // Záběr 8 šipkou (fokus ve filmu): citát nad titulkem, hlášení po činu studenta, věta po filmu.
      await hlavni(film).focus();
      await page.keyboard.press('ArrowRight');
      await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 8 z 8');
      const citat = (await film.locator('.film__text--ted .film__citat').boundingBox())!;
      const titulek = (await film.locator('.film__text--ted .film__titulek').boundingBox())!;
      expect(citat.y + citat.height).toBeLessThanOrEqual(titulek.y + 1);
      await expect(film.locator('.film__text--ted .film__udaj')).toHaveText(/^Augustin, Vyznání II,/);
      await expect(film.locator('[aria-live]')).toContainText('Záběr 8 z 8');
      await expect(film.locator('[aria-live]')).toContainText('biskup');
      await expect(film.locator('svg.film__platno')).toHaveAttribute('aria-label', /olejové lampy/);
      await expect(hlavni(film)).toBeDisabled();
      // Fokus se nezahodil, i když se tlačítko s ním vypnulo.
      expect(await film.evaluate((e) => e.contains(document.activeElement))).toBe(true);

      const pole = film.getByLabel('Jeho věta');
      await pole.focus();
      await page.keyboard.type('Jdu domů, ráno trénuju.');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await expect(film.locator('.film__veta .blok__ulozeno')).toBeVisible();
      z = await zapisy(page);
      expect(z.find((x) => x.id === `${ID}-veta`)).toMatchObject({ odpoved: 'Jdu domů, ráno trénuju.', druh: 'film' });
      expect(z.find((x) => x.id === `${ID}-veta`)!.otazka).toMatch(/^Augustinovy hrušky: Kdyby v té partě/);

      // Celý film slovy: popis obrazu, citát s údajem a titulky.
      await film.locator('.film__slovy summary').focus();
      await page.keyboard.press('Enter');
      await expect(film.locator('.film__slovy')).toContainText('olejové lampy');
      await expect(film.locator('.film__slovy .film__udaj')).toHaveText(/Augustin, Vyznání II, 9, 17/);
      // Záběr 7 má otázku jako titulek: řádek zastavení ji neopakuje (film-0, R).
      await expect(film.locator('.film__slovy-zastaveni')).toHaveText('Tady se film zastaví a čeká na tvou odpověď.');

      await axe(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      // Cíle aspoň 44 px.
      const male = await film.evaluate((e) => [...e.querySelectorAll('button, summary, label.film__moznost, textarea')]
        .filter((x) => { const r = x.getBoundingClientRect(); return r.width > 1 && (r.height < 44 || r.width < 44); })
        .map((x) => x.textContent?.trim().slice(0, 30)));
      expect(male).toEqual([]);
      await snimek(page, film, `film-${pr}`);

      // Obnovení stránky: od záběru 1, volba, věta a odemčený záběr 8 zůstanou.
      await page.reload();
      const znovu = await priprav(page);
      await expect(znovu.locator('.film__ukazatel')).toHaveText('Záběr 1 z 8');
      await expect(znovu.locator('.film__vazba')).toContainText('žaludek');
      await expect(znovu.getByLabel('Jeho věta')).toHaveValue('Jdu domů, ráno trénuju.');
      await expect(znovu.locator('.film__slovy li')).toHaveCount(8);
      await expect(hlavni(znovu)).toHaveText('Další záběr');
      await expect(hlavni(znovu)).toBeEnabled();

      // Začít znovu smaže volbu, větu i zápisy.
      await znovu.getByRole('button', { name: 'Začít znovu' }).click();
      await expect(znovu.locator('.film__zastaveni')).toHaveCount(0);
      await expect(znovu.locator('.film__veta')).toHaveCount(0);
      await expect(znovu.locator('.film__slovy li')).toHaveCount(7);
      z = await zapisy(page);
      expect(z.filter((x) => x.id.startsWith(ID))).toEqual([]);
      expect((await denik(page)).bloky?.[ID]).toBeUndefined();
      expect(chyby).toEqual([]);
    });
  }
}

test('film nic nepřehraje bez stisku; přehrávání, pauza a klávesy jen s fokusem ve filmu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(STRANKA);
  const film = await priprav(page);
  await page.waitForTimeout(1200);
  await expect(hlavni(film)).toHaveText(/^Pustit film · asi minuta$/);
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await expect(film).not.toHaveClass(/film--pohyb/);
  expect(await animace(film)).toBe(0);

  // Klávesy mimo film nic nedělají.
  await page.locator('#h-film').evaluate((e) => { e.setAttribute('tabindex', '-1'); (e as HTMLElement).focus(); });
  await page.keyboard.press('k');
  await page.keyboard.press('ArrowRight');
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await expect(film.locator('.film__zastaveni')).toHaveCount(0);

  // Pustit: běží pohyb scény, K s fokusem ve filmu zastaví a znovu pustí.
  await hlavni(film).click();
  await expect(film).toHaveClass(/kresba--bezi/);
  await expect(hlavni(film)).toHaveText('Zastavit');
  await expect.poll(() => animace(film)).toBeGreaterThan(0);
  await page.keyboard.press('k');
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await expect(hlavni(film)).toHaveText('Pokračovat');
  expect(await animace(film)).toBe(0);
  await page.keyboard.press('K');
  await expect(film).toHaveClass(/kresba--bezi/);

  // Odrolování film zastaví.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await film.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await hlavni(film).click();
  await expect(film).toHaveClass(/kresba--bezi/);

  // Skrytá karta film zastaví.
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: false, configurable: true });
  });

  // Šestkrát Další záběr na záběr 7; Další záběr na záběru se zastavením přeskočí na otázku; Pokračovat čeká na volbu.
  for (let i = 0; i < 6; i++) await film.getByRole('button', { name: 'Další záběr' }).click();
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 7 z 8');
  await film.getByRole('button', { name: 'Další záběr' }).click();
  await expect(film.locator('.film__zastaveni')).toBeVisible();
  await expect(hlavni(film)).toHaveText('Pokračovat');
  await expect(hlavni(film)).toBeDisabled();
  await page.keyboard.press('k');
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await film.locator('.film__moznost').nth(3).click();
  await film.getByRole('button', { name: 'Tohle si myslím' }).click();
  await expect(film.locator('.film__vazba')).toContainText('zákaz sám');
  await hlavni(film).click();
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 8 z 8');
  await expect(film).toHaveClass(/kresba--bezi/);
  await expect(film.locator('.film__veta')).toBeVisible();
});

test('přehrávání dojede na zastavení samo a čeká na volbu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(STRANKA);
  const film = await priprav(page);
  for (let i = 0; i < 6; i++) await film.getByRole('button', { name: 'Další záběr' }).click();
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 7 z 8');
  await hlavni(film).click();
  await expect(film).toHaveClass(/kresba--bezi/);
  // Záběr 7 trvá 6 s; titulek se při přehrávání nehlásí, na konci film čeká na volbu.
  await expect(film.locator('.film__zastaveni')).toBeVisible({ timeout: 10_000 });
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 7 z 8');
  await expect(hlavni(film)).toBeDisabled();
  expect(await fokusVe(film, '.film__zastaveni')).toBe(true);
  expect(await animace(film)).toBe(0);
});

test('Zastavit hned po Pustit ukáže konec pohybu, ne prázdnou ulici', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(STRANKA);
  const film = await priprav(page);
  const platno = (await film.locator('svg.film__platno').boundingBox())!;
  const kluci = async () => (await film.locator('.kluci1').boundingBox())!;
  const klidne = await kluci();
  await hlavni(film).click();
  await expect(film).toHaveClass(/kresba--bezi/);
  await hlavni(film).click();
  await expect(hlavni(film)).toHaveText('Pokračovat');
  await page.waitForTimeout(100);
  // Kluci stojí, kde končí jejich pohyb (pravá polovina plátna), stejně jako v klidném obraze.
  const zastavene = await kluci();
  expect(Math.abs(zastavene.x - klidne.x)).toBeLessThan(2);
  expect(zastavene.x - platno.x).toBeGreaterThan(platno.width * 0.5);
  expect(await animace(film)).toBe(0);
});

test('omezený pohyb: listování bez přehrávání, záběr ukazuje konec pohybu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(STRANKA);
  const film = await priprav(page);
  await expect(film.getByRole('button', { name: /^Pustit/ })).toHaveCount(0);
  const p = (await film.locator('svg.film__platno').boundingBox())!;
  const dole = async (sel: string) => { const h = (await film.locator(sel).first().boundingBox())!; return (h.y - p.y) / p.height; };
  // Záběr 1: kluci došli doprava.
  const k = (await film.locator('.kluci1').boundingBox())!;
  expect(k.x - p.x).toBeGreaterThan(p.width * 0.5);
  // Záběr 4: hrušky leží v trávě, ne na stromě.
  for (let i = 0; i < 3; i++) await hlavni(film).click();
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 4 z 8');
  expect(await dole('.pad')).toBeGreaterThan(0.85);
  // Záběr 7: poslední hruška leží v trávě; pod otázkou je jediná věc v barvě období.
  for (let i = 0; i < 3; i++) await hlavni(film).click();
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 7 z 8');
  expect(await dole('.posledni')).toBeGreaterThan(0.78);
  await expect(film.locator('svg.film__platno .k-pp')).toHaveCount(1);
  await expect(film).not.toHaveClass(/kresba--bezi/);
  await expect(film).not.toHaveClass(/film--pohyb/);
  expect(await animace(film)).toBe(0);
});

test('390 px: citát o dvou řádcích nad titulkem o dvou řádcích a ovládání se vejdou pod plátno', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript((id) => localStorage.setItem('atlas-denik', JSON.stringify({
    verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: { [id]: { volba: 0, veta: '', konec: false } }, aktivita: [],
  })), ID);
  await page.goto(STRANKA);
  const film = await priprav(page);
  for (let i = 0; i < 7; i++) await hlavni(film).click();
  await expect(film.locator('.film__ukazatel')).toHaveText('Záběr 8 z 8');
  const radky = (sel: string) => film.locator(sel).evaluate((e) => {
    const r = document.createRange();
    r.selectNodeContents(e);
    return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size;
  });
  expect(await radky('.film__text--ted .film__citat p')).toBeLessThanOrEqual(2);
  expect(await radky('.film__text--ted .film__titulek')).toBeLessThanOrEqual(2);
  // Nic v textech ani ovládání nepřetéká do stran.
  const pretok = await film.evaluate((e) => [...e.querySelectorAll('.film__texty, .film__text, .film__ovladani, .blok__akce, .film__tiche')]
    .filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.className));
  expect(pretok).toEqual([]);
  // Plátno nahoře pod hlavičkou: titulek i celé ovládání nad spodní lištou.
  const pevne = await page.evaluate(() => {
    const vyska = (s: string) => { const e = document.querySelector(s); if (!e) return 0; const c = getComputedStyle(e); return c.position === 'fixed' || c.position === 'sticky' ? e.getBoundingClientRect().height : 0; };
    return { hore: vyska('header.hlavicka'), dole: vyska('nav.lista') };
  });
  const platno = (await film.locator('svg.film__platno').boundingBox())!;
  const ovladani = (await film.locator('.film__ovladani').boundingBox())!;
  expect(ovladani.y + ovladani.height - platno.y).toBeLessThanOrEqual(844 - pevne.hore - pevne.dole);
});
