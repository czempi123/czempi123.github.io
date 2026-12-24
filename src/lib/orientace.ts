// Co na mini mapě pomáhá s orientací: města doby, jména řek a krajin (22. 12. 2026). Všechno ustoupí místům života:
// popisek se kreslí, jen když se nepotká s jejich názvy, body, trasami, měřítkem ani s jiným popiskem.
// Čisté funkce v jednotkách výřezu; odhad šířky písma je pro telefon, kde je písmo největší (MiniMapa.astro).
// Testy tests/data/orientace.test.ts, rozložení na stránkách tests/e2e/mini-mapa.spec.ts.
import { naPevnine, projekce, sirkaTextu, type Obdelnik, type Vyrez } from './mapa';
import { KRAJINY_NAVIC, MESTA } from './orientace-mista';
import type { TokReky } from './vodstvo';

type Bod = [number, number];
export interface PopisekMesta { nazev: string; xy: Bod; strana: 'vpravo' | 'vlevo' }
export interface PopisekReky { nazev: string; xy: Bod; uhel: number }
export interface PopisekKrajiny { nazev: string; druh: 'more' | 'krajina'; xy: Bod }
export interface Orientace { mesta: PopisekMesta[]; reky: PopisekReky[]; krajiny: PopisekKrajiny[] }

export interface VstupOrientace {
  vyrez: Vyrez;
  /** rok, ke kterému mapa patří (konec života, u stránky období jeho střed) */
  rok: number;
  /** místa života: jejich body a jména (město téhož jména se neopakuje) */
  mista: readonly { nazev: string; xy: Bod }[];
  /** co už na mapě stojí: řádky popisků, roky tras, měřítko */
  zabrane: readonly Obdelnik[];
  toky: readonly TokReky[];
  /** krajiny a moře období z krajiny.yaml */
  krajiny: readonly { nazev: string; druh: 'more' | 'krajina'; souradnice: readonly number[] }[];
  /** jen krajiny ze vstupu, bez orientačních (vložená mapka Mezitím jinde) */
  jenKrajiny?: boolean;
  /** jen tyhle řeky dostanou jméno; ostatní toky popisky krajin dál obcházejí */
  jmenaRek?: readonly string[];
  /** nejvyšší počty popisků */
  nejvys?: { mesta: number; reky: number; krajiny: number };
  /** zvětšení písma proti mini mapě v Době a lidech (Mapa při čtení je malá) */
  pismo?: number;
}

const OKRAJ = 16;
const potkaji = (a: Obdelnik, b: Obdelnik, mez = 4) => a[0] < b[2] + mez && b[0] < a[2] + mez && a[1] < b[3] + mez && b[1] < a[3] + mez;
const r1 = (n: number) => Math.round(n * 10) / 10;
const kolem = ([x, y]: Bod, r: number): Obdelnik => [x - r, y - r, x + r, y + r];

/** Body oblouku „M x y Q cx cy x y“ (src/lib/trasy-mapy.ts) jako malé obdélníky, ať popisek nestojí na trase. */
export function obdelnikyOblouku(d: string): Obdelnik[] {
  const c = (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  if (c.length !== 6) return [];
  return Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    const f = (a: number, b: number, z: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * z;
    return kolem([f(c[0], c[2], c[4]), f(c[1], c[3], c[5])], 3);
  });
}

