// Snímky bloku Video (film-0, K3) v dílně: před klepnutím, s otevřeným prostorem na zamyšlení, s odhadem
// (po části 2, se zpětnou vazbou), po obnovení, po konci části 1 (falešný přehrávač ohlásí konec, Uzavření)
// a jen s vlastními slovy (Co na to říkají tipy?); 390 a 1440 px, světlý a tmavý režim. Síť YouTube je zablokovaná:
// přehrávač ukáže tmavou zástupnou plochu. Potřebuje běžící náhled sestaveného webu:
//   npx astro preview --port 4323 --ignore-lock
//   node scripts/snimky-video.mjs [výstupní složka] [adresa] [--klidny]
// S --klidny zapne Klidný režim (atlas-klidny) a ke jménům snímků přidá -klidny (film-0, R2).
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const argumenty = process.argv.slice(2).filter((a) => a !== '--klidny');
const klidny = process.argv.includes('--klidny');
const ven = argumenty[0] ?? 'Claude outputs/film-0-k3';
const zaklad = argumenty[1] ?? 'http://localhost:4323';
const ID = 'augustin-hrusky';
const CIZI = /(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|google\.com|doubleclick\.net)$/;
mkdirSync(ven, { recursive: true });

const browser = await chromium.launch();
for (const sirka of [390, 1440]) {
  for (const rezim of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: sirka, height: sirka < 700 ? 844 : 900 }, colorScheme: rezim, reducedMotion: 'reduce' });
    await page.route((u) => CIZI.test(u.hostname), (r) => r.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<!doctype html><meta charset="utf-8"><body style="margin:0;height:100vh;display:grid;place-items:center;background:#111;color:#ddd;font:16px sans-serif">Přehrávač YouTube</body>',
    }));
    const blok = page.locator(`[id="${ID}"]`);
    const priprav = async () => {
      await page.evaluate(() => document.fonts.ready);
      await page.addStyleTag({ content: 'header.hlavicka, nav.lista, .preskocit { visibility: hidden !important; }' });
      await blok.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
      await page.locator('astro-island[component-url*="/Video."]:not([ssr])').waitFor({ state: 'attached' });
      await blok.evaluate((el) => Promise.all([...el.querySelectorAll('img')].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))));
    };
    const snimek = async (stav) => {
      await page.waitForTimeout(350);
      const r = await blok.evaluate((e) => {
        const b = e.getBoundingClientRect();
        return { x: Math.max(0, b.x + scrollX - 16), y: b.y + scrollY - 20, width: Math.min(b.width + 32, innerWidth), height: b.height + 36 };
      });
      const soubor = join(ven, `${stav}-${sirka}-${rezim === 'light' ? 'den' : 'noc'}${klidny ? '-klidny' : ''}.png`);
      await page.screenshot({ path: soubor, fullPage: true, clip: r, animations: 'disabled' });
      console.log(soubor);
    };
    await page.goto(`${zaklad}/dilna/bloky/`);
    await page.evaluate((k) => {
      localStorage.removeItem('atlas-denik');
      if (k) localStorage.setItem('atlas-klidny', '1');
      else localStorage.removeItem('atlas-klidny');
    }, klidny);
    await page.reload();
    await priprav();
    await snimek('1-pred');
    await blok.locator('[data-cast="cast-1"] .video__spustit').click();
    await blok.getByRole('button', { name: 'Kvůli partě.', exact: true }).click();
    await snimek('2-prostor');
    await blok.getByRole('button', { name: 'Uložit odhad' }).click();
    await blok.locator('[data-cast="cast-2"] .video__spustit').click();
    await snimek('3-odhad');
    await page.reload();
    await priprav();
    await snimek('4-obnoveni');

    // 5-konec (Uzavření film-0): falešný přehrávač na „listening“ odpoví, hraje a po 300 ms ohlásí konec;
    // blok ho zavře, ukáže náhled s „Pustit znovu“ a fokus dá otázce.
    await page.route('https://www.youtube-nocookie.com/embed/**', (r) => r.fulfill({
      status: 200,
      contentType: 'text/html',
      body: `<!doctype html><meta charset="utf-8"><body style="margin:0;height:100vh;display:grid;place-items:center;background:#111;color:#ddd;font:16px sans-serif">Přehrávač YouTube<script>
        addEventListener('message', function (e) { var d; try { d = JSON.parse(e.data); } catch (x) { return; }
          if (!d || d.event !== 'listening' || window.__p) return; window.__p = 1;
          var p = function (o) { o.id = d.id; o.channel = 'widget'; parent.postMessage(JSON.stringify(o), '*'); };
          p({ event: 'onStateChange', info: 1 }); setTimeout(function () { p({ event: 'onStateChange', info: 0 }); }, 300); });
      </script></body>`,
    }));
    await blok.getByRole('button', { name: 'Začít znovu' }).click();
    await blok.locator('[data-cast="cast-1"] .video__spustit').click();
    await blok.locator('[data-cast="cast-1"] iframe').waitFor({ state: 'detached' });
    await snimek('5-konec');

    // 6-slova: jen vlastní slova; po otevření části 2 (přepisem) rozbalené „Co na to říkají tipy?“ (nález 2 revize R2).
    await blok.getByLabel('Nebo vlastními slovy').fill('Chtěli se předvést před ostatními.');
    await blok.getByRole('button', { name: 'Uložit odhad' }).click();
    await blok.locator('[data-cast="slovy-2"] summary').click();
    await blok.locator('[data-cast="tipy-vsechny"] summary').click();
    await snimek('6-slova');
    await page.close();
  }
}
await browser.close();
