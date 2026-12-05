// Blok Video Augustinovy hrušky (film-0, K3) v dílně: soukromí (bez klepnutí žádný požadavek na YouTube ani Google,
// i po obnovení s uloženým odhadem), adresa a atributy přehrávače, fokus, prostor na zamyšlení po klepnutí i po
// Video slovy, část 2 a její přepis až po tipu i po vlastních slovech, zpětná vazba tipu až po otevření části 2,
// úprava odhadu, Začít znovu, obnovení, deník, axe, cíle 44 px, 390 a 1440 px, oba režimy, Klidný režim, tisk.
// Síť YouTube je v testu zablokovaná (page.route): přehrávač dostane prázdnou stránku. Jedna část bez prostoru
// na zamyšlení (filmy osobností) má test schématu v tests/data/video.test.ts.
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { denikPodleData, zapisyDeniku } from './denik';

const STRANKA = '/dilna/bloky/';
const ID = 'augustin-hrusky';
const CIZI = /(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|google\.com|doubleclick\.net)$/;
const SIRKY = [
  { sirka: 390, vyska: 844 },
  { sirka: 1440, vyska: 900 },
];
const REZIMY = ['light', 'dark'] as const;

/** Zablokuje síť YouTube a Google a vrátí seznam hostitelů, na které stránka poslala požadavek. */
async function hlidejSit(page: Page): Promise<string[]> {
  const hoste: string[] = [];
  page.on('request', (r) => {
    const h = new URL(r.url()).hostname;
    if (CIZI.test(h)) hoste.push(h);
  });
  await page.route((u) => CIZI.test(u.hostname), (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>Přehrávač</title>' }));
  return hoste;
}

async function priprav(page: Page): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const blok = page.locator(`[id="${ID}"]`);
  await blok.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('astro-island[component-url*="/Video."]')).not.toHaveAttribute('ssr', /.*/);
  return blok;
}

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include(`[id="${ID}"]`).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} ${n.failureSummary?.split('\n')[1] ?? ''}`).join('\n  ')}`);
  expect(popis, popis.join('\n')).toEqual([]);
}

/** Viditelná tlačítka a souhrny menší než 44 px (skrytý text pro čtečky ne). */
const male = (blok: Locator) => blok.locator('button, summary, textarea').evaluateAll((el) => el
  .filter((x) => { const r = x.getBoundingClientRect(); return r.width > 1 && (r.height < 44 || r.width < 44); })
  .map((x) => x.textContent?.trim()));

