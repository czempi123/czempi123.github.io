// Licence obrázků na zveřejněném webu: každá stránka sestaveného webu (dist/), která ukazuje obrázek ze zdroje.yaml,
// ukazuje i jeho licenci (profil v Pramenech, krok cesty pod popiskem Příběhu).
import { VYSTRIZKY } from '../../src/lib/svety';
import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const KOREN = join(import.meta.dirname, '../..');
const DIST = join(KOREN, 'dist');

function html(slozka: string): string[] {
  return readdirSync(slozka).flatMap((f) => {
    const p = join(slozka, f);
    if (statSync(p).isDirectory()) return f === 'pagefind' || f === '_astro' ? [] : html(p);
    return f.endsWith('.html') ? [p] : [];
  });
}

const dekoduj = (t: string) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/**
 * Náhledy dalších částí bloku Video (film-0, K3): část 2 se vykreslí až po odhadu studenta, takže v sestaveném HTML
 * není; licenci u ní ukazuje přepis části a hlídá ji tests/e2e/video.spec.ts.
 */
function nahledyPozdejsichCasti(): Set<string> {
  const slozka = join(KOREN, 'src/content/bloky');
  return new Set(readdirSync(slozka).filter((f) => f.endsWith('.yaml')).flatMap((f) => {
    const b = parse(readFileSync(join(slozka, f), 'utf8')) as { druh: string; casti?: { nahled: string }[] };
    return b.druh === 'video' ? (b.casti ?? []).slice(1).map((c) => c.nahled) : [];
  }));
}

test('stránka s obrázkem ukazuje jeho licenci a odkaz na zdroj', () => {
  const pozdejsi = nahledyPozdejsichCasti();
  const obrazky: { id: string; soubor: string; licence: string; url: string }[] = parse(readFileSync(join(KOREN, 'src/data/zdroje.yaml'), 'utf8')).obrazky
    .filter((o: { id: string }) => !pozdejsi.has(o.id));
  const chyby: string[] = [];
  let vyskytu = 0;
  for (const s of html(DIST)) {
    const text = dekoduj(readFileSync(s, 'utf8'));
    for (const o of obrazky) {
      // Výstřižek (src/lib/svety.ts) je týž obraz jako soubor v zdroje.yaml a platí pro něj táž licence.
      const vystrizek = VYSTRIZKY[o.id]?.soubor;
      const karta = `class="karta__vystrizek" src="/${vystrizek}"`; // karta v Lidech vede na stránku, kde licence stojí
      if (!text.includes(`src="/${o.soubor}"`) && !(vystrizek && text.includes(`src="/${vystrizek}"`) && !text.includes(karta))) continue;
      vyskytu++;
      if (!text.includes(`>${o.licence}</a>`) || !text.includes(`href="${o.url}"`)) chyby.push(`${s.slice(DIST.length)}: ${o.soubor}`);
    }
  }
  expect(vyskytu).toBeGreaterThanOrEqual(obrazky.length);
  expect(chyby).toEqual([]);
});
