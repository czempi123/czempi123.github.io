// Snímky Mapy při čtení a nálady stránky (celek 11, K3) na běžícím webu (náhled sestaveného webu na portu 4323).
// node scripts/snimky-mapa-cteni.mjs <sirka> <light|dark> <slozka> [kapitoly|serie] [adresa]
//   kapitoly (výchozí): jeden snímek okna na úvodu, v každé kapitole a za koncem kapitol, omezený pohyb;
//   serie: plný pohyb, posun po 120 px přes hranici Kartága a Milána (tah trasy a prolnutí papíru), snímek po 150 ms.
// Proměnná ZAKLAD změní adresu webu. Výpis řekne u každého snímku náladu a co ukazuje mapa.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const [sirkaS, rezim = 'light', ven = 'Claude outputs/k3', druh = 'kapitoly', adresa = '/osobnost/augustin/'] = process.argv.slice(2);
const sirka = Number(sirkaS);
const ZAKLAD = process.env.ZAKLAD ?? 'http://localhost:4323';
mkdirSync(ven, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: sirka, height: sirka < 800 ? 844 : 900 }, colorScheme: rezim, reducedMotion: druh === 'serie' ? 'no-preference' : 'reduce' });
await p.goto(ZAKLAD + adresa);
await p.evaluate(() => document.fonts.ready);
const stav = () => p.evaluate(() => ({
  nalada: document.documentElement.style.getPropertyValue('--nalada'),
  kde: document.querySelector('.mapa-cteni__kde')?.textContent?.replace(/\s+/g, ' ').trim(),
  cte: document.querySelector('.mapa-cteni')?.hasAttribute('data-aktivni'),
}));

if (druh === 'serie') {
  const start = await p.evaluate(() => document.getElementById('milan').getBoundingClientRect().top + scrollY - innerHeight * 0.9);
  for (let i = 0; i < 8; i++) {
    await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), start + i * 120);
    await p.waitForTimeout(150);
    console.log(i, JSON.stringify(await stav()));
    await p.screenshot({ path: `${ven}/serie-${sirka}-${rezim}-${i}.png` });
  }
} else {
  for (const k of ['uvod', 'hrusky', 'kartago', 'milan', 'zahrada', 'ostia', 'hippo', 'konec']) {
    await p.evaluate((k) => {
      const el = document.getElementById(k === 'konec' ? 'hippo' : k);
      const y = k === 'uvod' || !el ? 500 : k === 'konec' ? el.getBoundingClientRect().bottom + scrollY - innerHeight * 0.3 : el.getBoundingClientRect().top + scrollY - innerHeight * 0.25;
      scrollTo({ top: y, behavior: 'instant' });
    }, k);
    await p.waitForTimeout(250);
    console.log(k, JSON.stringify(await stav()));
    await p.screenshot({ path: `${ven}/${sirka}-${rezim}-${k}.png` });
  }
}
await b.close();