const denik = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{}'));
const zapis = async (page: Page) => ((await denik(page)).zapisy ?? []).find((z: { id: string }) => z.id === ID) as { otazka: string; odpoved: string; druh?: string } | undefined;
const cast = (blok: Locator, n: 1 | 2) => blok.locator(`[data-cast="cast-${n}"]`);
const prostor = (blok: Locator) => blok.locator('[data-cast="prostor"]');
const odhad = (blok: Locator) => blok.locator('[data-cast="odhad"]');
const tip = (blok: Locator, text: string) => blok.getByRole('button', { name: text, exact: true });
const fokusJe = (page: Page, sel: string) => page.evaluate((s) => !!document.activeElement?.matches(s), sel);
/** Adresa přehrávače s enablejsapi=1 a origin stránky (Uzavření film-0, nález 1a revize R2). */
const adresa = async (page: Page, id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&autoplay=1&enablejsapi=1&origin=${encodeURIComponent(await page.evaluate(() => location.origin))}`;

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    const pr = `${sirka}-${rezim === 'light' ? 'svetly' : 'tmavy'}`;

    test(`průchod s tipem, přehrávač, deník, úprava, obnovení a Začít znovu · ${pr}`, async ({ page }) => {
      await page.setViewportSize({ width: sirka, height: vyska });
      await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
      const chyby: string[] = [];
      page.on('pageerror', (e) => chyby.push(e.message));
      const hoste = await hlidejSit(page);
      await page.goto(STRANKA);
      const blok = await priprav(page);

      // Před klepnutím: vlastní náhled, hlavní tlačítko, bez návodu pod videem (autor, 3. 12. 2026); žádný přehrávač, prostor ani část 2.
      await expect(cast(blok, 1).locator('img.video__nahled')).toHaveAttribute('src', '/video/augustin-hrusky-1.jpg');
      await expect(cast(blok, 1).locator('.video__spustit')).toHaveText('Pustit video · asi minuta');
      await expect(cast(blok, 1).locator('.video__radek')).toHaveCount(0);
      await expect(blok.locator('iframe')).toHaveCount(0);
      await expect(prostor(blok)).toHaveCount(0);
      await expect(cast(blok, 2)).toHaveCount(0);
      await expect(blok).not.toContainText('nestoudní');
      expect(await male(blok)).toEqual([]);
      await axe(page);

      // Klávesnicí: Enter na tlačítku vloží přehrávač s fokusem; teprve teď jde požadavek na youtube-nocookie.com.
      expect(hoste).toEqual([]);
      await cast(blok, 1).locator('.video__spustit').focus();
      await page.keyboard.press('Enter');
      const iframe = cast(blok, 1).locator('iframe.video__prehravac');
      await expect(iframe).toHaveAttribute('src', await adresa(page, 'pf2Y8Qu4nx8'));
      await expect(iframe).toHaveAttribute('title', 'Augustinovy hrušky, část 1');
      await expect(iframe).toHaveAttribute('allow', /(^|; )fullscreen(;|$)/);
      await expect(iframe).toHaveAttribute('allow', /(^|; )autoplay(;|$)/);
      await expect(iframe).toHaveAttribute('allowfullscreen', '');
      expect(await fokusJe(page, 'iframe.video__prehravac')).toBe(true);
      await expect.poll(() => hoste.includes('www.youtube-nocookie.com')).toBe(true);
      expect(hoste.filter((h) => !h.endsWith('youtube-nocookie.com'))).toEqual([]);

      // Prostor na zamyšlení: otázka, čtyři tipy jako přepínače, pole; část 2 zatím není.
      await expect(prostor(blok).locator('.video__otazka')).toHaveText('Proč to udělali?');
      await expect(prostor(blok).locator('.video__tip')).toHaveCount(4);
      await expect(prostor(blok).locator('.video__tip[aria-pressed="true"]')).toHaveCount(0);
      const ulozit = prostor(blok).getByRole('button', { name: 'Uložit odhad' });
      await expect(ulozit).toBeDisabled();
      await tip(blok, 'Kvůli partě.').click();
      await expect(tip(blok, 'Kvůli partě.')).toHaveAttribute('aria-pressed', 'true');
      await tip(blok, 'Měli hlad.').click();
      await expect(tip(blok, 'Kvůli partě.')).toHaveAttribute('aria-pressed', 'false');
      await tip(blok, 'Měli hlad.').click();
      await expect(prostor(blok).locator('.video__tip[aria-pressed="true"]')).toHaveCount(0);
      await expect(ulozit).toBeDisabled();
      await tip(blok, 'Kvůli partě.').focus();
      await page.keyboard.press('Space');
      await expect(tip(blok, 'Kvůli partě.')).toHaveAttribute('aria-pressed', 'true');
      await expect(cast(blok, 2)).toHaveCount(0);
      expect(await male(blok)).toEqual([]);
      await axe(page);

      // Uložit: zápis do deníku, část 2 s fokusem na tlačítku, Tvůj odhad bez zpětné vazby a bez citátu.
      await ulozit.click();
      await expect(cast(blok, 2)).toHaveCount(1);
      await expect(prostor(blok)).toHaveCount(0);
      expect(await fokusJe(page, '[data-cast="cast-2"] .video__spustit')).toBe(true);
      await expect(cast(blok, 2).locator('.video__spustit')).toHaveText('Pustit pokračování · 17 sekund');
      await expect(cast(blok, 2).locator('img.video__nahled')).toHaveAttribute('src', '/video/augustin-hrusky-2.jpg');
      await expect(odhad(blok)).toContainText('Tvůj odhad');
      await expect(odhad(blok).locator('.video__muj')).toHaveText('Kvůli partě.');
      await expect(odhad(blok).locator('[data-cast="zpetna"]')).toHaveCount(0);
      await expect(odhad(blok).locator('[data-cast="citat"]')).toHaveCount(0);
      expect(await zapis(page)).toEqual(expect.objectContaining({ otazka: 'Augustinovy hrušky: Proč to udělali?', odpoved: 'Kvůli partě.', druh: 'video' }));
      expect((await denik(page)).bloky[ID]).toEqual({ tip: 2, odhad: '', videl2: false });

      // Část 2: přehrávač, pod ním citát a zpětná vazba tipu.
      await page.keyboard.press('Enter');
      const iframe2 = cast(blok, 2).locator('iframe.video__prehravac');
      await expect(iframe2).toHaveAttribute('src', await adresa(page, 'QkHUZwcoXDY'));
      await expect(iframe2).toHaveAttribute('title', 'Augustinovy hrušky, část 2');
      expect(await fokusJe(page, '[data-cast="cast-2"] iframe')).toBe(true);
      await expect(odhad(blok).locator('[data-cast="citat"]')).toContainText('stydíme se nebýt nestoudní');
      await expect(odhad(blok).locator('[data-cast="citat"]')).toContainText('Augustin, Vyznání II, 9, 17');
      await expect(odhad(blok).locator('[data-cast="zpetna"]')).toContainText('S partou člověk udělá, co by sám neudělal');
      expect((await denik(page)).bloky[ID]).toEqual({ tip: 2, odhad: '', videl2: true });
      await axe(page);

      // Úprava: tip zůstane, přibudou vlastní slova; zápis je jeden a nese obojí.
      await odhad(blok).getByRole('button', { name: 'Upravit odhad' }).click();
      expect(await fokusJe(page, '.video__formular')).toBe(true);
      await expect(tip(blok, 'Kvůli partě.')).toHaveAttribute('aria-pressed', 'true');
      await odhad(blok).getByLabel('Nebo vlastními slovy').fill('Nechtěl zůstat stranou.');
      await odhad(blok).getByRole('button', { name: 'Uložit odhad' }).click();
      expect(await fokusJe(page, 'button.video__upravit')).toBe(true);
      await expect(odhad(blok).locator('.video__muj')).toHaveText(['Kvůli partě.', 'Nechtěl zůstat stranou.']);
      expect(await zapis(page)).toEqual(expect.objectContaining({ odpoved: 'Kvůli partě. Nechtěl zůstat stranou.' }));
      expect(((await denik(page)).zapisy as { id: string }[]).filter((z) => z.id === ID)).toHaveLength(1);

      // Obnovení: žádný požadavek na YouTube, obě části dostupné, odhad i zpětná vazba zůstaly.
      hoste.length = 0;
      await page.reload();
      const b2 = await priprav(page);
      await expect(b2.locator('iframe')).toHaveCount(0);
      await expect(cast(b2, 2).locator('.video__spustit')).toBeVisible();
      await expect(odhad(b2).locator('.video__muj')).toHaveText(['Kvůli partě.', 'Nechtěl zůstat stranou.']);
      await expect(odhad(b2).locator('[data-cast="zpetna"]')).toBeVisible();
      await expect(prostor(b2)).toHaveCount(0);
      await page.waitForTimeout(300);
      expect(hoste).toEqual([]);

      // Začít znovu: smaže odhad, zápis i stav, vrátí náhled; fokus na tlačítko části 1.
      await cast(b2, 1).locator('.video__spustit').click();
      await expect(cast(b2, 1).locator('iframe')).toHaveCount(1);
      await b2.getByRole('button', { name: 'Začít znovu' }).click();
      await expect(b2.locator('iframe')).toHaveCount(0);
      await expect(cast(b2, 2)).toHaveCount(0);
      await expect(prostor(b2)).toHaveCount(0);
      expect(await fokusJe(page, '[data-cast="cast-1"] .video__spustit')).toBe(true);
      expect(await zapis(page)).toBeUndefined();
      expect((await denik(page)).bloky?.[ID]).toBeUndefined();
      await expect(b2.getByRole('button', { name: 'Začít znovu' })).toHaveCount(0);
      expect(chyby).toEqual([]);
    });
  }
}

test('Video slovy otevře prostor, vlastní slova odemknou část 2, bez zpětné vazby a bez YouTube', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hoste = await hlidejSit(page);
  await page.goto(STRANKA);
  const blok = await priprav(page);

  // Přepis části 1: úvodní karta, sedm záběrů, dřevoryt, otázka na konci; nic z části 2.
  await cast(blok, 1).locator('summary', { hasText: 'Video slovy' }).click();
  const li = cast(blok, 1).locator('.video__slovy li');
  await expect(li).toHaveCount(8);
  await expect(li.first()).toContainText('dřevoryt');
  await expect(li.first()).toContainText('Vyznání, kniha II');
  await expect(li.nth(1)).toContainText('Augustin vzpomíná: severní Afrika, kolem roku 370. Je mu skoro šestnáct.');
  await expect(li.last().locator('.video__slovy-titulek')).toHaveText('Proč to udělali?');
  // Licence náhledu u obrázku, odkaz vede na video (odkaz nic nenačítá).
  await expect(cast(blok, 1).locator('.video__zdroj a')).toHaveAttribute('href', 'https://www.youtube.com/watch?v=pf2Y8Qu4nx8');
  await expect(cast(blok, 1).locator('.video__zdroj')).toContainText('CC BY-NC-SA 4.0');
  await expect(blok).not.toContainText('biskup');
  await expect(prostor(blok).locator('.video__otazka')).toHaveText('Proč to udělali?');
  await expect(blok.getByText('Pokračování slovy')).toHaveCount(0);

  // Jen vlastní slova: uložit jde, část 2 se odemkne.
  await prostor(blok).getByLabel('Nebo vlastními slovy').fill('Chtěli se předvést.');
  await prostor(blok).getByRole('button', { name: 'Uložit odhad' }).click();
  await expect(cast(blok, 2)).toHaveCount(1);
  expect(await zapis(page)).toEqual(expect.objectContaining({ odpoved: 'Chtěli se předvést.' }));
  await expect(odhad(blok).locator('[data-cast="citat"]')).toHaveCount(0);
  await expect(blok.locator('[data-cast="tipy-vsechny"]')).toHaveCount(0);

  // Přepis části 2: obraz, citát s údajem, titulek; vedle vlastních slov citát, zpětná vazba žádná.
  await cast(blok, 2).locator('summary', { hasText: 'Pokračování slovy' }).click();
  const li2 = cast(blok, 2).locator('.video__slovy li');
  await expect(li2).toHaveCount(1);
  await expect(li2).toContainText('„Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní.“');
  await expect(li2).toContainText('Augustin, Vyznání II, 9, 17');
  await expect(li2).toContainText('Augustin to napsal asi o třicet let později, už jako biskup.');
  await expect(cast(blok, 2).locator('.video__zdroj a')).toHaveAttribute('href', 'https://www.youtube.com/watch?v=QkHUZwcoXDY');
  await expect(cast(blok, 2).locator('.video__zdroj a')).toHaveText('CC BY-NC-SA 4.0');
  await expect(odhad(blok).locator('[data-cast="citat"]')).toBeVisible();
  await expect(odhad(blok).locator('[data-cast="zpetna"]')).toHaveCount(0);
  // Bez tipu (nález 2 revize R2): pod citátem rozbalení se všemi čtyřmi tipy a jejich zpětnými vazbami.
  const vsechny = odhad(blok).locator('[data-cast="tipy-vsechny"]');
  await expect(vsechny.locator('summary')).toHaveText('Co na to říkají tipy?');
  await expect(vsechny.locator('li')).toHaveCount(4);
  await expect(vsechny.locator('li').first()).toBeHidden();
  await vsechny.locator('summary').click();
  await expect(vsechny.locator('li .blok__zpetna-titulek')).toHaveText(['Měli hlad.', 'Pro zábavu.', 'Kvůli partě.', 'Lákalo je, že se to nesmí.']);
  await expect(vsechny).toContainText('S partou člověk udělá, co by sám neudělal');
  expect(await male(blok)).toEqual([]);
  await axe(page);
  await page.waitForTimeout(300);
  expect(hoste).toEqual([]);
});

test('deník ukáže odhad pod nadpisem bloku', async ({ page }) => {
  await denikPodleData(page);
  await page.addInitScript((id) => {
    if (localStorage.getItem('atlas-denik')) return;
    localStorage.setItem('atlas-denik', JSON.stringify({
      verze: 1, vyzvy: [], navstivene: [], aktivita: [], cesty: {},
      bloky: { [id]: { tip: 0, odhad: '', videl2: false } },
      zapisy: [{ id, otazka: 'Augustinovy hrušky: Proč to udělali?', odpoved: 'Měli hlad.', odkaz: `/dilna/bloky/#${id}`, kdy: '2026-11-28T09:00:00.000Z', druh: 'video' }],
    }));
  }, ID);
  await page.goto('/denik/');
  await expect(zapisyDeniku(page)).toContainText('Augustinovy hrušky: Proč to udělali?');
  await expect(zapisyDeniku(page)).toContainText('Měli hlad.');
});

