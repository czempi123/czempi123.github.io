// Logika bloku Video (větev film-0, K3; docs/archiv/plany/film-0.md › Blok Video) bez DOM: adresa přehrávače, kontrola id,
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

/** Původ přehrávače: zprávy odjinud blok nebere (Uzavření film-0, nález 1 revize R2). */
export const PUVOD_PREHRAVACE = 'https://www.youtube-nocookie.com';

/** Původ stránky pro parametr origin: jen http(s)://hostitel[:port], jinak nic (parametr se vynechá). */
const PUVOD_STRANKY = /^https?:\/\/[A-Za-z0-9.-]+(:\d{1,5})?$/;

/**
 * Adresa přehrávače: youtube-nocookie.com, bez doporučení cizích kanálů (rel=0), na telefonu v řádku stránky
 * (playsinline=1) a rovnou hraje (autoplay=1), aby student nemusel klepat dvakrát. Neplatné id zastaví sestavení.
 * S původem stránky přidá enablejsapi=1 a origin: přehrávač pak stránce posílá zprávy o stavu (konec videa)
 * bez skriptu YouTube na stránce (Uzavření film-0, nález 1a revize R2).
 */
export function adresaPrehravace(id: string, puvod?: string): string {
  if (!jeIdVidea(id)) throw new Error(`Id videa „${id}“ není platné id YouTube (11 znaků).`);
  const zaklad = `${PUVOD_PREHRAVACE}/embed/${id}?rel=0&playsinline=1&autoplay=1`;
  return puvod && PUVOD_STRANKY.test(puvod) ? `${zaklad}&enablejsapi=1&origin=${encodeURIComponent(puvod)}` : zaklad;
}

/** Zpráva, kterou stránka po načtení přehrávače pošle, aby jí začal posílat stav (protokol widgetu YouTube). */
export const zpravaPoslouchej = (id: number) => JSON.stringify({ event: 'listening', id, channel: 'widget' });

/**
 * Stav přehrávače ze zprávy: onStateChange s číslem, nebo infoDelivery / initialDelivery s info.playerState.
 * -1 nespuštěno, 0 konec, 1 hraje, 2 pauza, 3 načítá, 5 připraveno. Jiná nebo poškozená zpráva vrátí undefined.
 */
export function stavZeZpravy(data: unknown): number | undefined {
  let d: unknown = data;
  if (typeof d === 'string') {
    try {
      d = JSON.parse(d);
    } catch {
      return undefined;
    }
  }
  if (!d || typeof d !== 'object') return undefined;
  const o = d as { event?: unknown; info?: unknown };
  if (o.event === 'onStateChange') return typeof o.info === 'number' && Number.isInteger(o.info) ? o.info : undefined;
  if ((o.event === 'infoDelivery' || o.event === 'initialDelivery') && o.info && typeof o.info === 'object') {
    const s = (o.info as { playerState?: unknown }).playerState;
    return typeof s === 'number' && Number.isInteger(s) ? s : undefined;
  }
  return undefined;
}

/** Zpráva pro blok: přišla z přehrávače youtube-nocookie.com a od vlastního okna iframu (ne od jiného iframu ani stránky). */
export function jeZpravaPrehravace(puvod: string, odkud: unknown, okno: unknown): boolean {
  return puvod === PUVOD_PREHRAVACE && okno != null && odkud === okno;
}

/**
 * Sledování jedné části: konec platí, až když video předtím hrálo (1) nebo se načítalo (3). Úvodní stav
 * v initialDelivery ani stará nula po přetočení přehrávač nezavře.
 */
export interface SledovaniVidea {
  hralo: boolean;
}
export function poZprave(s: SledovaniVidea, stav: number | undefined): { sledovani: SledovaniVidea; konec: boolean } {
  if (stav === undefined) return { sledovani: s, konec: false };
  if (stav === 1 || stav === 3) return { sledovani: { hralo: true }, konec: false };
  if (stav === 0 && s.hralo) return { sledovani: { hralo: false }, konec: true };
  return { sledovani: s, konec: false };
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
