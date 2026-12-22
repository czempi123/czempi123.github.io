// Menší verze obrázků pro telefon: ke každému public/obrazky/<jméno>.jpg vyrobí public/obrazky/w/<jméno>-<šířka>.webp.
// Originál se nemění a zůstává jako záloha pro prohlížeče bez WebP. Hotové verze, které jsou novější než originál, přeskočí.
// Použití po přidání nebo výměně obrázku: npm run obrazky   (všechny znovu: npm run obrazky -- --znovu)
import { mkdirSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { SIRKY, variantaObrazku } from '../src/lib/obrazky.js';

const PUBLIC = join(import.meta.dirname, '../public');
const znovu = process.argv.includes('--znovu');
mkdirSync(join(PUBLIC, 'obrazky/w'), { recursive: true });
let hotovo = 0;
for (const soubor of readdirSync(join(PUBLIC, 'obrazky')).filter((f) => /\.jpe?g$/.test(f))) {
  const zdroj = join(PUBLIC, 'obrazky', soubor);
  for (const sirka of SIRKY) {
    const cil = join(PUBLIC, variantaObrazku(`obrazky/${soubor}`, sirka));
    if (!znovu && existsSync(cil) && statSync(cil).mtimeMs >= statSync(zdroj).mtimeMs) continue;
    // Menší originál se nezvětšuje: srcset pak nese skutečně nejvyšší kvalitu, kterou máme.
    await sharp(zdroj).rotate().resize({ width: sirka, withoutEnlargement: true }).webp({ quality: 78 }).toFile(cil);
    hotovo++;
  }
}
console.log(`Hotovo: ${hotovo} nových souborů v public/obrazky/w/.`);
