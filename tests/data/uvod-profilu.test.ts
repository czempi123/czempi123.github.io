// Na telefonu stojí hned za prvním odstavcem úvodu popisek „Proč …?“ a lišta Obsah (ListyProfilu.astro). Odstavec, který
// uvozuje citát dvojtečkou, by od něj proto byl odříznutý: uvozovací věta patří do druhého odstavce.
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';

const SLOZKA = 'src/content/osobnosti';

describe('úvod profilu na telefonu', () => {
  it.each(readdirSync(SLOZKA).filter((f) => f.endsWith('.mdx')))('%s: první odstavec nekončí dvojtečkou', (soubor) => {
    const text = readFileSync(`${SLOZKA}/${soubor}`, 'utf8');
    const prvni = text.match(/<div class="uvod[^>]*>\s*([\s\S]*?)\n\s*\n/)?.[1].trim();
    if (prvni) expect(prvni).not.toMatch(/:$/);
  });
});