/** Jméno podél toku: nejrovnější úsek dost dlouhý na jméno, který se s ničím nepotká. */
function podelToku(t: TokReky, sirka: number, vyska: number, volno: (o: Obdelnik[]) => boolean): { xy: Bod; uhel: number; obdelniky: Obdelnik[] } | null {
  let nej: { cena: number; xy: Bod; uhel: number; obdelniky: Obdelnik[] } | null = null;
  for (const u of t.useky) {
    const s = [0];
    for (let i = 1; i < u.length; i++) s.push(s[i - 1] + Math.hypot(u[i][0] - u[i - 1][0], u[i][1] - u[i - 1][1]));
    const bod = (d: number): Bod => {
      const i = Math.max(1, s.findIndex((x) => x >= d));
      const f = (d - s[i - 1]) / (s[i] - s[i - 1] || 1);
      return [u[i - 1][0] + (u[i][0] - u[i - 1][0]) * f, u[i - 1][1] + (u[i][1] - u[i - 1][1]) * f];
    };
    const celkem = s[s.length - 1];
    for (let z = 0; z + sirka <= celkem; z += 8) {
      let a = bod(z);
      let b = bod(z + sirka);
      if (a[0] > b[0]) [a, b] = [b, a];
      const tetiva = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (tetiva < sirka * 0.8) continue;
      const e: Bod = [(b[0] - a[0]) / tetiva, (b[1] - a[1]) / tetiva];
      const uhel = (Math.atan2(e[1], e[0]) * 180) / Math.PI;
      if (Math.abs(uhel) > 72) continue;
      // Kam tok vystupuje nad spojnici konců: text sedí těsně nad nejvyšším místem, ať ho řeka nepřeškrtne.
      let nad = 0;
      let pod = 0;
      for (let k = 1; k < 8; k++) {
        const q = bod(z + (sirka * k) / 8);
        const v = (q[0] - a[0]) * -e[1] + (q[1] - a[1]) * e[0];
        nad = Math.max(nad, -v);
        pod = Math.max(pod, v);
      }
      if (nad > 9) continue;
      const stred: Bod = [(a[0] + b[0]) / 2 + e[1] * (nad + 5), (a[1] + b[1]) / 2 - e[0] * (nad + 5)];
      const obdelniky = Array.from({ length: 7 }, (_, k): Obdelnik => {
        const x = stred[0] + e[0] * sirka * (k / 6 - 0.5) + e[1] * vyska * 0.35;
        const y = stred[1] + e[1] * sirka * (k / 6 - 0.5) - e[0] * vyska * 0.35;
        return kolem([x, y], vyska * 0.5);
      });
      const cena = nad * 2 + pod + Math.abs(uhel) * 0.15;
      if ((!nej || cena < nej.cena) && volno(obdelniky)) nej = { cena, xy: [r1(stred[0]), r1(stred[1])], uhel: Math.round(uhel), obdelniky };
    }
  }
  return nej;
}

