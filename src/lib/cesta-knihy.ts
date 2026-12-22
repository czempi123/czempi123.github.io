// Cesta knihy (celek 14, K1): čistá logika bloku bez DOM a bez mapy (ostrov ji importuje, proto nesmí táhnout
// src/lib/mapa.ts s node:fs). Geometrie je v jednotkách výřezu (viewBox): úseky cesty jako mírné oblouky,
// bod na oblouku pro let knihy, strana popisku a věta pro čtečku. Výřez a body počítá při sestavení
// src/lib/cesta-knihy-mapa.ts.

const NBSP = ' ';

export type Bod = [number, number];

/** Zastávka, jak ji dostane ostrov: místo už v pixelech výřezu, rok jako text. */
export interface ZastavkaOstrova {
  nazev: string;
  /** místo v 6. pádu („v Bagdádu“) pro větu čtečky */
  kde: string;
  xy: Bod;
  rok: string;
  kdo?: string;
  veta: string;
  odbocka: boolean;
}

/** Úsek letu knihy: z bodu do bodu; odbočka se kreslí čárkovaně a týmž obloukem tam i zpět. */
export interface Usek {
  a: Bod;
  b: Bod;
  odbocka: boolean;
}

/** „335 př. n. l.“, „asi 830“, „1277“: n. l. jen u let před naším letopočtem, jako v textech středověku. */
export function rokZastavky(rok: number, priblizne = false): string {
  if (rok === 0) throw new Error('Rok 0 neexistuje.');
  const r = rok < 0 ? `${-rok}${NBSP}př.${NBSP}n.${NBSP}l.` : String(rok);
  return priblizne ? `asi${NBSP}${r}` : r;
}

/** Index hlavní zastávky, ze které odbočka vede (u hlavní zastávky ona sama). */
export function rodic(zastavky: Pick<ZastavkaOstrova, 'odbocka'>[], i: number): number {
  let j = i;
  while (j > 0 && zastavky[j].odbocka) j--;
  return j;
}

/**
 * Úseky letu ze zastávky `z` na sousední zastávku `kam` (o jednu dál nebo zpět). Z odbočky se kniha vrací
 * na hlavní cestu přes zastávku, ze které odbočila. Na stejné místo (Paříž 1210 a 1277) žádný úsek.
 */
export function useky(zastavky: Pick<ZastavkaOstrova, 'xy' | 'odbocka'>[], z: number, kam: number): Usek[] {
  if (Math.abs(kam - z) !== 1) throw new Error('Kniha letí jen na sousední zastávku.');
  if (kam < z) return useky(zastavky, kam, z).reverse().map((u) => ({ a: u.b, b: u.a, odbocka: u.odbocka }));
  const ted = zastavky[z];
  const dalsi = zastavky[kam];
  const vysledek: Usek[] = [];
  if (ted.odbocka) {
    const r = zastavky[rodic(zastavky, z)];
    vysledek.push({ a: ted.xy, b: r.xy, odbocka: true });
    vysledek.push({ a: r.xy, b: dalsi.xy, odbocka: !!dalsi.odbocka });
  } else vysledek.push({ a: ted.xy, b: dalsi.xy, odbocka: !!dalsi.odbocka });
  return vysledek.filter((u) => Math.hypot(u.b[0] - u.a[0], u.b[1] - u.a[1]) > 0.5);
}

/** Všechny úseky, které kniha už prošla, až po zastávku `n` (pro kreslení prošlé cesty). */
export function prosleUseky(zastavky: Pick<ZastavkaOstrova, 'xy' | 'odbocka'>[], n: number): Usek[] {
  const vse: Usek[] = [];
  for (let i = 0; i < n; i++) vse.push(...useky(zastavky, i, i + 1));
  return vse;
}

/**
 * Řídicí bod oblouku: kolmo ke středu úseku o `ohyb` jeho délky. Hlavní cesta ohýbá podle směru, takže cesta
 * tam a zpět (Bagdád, Buchara, Bagdád) dá smyčku. Odbočka ohýbá vždy stejně, aby tam i zpět ležela na sobě.
 */
export function ridiciBod(u: Usek, ohyb = 0.14): Bod {
  let [a, b] = [u.a, u.b];
  if (u.odbocka && (a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]))) [a, b] = [b, a];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  return [Math.round(((a[0] + b[0]) / 2 + dy * ohyb) * 10) / 10, Math.round(((a[1] + b[1]) / 2 - dx * ohyb) * 10) / 10];
}

/** Cesta SVG úseku (kvadratický oblouk). */
export function cestaUseku(u: Usek): string {
  const c = ridiciBod(u);
  return `M${u.a[0]} ${u.a[1]} Q${c[0]} ${c[1]} ${u.b[0]} ${u.b[1]}`;
}

/** Bod na oblouku úseku v čase t ∈ [0, 1]. */
export function bodNaUseku(u: Usek, t: number): Bod {
  const c = ridiciBod(u);
  const s = 1 - t;
  return [s * s * u.a[0] + 2 * s * t * c[0] + t * t * u.b[0], s * s * u.a[1] + 2 * s * t * c[1] + t * t * u.b[1]];
}

/** Délka úseku (stačí přímá vzdálenost: oblouk je mírný). */
export const delkaUseku = (u: Usek) => Math.hypot(u.b[0] - u.a[0], u.b[1] - u.a[1]);

/** Plynulý rozjezd a dojezd letu. */
export const plynule = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Popisek místa stojí na straně od druhého zvýrazněného bodu (běžící a příští zastávka), u kraje výřezu
 * dovnitř. Bez druhého bodu vpravo, jen v pravé čtvrtině vlevo.
 */
export function stranaPopisku(xy: Bod, jiny: Bod | undefined, sirka: number): 'vpravo' | 'vlevo' {
  if (xy[0] > sirka * 0.8) return 'vlevo';
  if (xy[0] < sirka * 0.12) return 'vpravo';
  if (jiny && Math.abs(jiny[0] - xy[0]) > 1) return jiny[0] > xy[0] ? 'vlevo' : 'vpravo';
  return 'vpravo';
}

/** Je bod (konec tažení) dost blízko cíle, aby se kniha zachytila? */
export const vZachytu = (bod: Bod, cil: Bod, polomer: number) => Math.hypot(bod[0] - cil[0], bod[1] - cil[1]) <= polomer;

/** Co uslyší čtečka po příletu: „Zastávka 3 z 10: Bagdád, asi 830. Kdo. Věta.“ */
export function vetaZastavky(z: Pick<ZastavkaOstrova, 'nazev' | 'rok' | 'kdo' | 'veta' | 'odbocka'>, n: number, pocet: number): string {
  const druh = z.odbocka ? 'Odbočka' : 'Zastávka';
  return `${druh} ${n} z ${pocet}: ${z.nazev}, ${z.rok}. ${z.kdo ? `${z.kdo}. ` : ''}${z.veta}`;
}

/** Uložený stav bloku: index zastávky, kam student došel; cokoli rozbitého znamená začátek. */
export function platnyStavKnihy(s: unknown, pocet: number): number {
  const n = (s as { n?: unknown } | null | undefined)?.n;
  return typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < pocet ? n : 0;
}

/** Počet slov věty (kontrola do 25 slov). */
export const slovVety = (veta: string) => veta.trim().split(/\s+/).filter(Boolean).length;
