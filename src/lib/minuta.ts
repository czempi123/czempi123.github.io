// Minuta ve vzduchu: časovač pro pokus Létající člověk (celek 14, K2). Student zavře oči a nechá běžet minutu;
// odpočet jde zastavit a pustit. Čas se počítá z okamžiku konce, ne z tiků, takže sedí i ve skryté záložce.
// Stav, texty a geometrie kresby; ostrov src/components/ostrovy/Minuta.svelte, testy tests/data/minuta.test.ts.
// Podklad: docs/podklady/celek-14-navrh.md › l) Pokus Létající člověk, krok 2.

export const DELKA_MINUTY = 60_000;

export type Faze = 'pripraveno' | 'bezi' | 'zastaveno' | 'konec';

export interface StavMinuty {
  faze: Faze;
  /** zbývající milisekundy ve chvíli posledního zastavení (u běžící minuty se nepoužívá) */
  zbyva: number;
  /** okamžik konce běžící minuty (ms podle hodin, které ostrov předává) */
  konecV?: number;
}

export function novaMinuta(delka = DELKA_MINUTY): StavMinuty {
  return { faze: 'pripraveno', zbyva: delka };
}

/** Kolik milisekund zbývá v okamžiku `ted`. */
export function zbyvaMs(s: StavMinuty, ted: number): number {
  if (s.faze === 'bezi') return Math.max(0, (s.konecV ?? ted) - ted);
  if (s.faze === 'konec') return 0;
  return s.zbyva;
}

/** Začít nebo pokračovat. */
export function pustit(s: StavMinuty, ted: number): StavMinuty {
  if (s.faze !== 'pripraveno' && s.faze !== 'zastaveno') return s;
  return { faze: 'bezi', zbyva: s.zbyva, konecV: ted + s.zbyva };
}

export function zastavit(s: StavMinuty, ted: number): StavMinuty {
  if (s.faze !== 'bezi') return s;
  const zbyva = zbyvaMs(s, ted);
  return zbyva > 0 ? { faze: 'zastaveno', zbyva } : { faze: 'konec', zbyva: 0 };
}

/** Tik hodin: běžící minuta, které vypršel čas, skončí. */
export function tik(s: StavMinuty, ted: number): StavMinuty {
  if (s.faze === 'bezi' && zbyvaMs(s, ted) <= 0) return { faze: 'konec', zbyva: 0 };
  return s;
}

/** Celé sekundy, které ukazuje číslo: 0,2 s zbývá jako „0:01“, nula až na konci. */
export function sekund(ms: number): number {
  return Math.max(0, Math.ceil(ms / 1000));
}

/** „1:00“, „0:42“, „0:05“. */
export function casCislem(ms: number): string {
  const s = sekund(ms);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** „zbývá 1 sekunda“, „zbývají 3 sekundy“, „zbývá 42 sekund“, „zbývá celá minuta“. */
export function zbyvaSlovy(ms: number): string {
  const s = sekund(ms);
  if (s >= 60) return s === 60 ? 'zbývá celá minuta' : `zbývá ${s} sekund`;
  if (s === 1) return 'zbývá 1 sekunda';
  if (s >= 2 && s <= 4) return `zbývají ${s} sekundy`;
  return `zbývá ${s} sekund`;
}

/** Podíl zbývajícího času (1 na začátku, 0 na konci) pro oblouk kolem kresby. */
export function podil(ms: number, delka = DELKA_MINUTY): number {
  return Math.min(1, Math.max(0, ms / delka));
}

export const POKYN_MINUTY =
  'Sedni si pohodlně a zavři oči. Minutu se nehýbej a zkus necítit židli pod sebou, podlahu ani vlastní ruce. Až minuta skončí, najdeš tu otázku.';

export const OTAZKA_MINUTY = 'Minuta je pryč, otevři oči. Co jsi celou tu dobu věděl jistě, i když jsi nic necítil?';

/** Text pod kresbou: popis obrázku pro čtečky a zároveň to, co čtečka ohlásí (aria-live). Každou sekundu se nemění. */
export function popisMinuty(s: StavMinuty): string {
  switch (s.faze) {
    case 'pripraveno':
      return POKYN_MINUTY;
    case 'bezi':
      return 'Minuta běží. Zavři oči a nehýbej se.';
    case 'zastaveno':
      return `Minuta stojí, ${zbyvaSlovy(s.zbyva)}. Pokračuj, až budeš chtít.`;
    case 'konec':
      return OTAZKA_MINUTY;
  }
}

/** Popisek hlavního tlačítka; na konci žádné není, zbývá jen Začít znovu. */
export function tlacitkoMinuty(f: Faze): string | null {
  if (f === 'pripraveno') return 'Začít minutu';
  if (f === 'bezi') return 'Zastavit';
  if (f === 'zastaveno') return 'Pokračovat';
  return null;
}

// Kresba: plátno 340 × 240 jednotek. Člověk visí ve vzduchu s rukama a nohama od sebe, oči zakryté páskou.
export const PLATNO_MINUTY = { sirka: 340, vyska: 240 };
/** Kruh kolem člověka: oblouk ukazuje, kolik z minuty zbývá. */
export const KRUH_MINUTY = { x: 170, y: 120, r: 96 };
export const CLOVEK = { x: 170, hlavaY: 72, hlavaR: 10 };
