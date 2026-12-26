// Hlasování telefonem (větev hlasovani-qr): plátno s kódem QR, telefony, výsledek a druhý hlas.
// Službu nahrazuje místnost v paměti testu se stejnými pravidly (src/lib/hlasovani.ts). Proti opravdové službě
// puštěné na počítači: HLASY_ZIVE=1 a sestavení s PUBLIC_HLASY (sluzba/README.md).
import { test, expect, type Browser, type BrowserContext, type Page, type WebSocketRoute } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { ctiZpravu, hlasuj, KONEC, NENI, novaMistnost, novaZnacka, novyKod, otevri, proPlatno, proTelefon, zavri, type Mistnost } from '../../src/lib/hlasovani';

type Spoj = { ws: WebSocketRoute; kdo: 'ucitel' | string | null };
class Sluzba {
  mistnosti = new Map<string, { m: Mistnost; spoje: Set<Spoj> }>();
  async nasad(c: BrowserContext) {
    if (process.env.HLASY_ZIVE) return;
    await c.route(/\/mistnost$/, (r) => {
      const kod = novyKod(), klic = novaZnacka();
      this.mistnosti.set(kod, { m: novaMistnost(klic), spoje: new Set() });
      return r.fulfill({ json: { kod, klic }, headers: { 'Access-Control-Allow-Origin': '*' } });
    });
    await c.routeWebSocket(/\/mistnost\/\w+$/, (ws) => {
      const x = this.mistnosti.get(ws.url().split('/').pop()!);
      if (!x) { void ws.close({ code: NENI }); return; }
      const s: Spoj = { ws, kdo: null };
      x.spoje.add(s);
      const vsem = () => {
        const telefonu = new Set([...x.spoje].filter((y) => y.kdo && y.kdo !== 'ucitel').map((y) => y.kdo)).size;
        for (const y of x.spoje) if (y.kdo) y.ws.send(JSON.stringify(y.kdo === 'ucitel' ? proPlatno(x.m, telefonu) : proTelefon(x.m, y.kdo)));
      };
      ws.onMessage((d) => {
        if (d === 'p') { ws.send('o'); return; }
        const z = ctiZpravu(d);
        if (!z) return;
        if (z.t === 'ucitel' && z.klic === x.m.klic) s.kdo = 'ucitel';
        else if (z.t === 'telefon') s.kdo = z.z;
        else if (s.kdo === 'ucitel' && z.t === 'otevri') x.m = otevri(x.m, z.prvek, z.moznosti);
        else if (s.kdo === 'ucitel' && z.t === 'zavri') x.m = zavri(x.m);
        else if (s.kdo && s.kdo !== 'ucitel' && z.t === 'hlas') x.m = hlasuj(x.m, s.kdo, z.prvek, z.volba);
        vsem();
      });
      ws.onClose(() => { x.spoje.delete(s); vsem(); });
    });
  }
  konec() { for (const x of this.mistnosti.values()) for (const s of x.spoje) void s.ws.close({ code: KONEC }); this.mistnosti.clear(); }
}

