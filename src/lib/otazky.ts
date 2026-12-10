// Velké otázky: adresa stránky, pořadí hlasů na časové ose a kontrola hlasů proti datům.
// Čisté funkce; data dodává Astro z kolekce otazky a z src/data (lide.yaml, zdroje.yaml).
import type { TOsoba } from './schema';
import { interval } from './casy';

export interface Hlas {
  /** id osoby v lide.yaml */
  osoba: string;
  /** jak by naložil s úvodním případem (jedna až dvě věty) */
  odpoved?: string;
  /** proč to tak viděl (2–4 věty, odstavce dělí prázdný řádek) */
  myslenka?: string;
  /** id citátu v zdroje.yaml (volitelně) */
  citat?: string;
  /** prameny věty (id v zdroje.yaml › prameny); pramen citátu se doplní sám */
  zdroje?: string[];
}

/** Otázka má vlastní stránku, jakmile má aspoň jeden hlas. */
export const maStranku = (o: { hlasy?: Hlas[] }) => (o.hlasy?.length ?? 0) > 0;

/** Stránka otázky, nebo (dokud ji otázka nemá) kotva v přehledu /otazky/. */
export const adresaOtazky = (id: string, o: { hlasy?: Hlas[] }) => (maStranku(o) ? `/otazka/${id}/` : `/otazky/#${id}`);

/** Klíče v deníku: první názor, odpověď na konci, stav „přeskočeno“ a volba na ose hlasů (stav bloku). */
export const klicOtazky = (id: string) => ({
  prvni: `otazka-${id}-prvni`,
  ted: `otazka-${id}-ted`,
  stav: `otazka-${id}`,
  osa: `otazka-${id}-osa`,
});

/** Hlasy seřazené podle začátku života (kdo žil dřív, je výš). Stejný rok drží pořadí zápisu. */
export function seradHlasy<H extends Hlas>(hlasy: H[], osoby: Map<string, Pick<TOsoba, 'narozen' | 'zemrel' | 'aktivni'>>): H[] {
  const zacatek = (h: H) => {
    const o = osoby.get(h.osoba);
    const i = o ? interval(o) : null;
    return i ? i[0] : Number.POSITIVE_INFINITY;
  };
  return hlasy.map((h, i) => ({ h, i })).sort((a, b) => zacatek(a.h) - zacatek(b.h) || a.i - b.i).map((x) => x.h);
}

/**
 * Chyby hlasů: neznámá osoba, neznámý citát nebo pramen, citát jiné osoby, osoba dvakrát.
 * Prázdný seznam = v pořádku. Sestavení stránky otázky se při chybě zastaví.
 */
export function chybyHlasu(
  otazka: string,
  hlasy: Hlas[],
  osoby: Map<string, unknown>,
  citaty: Map<string, { osoba?: string }>,
  prameny: Map<string, unknown> = new Map(),
): string[] {
  const chyby: string[] = [];
  const videno = new Set<string>();
  for (const h of hlasy) {
    if (!osoby.has(h.osoba)) chyby.push(`Otázka „${otazka}“: osoba „${h.osoba}“ není v lide.yaml.`);
    if (videno.has(h.osoba)) chyby.push(`Otázka „${otazka}“: osoba „${h.osoba}“ má dva hlasy.`);
    videno.add(h.osoba);
    for (const z of h.zdroje ?? []) {
      if (!prameny.has(z)) chyby.push(`Otázka „${otazka}“: pramen „${z}“ u osoby „${h.osoba}“ není v zdroje.yaml.`);
    }
    if (h.citat) {
      const c = citaty.get(h.citat);
      if (!c) chyby.push(`Otázka „${otazka}“: citát „${h.citat}“ není v zdroje.yaml.`);
      else if (c.osoba && c.osoba !== h.osoba) chyby.push(`Otázka „${otazka}“: citát „${h.citat}“ patří osobě „${c.osoba}“, ne „${h.osoba}“.`);
    }
  }
  return chyby;
}

/** Možnost úvodního případu a myslitelé, kteří ji drží (id osob z hlasů stránky). */
export interface Moznost {
  text: string;
  zastanci: string[];
}

/**
 * Chyby možností úvodního případu: zastánce, který na stránce nemá hlas, a hlas, který nedrží žádnou možnost.
 * Že každá možnost zastánce má, hlídá schéma (aspoň jeden). Prázdný seznam = v pořádku.
 */
export function chybyMoznosti(otazka: string, moznosti: Moznost[], hlasy: Pick<Hlas, 'osoba'>[]): string[] {
  const chyby: string[] = [];
  const sHlasem = new Set(hlasy.map((h) => h.osoba));
  const drzi = new Set<string>();
  moznosti.forEach((m, i) => {
    if (!m.zastanci.length) chyby.push(`Otázka „${otazka}“: možnost ${i + 1} „${m.text}“ nemá zastánce.`);
    for (const z of m.zastanci) {
      drzi.add(z);
      if (!sHlasem.has(z)) chyby.push(`Otázka „${otazka}“: zastánce „${z}“ možnosti ${i + 1} nemá na stránce hlas.`);
    }
  });
  for (const h of hlasy) if (!drzi.has(h.osoba)) chyby.push(`Otázka „${otazka}“: hlas „${h.osoba}“ nedrží žádnou možnost úvodního případu.`);
  return chyby;
}

/** První odstavec úvodu bez značek Markdownu (MDX komponenty a komentáře vynechá). */
export function prvniOdstavec(telo: string): string {
  const odstavce = telo
    .split(/\n\s*\n/)
    .map((o) => o.trim())
    .filter((o) => o && !o.startsWith('{/*') && !o.startsWith('import '))
    .map((o) => o.replace(/<[^>]+>/g, '').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  return odstavce[0] ?? '';
}

/**
 * Chyby stránky jen s hlasy (jenHlasy): úvod otevírá otázkou, ne „Představ si…“; možnosti úvodního případu jsou
 * a každá má zastánce; hlas mají jen lidé s vlastní stránkou (portrét, profil nebo medailonek). Prázdný seznam = v pořádku.
 */
export function chybyJenHlasy(
  otazka: string,
  o: { hlasy: Pick<Hlas, 'osoba'>[]; moznosti?: Moznost[] },
  telo: string,
  maStrankuOsoba: (id: string) => boolean,
): string[] {
  const chyby: string[] = [];
  const uvod = prvniOdstavec(telo);
  if (/^představ si/i.test(uvod)) chyby.push(`Otázka „${otazka}“: stránka jen s hlasy otevírá otázkou, ne „Představ si…“.`);
  const prvniVeta = uvod.match(/^[^.?!…]*[.?!…]/)?.[0] ?? uvod;
  if (!prvniVeta.trim().endsWith('?')) chyby.push(`Otázka „${otazka}“: první věta úvodu stránky jen s hlasy je otázka.`);
  if (!o.moznosti?.length) chyby.push(`Otázka „${otazka}“: stránka jen s hlasy potřebuje možnosti úvodního případu.`);
  else chyby.push(...chybyMoznosti(otazka, o.moznosti, o.hlasy));
  for (const h of o.hlasy) {
    if (!maStrankuOsoba(h.osoba)) chyby.push(`Otázka „${otazka}“: „${h.osoba}“ nemá vlastní stránku, na stránce jen s hlasy hlas mít nesmí.`);
  }
  return chyby;
}
