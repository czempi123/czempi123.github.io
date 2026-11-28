// Logika bloku Video (větev film-0, K3; docs/plany/film-0.md › Blok Video) bez DOM: adresa přehrávače, kontrola id,
// co je odemčené podle stavu, platný stav z deníku a text zápisu. Ostrov: src/components/ostrovy/Video.svelte.
// Přehrávač je výjimka z pravidla „nic zvenku za běhu“ (CLAUDE.md › Technika): vlastní video na YouTube
// (youtube-nocookie.com) se načte až po klepnutí studenta.
// Bez závislostí: soubor jde do ostrovu (žádné zod v prohlížeči); schéma bere ID_VIDEA odsud.

/** Id videa na YouTube: 11 znaků z A–Z, a–z, 0–9, _ a -. */
export const ID_VIDEA = /^[A-Za-z0-9_-]{11}$/;

/** Atribut allow přehrávače: autoplay (klepnutí je čin studenta) a celá obrazovka kvůli titulkům na telefonu. */
export const ALLOW_PREHRAVACE = 'autoplay; encrypted-media; picture-in-picture; fullscreen';

/** Je to id videa na YouTube (11 znaků z A–Z, a–z, 0–9, _ a -)? */
export function jeIdVidea(id: unknown): id is string {
  return typeof id === 'string' && ID_VIDEA.test(id);
}

/**
 * Adresa přehrávače: youtube-nocookie.com, bez doporučení cizích kanálů (rel=0), na telefonu v řádku stránky
 * (playsinline=1) a rovnou hraje (autoplay=1), aby student nemusel klepat dvakrát. Neplatné id zastaví sestavení.
 */
export function adresaPrehravace(id: string): string {
  if (!jeIdVidea(id)) throw new Error(`Id videa „${id}“ není platné id YouTube (11 znaků).`);
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&autoplay=1`;
}

/** Délka na tlačítku: „asi minuta“ (45 až 80 s), „17 sekund“, „asi 3 minuty“. */
export function delkaVidea(s: number): string {
  if (s < 45) {
    const n = Math.max(1, Math.round(s));
    return `${n} ${n === 1 ? 'sekunda' : n <= 4 ? 'sekundy' : 'sekund'}`;
  }
  if (s <= 80) return 'asi minuta';
  const m = Math.round(s / 60);
  return `asi ${m} ${m <= 4 ? 'minuty' : 'minut'}`;
}

/** Uložený stav bloku v deníku (blok podle id). */
export interface StavVidea {
  /** zvolený tip (index), nebo null */
  tip: number | null;
  /** odhad vlastními slovy */
  odhad: string;
  /** student otevřel část 2 (přehrávač nebo přepis): zpětná vazba tipu a Augustinova věta zůstanou i po obnovení */
  videl2: boolean;
}

export const PRAZDNY_STAV: StavVidea = { tip: null, odhad: '', videl2: false };

/** Neplatný nebo cizí stav zahodí (tip mimo rozsah, chybějící pole); prázdný stav vrátí jako undefined. */
export function platnyStavVidea(s: unknown, pocetTipu: number): StavVidea | undefined {
  if (!s || typeof s !== 'object') return undefined;
  const o = s as Record<string, unknown>;
  const tip = o.tip === null || o.tip === undefined ? null : o.tip;
  if (tip !== null && !(Number.isInteger(tip) && (tip as number) >= 0 && (tip as number) < pocetTipu)) return undefined;
  const stav: StavVidea = {
    tip: tip as number | null,
    odhad: typeof o.odhad === 'string' ? o.odhad.trim() : '',
    videl2: o.videl2 === true,
  };
  return maOdhad(stav) ? stav : undefined;
}

/** Má student odhad (tip nebo vlastní slova)? */
export function maOdhad(s: Pick<StavVidea, 'tip' | 'odhad'>): boolean {
  return s.tip !== null || s.odhad.trim() !== '';
}

/** Co blok ukazuje: podle počtu částí, uloženého stavu a toho, jestli student otevřel část 1 (video nebo přepis). */
export interface Odemceno {
  /** prostor na zamyšlení s tipy a polem (jen u dvou částí, po otevření části 1, dokud odhad není uložený) */
  prostor: boolean;
  /** část 2 s náhledem, přehrávačem a přepisem */
  cast2: boolean;
  /** pod částí 2 Tvůj odhad */
  odhad: boolean;
  /** zpětná vazba tipu a věta části 2 vedle odhadu (až po otevření části 2) */
  zpetna: boolean;
}

export function odemceno(pocetCasti: number, stav: StavVidea, otevreno1: boolean): Odemceno {
  if (pocetCasti < 2) return { prostor: false, cast2: false, odhad: false, zpetna: false };
  const ma = maOdhad(stav);
  return { prostor: !ma && otevreno1, cast2: ma, odhad: ma, zpetna: ma && stav.videl2 };
}

/** Text zápisu v deníku: tip a vlastní slova za sebou („Kvůli partě. Chtěli se předvést.“). */
export function odpovedOdhadu(tip: string | undefined, odhad: string): string {
  const slova = odhad.trim();
  const t = tip?.trim() ?? '';
  if (!t) return slova;
  if (!slova) return t;
  return `${/[.!?…]$/.test(t) ? t : `${t}.`} ${slova}`;
}

/** Nadpis zápisu v deníku: „Augustinovy hrušky: Proč to udělali?“. */
export const nadpisZapisu = (nazev: string, otazka: string) => `${nazev}: ${otazka}`;
