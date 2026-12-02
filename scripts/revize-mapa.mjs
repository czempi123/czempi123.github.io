// Snímky Mapy a času s vybranou osobou (karta, kamera, místa) pro revizi medailonků.
// node scripts/revize-mapa.mjs "rok:osoba" … ; náhled: npx astro preview --port 4323; REZIM=dark pro tmavý režim
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const ZAKLAD = process.env.ZAKLAD ?? 'http://localhost:4323';
const VEN = process.env.VEN ?? 'Claude outputs/medailonky/revize';
const REZIM = process.env.REZIM === 'dark' ? 'dark' : 'light';
mkdirSync(VEN, { recursive: true });
const browser = await chromium.launch();
for (const arg of process.argv.slice(2)) {
  const [rok, osoba, obdobi] = arg.split(':'); // „410:augustin:3“ otevře mapu v období 3
  for (const sirka of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width: sirka, height: sirka < 700 ? 844 : 900 }, reducedMotion: 'reduce', colorScheme: REZIM });
    const chyby = [];
    page.on('pageerror', (e) => chyby.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && chyby.push(m.text()));
    await page.goto(`${ZAKLAD}/mapa/?rok=${rok}&osoba=${osoba}${obdobi ? `&obdobi=${obdobi}` : ''}`);
    await page.waitForTimeout(1500);
    const tlacitko = await page.locator('a.tlacitko--hlavni').first().textContent().catch(() => '—');
    await page.screenshot({ path: `${VEN}/mapa-${osoba}-${rok}-${sirka}${REZIM === 'dark' ? '-dark' : ''}.png` });
    console.log(`${osoba} ${rok} ${sirka}: tlačítko „${tlacitko?.trim()}“${chyby.length ? ' · chyby: ' + chyby.join('; ') : ''}`);
    await page.close();
  }
}
await browser.close();
