// Lidé náboženské tradice z dat (celek 11, P7): pole `nabozenstvi` u osoby v lide.yaml.
// Stránka tradice z nich skládá oddíl Lidé v atlasu (src/components/stranka/LideTradice.astro) a medailonek
// i portrét z nich vedou v Kam dál na stránku tradice. Pole `tradice` je civilizace (zapadni, zidovska…):
// k víře vede jen jako záloha pro osobu bez `nabozenstvi` (podklady krestanstvi.md › f).
import type { TOsoba } from './schema';

type OsobaTradice = Pick<TOsoba, 'id' | 'narozen' | 'zemrel' | 'aktivni' | 'nabozenstvi'>;

/** Rok, podle kterého se lidé řadí: narození, jinak začátek činnosti, jinak úmrtí. */
function rokRazeni(o: OsobaTradice): number {
  return o.narozen?.rok ?? o.aktivni?.od ?? o.zemrel?.rok ?? 0;
}

/** Osoby, které se hlásily k tradici a mají v atlasu stránku, seřazené podle narození (při shodě podle dat). */
export function lideTradice<T extends OsobaTradice>(lide: T[], tradice: string, maStranku: (id: string) => boolean): T[] {
  return lide
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.nabozenstvi.includes(tradice) && maStranku(o.id))
    .sort((a, b) => rokRazeni(a.o) - rokRazeni(b.o) || a.i - b.i)
    .map(({ o }) => o);
}

/**
 * Stránka tradice, na kterou vede Kam dál osoby: první id z `nabozenstvi`, které má stránku; bez něj stránka,
 * jejíž frontmatter `tradice` se rovná civilizaci osoby (Filón a judaismus před P7).
 */
export function tradiceOsoby(
  osoba: Pick<TOsoba, 'tradice' | 'nabozenstvi'>,
  stranky: { id: string; tradice?: string }[],
): string | undefined {
  const podleViry = osoba.nabozenstvi.find((n) => stranky.some((s) => s.id === n));
  if (podleViry) return podleViry;
  return stranky.find((s) => s.tradice && s.tradice === osoba.tradice)?.id;
}
