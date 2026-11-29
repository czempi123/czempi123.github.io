#!/usr/bin/env node
// Seznam pravidel před úklidem skillů a plánů (větev uklid-v1, krok S1) a jeho porovnání.
//
//   node scripts/pravidla.mjs                       vypíše seznam (TSV) na výstup
//   node scripts/pravidla.mjs --uloz <soubor>       uloží seznam; existující soubor nepřepíše
//   node scripts/pravidla.mjs --porovnej <soubor>   vypíše řádky seznamu, které už nejsou doslova
//                                                   nikde ve skills/, v docs/ (mimo docs/archiv/
//                                                   a docs/revize/uklid-v1-*) ani v CLAUDE.md
//
// Pravidlo je každý odrážkový a číslovaný řádek a každý řádek tabulky (bez oddělovače pod
// hlavičkou) mimo bloky kódu. Prochází skills/*/SKILL.md, skills/*/references/*.md,
// docs/pouceni.md, CLAUDE.md, oddíly Katalog aktivit a Pravidla pestrosti v
// docs/plany/po-auditu.md a oddíl Kontrola kurikula v docs/plany/kurikulum.md.
// Otisk je SHA-1 normalizovaného textu: bez odrážky a čísla, mezery sjednocené.
// Porovnání hledá otisk mezi všemi řádky souborů .md v uvedených místech, ať jsou
// odrážkou, číslem, nebo obyčejným odstavcem.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const koren = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const ODDILY = [
  { soubor: 'docs/plany/po-auditu.md', nadpisy: ['Katalog aktivit', 'Pravidla pestrosti'] },
  { soubor: 'docs/plany/kurikulum.md', nadpisy: ['Kontrola kurikula'] },
];

const ODRAZKA = /^\s*(?:[-*+]|\d+[.)])\s+/;
const ODDELOVAC = /^\s*\|[\s:|-]+$/;

function normalizuj(radek) {
  return radek.normalize('NFC').replace(ODRAZKA, '').replace(/\s+/g, ' ').trim();
}

function otisk(text) {
  return createHash('sha1').update(text).digest('hex').slice(0, 16);
}

function jePravidlo(radek) {
  if (ODRAZKA.test(radek)) return normalizuj(radek) !== '';
  return /^\s*\|/.test(radek) && !ODDELOVAC.test(radek);
}

function cti(cesta) {
  return readFileSync(join(koren, cesta), 'utf8').split(/\r?\n/);
}

// Vrátí čísla řádků (od 1), které leží v oddílech s danými nadpisy.
function radkyOddilu(radky, nadpisy) {
  const v = new Set();
  let uroven = 0;
  radky.forEach((radek, i) => {
    const nadpis = /^(#{1,6})\s+(.*?)\s*$/.exec(radek);
    if (nadpis) {
      const u = nadpis[1].length;
      if (uroven && u <= uroven) uroven = 0;
      if (nadpisy.includes(nadpis[2])) uroven = u;
      return;
    }
    if (uroven) v.add(i + 1);
  });
  return v;
}

function zdroje() {
  const seznam = [];
  const skilly = readdirSync(join(koren, 'skills'))
    .filter((d) => statSync(join(koren, 'skills', d)).isDirectory())
    .sort();
  for (const d of skilly) {
    if (existsSync(join(koren, 'skills', d, 'SKILL.md'))) seznam.push({ soubor: `skills/${d}/SKILL.md` });
    const ref = join(koren, 'skills', d, 'references');
    if (existsSync(ref)) {
      for (const f of readdirSync(ref).filter((f) => f.endsWith('.md')).sort()) {
        seznam.push({ soubor: `skills/${d}/references/${f}` });
      }
    }
  }
  seznam.push({ soubor: 'docs/pouceni.md' }, { soubor: 'CLAUDE.md' }, ...ODDILY);
  return seznam;
}

function seznamPravidel() {
  const vystup = [];
  for (const { soubor, nadpisy } of zdroje()) {
    const radky = cti(soubor);
    const povolene = nadpisy ? radkyOddilu(radky, nadpisy) : null;
    let kod = false;
    radky.forEach((radek, i) => {
      if (/^\s*(```|~~~)/.test(radek)) {
        kod = !kod;
        return;
      }
      if (kod || (povolene && !povolene.has(i + 1)) || !jePravidlo(radek)) return;
      const text = normalizuj(radek);
      vystup.push([soubor, i + 1, otisk(text), Array.from(text).slice(0, 80).join('').replace(/\t/g, ' ')]);
    });
  }
  return vystup;
}

function vsechnyMd(slozka, vysledek = []) {
  for (const polozka of readdirSync(join(koren, slozka)).sort()) {
    const cesta = `${slozka}/${polozka}`;
    if (cesta === 'docs/archiv' || cesta.startsWith('docs/revize/uklid-v1-')) continue;
    const s = statSync(join(koren, cesta));
    if (s.isDirectory()) vsechnyMd(cesta, vysledek);
    else if (polozka.endsWith('.md')) vysledek.push(cesta);
  }
  return vysledek;
}

function porovnej(soubor) {
  const otisky = new Set();
  for (const f of [...vsechnyMd('skills'), ...vsechnyMd('docs'), 'CLAUDE.md']) {
    for (const radek of cti(f)) otisky.add(otisk(normalizuj(radek)));
  }
  const radky = readFileSync(resolve(soubor), 'utf8').split(/\r?\n/).slice(1).filter(Boolean);
  const chybi = radky.map((r) => r.split('\t')).filter(([, , o]) => !otisky.has(o));
  if (!chybi.length) {
    console.log(`Všech ${radky.length} řádků seznamu je doslova na místě.`);
    return 0;
  }
  console.log(`Doslova chybí ${chybi.length} z ${radky.length} řádků:`);
  for (const [f, r, , zacatek] of chybi) console.log(`${f}:${r}\t${zacatek}`);
  return 1;
}

const [prepinac, soubor] = process.argv.slice(2);
if (prepinac === '--porovnej') {
  if (!soubor) throw new Error('Chybí soubor se seznamem: --porovnej <soubor>');
  process.exit(porovnej(soubor));
}
const tsv = ['soubor\tradek\totisk\tzacatek', ...seznamPravidel().map((r) => r.join('\t'))].join('\n') + '\n';
if (prepinac === '--uloz') {
  if (!soubor) throw new Error('Chybí cílový soubor: --uloz <soubor>');
  if (existsSync(resolve(soubor))) {
    console.error(`${soubor} už existuje; seznam pravidel před se nepřepisuje.`);
    process.exit(1);
  }
  writeFileSync(resolve(soubor), tsv);
  console.log(`Uloženo ${tsv.split('\n').length - 2} řádků do ${relative(process.cwd(), resolve(soubor))}.`);
} else {
  process.stdout.write(tsv);
}
