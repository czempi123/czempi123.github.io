// Snímky Minuty ve vzduchu (celek 14, K2) ve všech fázích: připraveno, běží, zastaveno, konec.
// Hodiny stránky řídí Playwright (page.clock), takže konec minuty přijde hned.
// node scripts/snimky-minuta.mjs [sirka] [light|dark]; ZAKLAD (běžící web, výchozí http://localhost:4323), VEN, POHYB=1
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const sirka = Number(process.argv[2] ?? 390);
const rezim = process.argv[3] ?? 'light';
const ZAKLAD = process.env.ZAKLAD ?? 'http://localhost:4323';
const VEN = process.env.VEN ?? 'Claude outputs/snimky';
mkdirSync(VEN, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: sirka, height: 900 }, colorScheme: rezim, reducedMotion: process.env.POHYB ? 'no-preference' : 'reduce', deviceScaleFactor: 2 });
await page.clock.install();
await page.goto(ZAKLAD + '/dilna/bloky/');
await page.evaluate(() => document.fonts.ready);
const k = page.locator('#minuta-ve-vzduchu');
await k.scrollIntoViewIfNeeded();
await page.waitForFunction(() => !document.querySelector('#minuta-ve-vzduchu')?.closest('astro-island')?.hasAttribute('ssr'));
await page.addStyleTag({ content: '.hlavicka, .lista-kroku, .spodni-lista, .preskocit, header, nav[aria-label] { visibility: hidden !important; }' });
const foto = async (faze) => { await page.clock.runFor(400); await k.screenshot({ path: `${VEN}/minuta-${faze}-${sirka}-${rezim}.png`, animations: 'disabled' }); };
await foto('pripraveno');
await k.getByRole('button', { name: 'Začít minutu' }).click();
await page.clock.runFor(18_000);
await foto('bezi');
await k.getByRole('button', { name: 'Zastavit' }).click();
await foto('zastaveno');
await k.getByRole('button', { name: 'Pokračovat' }).click();
await page.clock.runFor(45_000);
await foto('konec');
await browser.close();