for (const druh of ['omezeny', 'klidny'] as const) {
  test(`přehrávač zůstává i v režimu ${druh}; papír v Klidném režimu rovně`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: druh === 'omezeny' ? 'reduce' : 'no-preference' });
    if (druh === 'klidny') await page.addInitScript(() => localStorage.setItem('atlas-klidny', '1'));
    const hoste = await hlidejSit(page);
    await page.goto(STRANKA);
    const blok = await priprav(page);
    await expect(cast(blok, 1).locator('.video__spustit')).toBeVisible();
    if (druh === 'klidny') expect(await blok.locator('.video__paska').evaluate((e) => getComputedStyle(e).rotate)).toMatch(/^(none|0deg|-0deg)$/);
    await cast(blok, 1).locator('img.video__nahled').click();
    await expect(cast(blok, 1).locator('iframe')).toHaveCount(1);
    expect(await fokusJe(page, 'iframe.video__prehravac')).toBe(true);
    await expect.poll(() => hoste.length).toBeGreaterThan(0);
  });
}

test('tisk: bez přehrávače a tlačítek, s náhledem a přepisem odemčených částí', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript((id) => localStorage.setItem('atlas-denik', JSON.stringify({
    verze: 1, zapisy: [], vyzvy: [], navstivene: [], aktivita: [], cesty: {}, bloky: { [id]: { tip: 1, odhad: '', videl2: true } },
  })), ID);
  await hlidejSit(page);
  await page.goto(STRANKA);
  const blok = await priprav(page);
  await cast(blok, 1).locator('.video__spustit').click();
  await expect(cast(blok, 1).locator('iframe')).toHaveCount(1);
  await page.emulateMedia({ media: 'print' });
  await expect(cast(blok, 1).locator('iframe')).toBeHidden();
  await expect(cast(blok, 1).locator('img.video__nahled')).toBeVisible();
  await expect(cast(blok, 2).locator('.video__spustit')).toBeHidden();
  await expect(blok.getByRole('button', { name: 'Začít znovu' })).toBeHidden();
  await expect(cast(blok, 1).locator('.video__slovy li').first()).toBeVisible();
  await expect(cast(blok, 2).locator('.video__slovy li').first()).toBeVisible();
  await expect(odhad(blok).locator('[data-cast="zpetna"]')).toContainText('Zábava u toho opravdu byla');
});

