import { chromium } from '@playwright/test';
const [sirka, rezim, ven, pohyb] = [Number(process.argv[2]), process.argv[3], process.argv[4], process.argv[5]];
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: sirka, height: sirka < 800 ? 844 : 900 }, colorScheme: rezim, reducedMotion: pohyb ? 'no-preference' : 'reduce', deviceScaleFactor: 1 });
await p.goto('http://localhost:4323/osobnost/augustin/');
await p.evaluate(() => document.fonts.ready);
for (const k of ['uvod', 'hrusky', 'kartago', 'milan', 'zahrada', 'ostia', 'hippo', 'konec']) {
  await p.evaluate((k) => {
    const el = k === 'uvod' ? null : k === 'konec' ? document.getElementById('hippo') : document.getElementById(k);
    const y = el ? (k === 'konec' ? el.getBoundingClientRect().bottom + scrollY - innerHeight * 0.3 : el.getBoundingClientRect().top + scrollY - innerHeight * 0.25) : 500;
    scrollTo({ top: y, behavior: 'instant' });
  }, k);
  await p.waitForTimeout(pohyb ? 1300 : 250);
  const info = await p.evaluate(() => ({ nalada: document.documentElement.style.getPropertyValue('--nalada'), kde: document.querySelector('.mapa-cteni__kde')?.textContent?.trim(), akt: document.querySelector('.mapa-cteni')?.hasAttribute('data-aktivni') }));
  console.log(k, JSON.stringify(info));
  await p.screenshot({ path: `${ven}/${sirka}-${rezim}-${k}.png` });
}
await b.close();
