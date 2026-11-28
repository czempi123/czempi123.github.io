// Zavře blok Video skutečný přehrávač YouTube na konci části 1 (film-0, Uzavření)? Skutečná síť, jen pro ruční
// kontrolu, ne do npm test. Potřebuje náhled sestaveného webu: npx astro preview --port 4323 --ignore-lock
//   node scripts/video-konec.mjs [složka pro snímek]
import { chromium } from '@playwright/test';
const ven = process.argv[2] ?? 'Claude outputs/film-0-uzavreni';
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:4323/dilna/bloky/');
await page.evaluate(() => localStorage.clear());
await page.reload();
const blok = page.locator('[id="augustin-hrusky"]');
await blok.scrollIntoViewIfNeeded();
await page.locator('astro-island[component-url*="/Video."]:not([ssr])').waitFor({ state: 'attached' });
await blok.locator('[data-cast="cast-1"] .video__spustit').click();
const f = blok.locator('[data-cast="cast-1"] iframe');
console.log('src:', await f.getAttribute('src'));
await page.waitForTimeout(5000);
// Přetočit na 50 s (příkaz widgetu), ať se nečeká celou minutu.
await f.evaluate((el) => el.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [50, true], id: 1, channel: 'widget' }), 'https://www.youtube-nocookie.com'));
const t0 = Date.now();
let zmizel = false;
while (Date.now() - t0 < 20000) {
  if ((await blok.locator('[data-cast="cast-1"] iframe').count()) === 0) { zmizel = true; break; }
  await page.waitForTimeout(250);
}
console.log('iframe zmizel:', zmizel, 'po', Math.round((Date.now() - t0) / 1000), 's');
console.log('tlačítko:', await blok.locator('[data-cast="cast-1"] .video__spustit').textContent().catch(() => '-'));
console.log('fokus na otázce:', await page.evaluate(() => !!document.activeElement?.matches('[data-cast="prostor"] .video__formular')));
await page.screenshot({ path: `${ven}/konec-skutecny.png` });
await b.close();
