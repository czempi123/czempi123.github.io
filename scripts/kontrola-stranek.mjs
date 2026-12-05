// Strojová kontrola všech stránek sestaveného webu (redesign-v4, krok 5): vodorovné přetečení stránky, text, který
// přetéká z tlačítka nebo karty, pořadí nadpisů (jeden h1, žádný skok o dva stupně) a malé dotykové cíle (pod 44 px;
// odkazy uvnitř odstavce a seznamu textu se nepočítají, ty jsou součástí věty).
// node scripts/kontrola-stranek.mjs [port]   (statický server: node scripts/staticky-server.mjs 4331)
// Proměnné: STRANKY (seznam cest oddělený čárkou místo všech stránek z dist/), SIRKY (výchozí 390,1440).
import { chromium } from '@playwright/test';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const port = process.argv[2] ?? '4331';
const zaklad = `http://localhost:${port}`;
const sirky = (process.env.SIRKY ?? '390,1440').split(',').map(Number);

function stranky(dir = 'dist', cesta = '/') {
  const ven = [];
  for (const j of readdirSync(dir)) {
    const p = join(dir, j);
    if (statSync(p).isDirectory()) {
      if (['_astro', 'pagefind', 'ikony', 'obrazky', 'kresby', 'video', 'podklad', 'dilna', 'hodina'].includes(j)) continue;
      ven.push(...stranky(p, `${cesta}${j}/`));
    } else if (j === 'index.html') ven.push(cesta);
  }
  return ven;
}
const seznam = process.env.STRANKY ? process.env.STRANKY.split(',') : stranky();

const browser = await chromium.launch();
const nalezy = [];
for (const sirka of sirky) {
  const page = await browser.newPage({ viewport: { width: sirka, height: 900 }, reducedMotion: 'reduce' });
  for (const c of seznam) {
    await page.goto(zaklad + c, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const out = [];
      const sw = document.documentElement.scrollWidth, iw = window.innerWidth;
      if (sw > iw + 1) out.push(`přetéká o ${sw - iw} px`);
      const vid = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0 && b.height > 0; };
      for (const el of document.querySelectorAll('button, .blok__tl, .lezi-odkaz, .vystouple')) {
        if (!vid(el)) continue;
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow === 'visible') out.push(`text přetéká z „${(el.textContent || '').trim().slice(0, 30)}“`);
      }
      const h = [...document.querySelectorAll('h1, h2, h3, h4')].filter(vid).map((e) => Number(e.tagName[1]));
      const h1 = h.filter((x) => x === 1).length;
      if (h1 !== 1) out.push(`h1: ${h1}×`);
      for (let i = 1; i < h.length; i++) if (h[i] > h[i - 1] + 1) { out.push(`nadpis h${h[i - 1]} → h${h[i]}`); break; }
      const male = [];
      for (const el of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [tabindex="0"]')) {
        if (!vid(el) || el.closest('p, li p, blockquote, figcaption, .prameny, nav[aria-label="Drobečková navigace"], footer, .vizualne-skryte, .pojem, svg')) continue;
        if (el.matches('input[type=range]')) continue;
        const b = el.getBoundingClientRect();
        if (b.width < 43.5 || b.height < 43.5) {
          // inline odkaz v textu (uvnitř větného prvku) se neměří
          if (getComputedStyle(el).display === 'inline' && el.parentElement && /^(P|LI|SPAN|EM|STRONG|DD|TD)$/.test(el.parentElement.tagName)) continue;
          male.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} ${Math.round(b.width)}×${Math.round(b.height)} „${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}“`);
        }
      }
      if (male.length) out.push(`malé cíle (${male.length}): ${male.slice(0, 4).join('; ')}`);
      return out;
    });
    for (const n of r) nalezy.push(`${sirka}  ${c}  ${n}`);
  }
  await page.close();
}
await browser.close();
console.log(nalezy.length ? nalezy.join('\n') : 'bez nálezů');
console.log(`\n${seznam.length} stránek × ${sirky.length} šířky, ${nalezy.length} nálezů`);
