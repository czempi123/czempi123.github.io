// Snímky všech záběrů filmu (film-0): každý záběr s titulkem jako klidný obraz (omezený pohyb = konec pohybu),
// v deníku je volba, takže je odemčený i záběr za zastavením. Skládá je do montáže po šířkách a režimech.
// node scripts/snimky-film.mjs [id=augustin-hrusky] [cesta=/dilna/bloky/]
// Proměnné: ZAKLAD (výchozí náhled sestaveného webu na portu 4323), VEN (výchozí Claude outputs/film-0-k2).
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const [id = 'augustin-hrusky', cesta = '/dilna/bloky/'] = process.argv.slice(2);
const ZAKLAD = process.env.ZAKLAD ?? 'http://localhost:4323';
const VEN = process.env.VEN ?? 'Claude outputs/film-0-k2';
mkdirSync(VEN, { recursive: true });
const browser = await chromium.launch();
for (const sirka of [390, 1440]) {
  for (const rezim of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: sirka, height: 900 }, colorScheme: rezim, reducedMotion: 'reduce', deviceScaleFactor: sirka === 390 ? 2 : 1 });
    await page.addInitScript((i) => localStorage.setItem('atlas-denik', JSON.stringify({
      verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: { [i]: { volba: 2, veta: '', konec: false } }, aktivita: [],
    })), id);
    await page.goto(ZAKLAD + cesta);
    await page.evaluate(() => document.fonts.ready);
    const film = page.locator(`[id="${id}"]`);
    await film.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.waitForFunction((i) => { const o = document.getElementById(i)?.closest('astro-island'); return !!o && !o.hasAttribute('ssr'); }, id);
    await page.addStyleTag({ content: 'header.hlavicka, nav.lista, .cesta-lista, .preskocit { visibility: hidden !important; }' });
    const pocet = Number((await film.locator('.film__ukazatel').textContent()).match(/z (\d+)/)[1]);
    for (let z = 1; z <= pocet; z++) {
      if (z > 1) await film.locator('.film__hlavni, button:has-text("Další záběr")').last().click();
      await page.waitForTimeout(250);
      const casti = film.locator('svg.film__platno, .film__texty');
      const a = await casti.first().boundingBox();
      const b = await casti.last().boundingBox();
      await page.screenshot({ path: `${VEN}/zaber-${z}-${sirka}-${rezim === 'light' ? 'svetly' : 'tmavy'}.png`, clip: { x: a.x - 6, y: a.y - 6, width: a.width + 12, height: b.y + b.height - a.y + 12 } });
    }
    await page.close();
  }
}
await browser.close();
console.log('hotovo', VEN);