/**
 * Falešný přehrávač (page.route na youtube-nocookie.com/embed/): na {"event":"listening"} od rodiče odpoví jako
 * widget YouTube (initialDelivery -1, onStateChange 1) a po `konec` ms pošle onStateChange 0; bez `konec` jen hraje.
 * Adresa /embed/cizi… je jiný iframe téhož původu, který rodiči sám pošle konec (nesmí nic zavřít).
 */
async function falesnyPrehravac(page: Page, konec?: number) {
  const hoste = await hlidejSit(page);
  const skript = `addEventListener('message', function (e) {
    var d; try { d = JSON.parse(e.data); } catch (x) { return; }
    if (!d || d.event !== 'listening' || window.__poslano) return;
    window.__poslano = true;
    var p = function (o) { o.id = d.id; o.channel = 'widget'; parent.postMessage(JSON.stringify(o), '*'); };
    p({ event: 'initialDelivery', info: { playerState: -1 } });
    setTimeout(function () { p({ event: 'onStateChange', info: 1 }); }, 50);
    ${konec === undefined ? '' : `setTimeout(function () { p({ event: 'onStateChange', info: 0 }); p({ event: 'infoDelivery', info: { playerState: 0 } }); }, ${konec});`}
  });`;
  const cizi = `parent.postMessage(JSON.stringify({ event: 'onStateChange', info: 1, id: 1, channel: 'widget' }), '*');
    parent.postMessage(JSON.stringify({ event: 'onStateChange', info: 0, id: 1, channel: 'widget' }), '*');`;
  await page.route('https://www.youtube-nocookie.com/embed/**', (r) => r.fulfill({
    status: 200,
    contentType: 'text/html',
    body: `<!doctype html><title>Přehrávač</title><script>${/\/embed\/cizi/.test(r.request().url()) ? cizi : skript}</script>`,
  }));
  return hoste;
}

