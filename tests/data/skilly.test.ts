// Skilly ve skills/ (větev uklid-v1): SKILL.md nejvýš 8 000 B, odkazy na reference vedou
// na existující soubory a každá reference má odkaz ze svého SKILL.md.
import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKILLY = 'skills';
const LIMIT = 8000;
const ODKAZ = /skills\/[a-z0-9-]+\/references\/[a-z0-9-]+\.md/g;

const skilly = readdirSync(SKILLY).filter((s) => statSync(join(SKILLY, s)).isDirectory());

function souboryMd(slozka: string): string[] {
  if (!existsSync(slozka)) return [];
  return readdirSync(slozka).flatMap((jmeno) => {
    const cesta = join(slozka, jmeno);
    if (statSync(cesta).isDirectory()) return souboryMd(cesta);
    return jmeno.endsWith('.md') ? [cesta] : [];
  });
}

describe('skilly', () => {
  it('jich je devět a každý má SKILL.md', () => {
    expect(skilly.length).toBe(9);
    for (const s of skilly) expect(existsSync(join(SKILLY, s, 'SKILL.md')), s).toBe(true);
  });

  it.each(skilly)('%s/SKILL.md má nejvýš 8 000 B', (s) => {
    const velikost = statSync(join(SKILLY, s, 'SKILL.md')).size;
    expect(velikost, `${s}/SKILL.md má ${velikost} B`).toBeLessThanOrEqual(LIMIT);
  });

  it('každý odkaz na referenci ve skills/, v docs/pouceni.md a v docs/pouceni/ vede na existující soubor', () => {
    const soubory = [...souboryMd(SKILLY), 'docs/pouceni.md', ...souboryMd('docs/pouceni')];
    const mrtve: string[] = [];
    for (const soubor of soubory) {
      readFileSync(soubor, 'utf8')
        .split('\n')
        .forEach((radek, i) => {
          for (const odkaz of radek.match(ODKAZ) ?? []) {
            if (!existsSync(odkaz)) mrtve.push(`${soubor}:${i + 1} → ${odkaz}`);
          }
        });
    }
    expect(mrtve).toEqual([]);
  });

  it('každá reference má odkaz ze svého SKILL.md', () => {
    const bezOdkazu: string[] = [];
    for (const s of skilly) {
      const slozka = join(SKILLY, s, 'references');
      if (!existsSync(slozka)) continue;
      const skill = readFileSync(join(SKILLY, s, 'SKILL.md'), 'utf8');
      for (const jmeno of readdirSync(slozka).filter((j) => j.endsWith('.md'))) {
        const cesta = `skills/${s}/references/${jmeno}`;
        if (!skill.includes(cesta)) bezOdkazu.push(cesta);
      }
    }
    expect(bezOdkazu).toEqual([]);
  });
});