const TRIDA = '/hodina/vzory/mel-sokrates-utect/trida/';
const pripravit = (page: Page) => expect(page.locator('astro-island[ssr]')).toHaveCount(0);
const blok = (page: Page, id: string) => page.locator(`#${id}`);
async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(v.violations.map((x) => `${x.id}: ${x.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
}
async function telefon(browser: Browser, s: Sluzba, adresa: string, rezim: 'light' | 'dark' = 'light') {
  const c = await browser.newContext({ viewport: { width: 390, height: 780 }, colorScheme: rezim, reducedMotion: 'reduce', locale: 'cs-CZ' });
  await s.nasad(c);
  const page = await c.newPage();
  await page.goto(adresa);
  await pripravit(page);
  return page;
}
/** Služba pro stránku, kterou už otevřel beforeEach: náhrada WebSocketu platí až od dalšího načtení. */
async function sluzbaProPlatno(page: Page) {
  const s = new Sluzba();
  await s.nasad(page.context());
  await page.reload();
  await pripravit(page);
  return s;
}
const snimek = async (page: Page, jmeno: string) => { if (process.env.VZ_SNIMKY) await page.screenshot({ path: `${process.env.VZ_SNIMKY}/${jmeno}.png` }); };

/** Pustí hlasování na plátně a vrátí adresu z kódu. */
async function pust(page: Page, id: string) {
  await blok(page, id).getByRole('button', { name: 'Hlasovat telefonem' }).click();
  await expect(blok(page, id).getByRole('img', { name: 'Kód QR s adresou hlasování' })).toBeVisible();
  return (await blok(page, id).locator('.kod strong').innerText()).trim();
}

test.beforeEach(async ({ page }) => {
  await page.goto(TRIDA);
  await pripravit(page);
  // Sestavení bez adresy služby hlasování telefonem nemá.
  test.skip(await page.getByRole('button', { name: 'Hlasovat telefonem' }).count() === 0, 'sestaveno bez služby');
});

test('třída hlasuje z telefonů, výsledek přijde až po zavření a druhý hlas jde do stejných telefonů', async ({ page, browser }) => {
  const s = await sluzbaProPlatno(page);
  const b = blok(page, 'utect-hlas-pred');
  const kod = await pust(page, 'utect-hlas-pred');
  await expect(b.getByRole('status')).toHaveText('Zatím se nikdo nepřipojil.');
  await expect(b.getByRole('button', { name: 'Ukázat výsledek' })).toBeDisabled();
  await axe(page);

  const t = await Promise.all([0, 1, 2].map((i) => telefon(browser, s, `/hlas/#${kod.replace(' ', '')}`, i ? 'light' : 'dark')));
  for (const [i, p] of t.entries()) {
    await expect(p.getByRole('heading', { name: 'Utečeš?' })).toBeVisible();
    await p.getByRole('button', { name: i ? 'Uteču' : 'Zůstanu' }).click();
    await expect(p.getByRole('status')).toContainText('Tvůj hlas je zapsaný.');
  }
  await axe(t[0]);
  await axe(t[1]);
  await snimek(t[0], 'telefon-noc');
  await snimek(t[1], 'telefon-den');
  // Změna hlasu a znovunačtení telefonu nepřidají druhý hlas.
  await t[1].getByRole('button', { name: 'Ještě nevím' }).click();
  await expect(t[1].getByRole('button', { name: 'Ještě nevím' })).toHaveAttribute('aria-pressed', 'true');
  await t[2].reload();
  await expect(t[2].getByRole('button', { name: 'Uteču' })).toHaveAttribute('aria-pressed', 'true');
  await expect(b.getByRole('status')).toHaveText('Hlasů: 3, telefonů: 3.');

  await axe(page);
  // Plátno vydrží znovunačtení.
  await page.reload();
  await pripravit(page);
  await expect(b.getByRole('status')).toHaveText('Hlasů: 3, telefonů: 3.');
  await b.getByRole('button', { name: 'Ukázat výsledek' }).click();
  for (const m of ['Uteču', 'Zůstanu', 'Ještě nevím']) await expect(b.getByRole('textbox', { name: `Počet: ${m}` })).toHaveValue('1');
  for (const p of t) await expect(p.getByRole('status')).toHaveText('Hlasování skončilo. Podívej se na plátno.');

  await pust(page, 'utect-hlas-po');
  const po = blok(page, 'utect-hlas-po');
  for (const p of t) {
    await expect(p.getByRole('heading', { name: 'Měl Sókratés utéct?' })).toBeVisible();
    await expect(p.locator('[aria-pressed="true"]')).toHaveCount(0);
    await p.getByRole('button', { name: 'Měl zůstat' }).click();
  }
  await expect(po.getByRole('status')).toHaveText('Hlasů: 3, telefonů: 3.');
  await po.getByRole('button', { name: 'Ukázat výsledek' }).click();
  await po.getByRole('button', { name: 'Ukázat první hlas' }).click();
  await expect(po.getByText('Poprvé 1 hlas, teď 3.')).toBeVisible();

  if (!process.env.HLASY_ZIVE) {
    s.konec();
    await expect(t[0].getByRole('status')).toContainText('už neběží');
    await axe(t[0]);
  }
  for (const p of t) await p.context().close();
});

test('kód jde napsat a špatný kód to řekne', async ({ page, browser }) => {
  const s = await sluzbaProPlatno(page);
  const kod = await pust(page, 'utect-hlas-pred');
  const p = await telefon(browser, s, '/hlas/');
  await p.getByLabel('Kód z plátna').fill('abc');
  await p.keyboard.press('Enter');
  await expect(p.getByRole('alert')).toContainText('šest písmen');
  await axe(p);
  await snimek(p, 'telefon-kod');
  await p.getByLabel('Kód z plátna').fill('ZZZZZZ');
  await p.keyboard.press('Enter');
  await expect(p.getByRole('status')).toContainText('už neběží');
  await p.getByLabel('Kód z plátna').fill(kod.toLowerCase());
  await p.keyboard.press('Enter');
  await expect(p.getByRole('heading', { name: 'Utečeš?' })).toBeVisible();
  await p.context().close();
});

test('zpátky na ruce nechá zapsané počty', async ({ page }) => {
  await sluzbaProPlatno(page);
  const b = blok(page, 'utect-hlas-pred');
  await b.getByRole('button', { name: 'Přidat: Zůstanu' }).click();
  await pust(page, 'utect-hlas-pred');
  await b.getByRole('button', { name: 'Zpátky na ruce' }).click();
  await expect(b.getByRole('textbox', { name: 'Počet: Zůstanu' })).toHaveValue('1');
});

test('když služba neodpovídá, plátno nabídne ruce', async ({ page, context }) => {
  await context.route(/\/mistnost$/, (r) => r.abort());
  await blok(page, 'utect-hlas-pred').getByRole('button', { name: 'Hlasovat telefonem' }).click();
  await expect(page.getByRole('alert').first()).toContainText('Hlasujte rukama');
  await expect(blok(page, 'utect-hlas-pred').getByRole('button', { name: 'Přidat: Uteču' })).toBeEnabled();
});

test('plátno: kód a možnosti se vejdou na jednu obrazovku', async ({ page, context }) => {
  await new Sluzba().nasad(context);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/hodina/vzory/mel-sokrates-utect/');
  await pripravit(page);
  await page.getByRole('button', { name: 'Promítat' }).click();
  await expect(page).toHaveURL(/#utect-hlas-pred/);
  await pripravit(page);
  await pust(page, 'utect-hlas-pred');
  await snimek(page, 'platno-kod');
  const qr = (await blok(page, 'utect-hlas-pred').locator('.qr').boundingBox())!;
  expect(qr.width).toBeGreaterThan(300);
  expect(qr.y + qr.height).toBeLessThanOrEqual(720);
  await expect(blok(page, 'utect-hlas-pred').getByRole('button', { name: 'Ukázat výsledek' })).toBeInViewport({ ratio: 1 });
});