test('konec videa: přehrávač se zavře, fokus na otázku, po části 2 na Tvůj odhad; Pustit znovu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hoste = await falesnyPrehravac(page, 300);
  await page.goto(STRANKA);
  const blok = await priprav(page);

  await cast(blok, 1).locator('.video__spustit').click();
  await expect(cast(blok, 1).locator('iframe')).toHaveCount(1);
  // Přehrávač ohlásí konec: iframe zmizí, náhled zůstane, fokus je na skupině s otázkou.
  await expect(cast(blok, 1).locator('iframe')).toHaveCount(0);
  await expect(cast(blok, 1).locator('img.video__nahled')).toBeVisible();
  await expect(cast(blok, 1).locator('.video__spustit')).toHaveText('Pustit znovu · asi minuta');
  await expect.poll(() => fokusJe(page, '[data-cast="prostor"] .video__formular')).toBe(true);
  await expect(prostor(blok).locator('.video__otazka')).toHaveText('Proč to udělali?');

  // Pustit znovu vloží přehrávač znovu a ten po konci zase zavře.
  await cast(blok, 1).locator('.video__spustit').click();
  await expect(cast(blok, 1).locator('iframe')).toHaveCount(1);
  await expect(cast(blok, 1).locator('iframe')).toHaveCount(0);

  await tip(blok, 'Pro zábavu.').click();
  await prostor(blok).getByRole('button', { name: 'Uložit odhad' }).click();
  await expect(cast(blok, 2).locator('.video__spustit')).toHaveText('Pustit pokračování · 17 sekund');
  await cast(blok, 2).locator('.video__spustit').click();
  await expect(cast(blok, 2).locator('iframe')).toHaveCount(1);
  await expect(cast(blok, 2).locator('iframe')).toHaveCount(0);
  await expect(cast(blok, 2).locator('.video__spustit')).toHaveText('Pustit znovu · 17 sekund');
  await expect.poll(() => fokusJe(page, '[data-cast="odhad"] .video__muj-odhad')).toBe(true);
  await expect(odhad(blok).locator('[data-cast="zpetna"]')).toContainText('Zábava u toho opravdu byla');
  await axe(page);
  expect(hoste.filter((h) => !h.endsWith('youtube-nocookie.com'))).toEqual([]);
});

test('zpráva z cizího původu ani z cizího iframu přehrávač nezavře', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await falesnyPrehravac(page);
  await page.goto(STRANKA);
  const blok = await priprav(page);
  await cast(blok, 1).locator('.video__spustit').click();
  const iframe = cast(blok, 1).locator('iframe');
  await expect(iframe).toHaveCount(1);
  // Přehrávač odpověděl a hraje (onStateChange 1); konec pošle stránka sama (jiný původ) a jiný iframe youtube-nocookie.com.
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    window.postMessage(JSON.stringify({ event: 'onStateChange', info: 0, id: 1, channel: 'widget' }), '*');
    window.postMessage(JSON.stringify({ event: 'infoDelivery', info: { playerState: 0 }, id: 1, channel: 'widget' }), '*');
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/cizi0000000';
    f.hidden = true;
    document.body.append(f);
  });
  await page.waitForTimeout(800);
  await expect(iframe).toHaveCount(1);
  expect(await fokusJe(page, 'iframe.video__prehravac')).toBe(true);
});
