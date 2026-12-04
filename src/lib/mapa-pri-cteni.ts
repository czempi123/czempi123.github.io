// Mapa při čtení a nálada stránky osobnosti (celek 11, K3; připomínky autora po P8, odpovědi po P9).
// Čisté funkce bez DOM: které kapitoly mají místo a rok, kudy vedou trasy mezi nimi, která kapitola se právě čte
// a jak tmavý je papír v dané poloze čtení. Komponenty: src/components/osobnost/MapaPriCteni.astro (mapa po boku
// textu a lišta na telefonu), src/components/osobnost/NaladaStranky.astro (papír stránky). Testy
// tests/data/mapa-pri-cteni.test.ts.
import { rok as fmtRok } from './casy';
import { obloukTrasy, type Oblouk } from './trasy-mapy';

/** Kapitola z frontmatteru osobnosti (src/lib/osobnost-schema.ts), jen pole, která tu potřebujeme. */
export interface KapitolaCteni {
  cislo: string;
  kotva: string;
  nazev: string;
  stav: 'hotovo' | 'osnova';
  misto?: string;
  rok?: number;
  nalada?: number;
}

/** Krok Mapy při čtení: napsaná kapitola s místem a rokem. */
export interface KrokCteni {
  cislo: string;
  kotva: string;
  nazev: string;
  misto: string;
  rok: number;
}

/** Kapitoly, které Mapa při čtení ukáže: napsané, s místem i rokem. Bez nich se mapa neukáže vůbec. */
export function krokyCteni(kapitoly: readonly KapitolaCteni[]): KrokCteni[] {
  return kapitoly
    .filter((k) => k.stav === 'hotovo' && k.misto && k.rok !== undefined)
    .map((k) => ({ cislo: k.cislo, kotva: k.kotva, nazev: k.nazev, misto: k.misto!, rok: k.rok! }));
}

/** Trasa mezi místy dvou kapitol za sebou; `krok` je index kapitoly, do které trasa vede. */
export interface TrasaCteni {
  od: string;
  kam: string;
  krok: number;
}

/** Trasy mezi kapitolami za sebou. Dvě kapitoly na stejném místě (Milán 03 a 04) trasu nemají, jen jiný rok. */
export function trasyCteni(kroky: readonly KrokCteni[]): TrasaCteni[] {
  const out: TrasaCteni[] = [];
  kroky.forEach((k, i) => {
    if (i > 0 && kroky[i - 1].misto !== k.misto) out.push({ od: kroky[i - 1].misto, kam: k.misto, krok: i });
  });
  return out;
}

/** Oblouky tras ve výřezu (sdílená geometrie mini mapy); trasa mezi body moc blízko u sebe se nekreslí. */
export function obloukyCteni(trasy: readonly TrasaCteni[], xy: ReadonlyMap<string, [number, number]>): (TrasaCteni & Oblouk)[] {
  return trasy.flatMap((t) => {
    const a = xy.get(t.od);
    const b = xy.get(t.kam);
    const o = a && b ? obloukTrasy(a, b) : null;
    return o ? [{ ...t, ...o }] : [];
  });
}

/** Místa kapitol, každé jednou, v pořadí prvního výskytu. */
export function mistaCteni(kroky: readonly KrokCteni[]): string[] {
  return [...new Set(kroky.map((k) => k.misto))];
}

/** „Milán, 386“ a „Athény, 399 př. n. l.“: místo a rok kapitoly pro lištu a popisek mapy. */
export function popisKroku(nazevMista: string, r: number): string {
  return `${nazevMista}, ${fmtRok(r, 'jen-pnl')}`;
}

/** Svislé hrany kapitoly v okně (px od horního okraje okna). */
export interface Hrany {
  nahore: number;
  dole: number;
}

/**
 * Která kapitola se čte: ta, přes kterou vede čára čtení (vodorovná čára v okně). V mezeře mezi kapitolami
 * (blok, kresba) platí kapitola nad ní. Před první kapitolou a za koncem poslední: null.
 */
export function aktivniKrok(hrany: readonly Hrany[], cara: number): number | null {
  if (!hrany.length || cara < hrany[0].nahore || cara >= hrany[hrany.length - 1].dole) return null;
  let i = 0;
  while (i + 1 < hrany.length && hrany[i + 1].nahore <= cara) i++;
  return i;
}

/** Stav trasy pro kapitolu, která se čte: tou právě přišel, už jí prošel, nebo ji má teprve před sebou. */
export type StavTrasy = 'ted' | 'drive' | 'pozdeji';
export function stavTrasy(t: Pick<TrasaCteni, 'krok'>, aktivni: number | null): StavTrasy {
  if (aktivni === null || t.krok > aktivni) return 'pozdeji';
  return t.krok === aktivni ? 'ted' : 'drive';
}

/** Stav místa na mapě: místo právě čtené kapitoly, místo, kterým už prošel, nebo které teprve přijde. */
export function stavMista(misto: string, kroky: readonly KrokCteni[], aktivni: number | null): StavTrasy {
  if (aktivni !== null && kroky[aktivni]?.misto === misto) return 'ted';
  const prvni = kroky.findIndex((k) => k.misto === misto);
  return aktivni !== null && prvni !== -1 && prvni < aktivni ? 'drive' : 'pozdeji';
}

/** Kapitola s náladou a jejími hranami v okně. */
export interface HranyNalady extends Hrany {
  nalada: number;
}

const plynule = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/**
 * Nálada papíru v poloze čtení (0 obyčejný papír až 1 nejtemnější). Před první kapitolou a za poslední je 0;
 * uvnitř kapitoly její nálada. Kolem každé hranice (začátek první, střed mezery mezi kapitolami, konec poslední)
 * se sousední hodnoty plynule prolnou v pásu široké `pas` px na každou stranu. `pas` 0 = skokem (omezený pohyb).
 * Hodnota se skládá z rozdílů na hranicích, takže je spojitá i tam, kde jsou kapitoly kratší než pás.
 */
export function naladaVPoloze(kapitoly: readonly HranyNalady[], cara: number, pas: number): number {
  if (!kapitoly.length) return 0;
  const hranice: { y: number; rozdil: number }[] = [];
  kapitoly.forEach((k, i) => {
    const y = i === 0 ? k.nahore : (kapitoly[i - 1].dole + k.nahore) / 2;
    hranice.push({ y, rozdil: k.nalada - (i === 0 ? 0 : kapitoly[i - 1].nalada) });
  });
  const posledni = kapitoly[kapitoly.length - 1];
  hranice.push({ y: posledni.dole, rozdil: -posledni.nalada });
  let v = 0;
  for (const h of hranice) {
    const t = pas > 0 ? plynule((cara - (h.y - pas)) / (2 * pas)) : cara >= h.y ? 1 : 0;
    v += h.rozdil * t;
  }
  return Math.round(Math.min(1, Math.max(0, v)) * 1000) / 1000;
}