export function orientaceMapy(vstup: VstupOrientace): Orientace {
  const { vyrez: v, rok, mista, pismo = 1 } = vstup;
  const nejvys = vstup.nejvys ?? { mesta: 6, reky: 4, krajiny: 3 };
  const p = projekce(v, 1e6);
  const naMape = (ll: readonly number[]) => p([ll[0], ll[1]]) as Bod;
  const zabrane: Obdelnik[] = [...vstup.zabrane, ...mista.map((m) => kolem(m.xy, 11))];
  const uvnitr = (o: Obdelnik) => o[0] >= OKRAJ && o[1] >= OKRAJ && o[2] <= v.sirka - OKRAJ && o[3] <= v.vyska - OKRAJ;
  const volno = (os: Obdelnik[]) => os.every((o) => uvnitr(o) && !zabrane.some((z) => potkaji(o, z)));
  const vCase = (x: { od?: number; do?: number }) => (x.od ?? -Infinity) <= rok && rok <= (x.do ?? Infinity);

  const mesta: PopisekMesta[] = [];
  const jmena = new Set(mista.map((m) => m.nazev));
  const body: Bod[] = mista.map((m) => m.xy);
  for (const m of [...MESTA].sort((a, b) => a.vaha - b.vaha)) {
    if (mesta.length >= nejvys.mesta) break;
    if (!vCase(m) || jmena.has(m.nazev)) continue;
    const xy = naMape(m.xy);
    // Blízko místa života by se město pletlo s ním; dvě orientační města u sebe nic nepřidají.
    if (body.some((b, i) => Math.hypot(b[0] - xy[0], b[1] - xy[1]) < (i < mista.length ? 26 : 75) * pismo)) continue;
    const s = sirkaTextu(m.nazev, 9.8, 4.6) * pismo;
    for (const strana of ['vpravo', 'vlevo'] as const) {
      const x0 = strana === 'vpravo' ? xy[0] + 8 * pismo : xy[0] - 8 * pismo - s;
      const os: Obdelnik[] = [[x0, xy[1] - 9 * pismo, x0 + s, xy[1] + 9 * pismo], kolem(xy, 5 * pismo)];
      if (!volno(os)) continue;
      mesta.push({ nazev: m.nazev, xy: [r1(xy[0]), r1(xy[1])], strana });
      zabrane.push(...os);
      body.push(xy);
      break;
    }
  }

  const reky: PopisekReky[] = [];
  const delka = (t: TokReky) => t.useky.reduce((a, u) => a + u.slice(1).reduce((d, b, i) => d + Math.hypot(b[0] - u[i][0], b[1] - u[i][1]), 0), 0);
  for (const t of vstup.toky.filter((x) => !vstup.jmenaRek || vstup.jmenaRek.includes(x.nazev)).sort((a, b) => a.stupen - b.stupen || delka(b) - delka(a))) {
    if (reky.length >= nejvys.reky) break;
    const nalez = podelToku(t, (sirkaTextu(t.nazev, 9.2, 4.4) + 6) * pismo, 16 * pismo, volno);
    if (!nalez) continue;
    reky.push({ nazev: t.nazev, xy: nalez.xy, uhel: nalez.uhel });
    zabrane.push(...nalez.obdelniky);
  }

  const krajiny: PopisekKrajiny[] = [];
  // Jméno krajiny stojí celé na souši a neškrtá ho řeka, jméno moře stojí celé ve vodě.
  const proudy = vstup.toky.filter((t) => t.stupen < 3).flatMap((t) => t.useky.flatMap((u) => u.slice(1).flatMap((b, i) => {
    const n = Math.ceil(Math.hypot(b[0] - u[i][0], b[1] - u[i][1]) / 6);
    return Array.from({ length: n }, (_, j) => kolem([u[i][0] + ((b[0] - u[i][0]) * j) / n, u[i][1] + ((b[1] - u[i][1]) * j) / n], 1));
  })));
  const sedi = (o: Obdelnik, druh: 'more' | 'krajina') => [0.04, 0.35, 0.65, 0.96].every((t) =>
    naPevnine(p.invert!([o[0] + (o[2] - o[0]) * t, (o[1] + o[3]) / 2]) as Bod) === (druh === 'krajina'));
  const stredMapy: Bod = [v.sirka / 2, v.vyska / 2];
  const odStredu = (ll: readonly number[]) => { const b = naMape(ll); return Math.hypot(b[0] - stredMapy[0], b[1] - stredMapy[1]); };
  const vsechny = [
    ...vstup.krajiny.map((k) => ({ nazev: k.nazev, druh: k.druh, xy: k.souradnice })),
    ...(vstup.jenKrajiny ? [] : KRAJINY_NAVIC).filter(vCase).sort((a, b) => odStredu(a.xy) - odStredu(b.xy)).map((k) => ({ nazev: k.nazev, druh: 'krajina' as const, xy: k.xy as readonly number[] })),
  ];
  for (const k of vsechny) {
    if (krajiny.length >= nejvys.krajiny) break;
    if (krajiny.some((x) => x.nazev === k.nazev) || jmena.has(k.nazev)) continue;
    const [x, y] = naMape(k.xy);
    // Krajina smí o kousek uhnout (nejvýš asi 110 km), aby se vešla; dál už by jméno stálo jinde, než kde krajina byla.
    const uhyb = Math.min(k.druh === 'more' ? 24 : 40, (110 * v.meritko) / 6371);
    const s = (sirkaTextu(k.nazev, 13, 6.5) + 6) * pismo;
    hledani: for (const dy of [0, -0.5, 0.5, -1, 1]) for (const dx of [0, -0.5, 0.5, -1, 1]) {
      const xy: Bod = [x + dx * uhyb, y + dy * uhyb];
      const o: Obdelnik = [xy[0] - s / 2, xy[1] - 14 * pismo, xy[0] + s / 2, xy[1] + 5 * pismo];
      if (!volno([o]) || proudy.some((r) => potkaji(o, r, 1)) || !sedi(o, k.druh)) continue;
      krajiny.push({ nazev: k.nazev, druh: k.druh, xy: [r1(xy[0]), r1(xy[1])] });
      zabrane.push(o);
      break hledani;
    }
  }
  return { mesta, reky, krajiny };
}
