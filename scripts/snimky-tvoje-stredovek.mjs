// Snímky Tvoje středověk (celek 15, K3) na 390 a 1440 px ve světlém i tmavém režimu: prázdná stránka, plný deník
// pěti cest (tests/e2e/denik-stredovek.json), otázka kvízu s rubem, vstup v Můj deník a hlavičky s novými ikonami.
// ZAKLAD=http://localhost:<port> VEN=<složka> node scripts/snimky-tvoje-stredovek.mjs   (běžící sestavený web)
import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';

const ZAKLAD = process.env.ZAKLAD ?? 'http://localhost:4323';
const VEN = process.env.VEN ?? 'Claude outputs/stredovek-k3';
mkdirSync(VEN, { recursive: true });
const PLNY = readFileSync(new URL('../tests/e2e/denik-stredovek.json', import.meta.url), 'utf8');
const BEZ_LIST = '.preskocit, a[href="#obsah"] { visibility: hidden !important; } nav.lista { display: none !important; } header.hlavicka { position: static !important; } .blok__pata { position: static !important; }';

const SNIMKY = [
  { nazev: 'prazdny', adresa: '/denik/stredovek/', denik: '', ostrov: 'CoTiZustalo', cela: true },
  { nazev: 'plny', adresa: '/denik/stredovek/', denik: PLNY, ostrov: 'CoTiZustalo', cela: true },
  { nazev: 'kviz', adresa: '/denik/stredovek/', denik: PLNY, ostrov: 'CoTiZustalo', prvek: '#co-ti-zustalo', klepni: '#co-ti-zustalo .zustalo__moznost' },
  { nazev: 'muj-denik', adresa: '/denik/', denik: PLNY, ostrov: 'Denik', cela: true },
  { nazev: 'hus', adresa: '/osobnost/hus/', denik: '' },
  { nazev: 'abelard-a-heloisa', adresa: '/osobnost/abelard-a-heloisa/', denik: '' },
];

const browser = await chromium.launch();
for (const sirka of [390, 1440]) {
  for (const rezim of ['light', 'dark']) {
    for (const s of SNIMKY) {
      const page = await browser.newPage({ viewport: { width: sirka, height: 900 }, colorScheme: rezim, reducedMotion: 'reduce', deviceScaleFactor: 1 });
      await page.addInitScript((t) => { t ? localStorage.setItem('atlas-denik', t) : localStorage.removeItem('atlas-denik'); }, s.denik);
      await page.goto(`${ZAKLAD}${s.adresa}`);
      if (s.ostrov) await page.waitForSelector(`astro-island[component-url*="${s.ostrov}"]:not([ssr])`, { state: 'attached' });
      await page.evaluate(() => document.fonts.ready);
      if (s.klepni) await page.locator(s.klepni).first().click();
      await page.waitForTimeout(300);
      await page.evaluate(() => document.activeElement?.blur?.());
      await page.addStyleTag({ content: BEZ_LIST });
      const path = `${VEN}/${s.nazev}-${sirka}-${rezim === 'dark' ? 'tmavy' : 'svetly'}.png`;
      if (s.prvek) await page.locator(s.prvek).screenshot({ path });
      else await page.screenshot({ path, fullPage: !!s.cela });
      await page.close();
    }
  }
}
await browser.close();
